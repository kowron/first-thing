// Porównanie sprawdzania odpowiedzi: Ciałko (template.html) a nowa Łacina (lacina.js) na wszystkich nazwach z danych Ciałka.
const fs = require('fs');
const R = '/home/user/first-thing/';
const tpl = fs.readFileSync(R + 'serduszkarum/tools/template.html', 'utf8').split('\n');
const linia = s => tpl.find(l => l.startsWith(s));
const od = tpl.findIndex(l => l.startsWith('function judge(c,v)')), po = tpl.findIndex(l => l.startsWith('function check()'));
const stare = new Function(`var ENS='FIPAT';${linia('function fold(')}\n${linia('function variants(')}\n${linia('function nlat(')}\n${linia('function npl(')}\n${linia('function targetOf(')}\n${tpl.slice(od, po).join('\n')}\nreturn judge;`)();
const js = fs.readFileSync('/tmp/claude-0/s/560123589124/scratchpad/nerw/strona_final/src/lacina.js', 'utf8');
const nowe = new Function(js.slice(js.indexOf('  const bezZnakow'), js.indexOf('  /* Pokazanie różnic')) + 'return sprawdzNazwe;')();
let prob = 0, rozne = [];
for (const d of ['brzuszek', 'serduszkarum'])
  for (const w of JSON.parse(fs.readFileSync(R + d + '/data/lacina.json', 'utf8')).worlds)
    for (const s of w.sections) for (const it of s.items) for (const dir of ['pl', 'la']) {
      const t = dir === 'pl' ? it.la : it.pl, inne = (dir === 'pl' ? it.sla : it.spl) || [];
      const proby = [t, t.toUpperCase(), ' ' + t + '. ', t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l'),
        t.replace(/\(.*?\)/g, ''), t.replace(/[()]/g, ''), t.replace(/^musculus/, 'm.'), t.replace(/^mięsień/, 'm.'), t.slice(1), t + 'x',
        ...inne, ...inne.map(x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '')), ''];
      for (const v of proby) {
        prob++;
        const a = stare({ it, dir }, v).ok, b = nowe(it, dir, v).ok;
        if (a !== b) rozne.push([dir, t, v, a, b]);
      }
    }
console.log('prób:', prob, 'różnych:', rozne.length, rozne.slice(0, 5));
