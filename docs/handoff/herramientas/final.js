const fs = require('fs');
const JSZip = require('C:/Users/albert.montes/AppData/Local/Temp/pdfx/node_modules/jszip');
const FILE = 'C:/Users/albert.montes/Documents/Code/GitHub/Vampirol/docs/entregues/Entrega_4/Documentacio_Vampirol_dark_Albert_Montes.docx';
const BASE = 'C:/Users/albert.montes/AppData/Local/Temp/pdfx/base_entrega4.docx';

// ---------- helpers ----------
const HL = '<w:highlight w:val="yellow"/>';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const textOf = x => unesc((x.match(/<w:t(?: [^>]*)?>[^<]*<\/w:t>/g) || []).map(t => t.replace(/<[^>]+>/g, '')).join(''));
const isTOC = p => /<w:pStyle w:val="TDC/.test(p);
const stripIds = x => x.replace(/ w14:paraId="[^"]*"/g, '').replace(/ w14:textId="[^"]*"/g, '');

function addHL(rpr) {
  if (!rpr) rpr = '<w:rPr></w:rPr>';
  if (rpr.includes('<w:highlight')) return rpr;
  const m = rpr.match(/<w:(u|effect|bdr|shd|fitText|vertAlign|rtl|cs|em|lang|eastAsianLayout|specVanish|oMath)[ \/>]/);
  if (m) return rpr.slice(0, m.index) + HL + rpr.slice(m.index);
  return rpr.replace('</w:rPr>', HL + '</w:rPr>');
}
const setBold = (rpr, on) => {
  rpr = rpr || '<w:rPr></w:rPr>';
  rpr = rpr.replace(/<w:b\/>|<w:bCs\/>/g, '');
  if (on) rpr = rpr.replace('<w:rPr>', '<w:rPr><w:b/><w:bCs/>');
  return rpr;
};
const mkRun = (rpr, text) => `<w:r>${addHL(rpr)}<w:t xml:space="preserve">${esc(text)}</w:t></w:r>`;
const mkPlain = (rpr, text) => `<w:r>${rpr || ''}<w:t xml:space="preserve">${esc(text)}</w:t></w:r>`;
const firstRpr = x => { const m = x.match(/<w:r(?: [^>]*)?>(<w:rPr>[\s\S]*?<\/w:rPr>)/); return m ? m[1] : null; };

// highlight every run in an XML fragment, keep text
function highlightRuns(xml) {
  return xml.replace(/<w:r(?: [^>]*)?>(<w:rPr>[\s\S]*?<\/w:rPr>)?/g, (full, rpr) => {
    const open = full.slice(0, full.indexOf('>') + 1);
    return open + addHL(rpr);
  });
}
function replaceInPara(p, find, repl) {
  const re = /<w:r(?: [^>]*)?>(<w:rPr>[\s\S]*?<\/w:rPr>)?<w:t(?: [^>]*)?>([^<]*)<\/w:t><\/w:r>/g;
  let done = false;
  const out = p.replace(re, (full, rpr, t) => {
    if (done) return full;
    const dt = unesc(t); const i = dt.indexOf(find);
    if (i < 0) return full;
    done = true;
    const before = dt.slice(0, i), after = dt.slice(i + find.length);
    return (before ? mkPlain(rpr, before) : '') + mkRun(rpr, repl) + (after ? mkPlain(rpr, after) : '');
  });
  return done ? out : null;
}
// rebuild a paragraph with highlighted segments [{t,b}] keeping pPr and first-run formatting
function rebuildPara(p, segs) {
  if (typeof segs === 'string') segs = [{ t: segs }];
  const pe = p.indexOf('</w:pPr>');
  const head = pe >= 0 ? p.slice(0, pe + 8) : p.match(/^<w:p[^>]*>/)[0];
  const base = firstRpr(p) || '<w:rPr></w:rPr>';
  const runs = segs.map(s => {
    let rpr = base;
    if (s.b === true) rpr = setBold(base, true); else if (s.b === false) rpr = setBold(base, false);
    return mkRun(rpr, s.t);
  }).join('');
  return head + runs + '</w:p>';
}
function setCell(tc, text) {
  const ps = tc.indexOf('<w:p ') >= 0 ? tc.indexOf('<w:p ') : tc.indexOf('<w:p>');
  const pe = tc.indexOf('</w:p>') + 6;
  const para = tc.slice(ps, pe);
  const hpe = para.indexOf('</w:pPr>');
  const head = hpe >= 0 ? para.slice(0, hpe + 8) : para.match(/^<w:p[^>]*>/)[0];
  const rpr = firstRpr(para) || '<w:rPr><w:sz w:val="17"/><w:szCs w:val="17"/><w:lang w:val="ca-ES"/></w:rPr>';
  return tc.slice(0, ps) + head + mkRun(rpr, text) + '</w:p>' + tc.slice(pe);
}
const cellsOf = tr => tr.match(/<w:tc>[\s\S]*?<\/w:tc>/g) || [];
const rowsOf = tbl => tbl.match(/<w:tr(?: [^>]*)?>[\s\S]*?<\/w:tr>/g) || [];
function mapRow(tr, fn) { // fn(cells)->cells
  const cs = cellsOf(tr); const n = fn(cs.slice());
  let out = tr; cs.forEach((c, i) => { if (c !== n[i]) out = out.replace(c, () => n[i]); });
  return out;
}

// paragraph builders (all new content highlighted)
const segsOf = text => { // **bold** markup
  const parts = text.split(/(\*\*[^*]+\*\*)/).filter(Boolean);
  return parts.map(s => s.startsWith('**') ? { t: s.slice(2, -2), b: true } : { t: s });
};
const runsFrom = (text, baseRpr) => segsOf(text).map(s => mkRun(s.b ? setBold(baseRpr, true) : baseRpr, s.t)).join('');
const BODY = text => `<w:p><w:pPr><w:spacing w:after="120" w:line="360" w:lineRule="auto"/><w:jc w:val="both"/></w:pPr>${runsFrom(text, '<w:rPr></w:rPr>')}</w:p>`;
const BUL = text => `<w:p><w:pPr><w:numPr><w:ilvl w:val="0"/><w:numId w:val="17"/></w:numPr><w:spacing w:after="60" w:line="320" w:lineRule="auto"/><w:jc w:val="both"/></w:pPr>${runsFrom(text, '<w:rPr></w:rPr>')}</w:p>`;
const H = (lvl, text, pb) => `<w:p><w:pPr><w:pStyle w:val="Ttulo${lvl}"/>${pb ? '<w:pageBreakBefore/>' : ''}</w:pPr>${mkRun('<w:rPr></w:rPr>', text)}</w:p>`;
const CODE = text => `<w:p><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr>${mkRun('<w:rPr><w:rFonts w:ascii="Courier New" w:hAnsi="Courier New" w:cs="Courier New"/><w:sz w:val="17"/><w:szCs w:val="17"/></w:rPr>', text)}</w:p>`;
const GAP = () => `<w:p><w:pPr><w:spacing w:after="60"/></w:pPr></w:p>`;
const NOTE = text => `<w:p><w:pPr><w:spacing w:after="120" w:line="360" w:lineRule="auto"/><w:jc w:val="both"/></w:pPr>${mkRun('<w:rPr><w:b/><w:bCs/></w:rPr>', text)}</w:p>`;
const FIGPH = (text, cap) => `<w:p><w:pPr><w:jc w:val="center"/></w:pPr>${mkRun('<w:rPr><w:i/><w:iCs/></w:rPr>', '[Inserir captura: ' + text + ']')}</w:p><w:p><w:pPr><w:jc w:val="center"/></w:pPr>${mkRun('<w:rPr><w:color w:val="C4BC96"/><w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr>', cap)}</w:p>`;

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(BASE));
  let x = await zip.file('word/document.xml').async('string');
  const log = [];
  const paraRe = /<w:p[ >][\s\S]*?<\/w:p>/g;

  function editPara(startsWith, fn, label) {
    let hit = 0;
    x = x.replace(paraRe, p => {
      if (hit || isTOC(p) || !textOf(p).startsWith(startsWith)) return p;
      const r = fn(p); if (r === null || r === undefined) return p;
      hit++; return r;
    });
    log.push((hit ? 'OK   ' : 'FAIL ') + (label || startsWith.slice(0, 50)));
    return hit;
  }
  function insertAfterPara(startsWith, xml, label) {
    let hit = 0;
    x = x.replace(paraRe, p => {
      if (hit || isTOC(p) || !textOf(p).startsWith(startsWith)) return p;
      hit++; return p + xml;
    });
    log.push((hit ? 'OK   ' : 'FAIL ') + 'insert after ' + (label || startsWith.slice(0, 40)));
  }
  function editTable(key, fn, label) {
    let hit = 0;
    x = x.replace(/<w:tbl>[\s\S]*?<\/w:tbl>/g, t => {
      if (hit || !textOf(t).includes(key)) return t;
      hit++; return fn(t);
    });
    log.push((hit ? 'OK   ' : 'FAIL ') + 'table ' + (label || key.slice(0, 40)));
  }
  function editRow(tbl, firstCell, fn, exact = true) {
    let hit = 0;
    const out = tbl.replace(/<w:tr(?: [^>]*)?>[\s\S]*?<\/w:tr>/g, tr => {
      const cs = cellsOf(tr); if (!cs.length) return tr;
      const k = textOf(cs[0]).trim();
      if (hit || !(exact ? k === firstCell : k.startsWith(firstCell))) return tr;
      hit++; return mapRow(tr, fn);
    });
    log.push((hit ? 'OK   ' : 'FAIL ') + '  row ' + firstCell.slice(0, 40));
    return out;
  }
  const hlCell = c => highlightRuns(c);
  const emptyHl = (c, t) => setCell(c, t);

  // ===== 0. Portada =====
  editTable('Títol del Document:', t => {
    t = editRow(t, 'Títol del Document:', c => { c[1] = setCell(c[1], 'Documentació Final del Projecte (Punts 1 a 16 del Guió Oficial)'); return c; });
    t = editRow(t, 'Data de Lliurament:', c => { c[1] = setCell(c[1], '10 de Decembre de 2026'); return c; });
    return t;
  }, 'portada');

  // ===== 3.4 duplicat =====
  editPara('Segons el seu organigrama', p => rebuildPara(p, "Segons el seu organigrama corporatiu (TravelgateX, 2026, document intern), l'empresa compta amb 104 persones repartides en sis nivells jeràrquics i cinc àrees: Tecnologia/IT, Comercial, Expansió, Financera i Persones, i Producte i Tecnologia (CTPO). L'alumne treballa a l'àrea de Producte i Tecnologia, dins de la línia d'Enginyeria. L'alumne s'integra en un squad d'integracions format per un Squad Integration Manager i cinc enginyers d'integració i de programari de diferents nivells d'experiència. Les seves tasques a l'FCT són les assignades pel squad. El tutor/responsable a l'empresa és Costel Adi Huzum i el referent del squad és Alejandro Cano Fiteni."), '3.4 paràgraf duplicat');

  // ===== 5.1 hores =====
  editPara("El desenvolupament del projecte s'executa en paral·lel", p => highlightRuns(p), '5.1 hores (marcat)');

  // ===== 7.x coherència amb el que s'ha fet =====
  editPara('Django (v5.x)', p => replaceInPara(p, '(v5.x)', '(v6.1)'), '7.2 versió Django');
  editPara('python-dotenv', p => rebuildPara(p, [{ t: 'python-dotenv (no utilitzada):', b: true }, { t: " s'havia previst per carregar les variables d'entorn des d'un fitxer .env. Finalment, a producció les variables es llegeixen del fitxer /etc/vampirol/vampirol.env amb un petit carregador a config/wsgi.py, sense dependències addicionals, perquè Apache no passa variables d'entorn al procés Python.", b: false }]), '7.3 python-dotenv');
  editPara('OpenSSL / Certbot', p => rebuildPara(p, [{ t: 'OpenSSL (HTTPS):', b: true }, { t: " Generació d'un certificat digital autofirmat per a vampirol.local, de manera que tot el trànsit entre el client i el servidor viatja xifrat. Certbot i Let's Encrypt s'utilitzarien amb un domini públic, però no són aplicables a un domini .local.", b: false }]), '7.4 OpenSSL');

  // ===== 9.4 infraestructura =====
  editTable('Adreça IP (exemple)', t => {
    t = editRow(t, 'Adreça IP (exemple)', c => { c[0] = setCell(c[0], 'Adreça IP'); return c; });
    t = editRow(t, 'Programari', c => { c[1] = setCell(c[1], 'Apache 2.4.58 amb mod_wsgi, Python 3.12.3, Django 6.1.4'); c[2] = setCell(c[2], 'MariaDB 10.11.14'); return c; });
    t = editRow(t, 'Serveis i ports', c => { c[2] = setCell(c[2], 'MariaDB (3306), escoltant només a 192.168.56.102'); return c; });
    t = editRow(t, 'Seguretat', c => { c[1] = setCell(c[1], "Certificat TLS autofirmat; DEBUG desactivat; clau secreta per variable d'entorn"); return c; });
    // fila nova clonada de "Adreça IP"
    t = t.replace(/<w:tr(?: [^>]*)?>[\s\S]*?<\/w:tr>/g, tr => {
      const cs = cellsOf(tr); if (!cs.length || textOf(cs[0]).trim() !== 'Adreça IP') return tr;
      const clone = stripIds(mapRow(tr, c => { c[0] = setCell(c[0], 'Sistema operatiu i recursos'); c[1] = setCell(c[1], 'Ubuntu Server 24.04 LTS; 4 GB de RAM, 2 CPU, 30 GB de disc'); c[2] = setCell(c[2], 'Ubuntu Server 24.04 LTS; 4 GB de RAM, 2 CPU, 30 GB de disc'); return c; }));
      return tr + clone;
    });
    return t;
  }, '9.4 taula 18');
  editPara("L'aplicació es configura amb variables d'entorn", p => rebuildPara(p, "L'aplicació es configura amb variables d'entorn (clau secreta, mode de depuració, hosts permesos, orígens de confiança CSRF i dades de connexió a la base de dades), de manera que no hi ha cap credencial al codi font. El disseny es va desplegar a les dues màquines virtuals els dies 8 i 9 de desembre de 2026, tal com es descriu a continuació."), '9.4 paràgraf');
  insertAfterPara("L'aplicació es configura amb variables d'entorn",
    H(3, 'Desplegament realitzat (8 i 9 de desembre de 2026)') +
    BODY("El desplegament es va fer seguint el disseny anterior:") +
    BUL("**Xarxa:** xarxa només d'amfitrió de VirtualBox (192.168.56.0/24, sense DHCP) amb adreces fixes configurades amb netplan. Cada màquina té a més un adaptador NAT, utilitzat només per descarregar paquets.") +
    BUL("**VM2 (base de dades):** MariaDB 10.11.14 escoltant només a 192.168.56.102. Base de dades vampirol_db amb codificació utf8mb4 i un usuari dedicat que només es pot connectar des de 192.168.56.101.") +
    BUL("**VM1 (web):** Apache 2.4.58 amb mod_wsgi, Python 3.12.3 en un entorn virtual i el codi clonat del repositori de GitHub.") +
    BUL("**Configuració:** les variables d'entorn (clau secreta, DEBUG=0, hosts permesos, orígens CSRF i connexió a la base de dades) es llegeixen d'un fitxer fora del repositori, amb permisos 640 per a root i el grup www-data.") +
    BUL("**HTTPS:** certificat autofirmat generat amb OpenSSL per a vampirol.local (Let's Encrypt no és aplicable a un domini .local). El port 80 redirigeix al 443.") +
    BUL("**Tallafoc (UFW):** la VM1 permet els ports 22, 80 i 443; la VM2 permet el 22 i el 3306 només des de la VM1.") +
    BUL("**Nom de domini:** vampirol.local, resolt amb una entrada al fitxer hosts de l'amfitrió.") +
    BODY("Les proves de l'entorn de preproducció i els seus resultats són a l'apartat 10.6, els passos complets de configuració a l'annex 16.2 i les captures a l'annex 16.4."), '9.4');

  // ===== 10.1 =====
  editTable('Comprovar el funcionament a les màquines virtuals', t => editRow(t, 'De preproducció', c => { c[2] = setCell(c[2], 'Executades a les màquines virtuals (apartat 10.6)'); return c; }), '10.1 taula 19');
  editPara('Resultat global a 04/12/2026', p => { const q = stripIds(p); return p + rebuildPara(q, "Entorn de preproducció: VM1 (Apache) amb MariaDB 10.11.14 a la VM2, Ubuntu Server 24.04, Python 3.12.3 i Django 6.1.4.") + rebuildPara(q, "Resultat a l'entorn de preproducció el 09/12/2026: 32 proves executades, 32 correctes (64,7 s)."); }, '10.1 entorn preproducció');

  // ===== 10.6 =====
  editPara("Un cop desplegada l'aplicació", p => rebuildPara(p, "L'aplicació es va desplegar a les dues màquines virtuals els dies 8 i 9 de desembre de 2026 i s'hi van repetir les proves en un entorn que simula la producció. Les captures de cada prova són a l'annex 16.4."), '10.6 text');
  editPara("Taula 22.", p => rebuildPara(p, "Taula 22. Proves a l'entorn de preproducció i resultat."), '10.6 títol taula 22');
  editTable("Accés a https://vampirol.local", t => {
    const set = (k, v, exact = false) => { t = editRow(t, k, c => { c[2] = setCell(c[2], v); return c; }, exact); };
    set("Accés a https://vampirol.local", "Correcta (certificat autofirmat; l'avís del navegador és esperat)");
    set("HTTP redirigeix a HTTPS", "Correcta (resposta 301 cap a https://vampirol.local/)");
    set("La VM1 es connecta", "Correcta (usuari vampirol des de 192.168.56.101)");
    set("Connexió a MariaDB des d'una IP no autoritzada", "Correcta (des de l'amfitrió 192.168.56.1 el port 3306 és descartat i el 22 respon)");
    set("Execució de les migracions", "Correcta (migracions aplicades i 32 proves en 64,7 s)");
    set("Recorregut complet", "[Completar: Correcta / Pendent]");
    set("Fitxers estàtics", "[Completar: Correcta / Pendent]");
    return t;
  }, '10.6 taula 22');
  insertAfterPara("Taula 22.", '', '(sense efecte)');

  // ===== 10.7 =====
  editPara("Es faran proves amb dos o tres jugadors", p => rebuildPara(p, "[Completar després de fer les proves: es van fer proves amb N jugadors de la taula entre el 09/12 i el 10/12/2026, que van recórrer les tasques principals i van valorar l'experiència. La Taula 24 recull els resultats reals. Si finalment no es fan, substituir aquest apartat per la declaració explícita que només s'ha fet la simulació de l'autor.]"), '10.7 text');
  editPara("Taula 24.", p => rebuildPara(p, "Taula 24. Resultats de les proves d'usabilitat amb jugadors."), '10.7 títol taula 24');
  editTable("Participant", t => {
    const ph = ['[Participant]', '[Tasca]', '[Temps]', '[Dificultats]', '[1-5]', '[Suggeriments]'];
    t = editRow(t, 'Pitter (Aren)', c => c.map((cell, i) => setCell(cell, ph[i])));
    t = editRow(t, 'Natalia (Aura)', c => c.map((cell, i) => setCell(cell, ph[i])));
    t = t.replace(/<w:tr(?: [^>]*)?>[\s\S]*?<\/w:tr>/g, tr => {
      const cs = cellsOf(tr); if (!cs.length || textOf(cs[0]).trim() !== '[Participant]') return tr;
      return tr; // les files ja són marcadors; no se'n clonen més
    });
    return t;
  }, '10.7 taula 24');
  insertAfterPara("Taula 24.", '', '(sense efecte)');

  // ===== 11 hores i costos (marcat) =====
  const hlPara = (sw) => editPara(sw, p => highlightRuns(p), '11 marcat: ' + sw.slice(0, 35));
  hlPara("Aquest apartat desglossa els recursos");
  hlPara("Recursos humans:");
  hlPara("Les 60 hores de la planificació inicial");
  hlPara("L'amortització del portàtil");
  hlPara("El cost total estimat del projecte");
  const hlRow = (tblKey, row, exact = true) => editTable(tblKey, t => editRow(t, row, c => c.map(hlCell), exact), '11 fila ' + row);
  hlRow('Planificació, seguiment, documentació', 'Total');
  hlRow('Subtotal personal', 'Subtotal personal');
  hlRow('Amortització del portàtil', 'Hores de personal');
  hlRow('Amortització del portàtil', 'Amortització del portàtil');
  hlRow('Amortització del portàtil', 'Electricitat i Internet');
  hlRow('Amortització del portàtil', 'Subtotal desenvolupament');
  editTable('Planificació, seguiment, documentació', t => t + NOTE("[Pendent de les hores definitives: la Taula 26 suma 57 h, les Taules 27 i 28 usen 60 h i la Taula 30 estima unes 64 h. Decidir una xifra única i recalcular les Taules 26, 27 i 28, l'amortització del portàtil, l'electricitat i el cost total; actualitzar també l'apartat 5.1 i la Taula 30.]"), '11 nota hores');

  // ===== 12 =====
  editPara("Aquest apartat compara el cronograma previst", p => rebuildPara(p, "Aquest apartat compara el cronograma previst, conservat com a línia base, amb el resultat real a 10 de desembre de 2026, i explica les desviacions detectades."), '12 intro');
  editPara("Taula 30.", p => rebuildPara(p, "Taula 30. Compliment de les tasques: previst i resultat real a 10/12/2026."), '12.2 títol');
  editTable('T23 a T25', t => {
    const E = (k, upd) => { t = editRow(t, k, c => upd(c)); };
    E('T9', c => { c[6] = setCell(c[6], 'Completada amb retard'); c[7] = setCell(c[7], "Disseny a l'apartat 9.4; desplegada el 08/12 - 09/12"); return c; });
    E('T14', c => { c[7] = setCell(c[7], "[Actualitzar si es fa] Només hi ha els models; queda fora de la versió final"); return c; });
    E('T15', c => { c[6] = hlCell(c[6]); return c; });
    E('T17', c => { c[3] = setCell(c[3], '04/12 (simulació); [jugadors: 09/12 - 10/12]'); c[5] = setCell(c[5], '1 + [ ]'); c[6] = setCell(c[6], '[Completada / Parcial]'); c[7] = setCell(c[7], "[Actualitzar amb les proves reals; vegeu l'apartat 10.7]"); return c; });
    E('T18', c => { c[3] = setCell(c[3], '04/12 - [data]'); c[5] = hlCell(c[5]); c[6] = hlCell(c[6]); return c; });
    E('T19', c => { c[3] = setCell(c[3], '08/12'); c[5] = setCell(c[5], '[ ]'); c[6] = setCell(c[6], 'Completada amb retard'); c[7] = setCell(c[7], "Reprogramada; VM1 i VM2 creades l'08/12"); return c; });
    E('T20', c => { c[3] = setCell(c[3], '08/12 - 09/12'); c[5] = setCell(c[5], '[ ]'); c[6] = setCell(c[6], 'Completada amb retard'); c[7] = setCell(c[7], 'Apache, mod_wsgi i MariaDB desplegats'); return c; });
    E('T21', c => { c[3] = setCell(c[3], '09/12'); c[5] = setCell(c[5], '[ ]'); c[6] = setCell(c[6], 'Completada amb retard'); c[7] = setCell(c[7], 'HTTPS autofirmat, VirtualHost i UFW'); return c; });
    E('T23 a T25', c => { c[3] = setCell(c[3], '05/12 - [data]'); c[5] = setCell(c[5], '[ ]'); c[6] = setCell(c[6], '[En curs / Completada]'); c[7] = setCell(c[7], '[Actualitzar al lliurament]'); return c; });
    return t;
  }, '12.2 taula 30');
  editPara("Les dates i les hores reals són aproximades", p => rebuildPara(p, "Les dates i les hores reals són aproximades: el treball s'ha concentrat en els dos o tres dies previs a cada lliurament. [Actualitzar les hores reals definitives i el total quan es decideixin; vegeu també l'apartat 11.]"), '12.2 nota');
  editPara("Les dues màquines virtuals i el desplegament", p => rebuildPara(p, [{ t: 'Les dues màquines virtuals i el desplegament (T19 a T21) es van fer amb retard.', b: true }, { t: " Estaven previstes entre el 20/11 i el 02/12, però depenien de tenir la Beta acabada. Finalment es van fer entre el 8 i el 9 de desembre i l'aplicació funciona a l'entorn de preproducció (apartats 9.4 i 10.6).", b: false }]), '12.3 VMs');
  editPara("La galeria de PNJ i bestiari", p => rebuildPara(p, [{ t: 'La galeria de PNJ i bestiari i la biblioteca de recursos (T14) queden fora de la versió final.', b: true }, { t: " Tenen model de dades però no interfície, i es proposen com a evolució del projecte (apartat 14). [Actualitzar si s'arriba a fer.]", b: false }]), '12.3 PNJ');
  editPara("Les proves d'usabilitat amb jugadors (T17)", p => rebuildPara(p, [{ t: "Proves d'usabilitat amb jugadors (T17).", b: true }, { t: " [Completar: dates, nombre de jugadors i resultat; vegeu l'apartat 10.7. Abans es va fer una simulació d'avaluació de l'autor.]", b: false }]), '12.3 usabilitat');
  // figures 22/23
  editPara("Figura 22.", p => replaceInPara(p, "Figura 22. Cronograma actualitzat amb l'estat real a 04/12/2026.", "Figura 22. Cronograma actualitzat amb l'estat real a [data]."), '12.4 figura 22');
  editPara("Figura 23.", p => rebuildPara(p, "Figura 23. Tauler Kanban actualitzat amb l'estat real a [data]."), '12.4 figura 23');
  insertAfterPara("Figura 23.", NOTE("[Substituir les imatges de les figures 22 i 23 per captures actuals del Roadmap i del Kanban de GitHub Projects, un cop actualitzat el tauler, i posar-hi la data.]") +
  // ===== 13 =====
    H(1, '13. Conclusions i opinió personal', true) +
    H(2, '13.1. Conclusions del projecte') +
    BODY("L'objectiu del projecte era construir una aplicació web que centralitzés la gestió d'una crònica de rol de taula. El resultat és una versió Beta funcional que cobreix el nucli de l'aplicació: registre i accés d'usuaris, cròniques amb codi d'invitació i rols per crònica (Narrador i Jugador), fitxes de personatge V20 completes amb validació en directe, edició de la fitxa durant la partida i panell d'administració.") +
    BODY("El sistema de permisos compleix l'objectiu principal de privacitat: només el propietari i el Narrador poden modificar una fitxa, i un jugador només veu les seves notes privades. Aquestes regles estan cobertes per proves automàtiques.") +
    BODY("Les 32 proves automàtiques passen tant en local (SQLite) com a l'entorn de preproducció (MariaDB), i una d'elles va permetre detectar i corregir un error real abans del desplegament.") +
    BODY("L'aplicació està desplegada en dues màquines virtuals (Apache amb mod_wsgi i MariaDB), amb HTTPS, tallafoc i un usuari de base de dades amb permisos mínims, tal com es va plantejar al disseny.") +
    BODY("No s'han assolit tots els objectius inicials: la galeria de PNJ i bestiari, la biblioteca de recursos i la cerca queden fora de la versió final (tenen model de dades però no interfície), així com el mapa interactiu i el diari de sessions, que estaven previstos com a opcionals.") +
    H(2, '13.2. Desviacions i aprenentatges') +
    BODY("La principal desviació és de planificació: la implementació es va concentrar en els dies previs a cada lliurament en lloc de repartir-se segons el cronograma (apartat 12). Això va obligar a reduir l'abast i va deixar menys marge per a les proves amb jugadors reals i per al desplegament. Com a aprenentatge, una planificació amb lliuraments parcials de codi, i no només de documentació, hauria reduït aquest risc.") +
    BODY("En l'àmbit tècnic, el projecte m'ha permès treballar amb Django (models, vistes, plantilles, proves i seguretat), muntar un entorn de producció real (Apache, mod_wsgi, MariaDB, HTTPS i tallafoc) i gestionar la configuració sensible fora del codi.") +
    H(2, '13.3. Opinió personal') +
    BODY("[Escriure aquí la valoració personal de l'autor: què ha resultat més difícil, què t'ha agradat més, què faries diferent, si penses continuar l'aplicació i utilitzar-la a la teva taula de rol, i quina és la teva opinió sobre el procés i el resultat final.]") +
  // ===== 14 =====
    H(1, "14. Possible evolució i millora del projecte", true) +
    BODY("Aquest apartat és opcional i recull les millores que es proposen per a una evolució futura del projecte:") +
    BUL("**Mòduls pendents:** galeria de PNJ i bestiari i biblioteca de recursos, amb permisos de visibilitat per element, i cerca i filtratge.") +
    BUL("**Funcionalitats opcionals:** mapa interactiu de la campanya i diari cronològic de sessions.") +
    BUL("**Gestió de cròniques:** editar i eliminar cròniques i gestionar els membres (RF-03 i RF-04 estan implementats només en part).") +
    BUL("**Seguretat:** límit d'intents sobre els codis d'invitació, validació del tipus i de la mida dels fitxers pujats i proves de rendiment.") +
    BUL("**Qualitat:** el repositori inclou un flux de GitHub Actions que executa les proves a cada canvi; es poden ampliar les proves de la interfície.") +
    BUL("**Desplegament:** un entorn més còmode i econòmic (un VPS o una plataforma gestionada) amb servidor d'aplicació gunicorn, base de dades persistent, domini públic amb Let's Encrypt, còpies de seguretat i desplegament continu.") +
    BUL("**Comunitat:** permetre que altres taules de rol creïn les seves cròniques, ja que l'arquitectura multicampanya està preparada.") +
  // ===== 15 =====
    H(1, '15. Bibliografia i webgrafia', true) +
    H(2, '15.1. Anàlisi de la competència') +
    BODY("Les fonts consultades per a l'anàlisi de la competència són a l'apartat 6.5.") +
    H(2, '15.2. Documentació tècnica consultada (a desembre de 2026)') +
    BUL("Django Software Foundation. (s. d.). Django documentation. https://docs.djangoproject.com/") +
    BUL("Dumpleton, G. (s. d.). mod_wsgi documentation. https://modwsgi.readthedocs.io/") +
    BUL("The Apache Software Foundation. (s. d.). Apache HTTP Server Version 2.4 Documentation. https://httpd.apache.org/docs/2.4/") +
    BUL("MariaDB Foundation. (s. d.). MariaDB Knowledge Base. https://mariadb.com/kb/en/") +
    BUL("Canonical. (s. d.). Ubuntu Server documentation. https://documentation.ubuntu.com/server/") +
    BUL("Oracle. (s. d.). Oracle VM VirtualBox User Manual. https://www.virtualbox.org/manual/") +
    BUL("Bootstrap. (s. d.). Bootstrap 5.3 documentation. https://getbootstrap.com/docs/5.3/") +
    BUL("OWASP Foundation. (s. d.). OWASP Top Ten. https://owasp.org/www-project-top-ten/") +
    BUL("GitHub. (s. d.). GitHub Actions documentation. https://docs.github.com/actions") +
    BUL("OpenSSL Project. (s. d.). OpenSSL documentation. https://www.openssl.org/docs/") +
    H(2, '15.3. Obra de referència del joc') +
    BUL("Onyx Path Publishing. (2015). Vampire: The Dark Ages 20th Anniversary Edition. [Verificar l'any i l'editorial de l'edició que s'utilitza.]") +
  // ===== 16 =====
    H(1, '16. Annexos', true) +
    H(2, "16.1. Manual d'usuari") +
    H(3, 'Registre i accés') +
    BODY("1. Obrir l'aplicació (https://vampirol.local a l'entorn de preproducció). 2. Prémer Registre i indicar un nom d'usuari, una contrasenya i la seva confirmació. 3. Iniciar sessió amb les dades indicades.") +
    H(3, 'Cròniques') +
    BODY("Des de Les meves cròniques es pot crear una crònica, i llavors l'usuari n'és el Narrador, o unir-se a una existent amb el codi d'invitació, i llavors és Jugador. El rol és per crònica: la mateixa persona pot ser Narrador en una i Jugador en una altra. El detall de la crònica mostra els membres amb el seu rol i els personatges.") +
    H(3, 'Fitxa de personatge') +
    BODY("Dins d'una crònica, el jugador crea el seu personatge amb el formulari guiat: atributs, habilitats, avantatges, virtuts, mèrits i defectes, armes, possessions i història. Una barra fixa mostra els punts que queden i els avisos indiquen els errors de repartiment. Un cop desada, la fitxa es pot editar; només ho poden fer el propietari i el Narrador.") +
    H(3, 'Mode de partida') +
    BODY("A la fitxa de consulta es poden actualitzar durant la sessió els punts, la sang, la voluntat, la salut, l'experiència i les notes, i desar els canvis sense recarregar la pàgina.") +
    H(3, "Panell d'administració") +
    BODY("L'usuari administrador accedeix a /admin/ per gestionar usuaris, cròniques i personatges.") +
    H(2, '16.2. Manual de configuració (desplegament)') +
    BODY("Passos seguits per muntar l'entorn de preproducció. Les contrasenyes i la clau secreta s'indiquen amb marcadors i no s'han de publicar mai.") +
    H(3, 'Xarxa i màquines virtuals') +
    BUL("VirtualBox: xarxa només d'amfitrió 192.168.56.1/24 amb el DHCP desactivat. Cada VM té l'adaptador 1 en NAT i el 2 en només d'amfitrió. Ubuntu Server 24.04 amb OpenSSH.") +
    BODY("IP fixa de la VM1 (a la VM2, 192.168.56.102), fitxer /etc/netplan/60-hostonly.yaml amb permisos 600:") +
    CODE("network:") + CODE("  version: 2") + CODE("  ethernets:") + CODE("    enp0s8:") + CODE("      addresses: [192.168.56.101/24]") + CODE("sudo netplan apply") + GAP() +
    H(3, 'VM2: base de dades') +
    CODE("sudo apt update && sudo apt install -y mariadb-server") +
    CODE("sudo mysql_secure_installation") +
    CODE("sudo sed -i 's/^bind-address.*/bind-address = 192.168.56.102/' /etc/mysql/mariadb.conf.d/50-server.cnf") +
    CODE("sudo systemctl restart mariadb") +
    CODE("sudo mariadb") +
    CODE("CREATE DATABASE vampirol_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;") +
    CODE("CREATE USER 'vampirol'@'192.168.56.101' IDENTIFIED BY '<CONTRASENYA>';") +
    CODE("GRANT ALL PRIVILEGES ON vampirol_db.* TO 'vampirol'@'192.168.56.101';") +
    CODE("GRANT ALL PRIVILEGES ON test_vampirol_db.* TO 'vampirol'@'192.168.56.101';") +
    CODE("sudo ufw allow 22/tcp") +
    CODE("sudo ufw allow from 192.168.56.101 to any port 3306 proto tcp") +
    CODE("sudo ufw enable") + GAP() +
    H(3, 'VM1: aplicació web') +
    CODE("sudo apt install -y apache2 libapache2-mod-wsgi-py3 python3-venv python3-dev build-essential pkg-config libmariadb-dev git mariadb-client") +
    CODE("sudo mkdir -p /srv/vampirol && sudo chown albert: /srv/vampirol") +
    CODE("git clone https://github.com/AlbertMontesMiracle/Vampirol.git /srv/vampirol/app") +
    CODE("python3 -m venv /srv/vampirol/venv") +
    CODE("/srv/vampirol/venv/bin/pip install -r /srv/vampirol/app/requirements.txt mysqlclient") + GAP() +
    BODY("Fitxer d'entorn /etc/vampirol/vampirol.env (propietari root:www-data, permisos 640), llegit per config/wsgi.py:") +
    CODE("DJANGO_SECRET_KEY=<CLAU_SECRETA>") + CODE("DJANGO_DEBUG=0") + CODE("DJANGO_ALLOWED_HOSTS=vampirol.local") +
    CODE("DJANGO_CSRF_TRUSTED_ORIGINS=https://vampirol.local") + CODE("DB_ENGINE=mysql") + CODE("DB_NAME=vampirol_db") +
    CODE("DB_USER=vampirol") + CODE("DB_PASSWORD=<CONTRASENYA>") + CODE("DB_HOST=192.168.56.102") + GAP() +
    CODE("cd /srv/vampirol/app") +
    CODE("set -a; source /etc/vampirol/vampirol.env; set +a") +
    CODE("/srv/vampirol/venv/bin/python manage.py migrate") +
    CODE("/srv/vampirol/venv/bin/python manage.py collectstatic --noinput") +
    CODE("/srv/vampirol/venv/bin/python manage.py createsuperuser") +
    CODE("/srv/vampirol/venv/bin/python manage.py test core") +
    CODE("sudo mkdir -p /srv/vampirol/app/media && sudo chown www-data:www-data /srv/vampirol/app/media") + GAP() +
    H(3, 'HTTPS, VirtualHost i tallafoc') +
    CODE("sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout /etc/ssl/private/vampirol.key -out /etc/ssl/certs/vampirol.crt -subj \"/CN=vampirol.local\" -addext \"subjectAltName=DNS:vampirol.local\"") +
    BODY("VirtualHost /etc/apache2/sites-available/vampirol.conf (resum): el port 80 redirigeix a https://vampirol.local/; el port 443 activa SSL amb el certificat anterior, defineix WSGIDaemonProcess vampirol amb python-home=/srv/vampirol/venv i python-path=/srv/vampirol/app, WSGIScriptAlias / /srv/vampirol/app/config/wsgi.py i els àlies /static/ (staticfiles/) i /media/ (media/).") +
    CODE("sudo a2enmod ssl wsgi") + CODE("sudo a2ensite vampirol") + CODE("sudo a2dissite 000-default") +
    CODE("sudo apache2ctl configtest && sudo systemctl restart apache2") +
    CODE("sudo ufw allow 22/tcp; sudo ufw allow 80/tcp; sudo ufw allow 443/tcp; sudo ufw enable") + GAP() +
    BODY("A l'amfitrió Windows, afegir al fitxer C:\\Windows\\System32\\drivers\\etc\\hosts la línia: 192.168.56.101  vampirol.local (en una línia pròpia).") +
    H(2, '16.3. Manual de manteniment') +
    BUL("**Actualitzar el sistema:** sudo apt update && sudo apt upgrade -y a les dues màquines, i reiniciar si ho demana.") +
    BUL("**Actualitzar l'aplicació (VM1):** git pull, pip install -r requirements.txt, manage.py migrate, manage.py collectstatic --noinput i sudo systemctl reload apache2.") +
    BUL("**Còpies de seguretat:** a la VM2, mysqldump vampirol_db > vampirol_db.sql (amb un usuari autoritzat) i instantànies de les màquines a VirtualBox abans de canvis importants.") +
    BUL("**Registres:** /var/log/apache2/error.log i access.log a la VM1; sudo journalctl -u mariadb a la VM2.") +
    BUL("**Certificat:** el certificat autofirmat caduca als 365 dies; es renova generant-ne un de nou amb la mateixa ordre openssl i reiniciant Apache.") +
    BUL("**Tallafoc i accessos:** comprovar amb sudo ufw status que només hi ha els ports previstos, i mantenir el fitxer vampirol.env amb permisos 640.") +
    BUL("**Usuaris:** manage.py createsuperuser per crear administradors i manage.py changepassword <usuari> per canviar una contrasenya.") +
    BUL("**Després de qualsevol canvi:** executar manage.py test core.") +
    H(2, "16.4. Captures de l'entorn de preproducció") +
    FIGPH("pàgina d'inici a https://vampirol.local amb l'avís del certificat autofirmat", "Figura A.1. Pàgina d'inici de l'aplicació per HTTPS.") +
    FIGPH("sortida de curl -I http://vampirol.local amb la resposta 301", "Figura A.2. Redirecció de HTTP a HTTPS.") +
    FIGPH("connexió des de la VM1 a MariaDB amb SELECT DATABASE(), CURRENT_USER();", "Figura A.3. Connexió de la VM1 a la base de dades de la VM2.") +
    FIGPH("Test-NetConnection al port 3306 (False) i al 22 (True) des de l'amfitrió", "Figura A.4. Accés a MariaDB bloquejat des d'una IP no autoritzada.") +
    FIGPH("resultat de manage.py test core a la VM1 (32 proves, OK)", "Figura A.5. Proves automàtiques sobre MariaDB a l'entorn de preproducció.") +
    FIGPH("sudo ufw status numbered a la VM1 i a la VM2", "Figura A.6. Estat del tallafoc a les dues màquines virtuals.") +
    FIGPH("VirtualBox amb les màquines vampirol-web i vampirol-db en marxa", "Figura A.7. Les dues màquines virtuals a VirtualBox."),
    'seccions 13-16');

  // ----- resultat -----
  zip.file('word/document.xml', x);
  let s = await zip.file('word/settings.xml').async('string');
  if (!/updateFields/.test(s)) {
    const cands = ['<w:hdrShapeDefaults', '<w:footnotePr', '<w:endnotePr', '<w:compat', '<w:docVars', '<w:rsids', '<m:mathPr', '<w:themeFontLang', '<w:clrSchemeMapping'];
    const idx = cands.map(c => s.indexOf(c)).filter(i => i >= 0).sort((a, b) => a - b)[0];
    if (idx !== undefined) { s = s.slice(0, idx) + '<w:updateFields w:val="true"/>' + s.slice(idx); zip.file('word/settings.xml', s); log.push('OK   updateFields'); }
    else log.push('FAIL updateFields');
  }
  const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  fs.writeFileSync(FILE, buf);
  fs.writeFileSync('C:/Users/albert.montes/AppData/Local/Temp/pdfx/final_log.txt', log.join('\n'));
  console.log(log.join('\n'));
})();
