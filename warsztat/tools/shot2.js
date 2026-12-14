// Scene runner: node tools/shot2.js <html> <outPrefix> <scene,scene,...|all|mock|base> [full]
// Scenes: <name>-m (390x844, touch) and <name>-d (1440x900); suffix @full = full-page screenshot.
// Prints "<png> ok" or the collected errors per scene; final summary line; exit 1 if any scene had errors.
// Mock-data scenes (Wiaderko questions, Wymienianka decks) print "skipped: no mock data" on pages without such data.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const MOB = { w: 390, h: 844 }, DESK = { w: 1440, h: 900 };
const TABS_W = [320, 360, 390, 430, 600, 768, 861, 900, 960, 1040, 1100, 1200, 1280, 1440, 1920];

// ---------- data from the page (parsed in Node) ----------
function varLine(html, name) {
  const m = html.match(new RegExp('^\\s*var ' + name + '=(.*);\\s*$', 'm'));
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch (e) { return Function('return (' + m[1] + ')')(); }
}
function itemKey(it) { return it.k || (it.pl + '|' + it.la + (it.ctx ? '|' + it.ctx.la : '')); }
function uniqItems(kind) {
  const seen = {}, out = [];
  kind.sections.forEach(s => s.items.forEach(it => { const k = itemKey(it); if (!seen[k]) { seen[k] = 1; out.push(Object.assign({ key: k }, it)); } }));
  return out;
}
const norm = s => String(s).replace(/\s+/g, ' ').trim();
// prompt text -> possible answers (both directions), with context for disambiguation
function answerMap(kinds) {
  const m = { pl: {}, la: {} };
  (kinds || []).forEach(k => k.sections.forEach(s => s.items.forEach(it => {
    const add = (o, q, a, alts, ctx) => { (o[norm(q)] = o[norm(q)] || []).push({ a: [a].concat(alts || []), ctx }); };
    add(m.pl, it.pl, it.la, it.sla, it.ctx ? it.ctx.pl : null); // asked in Polish, answer Latin/English
    add(m.la, it.la, it.pl, it.spl, it.ctx ? it.ctx.la : null); // asked in Latin/English, answer Polish
  })));
  return m;
}
function loadEnv(file) {
  const html = fs.readFileSync(file, 'utf8');
  const env = { file };
  env.D = varLine(html, 'DATASETS') || {};
  env.BZD = varLine(html, 'BZD') || { cats: [], q: [], sys: [] };
  env.BZE = varLine(html, 'BZE') || {};
  env.WYD = varLine(html, 'WYD') || { secs: [] };
  env.hasBz = env.BZD.q && env.BZD.q.length > 0;
  env.hasWym = env.WYD.secs && env.WYD.secs.length > 0;
  env.ans = { la: answerMap(env.D.boch), en: answerMap(env.D.fipat) };
  const cats = {}; env.BZD.cats.forEach(c => { cats[c.id] = c; });
  env.sysOf = q => (cats[q.cat] || {}).sys;
  env.wcards = []; env.WYD.secs.forEach(s => s.decks.forEach(d => d.cards.forEach(c => env.wcards.push(c))));
  return env;
}

// ---------- page helpers ----------
const sleep = (p, ms) => p.waitForTimeout(ms);
async function noIntro(p, t = 4000) { await p.waitForFunction(() => !document.querySelector('.intro'), null, { timeout: t }); }
async function killIntro(p) { await p.evaluate(() => document.querySelectorAll('.intro').forEach(e => e.remove())); }
async function exists(p, sel) { return !!(await p.$(sel)); }
async function tapOrClick(p, sel, mobile) { if (mobile) await p.tap(sel); else await p.click(sel); }

// read the current question (mc or type view) and return the expected answers
async function currentAnswers(p, env) {
  const info = await p.evaluate(() => {
    const q = document.querySelector('.qcard .q'), l = document.querySelector('.qcard .lbl'), c = document.querySelector('.qcard .ctx');
    return { q: q ? q.textContent : '', lbl: l ? l.textContent : '', ctx: c ? c.textContent.replace(/^część: /, '') : null };
  });
  const lang = env.lang === 'en' ? 'en' : 'la';
  const askPl = /po (łacinie|angielsku)/.test(info.lbl); // "Wybierz/Napisz po łacinie" => prompt is Polish
  const cand = (env.ans[lang][askPl ? 'pl' : 'la'][norm(info.q)] || []);
  const withCtx = info.ctx ? cand.filter(x => x.ctx && norm(x.ctx) === norm(info.ctx)) : cand;
  const use = withCtx.length ? withCtx : cand;
  return { prompt: info.q, answers: [].concat(...use.map(x => x.a)) };
}
async function pickCorrectMc(p, env) {
  const { prompt, answers } = await currentAnswers(p, env);
  const opts = await p.$$eval('#mc .mco .t', els => els.map(e => e.textContent));
  let i = opts.findIndex(o => answers.some(a => norm(a) === norm(o)));
  const found = i >= 0;
  if (i < 0) i = 0;
  await p.click(`#mc .mco[data-v="${i}"]`);
  return { found, prompt };
}
async function typeCorrect(p, env) {
  const { prompt, answers } = await currentAnswers(p, env);
  if (!answers.length) throw new Error('no expected answer found for prompt "' + prompt + '"');
  await p.fill('#tin', answers[0]);
  await p.click('[data-act=check]');
}
async function startWith(p, mode) {
  if (mode) await p.click(`[data-act=opt][data-v=${mode}]`);
  await p.click('[data-act=start]');
}
async function bzFind(env, pred) { return env.BZD.q.find(pred); }

// ---------- localStorage presets ----------
function progPreset(env) {
  const kind = (env.D.boch || [])[0];
  if (!kind) return null;
  const items = uniqItems(kind), n = items.length, nk = Math.round(n * 0.45), nm = Math.round(n * 0.12);
  const k = items.slice(0, nk).map(x => x.key), m = items.slice(nk, nk + nm).map(x => x.key);
  const z = m.concat(items.slice(nk + nm).map(x => x.key)).slice(0, 9);
  return { lsKey: 'naczyniarum:v2', k, m, z, days: [14, 9, 22] };
}
function bzProgStore(env) {
  const pool = env.BZD.q.filter(q => env.sysOf(q) === 'pok');
  const q = pool.length ? pool : env.BZD.q;
  const now = Date.now(), u = {}, pp = {};
  q.slice(0, 2).forEach(x => { u[x.id] = now; });
  q.slice(2, 4).forEach(x => { pp[x.id] = now; });
  const last = (q[4] || q[q.length - 1]).id;
  return { 'naczyniarum:bazum:v1': JSON.stringify({ u, p: pp, last, ls: { [env.sysOf(q[0]) || 'pok']: last }, sys: env.sysOf(q[0]) || 'pok' }) };
}
function wymProgStore(env) {
  const s = {}, z = {}, c = env.wcards;
  c.slice(0, 5).forEach(x => { s[x.id] = 'k'; });
  c.slice(5, 8).forEach(x => { s[x.id] = 'm'; });
  c.slice(6, 8).forEach(x => { z[x.id] = Date.now(); });
  return { 'naczyniarum:wym:v1': JSON.stringify({ v: 1, s, z, ses: null, rand: 0 }) };
}

// ---------- scenes ----------
// def: {hash, lang, needs:'bz'|'wym', store(env)->{k:v}, prog:true, pre(p,ctx), expect, settle, only:'m'|'d', full}
const BASE = {
  // from shot.js
  'notes': { hash: '#notatki', expect: '.nts' },
  'lacina': { hash: '#lacina', expect: '.card.hero' },
  'bazum': { hash: '#bazum-pok', expect: '.lead.bzl' },
  'bazummp': { hash: '#bazum-mp', expect: '.lead.bzl' },
  'lang': { hash: '#lacina', lang: null, expect: '#langbox' },
  'list': { hash: '#lacina', pre: async p => { await p.click('[data-act=list]'); }, expect: '.trow' },
  'card': { hash: '#lacina', pre: async p => { await startWith(p); await noIntro(p); }, expect: '#flip' },
  'cardback': { hash: '#lacina', pre: async p => { await startWith(p); await noIntro(p); await p.click('[data-act=flip]'); }, expect: '#flip.on', settle: 900 },
  'intro': { hash: '#lacina', only: 'm', pre: async p => { await startWith(p); await sleep(p, 450); }, expect: '.intro', settle: 0 },
  'type': { hash: '#lacina', pre: async p => { await startWith(p, 'wpisz'); await noIntro(p); }, expect: '#tin' },
  'typebad': { hash: '#lacina', pre: async p => { await startWith(p, 'wpisz'); await noIntro(p); await p.fill('#tin', 'tunica mucoza'); await p.click('[data-act=check]'); }, expect: '#fld.bad' },
  'mc': { hash: '#lacina', pre: async p => { await startWith(p, 'naucz'); await noIntro(p); }, expect: '.mco' },
  'mcbad': { hash: '#lacina', pre: async p => { await startWith(p, 'naucz'); await noIntro(p); await p.click('[data-act=mcdk]'); }, expect: '.mco.ok' },
  // new
  'home-prog': { hash: '#lacina', prog: true, expect: '.card.hero .matrix i.k', scrollTo: '.card.hero' },
  // search "ven": switch to the kind with most matches (the first kind, mouth, has none), select all its sections, then search
  'listq': { hash: '#lacina', pre: async (p, c) => {
    const kinds = c.env.D[c.env.lang === 'en' ? 'fipat' : 'boch'] || [];
    let best = null, bn = 0;
    kinds.forEach(k => { let n = 0; k.sections.forEach(s => s.items.forEach(i => { if (/ven/i.test(i.la) || /ven/i.test(i.pl)) n++; })); if (n > bn) { bn = n; best = k.id; } });
    if (best && kinds[0] && best !== kinds[0].id && await exists(p, `[data-act=kind][data-v="${best}"]`)) { await p.click(`[data-act=kind][data-v="${best}"]`); await p.waitForSelector(`[data-act=kind][data-v="${best}"][aria-pressed=true]`); }
    await p.click('[data-act=all]');
    await p.click('[data-act=list]'); await p.waitForSelector('#lq'); await p.type('#lq', 'ven');
  }, expect: '.trow mark' },
  'toast': { hash: '#lacina', only: 'm', pre: async p => { await p.click('[data-act=list]'); await p.click('.trow'); }, expect: '.toast', settle: 300 },
  'res': { hash: '#lacina', pre: async (p) => {
    await p.click('[data-act=none]');
    const v = await p.evaluate(() => { let best = null, bn = 1e9; document.querySelectorAll('button.sec[data-v]').forEach(b => { const n = b.querySelectorAll('.dots i').length; if (n && n < bn) { bn = n; best = b.getAttribute('data-v'); } }); return best; });
    if (!v) throw new Error('no section button');
    await p.click(`button.sec[data-v="${v}"]`);
    await startWith(p);
    for (let i = 0; i < 80; i++) {
      await killIntro(p);
      await p.waitForSelector('.card.res, [data-act=flip]', { timeout: 4000 });
      if (await exists(p, '.card.res')) return;
      await p.click('[data-act=flip]');
      await p.click(`[data-act=grade][data-v="${i < 2 ? 0 : 1}"]`);
      await sleep(p, 30);
    }
    throw new Error('result view not reached in 80 cards');
  }, expect: '.card.res', settle: 1200 },
  'chk': { hash: '#lacina', only: 'm', pre: async (p, c) => {
    await startWith(p, 'naucz');
    for (let i = 0; i < 40; i++) {
      await killIntro(p);
      await p.waitForSelector('.card.chk, #mc .mco:not([disabled]), #tin:not([readonly])', { timeout: 4000 });
      if (await exists(p, '.card.chk')) return;
      if (await exists(p, '#mc .mco:not([disabled])')) await pickCorrectMc(p, c.env);
      else await typeCorrect(p, c.env);
      const nx = await p.$('[data-act=next]'); if (nx) { try { await nx.click({ timeout: 500 }); } catch (e) { /* auto-advanced */ } }
      await sleep(p, 30);
    }
    throw new Error('checkpoint not reached');
  }, expect: '.card.chk', settle: 700 },
  'mcok': { hash: '#lacina', only: 'm', pre: async (p, c) => {
    await startWith(p, 'naucz'); await noIntro(p);
    const r = await pickCorrectMc(p, c.env);
    if (!r.found) c.warn.push('correct option not identified for "' + r.prompt + '" (clicked A)');
  }, expect: '.mco.ok', verify: async p => (await exists(p, '.mco.bad')) ? 'picked a wrong option' : null, settle: 120 },
  'typeok': { hash: '#lacina', only: 'm', pre: async (p, c) => { await startWith(p, 'wpisz'); await noIntro(p); await typeCorrect(p, c.env); }, expect: '#fld.ok', settle: 120 },
  // Wiaderko with mock data
  'bzlist': { hash: '#bazum-pok', needs: 'bz', expect: '.bzr' },
  'bzlistmp': { hash: '#bazum-mp', needs: 'bz', expect: '.bzr' },
  'bzq': { needs: 'bz', hashFn: env => { const q = env.BZD.q.find(x => x.a.some(s => s.tr)); return q && '#bazum/' + q.id; }, expect: '.bzt', scrollTo: '.bztr' },
  'bzq2': { needs: 'bz', hashFn: env => { const q = env.BZD.q.find(x => x.note && x.a.some(s => s.ol && !s.tr) && !x.a.some(s => s.tr)) || env.BZD.q.find(x => x.note && x.a.some(s => s.ol && !s.tr)); return q && '#bazum/' + q.id; }, expect: '.bznote', scrollTo: '.bzs ol' },
  'bzqdone': { needs: 'bz', only: 'm', hashFn: env => '#bazum/' + env.BZD.q[0].id, pre: async p => { await p.click('[data-act=bzu]'); }, expect: '.bzu.rpt' },
  'bzqknown': { needs: 'bz', only: 'm', hashFn: env => '#bazum/' + env.BZD.q[0].id, pre: async (p, c) => {
    const id = c.env.BZD.q[0].id;
    await p.click('[data-act=bzu]'); await p.waitForSelector('.bzu.rpt');
    await p.click('[data-act=bzhome]'); await p.waitForSelector(`.bzr[data-v="${id}"]`);
    await p.click(`.bzr[data-v="${id}"]`); await p.waitForSelector('.bzu.two');
    await p.click('[data-act=bzu]');
  }, expect: '.bzu.yes' },
  'bzlistprog': { hash: '#bazum-pok', needs: 'bz', store: bzProgStore, expect: '.bzlast', verify: async p => (await exists(p, '.bzr.kn')) ? null : 'no known rows (.bzr.kn)' },
  // Wymienianka with mock data
  'wym': { hash: '#wym', needs: 'wym', expect: '.wboard' },
  'wymses': { hash: '#wym', needs: 'wym', pre: async p => { await p.click('[data-act=wstart][data-v^="deck:"]'); }, expect: '.wq' },
  'wymopen': { hash: '#wym', needs: 'wym', pre: async p => { await p.click('[data-act=wstart][data-v^="deck:"]'); await p.click('[data-act=wshow]'); }, expect: '.wl', settle: 900 },
  'wymres': { hash: '#wym', needs: 'wym', only: 'm', pre: async p => {
    await p.click('[data-act=wstart][data-v^="deck:"]');
    const pat = [0, 1, 0, 0]; // first card fails twice (-> "Nie umiem"), one card needs a second try
    for (let i = 0; i < 30; i++) {
      await p.waitForSelector('.wres, [data-act=wshow]', { timeout: 4000 });
      if (await exists(p, '.wres')) return;
      await p.click('[data-act=wshow]');
      await p.click(`[data-act=wgrade][data-v="${i < pat.length ? pat[i] : 1}"]`);
    }
    throw new Error('wym result not reached');
  }, expect: '.wres', settle: 900 },
  'wymprog': { hash: '#wym', needs: 'wym', store: wymProgStore, expect: '.wboard .matrix i.k' },
  'en-bzq': { needs: 'bz', lang: 'en', only: 'm', hashFn: env => { const q = env.BZD.q.find(x => env.BZE[x.id] && x.a.some(s => s.tr)) || env.BZD.q.find(x => env.BZE[x.id]) || env.BZD.q[0]; return '#bazum/' + q.id; }, expect: '.bza i.la.en', scrollTo: '.bztr' },
  'en-wymopen': { hash: '#wym', needs: 'wym', lang: 'en', only: 'm', pre: async p => { await p.click('[data-act=wstart][data-v^="deck:"]'); await p.click('[data-act=wshow]'); }, expect: '.wl i.en', settle: 900 },
  // Notes
  'notes-toc': { hash: '#notatki', only: 'm', pre: async p => { await p.click('[data-act=nttoc]'); }, expect: '.nttoc.open' },
  'notes-done': { hash: '#notatki', pre: async p => { const id = await p.$eval('[id^="ntc-"]', e => e.id); await p.locator('#' + id).check({ force: true }); }, expect: '.nts.done' },
  'notes-jump': { hash: '#notatki', only: 'd', pre: async (p, c) => {
    const b = p.locator('.ntt-list button').nth(4); c.jump = await b.getAttribute('data-v'); await b.click();
    await p.waitForFunction(() => { const y = window.scrollY; return new Promise(r => setTimeout(() => r(window.scrollY === y), 250)); }, null, { timeout: 5000 });
  }, expect: '.nts', verify: async (p, c) => { const t = await p.evaluate(id => { const e = document.getElementById('nt-' + id); return e ? e.getBoundingClientRect().top : null; }, c.jump); return t === null ? 'jump target #nt-' + c.jump + ' missing' : (t < 0 || t > 450 ? 'jump target not near top (top=' + Math.round(t) + ')' : null); } },
  'fig-zoom': { hash: '#notatki', pre: async p => { await p.click('.ntfig:not(.ph) .ntfig-b'); }, expect: '.fzv', settle: 600 },
  'ann': { hash: '#notatki', pre: async (p, c) => {
    const li = p.locator('.nts ul.ntb > li[data-an]').first();
    await li.scrollIntoViewIfNeeded();
    if (c.mobile) await li.tap({ position: { x: 12, y: 8 } }); else await li.hover({ position: { x: 12, y: 8 } });
    await p.waitForSelector('button.anp.on', { timeout: 2000 });
    c.anKey = await li.getAttribute('data-an');
    if (c.mobile) await p.tap('button.anp.on');
    else await p.$eval('button.anp.on', b => b.click()); // no mouse travel: moving the mouse re-targets the + button to other bullets
  }, expect: '.ann.ed', settle: 600, verify: async (p, c) => (await p.evaluate(k => { const e = document.querySelector('.ann.ed'); const li = e && e.closest('li[data-an]'); return li ? li.getAttribute('data-an') === k : false; }, c.anKey)) ? null : 'editor opened on a different bullet' },
  // Language
  'langbox': { hash: '#lacina', lang: null, expect: '#langbox' },
  'en-lacina': { hash: '#lacina', lang: 'en', expect: '.card.hero', verify: async p => { const t = await p.textContent('#t-lacina'); return /Angielski/.test(t) ? null : 'tab not in English mode: ' + t; } },
  'en-notes': { hash: '#notatki', lang: 'en', only: 'm', expect: '.nts' },
  // layout probe
  'tabsfit': { special: 'tabsfit' },
};

const SCENES = {};
Object.keys(BASE).forEach(n => {
  const d = BASE[n];
  if (d.special) { SCENES[n] = d; return; }
  if (d.only !== 'd') SCENES[n + '-m'] = Object.assign({}, d, MOB, { mobile: true });
  if (d.only !== 'm') SCENES[n + '-d'] = Object.assign({}, d, DESK, { mobile: false });
});

// ---------- runner ----------
async function newPage(browser, w, h, mobile, lang, store, prog) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await page.addInitScript(([l, st, pg]) => {
    try {
      if (l) localStorage.setItem('naczyniarum:lang', l);
      if (st) Object.keys(st).forEach(k => localStorage.setItem(k, st[k]));
      if (pg) {
        const ymd = d => d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
        const now = Date.now(), S = { v: 2, k: {}, d: {}, r: 0, z: {}, x: { t: 0, ses: null, learn: {} } };
        pg.days.forEach((n, i) => { const d = new Date(); d.setDate(d.getDate() - i); S.d[ymd(d)] = n; });
        pg.k.forEach(k => { S.k[k] = { s: 'k', t: now - 60000 }; });
        pg.m.forEach(k => { S.k[k] = { s: 'm', t: now - 60000 }; });
        pg.z.forEach(k => { S.z[k] = { in: 1, t: now - 60000 }; });
        localStorage.setItem(pg.lsKey, JSON.stringify(S));
      }
    } catch (e) {}
  }, [lang, store || null, prog || null]);
  return { ctx, page, errs };
}
async function load(page, file, hash) {
  await page.goto('file://' + path.resolve(file) + (hash || ''));
  await page.waitForSelector('#app > *', { timeout: 8000 });
  await page.evaluate(() => (document.fonts && document.fonts.ready ? document.fonts.ready.then(() => 1) : 1));
  await page.waitForTimeout(900); // first-render animations (rings, matrix, tab indicator)
}

async function runScene(browser, env, name, full) {
  const sc = SCENES[name];
  const out = `${env.outPrefix}-${name}${full ? '-full' : ''}.png`;
  if ((sc.needs === 'bz' && !env.hasBz) || (sc.needs === 'wym' && !env.hasWym)) { console.log(out, 'skipped: no mock data'); return 'skip'; }
  const lang = sc.lang === undefined ? 'la' : sc.lang;
  const { ctx, page, errs } = await newPage(browser, sc.w, sc.h, sc.mobile, lang, sc.store ? sc.store(env) : null, sc.prog ? progPreset(env) : null);
  const c = { env: Object.assign({}, env, { lang }), mobile: sc.mobile, warn: [] };
  try {
    const hash = sc.hashFn ? sc.hashFn(env) : sc.hash;
    await load(page, env.file, hash);
    if (sc.pre) await sc.pre(page, c);
    if (sc.expect) {
      try { await page.waitForSelector(sc.expect, { state: 'attached', timeout: 4000 }); } catch (e) { errs.push('MISSING ' + sc.expect); }
    }
    if (sc.verify) { const v = await sc.verify(page, c); if (v) errs.push('VERIFY ' + v); }
    if (sc.scrollTo && !full) await page.evaluate(sel => { const e = document.querySelector(sel); if (e) window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + window.scrollY - 84)); }, sc.scrollTo);
  } catch (e) { errs.push('PRE ' + e.message.split('\n')[0]); }
  if (sc.settle !== 0) await page.waitForTimeout(sc.settle == null ? 500 : sc.settle);
  try { await page.screenshot({ path: out, fullPage: full }); } catch (e) { errs.push('SHOT ' + e.message.split('\n')[0]); }
  console.log(out, errs.length ? errs.join(' | ') : (c.warn.length ? 'ok (warn: ' + c.warn.join('; ') + ')' : 'ok'));
  await ctx.close();
  return errs.length ? 'err' : 'ok';
}

async function runTabsfit(browser, env) {
  let bad = 0;
  for (const w of TABS_W) {
    const mobile = w < 700;
    const { ctx, page, errs } = await newPage(browser, w, 800, mobile, 'la');
    const out = `${env.outPrefix}-tabsfit-${w}.png`;
    let r = null;
    try {
      await load(page, env.file, '#lacina');
      r = await page.evaluate(() => {
        const H = document.documentElement, tabs = document.querySelector('.top .tabs');
        // box = union of the element and its visible children (a flex item squeezed to 0 px can still paint an overflowing logo)
        const box = sel => { const el = document.querySelector(sel); if (!el) return null; const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('[hidden]')) return null;
          let u = null; [el].concat(Array.from(el.children)).forEach(e => { const b = e.getBoundingClientRect(), c2 = getComputedStyle(e);
            if (b.width < 1 || b.height < 1 || c2.display === 'none' || c2.visibility === 'hidden') return;
            u = u ? { l: Math.min(u.l, b.left), r: Math.max(u.r, b.right), t: Math.min(u.t, b.top), b: Math.max(u.b, b.bottom) } : { l: b.left, r: b.right, t: b.top, b: b.bottom }; });
          return u; };
        const bx = { brand: box('.top .brand'), lsw: box('.top .lsw'), tabs: box('.top .tabs') };
        const ov = [];
        const ks = Object.keys(bx);
        for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) {
          const a = bx[ks[i]], b = bx[ks[j]];
          if (a && b && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 0.5 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 0.5) ov.push(ks[i] + '/' + ks[j]);
        }
        return { cls: H.className, fit: tabs ? tabs.getAttribute('data-fit') : null, pageOv: H.scrollWidth > window.innerWidth, tabsOv: tabs ? tabs.scrollWidth > tabs.clientWidth + 1 : null,
          vis: ks.filter(k => bx[k]).join('+'), ov };
      });
      await page.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: 150 }, animations: 'disabled' });
    } catch (e) { errs.push('PRE ' + e.message.split('\n')[0]); }
    const lay = r ? `class="${r.cls}" data-fit=${r.fit} pageOverflow=${r.pageOv ? 'YES' : 'no'} tabsOverflow=${r.tabsOv ? 'yes' : 'no'} visible=${r.vis} overlap=${r.ov.length ? r.ov.join(',') : 'none'}` : '';
    const layoutBad = r && (r.pageOv || r.ov.length);
    if (errs.length || layoutBad) bad++;
    console.log(`  w=${String(w).padStart(4)} ${lay} -> ${out}${errs.length ? ' ' + errs.join(' | ') : ''}${layoutBad ? '  LAYOUT-PROBLEM' : ''}`);
    await ctx.close();
  }
  console.log(`${env.outPrefix}-tabsfit-*.png`, bad ? bad + ' width(s) with errors or layout problems' : 'ok');
  return bad ? 'err' : 'ok';
}

(async () => {
  const [, , html, outPrefix, sceneList, fullArg] = process.argv;
  if (!html || !outPrefix || !sceneList) {
    console.error('usage: node tools/shot2.js <html> <outPrefix> <scene,scene,...|all|mock|base> [full]\nscenes: ' + Object.keys(SCENES).join(' '));
    process.exit(2);
  }
  const env = loadEnv(html);
  env.outPrefix = outPrefix;
  fs.mkdirSync(path.dirname(path.resolve(outPrefix + '-x')), { recursive: true });
  let names;
  if (sceneList === 'all') names = Object.keys(SCENES);
  else if (sceneList === 'mock') names = Object.keys(SCENES).filter(n => SCENES[n].needs);
  else if (sceneList === 'base') names = Object.keys(SCENES).filter(n => !SCENES[n].needs);
  else names = sceneList.split(',').map(s => s.trim()).filter(Boolean);
  const browser = await chromium.launch();
  let n = 0, bad = 0, skip = 0;
  for (const name of names) {
    const base = name.replace(/@full$/, '');
    const full = /@full$/.test(name) || fullArg === 'full';
    const sc = SCENES[base];
    n++;
    if (!sc) { console.log(name, 'ERROR unknown scene'); bad++; continue; }
    const r = sc.special === 'tabsfit' ? await runTabsfit(browser, env) : await runScene(browser, env, base, full);
    if (r === 'err') bad++; else if (r === 'skip') skip++;
  }
  await browser.close();
  console.log(`${n} scenes, ${bad} with errors${skip ? ', ' + skip + ' skipped (no mock data)' : ''}`);
  process.exit(bad ? 1 : 0);
})();
