const fs = require('fs');
const JSZip = require('C:/Users/albert.montes/AppData/Local/Temp/pdfx/node_modules/jszip');
const SRC = 'C:/Users/albert.montes/Downloads/Documentacio_Vampirol_dark_Albert_Montes.docx';
const OUT = 'C:/Users/albert.montes/Downloads/Documentacio_Vampirol_dark_Albert_Montes_v2.docx';

const DEF_RPR = '<w:rPr><w:sz w:val="17"/><w:szCs w:val="17"/><w:lang w:val="ca-ES"/></w:rPr>';
const hl = rpr => rpr.replace('<w:lang', '<w:highlight w:val="yellow"/><w:lang');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const run = (rpr, text) => `<w:r>${hl(rpr)}<w:t xml:space="preserve">${esc(text)}</w:t></w:r>`;
const textOf = x => (x.match(/<w:t(?: [^>]*)?>[^<]*<\/w:t>/g) || []).map(t => t.replace(/<[^>]+>/g, '')).join('');
const firstRpr = x => { const m = x.match(/<w:r(?: [^>]*)?><w:rPr>[\s\S]*?<\/w:rPr>/); return m ? m[0].slice(m[0].indexOf('<w:rPr>')) : null; };

function setCell(tc, text, fallbackRpr) {
  const ps = tc.indexOf('<w:p ');
  const pe = tc.indexOf('</w:p>') + 6;
  const para = tc.slice(ps, pe);
  const head = para.slice(0, para.indexOf('</w:pPr>') + 8);
  const rpr = firstRpr(para) || fallbackRpr || DEF_RPR;
  return tc.slice(0, ps) + head + run(rpr, text) + '</w:p>' + tc.slice(pe);
}

const rows = {
  'F0.1': ['09/10 - 11/10', '0'],
  'F0.2': ['29/10 - 01/11', '0'],
  'T1': ['15/11 - 16/11', '2'],
  'T2': ['15/11 - 17/11', '3'],
  'T3': ['16/11 - 17/11', '3'],
  'T4': ['17/11 - 18/11', '2'],
  'T5': ['17/11 - 18/11', '2'],
  'T6': ['02/12 - 03/12', '2'],
  'T7': ['03/12 - 04/12', '3', 'Completada', 'Interfície feta; captures a l\'apartat 9.5'],
  'T8': ['02/12 - 03/12', '1'],
  'T9': ['03/12', '1'],
  'T10': ['03/12 - 04/12', '2'],
  'T11': ['03/12 - 04/12', '3'],
  'T12': ['03/12 - 04/12', '3'],
  'T13': ['03/12 - 04/12', '8'],
  'T14': ['—', '0', null, 'Només hi ha els models; reprogramada del 05/12 al 07/12'],
  'T15': ['04/12', '2'],
  'T16': ['04/12', '4'],
  'T17': ['04/12 (simulació)', '1'],
  'T18': ['04/12 - en curs', '1'],
  'T19': ['—', '0', null, 'Reprogramada: 05/12 - 06/12'],
  'T20': ['—', '0', null, 'Reprogramada: 06/12 - 08/12'],
  'T21': ['—', '0', null, 'Reprogramada: 08/12 - 09/12'],
  'T22': ['30/11 - 04/12', '3', 'Completada', 'Lliurada el 04/12'],
  'T23 a T25': ['—', '—'],
};

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(SRC));
  let x = await zip.file('word/document.xml').async('string');

  // Table
  const ti = x.indexOf('T23 a T25');
  const ts = x.lastIndexOf('<w:tbl>', ti);
  const te = x.indexOf('</w:tbl>', ti) + 8;
  let tbl = x.slice(ts, te);
  let changed = 0;
  tbl = tbl.replace(/<w:tr [\s\S]*?<\/w:tr>/g, tr => {
    const tcs = tr.match(/<w:tc>[\s\S]*?<\/w:tc>/g);
    if (!tcs || tcs.length !== 8) return tr;
    const code = textOf(tcs[0]).trim();
    const d = rows[code];
    if (!d) return tr;
    const fb = firstRpr(tcs[1]) ? firstRpr(tcs[1]).replace('<w:b/><w:bCs/>', '') : DEF_RPR;
    const n = tcs.slice();
    n[3] = setCell(tcs[3], d[0], fb);
    n[5] = setCell(tcs[5], d[1], fb);
    if (d[2]) n[6] = setCell(tcs[6], d[2], fb);
    if (d[3]) n[7] = setCell(tcs[7], d[3], fb);
    changed++;
    let out = tr;
    tcs.forEach((c, i) => { if (c !== n[i]) out = out.replace(c, () => n[i]); });
    return out;
  });
  x = x.slice(0, ts) + tbl + x.slice(te);
  console.log('rows changed', changed);

  // Paragraph helpers
  const paraRe = /<w:p [\s\S]*?<\/w:p>|<w:p>[\s\S]*?<\/w:p>/g;
  function editPara(startsWith, fn) {
    let hit = 0;
    x = x.replace(paraRe, p => {
      if (!textOf(p).startsWith(startsWith)) return p;
      hit++;
      return fn(p);
    });
    console.log('para', startsWith.slice(0, 25), hit);
  }
  const note = 'Les dates i les hores reals són aproximades: el treball s\'ha concentrat en els dos o tres dies previs a cada lliurament. A 04/12 s\'han invertit unes 46 hores; les unes 18 hores previstes que queden (T14, T19 a T21 i T23 a T25) porten el total a unes 64 hores, dins de les 57-68 hores disponibles.';
  editPara('Afegeix a la taula anterior', p => {
    const head = p.slice(0, p.indexOf('</w:pPr>') + 8);
    const rpr = firstRpr(p) || '<w:rPr><w:lang w:val="ca-ES"/></w:rPr>';
    return head + run(rpr, note) + '</w:p>';
  });
  editPara('Segons el seu organigrama', p => {
    const rpr = (p.match(/<w:r(?: [^>]*)?><w:rPr>[\s\S]*?<\/w:rPr>(?=<w:t[^>]*>[^<]*<\/w:t><\/w:r><\/w:p>$)/) || [])[0];
    const base = rpr ? rpr.slice(rpr.indexOf('<w:rPr>')) : (firstRpr(p) || '<w:rPr><w:lang w:val="ca-ES"/></w:rPr>');
    return p.replace(/<\/w:p>$/, run(base, ' El tutor/responsable a l\'empresa és Costel Adi Huzum i el referent del squad és Alejandro Cano Fiteni.') + '</w:p>');
  });

  zip.file('word/document.xml', x);
  const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  fs.writeFileSync(OUT, buf);
  console.log('written', buf.length);
})();
