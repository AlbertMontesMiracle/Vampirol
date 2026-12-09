const fs = require('fs');
const path = require('path');
const dir = 'C:\\Users\\albert.montes\\Documents\\Code\\GitHub\\Vampirol\\docs\\entregues\\Entrega_3\\diagrames';
(async () => {
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.puml'))) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    try {
      const r = await fetch('https://kroki.io/plantuml/png', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: src });
      if (!r.ok) { console.log(f, 'HTTP', r.status, (await r.text()).slice(0, 300)); continue; }
      const buf = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync(path.join(dir, f.replace('.puml', '.png')), buf);
      console.log(f, 'OK', buf.length);
    } catch (e) { console.log(f, 'ERR', e.message); }
  }
})();
