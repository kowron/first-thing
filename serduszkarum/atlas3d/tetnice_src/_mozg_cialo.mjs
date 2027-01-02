// rozpakowuje paczki ciała (mozg, podstawa) do cache/mozg_cialo_<paczka>.bin + .json – siatki dokładnie takie, jakie widzi użytkownik
import fs from 'fs'; const T='/tmp/claude-0/s/560123589124/scratchpad/t3d/'
const { rozpakuj } = await import(T+'cialo/dekoder.js')
for (const p of ['mozg','podstawa','miesnie-glowa']) { const d = await rozpakuj(JSON.parse(fs.readFileSync(T+'cialo/wyjscie/'+p+'.json')))
 fs.writeFileSync(T+'cache/mozg_cialo_'+p+'.json', JSON.stringify({n:d.n,m:d.idx.length,o:d.obiekty}))
 fs.writeFileSync(T+'cache/mozg_cialo_'+p+'.bin', Buffer.concat([Buffer.from(d.poz.buffer,d.poz.byteOffset,d.poz.byteLength), Buffer.from(d.idx.buffer,d.idx.byteOffset,d.idx.byteLength)])); console.log(p,d.n,d.idx.length,d.idx.constructor.name) }
