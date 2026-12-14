// notesdiff: prove (or disprove) pixel identity of the note cards (section.nts) between the
// original page and a candidate page.
//
// usage: node tools/notesdiff.js [candidate.html] [--widths=360,390,768,1100,1440] [--tol=4]
//                                [--out=shots/ntdiff] [--orig=src/orig.html] [--quick] [--keep] [--jobs=3]
//   --jobs  : how many state groups run concurrently per width (each opens 2 pages); 1 = sequential
//   --quick : only state "default" at widths 390 and 1440
//   --keep  : keep orig/new/diff images for passing comparisons too (debug)
// exit code: 0 = all identical (within tol, ignoring corner pixels), 1 = any failure/error.
//
// Capture procedure (identical for both pages):
//  - fresh browser context per state group, localStorage lang preset via addInitScript
//  - after load: document.fonts.ready, inject "kill animations/transitions/caret" style, wait 1.2 s
//  - before each capture: fixed/sticky elements OUTSIDE the cards that are not full-viewport
//    backgrounds (header, sidebar, toasts, bottom bars) get visibility:hidden, so they can never
//    overlap a card; then each card is captured with page.screenshot({fullPage:true, clip}) using
//    its document rect -> no scrolling during capture, so hover/sticky state cannot change.
//  - zoom state: nothing hidden, plain viewport screenshot with the .fzv overlay open.
// Pixel comparison is done by tools/notesdiff_cmp.py (numpy + PIL).

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const a = args.find(x => x.startsWith('--' + n + '=')); return a ? a.slice(n.length + 3) : d; };
const flag = n => args.includes('--' + n);
const QUICK = flag('quick');
const KEEP = flag('keep');
const NOSNAP = flag('nosnap');
const SNAPY = +opt('snapy', 1600);
// state, tmp filenames include width/state/tag, so concurrent groups never collide
const CAND = path.resolve(args.find(a => !a.startsWith('--')) || path.join(ROOT, 'build/brzuszek.html'));
const ORIG = path.resolve(opt('orig', path.join(ROOT, 'src/orig.html')));
const WIDTHS = QUICK ? [390, 1440] : opt('widths', '360,390,768,1100,1440').split(',').map(Number);
const TOL = +opt('tol', 4);
const JOBS = Math.max(1, +opt('jobs', 3));
const OUT = path.resolve(ROOT, opt('out', 'shots/ntdiff'));
const TMP = path.join(OUT, '_tmp');
const CORNER = 28;
const H = 900;
const ANN_TEXT = 'Test dopisku 123';
const KILL = '*,*:before,*:after{animation:none!important;transition:none!important;caret-color:transparent!important}' +
  '[data-ndh]{visibility:hidden!important}';

if (!fs.existsSync(CAND)) { console.error('candidate not found: ' + CAND); process.exit(2); }
fs.mkdirSync(TMP, { recursive: true });

// ---------- page helpers ----------
// put the first card at absolute offset SNAPY (only touches the layout when it is not there yet); -> true if moved
async function snapFirst(page) {
  return page.evaluate(T => {
    const first = document.querySelector('section.nts'); if (!first) return false;
    const y = first.getBoundingClientRect().top + scrollY;
    if (Math.abs(y - T) < 0.005) return false;
    const m = parseFloat(first.style.marginTop) || 0;
    first.style.marginTop = (m + T - y) + 'px';
    return true;
  }, SNAPY);
}
async function openPage(browser, html, w, lang) {
  const mobile = w < 700;
  const ctx = await browser.newContext({ viewport: { width: w, height: H }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  page._errs = [];
  page.on('pageerror', e => page._errs.push('pageerror: ' + e.message.split('\n')[0]));
  await page.addInitScript(l => { try { localStorage.setItem('naczyniarum:lang', l); } catch (e) {} }, lang);
  await page.goto('file://' + html + '#notatki', { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: KILL });
  await page.waitForTimeout(1200);
  await page.waitForSelector('section.nts');
  if (!NOSNAP) { await snapFirst(page); await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(150); }
  return { ctx, page, mobile };
}

async function settle(page, ms = 150) {
  await page.evaluate(() => document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))));
  await page.waitForTimeout(ms);
}

// hide fixed/sticky overlays outside cards (re-run before each capture: states may add toasts etc.)
async function hideOverlays(page) {
  return page.evaluate(() => {
    document.querySelectorAll('[data-ndh]').forEach(e => e.removeAttribute('data-ndh'));
    const vw = innerWidth, vh = innerHeight; let n = 0;
    for (const e of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(e);
      if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
      if (e.closest('section.nts') || e.querySelector('section.nts')) continue;
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (cs.position === 'fixed' && r.width >= vw * 0.95 && r.height >= vh * 0.95) continue; // page background layer
      e.setAttribute('data-ndh', ''); n++;
    }
    return n;
  });
}

async function cardIds(page) { return page.$$eval('section.nts', s => s.map(e => e.id)); }

// capture given cards (ids) -> [{id, file, w, h}]
async function capCards(page, ids, prefix) {
  await hideOverlays(page);
  await settle(page);
  // Position on the page: card heights are fractional, and where a card starts (which depends on the
  // page chrome above the cards, not on the cards) decides how its lines snap to whole pixels and where
  // Chromium's raster tiles cut it (the original compared with itself moved down by 114px shows the same
  // stray anti-aliasing pixels). So put the first card at the same absolute offset in BOTH builds; with
  // equal card heights and equal gaps every card then sits at exactly the same place in both.
  if (!NOSNAP && await snapFirst(page)) await settle(page, 60);
  const rects = await page.evaluate(ids => ids.map(id => {
    const r = document.getElementById(id).getBoundingClientRect();
    return { id, x: r.left + scrollX, y: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY };
  }), ids);
  // Chromium's beyond-viewport capture briefly resizes the viewport (resize events fire) and then
  // synthesizes a mouse move at the last pointer position; the page's pointerover handler would
  // react to it (e.g. hide the annotation plus button). Swallow pointer/mouse hover events while
  // capturing so the captured state equals the state before capture.
  await page.evaluate(() => {
    const f = e => e.stopImmediatePropagation();
    window.__ndBlock = f;
    for (const t of ['pointerover', 'pointerout', 'pointerenter', 'pointerleave', 'pointermove', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'mousemove'])
      window.addEventListener(t, f, true);
  });
  const out = [];
  try {
  for (const q of rects) {
    const x = Math.round(q.x), y = Math.round(q.y);
    const clip = { x, y, width: Math.round(q.r) - x, height: Math.round(q.b) - y };
    const file = path.join(TMP, `${prefix}-${q.id}.png`);
    await page.screenshot({ path: file, fullPage: true, clip, animations: 'disabled', caret: 'hide' });
    out.push({ id: q.id, file });
  }
  } finally {
    await page.evaluate(() => {
      for (const t of ['pointerover', 'pointerout', 'pointerenter', 'pointerleave', 'pointermove', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'mousemove'])
        window.removeEventListener(t, window.__ndBlock, true);
    });
  }
  return out;
}

async function meta(page) {
  return page.evaluate(() => [...document.querySelectorAll('section.nts')].map(s => {
    const r = s.getBoundingClientRect();
    const st = e => { if (!e) return null; const c = getComputedStyle(e); return [c.fontFamily, c.fontSize, c.color].join(' | '); };
    return { id: s.id, w: +r.width.toFixed(2), h: +r.height.toFixed(2), h2: st(s.querySelector('h2')), li: st(s.querySelector('ul.ntb > li')) };
  }));
}

// point on the first plain text of a bullet (not on a button/link/figure etc.), viewport coords
async function textPoint(page, sel) {
  await page.evaluate(sel => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel);
  await settle(page, 100);
  return page.evaluate(sel => {
    const li = document.querySelector(sel);
    const bad = '.ann,.anp,button,a,input,textarea,.ntfig,.ntapp,label,ul';
    const tw = document.createTreeWalker(li, NodeFilter.SHOW_TEXT);
    let t;
    while ((t = tw.nextNode())) {
      if (!t.data.trim()) continue;
      const p = t.parentElement;
      if (p !== li && p.closest(bad) && li.contains(p.closest(bad))) continue;
      const i = t.data.search(/\S/);
      const rg = document.createRange(); rg.setStart(t, i); rg.setEnd(t, Math.min(t.data.length, i + 3));
      const r = rg.getClientRects()[0];
      if (r) return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    const r = li.getBoundingClientRect(); return { x: r.left + 20, y: r.top + 10 };
  }, sel);
}

async function press(pg, sel) { // tap on touch devices, click otherwise
  const loc = pg.page.locator(sel).first();
  try {
    if (pg.mobile) await loc.tap({ timeout: 5000 }); else await loc.click({ timeout: 5000 });
  } catch (e) { throw new Error(`${pg.mobile ? 'tap' : 'click'} ${sel}: ${e.message.split('\n')[0]}`); }
}

// ---------- states ----------
// each state fn(pg) -> {caps:[{state,id,file}], meta?, notes:[]}; called for orig & cand in parallel
const STATES = {
  async default(pg, tag, w) {
    const ids = await cardIds(pg.page);
    return { caps: tagCaps(await capCards(pg.page, ids, `${w}-default-${tag}`), 'default'), meta: await meta(pg.page) };
  },
  async en(pg, tag, w) {
    const ids = await cardIds(pg.page);
    return { caps: tagCaps(await capCards(pg.page, ids, `${w}-en-${tag}`), 'en'), meta: await meta(pg.page) };
  },
  async done(pg, tag, w) {
    const p = pg.page, ids = await cardIds(p), pick = [ids[0], ids[2]];
    for (const id of pick) {
      const sid = id.replace(/^nt-/, '');
      await press(pg, `#${id} label.ntck:has(#ntc-${sid})`);
      await settle(p, 100);
    }
    const isDone = await p.evaluate(ids => ids.map(id => document.getElementById(id).classList.contains('done')), pick);
    const caps = tagCaps(await capCards(p, pick, `${w}-done-${tag}`), 'done');
    for (const id of pick) {
      const sel = (await p.$(`#${id} button.ntpk:not(.ntall)`)) ? `#${id} button.ntpk:not(.ntall)` : `#${id} button.ntpk`;
      await press(pg, sel);
      await settle(p, 100);
    }
    const isPeek = await p.evaluate(ids => ids.map(id => document.getElementById(id).classList.contains('peek')), pick);
    caps.push(...tagCaps(await capCards(p, pick, `${w}-peek-${tag}`), 'peek'));
    return { caps, notes: [`done=${isDone} peek=${isPeek}`] };
  },
  async unit(pg, tag, w) {
    const p = pg.page;
    const id = await p.evaluate(() => { const s = [...document.querySelectorAll('section.nts')].find(s => s.querySelectorAll('.ntu').length > 1); return s && s.id; });
    await press(pg, `#${id} .ntu label.ntck.sm`);
    await settle(p, 100);
    const on = await p.evaluate(id => document.querySelector(`#${id} .ntu`).classList.contains('on'), id);
    return { caps: tagCaps(await capCards(p, [id], `${w}-unit-${tag}`), 'unit'), notes: [`unit card=${id} first.ntu.on=${on}`] };
  },
  async ann(pg, tag, w) {
    const p = pg.page, ids = await cardIds(p), id = ids[1];
    const li = `#${id} ul.ntb > li[data-an]`;
    const pt = await textPoint(p, li);
    if (pg.mobile) await p.touchscreen.tap(pt.x, pt.y);
    else { await p.mouse.move(pt.x, pt.y - 60); await p.mouse.move(pt.x, pt.y, { steps: 4 }); }
    await p.waitForSelector(`#${id} button.anp.on`, { timeout: 3000 });
    await settle(p);
    const caps = tagCaps(await capCards(p, [id], `${w}-annplus-${tag}`), 'ann-plus');
    await press(pg, `#${id} button.anp.on`);
    await p.waitForSelector(`#${id} .ann.ed`, { timeout: 3000 });
    await press(pg, `#${id} .ann.ed [data-m="txt"]`);
    await p.waitForSelector(`#${id} .ann.ed textarea.an-tx`, { state: 'visible', timeout: 3000 });
    await p.locator(`#${id} .ann.ed textarea.an-tx`).fill('');
    await p.locator(`#${id} .ann.ed textarea.an-tx`).type(ANN_TEXT);
    await settle(p);
    caps.push(...tagCaps(await capCards(p, [id], `${w}-anned-${tag}`), 'ann-ed'));
    await press(pg, `#${id} .ann.ed [data-a="done"]`);
    await p.waitForSelector(`#${id} .ann:not(.ed)`, { timeout: 3000 });
    await settle(p);
    caps.push(...tagCaps(await capCards(p, [id], `${w}-annsaved-${tag}`), 'ann-saved'));
    const txt = await p.evaluate(id => (document.querySelector(`#${id} .ann:not(.ed)`) || {}).textContent, id);
    return { caps, notes: [`ann via ${pg.mobile ? 'touch' : 'hover+click'}, saved text="${(txt || '').trim().slice(0, 40)}"`] };
  },
  async zoom(pg, tag, w) {
    const p = pg.page;
    await p.evaluate(() => document.querySelectorAll('[data-ndh]').forEach(e => e.removeAttribute('data-ndh')));
    await press(pg, 'section.nts .ntfig-b');
    await p.waitForSelector('.fzv', { state: 'visible', timeout: 3000 });
    await settle(p, 400);
    const file = path.join(TMP, `${w}-zoom-${tag}-viewport.png`);
    await p.screenshot({ path: file, animations: 'disabled', caret: 'hide' });
    await press(pg, '.fzv .fzv-x');
    await settle(p, 200);
    const still = await p.evaluate(() => { const z = document.querySelector('.fzv'); return !!z && z.getBoundingClientRect().height > 0 && getComputedStyle(z).visibility !== 'hidden' && getComputedStyle(z).display !== 'none'; });
    return { caps: [{ state: 'zoom', id: 'viewport', file, corner: 0 }], notes: [`fzv closed=${!still}`] };
  },
};
function tagCaps(list, state) { return list.map(c => ({ ...c, state })); }

const PLAN = QUICK ? [['default', 'la']] :
  [['default', 'la'], ['en', 'en'], ['done', 'la'], ['unit', 'la'], ['ann', 'la'], ['zoom', 'la']];

// ---------- main ----------
(async () => {
  const t0 = Date.now();
  console.log(`notesdiff  orig=${path.relative(ROOT, ORIG)}  cand=${path.relative(ROOT, CAND)}  widths=${WIDTHS}  tol=${TOL}  out=${path.relative(ROOT, OUT)}${QUICK ? '  (quick)' : ''}`);
  const browser = await chromium.launch();
  let compared = 0, failed = 0, errors = 0, metaBad = 0;
  const failList = [];
  for (const w of WIDTHS) {
    const jobs = [];
    // run state groups concurrently (each = orig + cand page in parallel), at most JOBS groups at once
    const runGroup = async ([state, lang]) => {
      const run = async (html, tag) => {
        const pg = await openPage(browser, html, w, lang);
        try { const r = await STATES[state](pg, tag, w); r.errs = pg.page._errs; return r; }
        finally { await pg.ctx.close(); }
      };
      try { return await Promise.all([run(ORIG, 'o'), run(CAND, 'n')]); }
      catch (e) { return e; }
    };
    const results = new Array(PLAN.length);
    let next = 0;
    await Promise.all(Array.from({ length: Math.min(JOBS, PLAN.length) }, async () => {
      while (next < PLAN.length) { const i = next++; results[i] = await runGroup(PLAN[i]); }
    }));
    for (let gi = 0; gi < PLAN.length; gi++) {
      const state = PLAN[gi][0];
      if (results[gi] instanceof Error) {
        errors++; failed++; failList.push(`${w} ${state} ERROR`);
        console.log(`${w} ${state.padEnd(9)} ERROR ${results[gi].message.split('\n')[0]}`);
        continue;
      }
      const [ro, rn] = results[gi];
      for (const [t, r] of [['orig', ro], ['cand', rn]]) {
        if (r.errs && r.errs.length) console.log(`${w} ${state.padEnd(9)} [${t}] ${r.errs.join(' ; ')}`);
      }
      const no = (ro.notes || []).join(' '), nn = (rn.notes || []).join(' ');
      if (no || nn) console.log(`${w} ${state.padEnd(9)} info orig: ${no}${nn !== no ? '  | cand: ' + nn : '  (cand same)'}`);
      // meta compare
      if (ro.meta && rn.meta) {
        const mn = new Map(rn.meta.map(m => [m.id, m]));
        for (const m of ro.meta) {
          const n = mn.get(m.id);
          if (!n) { metaBad++; failList.push(`${w} ${state} ${m.id} META missing`); console.log(`${w} ${state.padEnd(9)} META ${m.id} missing in candidate`); continue; }
          for (const k of ['w', 'h', 'h2', 'li']) {
            if (m[k] !== n[k]) { metaBad++; failList.push(`${w} ${state} ${m.id} META ${k}`); console.log(`${w} ${state.padEnd(9)} META ${m.id} ${k}: orig=${m[k]}  cand=${n[k]}`); }
          }
        }
        if (rn.meta.length !== ro.meta.length) { metaBad++; console.log(`${w} ${state.padEnd(9)} META card count orig=${ro.meta.length} cand=${rn.meta.length}`); }
      }
      const cn = new Map(rn.caps.map(c => [c.state + '|' + c.id, c]));
      for (const c of ro.caps) {
        const n = cn.get(c.state + '|' + c.id);
        if (!n) { failed++; failList.push(`${w} ${c.state} ${c.id} missing`); console.log(`${w} ${c.state.padEnd(9)} ${c.id} MISSING in candidate`); continue; }
        jobs.push({ key: `${w}-${c.state}-${c.id}`, orig: c.file, new: n.file, corner: c.corner === undefined ? CORNER : c.corner, w, state: c.state, id: c.id });
      }
    }
    if (!jobs.length) continue;
    const jf = path.join(TMP, `jobs-${w}.json`), rf = path.join(TMP, `res-${w}.json`);
    fs.writeFileSync(jf, JSON.stringify({ tol: TOL, out: OUT, jobs: KEEP ? jobs.map(j => ({ ...j })) : jobs }));
    if (KEEP) for (const j of jobs) { fs.copyFileSync(j.orig, path.join(OUT, j.key + '-orig.png')); fs.copyFileSync(j.new, path.join(OUT, j.key + '-new.png')); }
    execFileSync('python3', [path.join(__dirname, 'notesdiff_cmp.py'), jf, rf], { stdio: 'inherit' });
    const res = JSON.parse(fs.readFileSync(rf, 'utf8'));
    fs.unlinkSync(jf); fs.unlinkSync(rf);
    res.forEach((r, i) => {
      const j = jobs[i]; compared++;
      let line = `${String(w).padEnd(4)} ${j.state.padEnd(9)} ${j.id.padEnd(26)} `;
      if (r.size_mismatch) {
        line += `SIZE MISMATCH orig=${r.size_orig.join('x')} new=${r.size_new.join('x')}  FAIL`;
      } else {
        line += `${r.size_orig.join('x').padEnd(10)} inner=${r.inner} (${r.pct.toFixed(3)}%) maxd=${r.maxd_inner} bbox=${r.bbox ? r.bbox.join(',') : '-'} corner=${r.corner}  ${r.ok ? 'OK' : 'FAIL'}`;
      }
      if (!r.ok) { failed++; failList.push(j.key); }
      console.log(line);
    });
  }
  await browser.close();
  try { fs.rmdirSync(TMP); } catch (e) {}
  const secs = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`\nSUMMARY compared=${compared} failed=${failed - errors} meta_mismatch=${metaBad}${errors ? ' errors=' + errors : ''}  (${secs}s)`);
  if (failed || metaBad) { console.log('failures: ' + failList.join(', ')); console.log('images: ' + path.relative(ROOT, OUT) + '/<width>-<state>-<card>-{orig,new,diff}.png'); }
  process.exit(failed || metaBad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
