// Screenshot helper: node shot.js <html> <outPrefix> <scene,scene,...>
// Scenes are defined below; each can run actions after load.
const { chromium } = require('playwright');
const path = require('path');

const SCENES = {
  // name: {hash, w, h, lang, full, pre(page)}
  'notes-m': { hash: '#notatki', w: 390, h: 844 },
  'notes-d': { hash: '#notatki', w: 1440, h: 900 },
  'lacina-m': { hash: '#lacina', w: 390, h: 844 },
  'lacina-d': { hash: '#lacina', w: 1440, h: 900 },
  'bazum-m': { hash: '#bazum-pok', w: 390, h: 844 },
  'bazum-d': { hash: '#bazum-pok', w: 1440, h: 900 },
  'bazummp-m': { hash: '#bazum-mp', w: 390, h: 844 },
  'bazummp-d': { hash: '#bazum-mp', w: 1440, h: 900 },
  'lang-m': { hash: '#lacina', w: 390, h: 844, lang: null },
  'lang-d': { hash: '#lacina', w: 1440, h: 900, lang: null },
  'list-m': { hash: '#lacina', w: 390, h: 844, pre: async p => { await p.click('[data-act=list]'); } },
  'list-d': { hash: '#lacina', w: 1440, h: 900, pre: async p => { await p.click('[data-act=list]'); } },
  'card-m': { hash: '#lacina', w: 390, h: 844, pre: async p => { await p.click('[data-act=start]'); await p.waitForTimeout(1900); } },
  'card-d': { hash: '#lacina', w: 1440, h: 900, pre: async p => { await p.click('[data-act=start]'); await p.waitForTimeout(1900); } },
  'cardback-m': { hash: '#lacina', w: 390, h: 844, pre: async p => { await p.click('[data-act=start]'); await p.waitForTimeout(1900); await p.click('[data-act=flip]'); await p.waitForTimeout(900); } },
  'intro-m': { hash: '#lacina', w: 390, h: 844, pre: async p => { await p.click('[data-act=start]'); await p.waitForTimeout(500); } },
  'type-m': { hash: '#lacina', w: 390, h: 844, pre: async p => { await p.click('[data-act=opt][data-v=wpisz]'); await p.click('[data-act=start]'); await p.waitForTimeout(1900); } },
  'typebad-m': { hash: '#lacina', w: 390, h: 844, pre: async p => { await p.click('[data-act=opt][data-v=wpisz]'); await p.click('[data-act=start]'); await p.waitForTimeout(1900); await p.fill('#tin', 'tunica mucoza'); await p.click('[data-act=check]'); await p.waitForTimeout(600); } },
  'typebad-d': { hash: '#lacina', w: 1440, h: 900, pre: async p => { await p.click('[data-act=opt][data-v=wpisz]'); await p.click('[data-act=start]'); await p.waitForTimeout(1900); await p.fill('#tin', 'tunica mucoza'); await p.click('[data-act=check]'); await p.waitForTimeout(600); } },
  'mc-m': { hash: '#lacina', w: 390, h: 844, pre: async p => { await p.click('[data-act=opt][data-v=naucz]'); await p.click('[data-act=start]'); await p.waitForTimeout(1900); } },
  'mcbad-m': { hash: '#lacina', w: 390, h: 844, pre: async p => { await p.click('[data-act=opt][data-v=naucz]'); await p.click('[data-act=start]'); await p.waitForTimeout(1900); await p.click('[data-act=mcdk]'); await p.waitForTimeout(500); } },
};

(async () => {
  const [, , html, outPrefix, sceneList, fullArg] = process.argv;
  const names = sceneList === 'all' ? Object.keys(SCENES) : sceneList.split(',');
  const browser = await chromium.launch();
  for (const name of names) {
    const base = name.replace(/@full$/, '');
    const full = /@full$/.test(name) || fullArg === 'full';
    const sc = SCENES[base];
    if (!sc) { console.error('no scene', name); continue; }
    const ctx = await browser.newContext({ viewport: { width: sc.w, height: sc.h }, deviceScaleFactor: 1, hasTouch: sc.w < 700, isMobile: sc.w < 700 });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
    const lang = sc.lang === undefined ? 'la' : sc.lang;
    await page.addInitScript(l => { try { if (l) localStorage.setItem('naczyniarum:lang', l); } catch (e) {} }, lang);
    await page.goto('file://' + path.resolve(html) + (sc.hash || ''));
    await page.waitForTimeout(1400);
    if (sc.pre) { try { await sc.pre(page); } catch (e) { errs.push('PRE ' + e.message.split('\n')[0]); } }
    await page.waitForTimeout(500);
    const out = `${outPrefix}-${base}${full ? '-full' : ''}.png`;
    await page.screenshot({ path: out, fullPage: full });
    console.log(out, errs.length ? errs.join(' | ') : 'ok');
    await ctx.close();
  }
  await browser.close();
})();
