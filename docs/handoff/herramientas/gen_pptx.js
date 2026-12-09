const PptxGenJS = require('C:/Users/albert.montes/AppData/Local/Temp/pdfx/node_modules/pptxgenjs');
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5 in
pptx.title = 'Vampírol - Presentació del projecte';
pptx.author = 'Albert Montes Miracle';

const C = { bg: '111215', panel: '191b20', red: '7a1f1d', red2: 'a82c28', gold: 'c5a880', text: 'e6dfd3', dim: '9a928a' };
const TITLE_FONT = 'Georgia', BODY_FONT = 'Calibri';

function base(title, notes, section) {
  const s = pptx.addSlide();
  s.background = { color: C.bg };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.25, h: 7.5, fill: { color: C.red2 }, line: { color: C.red2 } });
  if (title) s.addText(title, { x: 0.7, y: 0.4, w: 11.9, h: 0.9, fontFace: TITLE_FONT, fontSize: 34, bold: true, color: C.gold, valign: 'middle' });
  if (title) s.addShape(pptx.ShapeType.line, { x: 0.7, y: 1.3, w: 3.2, h: 0, line: { color: C.red2, width: 2.5 } });
  if (section) s.addText(section, { x: 9.6, y: 0.15, w: 3.4, h: 0.3, fontFace: BODY_FONT, fontSize: 11, color: C.dim, align: 'right' });
  s.slideNumber = { x: 12.4, y: 7.05, w: 0.6, h: 0.3, fontFace: BODY_FONT, fontSize: 11, color: C.dim };
  if (notes) s.addNotes(notes);
  return s;
}
function bullets(s, items, o = {}) {
  const runs = items.map(it => {
    const sub = typeof it === 'object';
    return { text: sub ? it.t : it, options: { bullet: sub ? { indent: 18 } : { code: '25A0', indent: 22 }, indentLevel: sub ? 1 : 0, breakLine: true, fontSize: sub ? (o.fontSize || 22) - 3 : (o.fontSize || 22), color: sub ? C.dim : C.text } };
  });
  s.addText(runs, { x: o.x ?? 0.7, y: o.y ?? 1.7, w: o.w ?? 11.9, h: o.h ?? 4.9, fontFace: BODY_FONT, valign: 'top', paraSpaceAfter: 12, color: C.text });
}
function card(s, x, y, w, h, head, lines) {
  s.addShape(pptx.ShapeType.rect, { x, y, w, h, fill: { color: C.panel }, line: { color: C.red, width: 1 } });
  s.addText(head, { x: x + 0.2, y: y + 0.1, w: w - 0.4, h: 0.5, fontFace: TITLE_FONT, fontSize: 18, bold: true, color: C.gold });
  s.addText(lines.map(t => ({ text: t, options: { bullet: { code: '25A0', indent: 18 }, breakLine: true } })), { x: x + 0.2, y: y + 0.65, w: w - 0.4, h: h - 0.8, fontFace: BODY_FONT, fontSize: 17, color: C.text, valign: 'top', paraSpaceAfter: 8 });
}
function placeholder(s, x, y, w, h, label) {
  s.addShape(pptx.ShapeType.rect, { x, y, w, h, fill: { color: C.panel }, line: { color: C.gold, width: 1.25, dashType: 'dash' } });
  s.addText('[' + label + ']', { x, y, w, h, align: 'center', valign: 'middle', fontFace: BODY_FONT, fontSize: 16, italic: true, color: C.dim });
}

// 1. Portada
{
  const s = base(null, "[0:00 - 0:10] Hola, sóc Albert Montes i presento Vampírol, el meu projecte final del cicle de Desenvolupament d'Aplicacions Web.");
  s.addText('VAMPÍROL', { x: 0.9, y: 1.5, w: 11.5, h: 1.3, fontFace: TITLE_FONT, fontSize: 66, bold: true, color: C.gold });
  s.addShape(pptx.ShapeType.line, { x: 0.95, y: 2.9, w: 4.5, h: 0, line: { color: C.red2, width: 3 } });
  s.addText('Gestor web de campanyes de rol per a Vampiro: Edad Oscura', { x: 0.9, y: 3.05, w: 11.5, h: 0.7, fontFace: BODY_FONT, fontSize: 26, color: C.text });
  s.addText([
    { text: 'Albert Montes Miracle', options: { breakLine: true, bold: true } },
    { text: "Cicle Formatiu de Grau Superior de Desenvolupament d'Aplicacions Web (DAW)", options: { breakLine: true } },
    { text: 'CIFP Pau Casesnoves (Inca, Illes Balears)', options: { breakLine: true } },
    { text: '10 de desembre de 2026' },
  ], { x: 0.9, y: 4.5, w: 11.5, h: 1.9, fontFace: BODY_FONT, fontSize: 20, color: C.dim, valign: 'top', paraSpaceAfter: 6 });
}

// 2. Introducció
{
  const s = base('Introducció', "[0:10 - 0:55] Dirigeixo una crònica de rol i vivia el problema en primera persona: les fitxes estaven en paper, les notes en documents, els avisos en xats de WhatsApp i els secrets del Narrador no tenien cap control. Això provoca pèrdua d'informació i versions duplicades. Vampírol neix per resoldre-ho.", '2. Introducció');
  bullets(s, [
    'Motivació: dirigeixo una crònica de rol i visc el problema',
    'Problema: fitxes en paper, xats i documents dispersos',
    'Context: la informació es perd i els secrets no tenen control',
    'Solució: un espai web únic per crònica',
  ]);
}

// 3. Objectius
{
  const s = base('Objectius', "[0:55 - 1:30] L'objectiu general és centralitzar la gestió d'una crònica en una aplicació web. Els específics: usuaris amb rols de Narrador i Jugador, fitxes de V20 amb validació de regles, permisos per rol i un desplegament en dues màquines virtuals.", '3. Objectius');
  s.addText('Objectiu general', { x: 0.7, y: 1.6, w: 11.9, h: 0.5, fontFace: TITLE_FONT, fontSize: 20, bold: true, color: C.gold });
  s.addText("Centralitzar la gestió d'una crònica de rol en una aplicació web", { x: 0.7, y: 2.1, w: 11.9, h: 0.6, fontFace: BODY_FONT, fontSize: 24, color: C.text });
  s.addText('Objectius específics', { x: 0.7, y: 3.1, w: 11.9, h: 0.5, fontFace: TITLE_FONT, fontSize: 20, bold: true, color: C.gold });
  bullets(s, ['Usuaris amb rols per crònica: Narrador i Jugador', 'Fitxes V20 completes amb validació de regles', 'Permisos i secrets segons el rol', 'Desplegament en dues màquines virtuals'], { y: 3.6, h: 3.1, fontSize: 21 });
}

// 4. Descripció
{
  const s = base('Descripció del projecte', "[1:30 - 2:15] Vampírol és una aplicació web feta amb Django. Té comptes d'usuari, cròniques amb codi d'invitació, la fitxa completa de personatge amb edició durant la partida, permisos per rol i el panell d'administració. Va dirigida a narradors i jugadors de rol de taula.", '4. Descripció');
  card(s, 0.7, 1.7, 5.6, 2.2, 'Què és', ['Aplicació web feta amb Django', 'Una crònica = un espai privat']);
  card(s, 0.7, 4.1, 5.6, 2.6, 'Funcions principals', ['Comptes i cròniques amb codi', 'Fitxa V20 i mode de partida', 'Permisos per rol i administració']);
  card(s, 6.6, 1.7, 6.0, 1.5, 'Usuari destinatari', ['Narradors i jugadors de rol de taula']);
  placeholder(s, 6.6, 3.4, 6.0, 3.3, "Captura: fitxa del personatge");
}

// 5. Procés de treball
{
  const s = base('Procés de treball', "[2:15 - 3:05] Vaig seguir les fases de planificació, anàlisi, disseny, implementació, proves i desplegament. Vaig gestionar les tasques amb Kanban i sprints a GitHub Projects i vaig usar Git amb pull requests. El projecte és individual, així que he assumit tots els perfils.", '5. Procés de treball');
  const steps = ['Planificació', 'Anàlisi', 'Disseny', 'Implementació', 'Proves', 'Desplegament'];
  steps.forEach((t, i) => {
    const x = 0.7 + i * 2.0;
    s.addShape(pptx.ShapeType.rect, { x, y: 1.75, w: 1.8, h: 0.9, fill: { color: i % 2 ? C.red : C.red2 }, line: { color: C.red } });
    s.addText(t, { x, y: 1.75, w: 1.8, h: 0.9, align: 'center', valign: 'middle', fontFace: BODY_FONT, fontSize: 15, bold: true, color: C.text });
  });
  bullets(s, [
    'Metodologia: Kanban i sprints a GitHub Projects',
    'Control de versions: Git i GitHub amb pull requests',
    'Repartiment: projecte individual (tots els perfils)',
    "Qualitat: 32 proves automàtiques",
  ], { y: 3.1, h: 3.5, fontSize: 22 });
}

// 6. Dificultats i solucions
{
  const s = base('Dificultats i solucions', "[3:05 - 4:00] La dificultat principal va ser el temps: vaig concentrar la feina als dies previs a cada lliurament i vaig haver de reduir l'abast. La fitxa de V20 és complexa i la vaig resoldre validant al servidor i amb proves. En el desplegament, Apache no passa variables d'entorn a Python: ho vaig resoldre amb un fitxer extern que llegeix wsgi.py. I la base de dades només és accessible des de la web amb un usuari dedicat i el tallafoc.", '6. Dificultats i solucions');
  const rows = [
    ['Temps i planificació', "Reducció de l'abast: PNJ i recursos fora de la Beta"],
    ['Fitxa V20 molt complexa', 'Validació al servidor i 32 proves automàtiques'],
    ["Apache no passa variables d'entorn", 'Fitxer extern llegit per wsgi.py'],
    ['Base de dades exposada', 'Usuari dedicat i tallafoc: només accepta la VM web'],
  ];
  s.addText('Problema', { x: 0.7, y: 1.65, w: 5.2, h: 0.4, fontFace: TITLE_FONT, fontSize: 18, bold: true, color: C.gold });
  s.addText('Solució', { x: 6.3, y: 1.65, w: 6.3, h: 0.4, fontFace: TITLE_FONT, fontSize: 18, bold: true, color: C.gold });
  rows.forEach((r, i) => {
    const y = 2.15 + i * 1.12;
    s.addShape(pptx.ShapeType.rect, { x: 0.7, y, w: 5.3, h: 0.95, fill: { color: C.panel }, line: { color: C.red } });
    s.addShape(pptx.ShapeType.rect, { x: 6.3, y, w: 6.3, h: 0.95, fill: { color: C.panel }, line: { color: C.red } });
    s.addText(r[0], { x: 0.85, y, w: 5.0, h: 0.95, fontFace: BODY_FONT, fontSize: 18, color: C.text, valign: 'middle' });
    s.addText(r[1], { x: 6.45, y, w: 6.0, h: 0.95, fontFace: BODY_FONT, fontSize: 18, color: C.text, valign: 'middle' });
    s.addText('→', { x: 5.95, y, w: 0.4, h: 0.95, fontFace: BODY_FONT, fontSize: 22, color: C.red2, align: 'center', valign: 'middle' });
  });
}

// 7. Resultats
{
  const s = base('Resultats', "[4:00 - 4:30] El resultat és una Beta funcional: comptes, cròniques amb rols, fitxes completes, mode de partida i administració. Les 32 proves passen tant en local com a MariaDB i l'aplicació està desplegada amb HTTPS. Comparant amb els objectius, he assolit el nucli, però no la galeria de PNJ, la biblioteca de recursos ni la cerca. Ara us ho ensenyo en funcionament.", '7. Resultats');
  card(s, 0.7, 1.7, 5.9, 4.9, 'Què hem aconseguit', ['Beta funcional del nucli', 'Comptes, cròniques i rols', 'Fitxes completes i mode de partida', '32 proves OK (SQLite i MariaDB)', 'Desplegada amb HTTPS en 2 VMs']);
  card(s, 6.9, 1.7, 5.7, 4.9, 'Comparació amb els objectius', ['Assolit: rols, fitxes, permisos, desplegament', 'Pendent: PNJ i bestiari', 'Pendent: biblioteca de recursos i cerca', 'Opcionals no fets: mapa i diari']);
}

// 8. Demostració
{
  const s = base('Demostració', "[4:30 - 7:10] DEMOSTRACIÓ EN DIRECTE (aprox. 2:40). Seguir aquest ordre: 1) registre i login; 2) crear una crònica i copiar el codi; 3) unir el jugador des de l'altra finestra; 4) crear la fitxa mostrant la barra de punts i un avís; 5) mode de partida: gastar sang i desar; 6) permisos: el jugador no pot veure ni editar la fitxa d'un altre; 7) panell /admin/. Opcional: en aquesta diapositiva no es parla, només es mostra la pantalla gravada.", '7. Resultats · Funcionalitat real');
  bullets(s, ['Registre i accés', 'Crònica i codi d\'invitació', 'Fitxa amb avisos en directe', 'Mode de partida', 'Permisos per rol'], { w: 5.2, fontSize: 22 });
  placeholder(s, 6.2, 1.7, 6.4, 4.9, "Pantalla gravada de l'aplicació");
}

// 9. Infraestructura
{
  const s = base('Infraestructura i desplegament', "[7:10 - 7:55] L'aplicació s'executa en dues màquines virtuals Ubuntu Server en una xarxa interna. La primera té Apache amb mod_wsgi i serveix per HTTPS amb un certificat autofirmat; la segona només té MariaDB i el seu tallafoc només accepta la VM web. Mostrar a la gravació: ufw status a les dues, i el 3306 bloquejat des de Windows.", '7. Resultats · Desplegament');
  const box = (x, label, sub) => {
    s.addShape(pptx.ShapeType.rect, { x, y: 2.2, w: 3.3, h: 2.2, fill: { color: C.panel }, line: { color: C.gold, width: 1.5 } });
    s.addText(label, { x, y: 2.3, w: 3.3, h: 0.7, align: 'center', fontFace: TITLE_FONT, fontSize: 20, bold: true, color: C.gold });
    s.addText(sub, { x: x + 0.15, y: 3.0, w: 3.0, h: 1.3, align: 'center', valign: 'top', fontFace: BODY_FONT, fontSize: 15, color: C.text });
  };
  box(0.7, 'Navegador', 'https://vampirol.local');
  box(5.0, 'VM1: web\n192.168.56.101', 'Apache + mod_wsgi\nPython 3.12 · Django');
  box(9.3, 'VM2: base de dades\n192.168.56.102', 'MariaDB 10.11');
  s.addShape(pptx.ShapeType.line, { x: 4.0, y: 3.3, w: 1.0, h: 0, line: { color: C.red2, width: 3, endArrowType: 'triangle' } });
  s.addShape(pptx.ShapeType.line, { x: 8.3, y: 3.3, w: 1.0, h: 0, line: { color: C.red2, width: 3, endArrowType: 'triangle' } });
  s.addText('HTTPS 443', { x: 3.8, y: 2.85, w: 1.4, h: 0.4, fontFace: BODY_FONT, fontSize: 13, color: C.dim, align: 'center' });
  s.addText('3306', { x: 8.2, y: 2.85, w: 1.2, h: 0.4, fontFace: BODY_FONT, fontSize: 13, color: C.dim, align: 'center' });
  s.addText('Ubuntu Server 24.04 · xarxa només d\'amfitrió 192.168.56.0/24 · Tallafoc UFW · Certificat autofirmat', { x: 0.7, y: 5.3, w: 11.9, h: 0.6, fontFace: BODY_FONT, fontSize: 17, color: C.dim, align: 'center' });
}

// 10. Conclusions
{
  const s = base('Conclusions i aprenentatges', "[7:55 - 8:40] He après Django i la seguretat web, i a muntar un entorn real amb Apache, MariaDB, HTTPS i tallafoc. Competències: gestió del temps, resolució de problemes i documentació. Si ho tornés a fer, planificaria lliuraments de codi des del principi i no només de documentació, perquè la concentració de la feina al final va reduir el marge per a les proves amb jugadors i el desplegament.", '8. Conclusions');
  card(s, 0.7, 1.7, 3.9, 4.8, 'Què hem après', ['Django i seguretat web', 'Desplegament Apache i MariaDB', 'Proves automàtiques']);
  card(s, 4.75, 1.7, 3.9, 4.8, 'Competències', ['Gestió del temps', 'Resolució de problemes', 'Documentació tècnica']);
  card(s, 8.8, 1.7, 3.8, 4.8, 'Què milloraria', ['Lliuraments de codi des del principi', 'Més proves amb jugadors reals']);
}

// 11. Millores
{
  const s = base('Millores i ampliacions', "[8:40 - 9:10] El projecte pot créixer: completar PNJ i bestiari i la biblioteca de recursos, afegir el mapa i el diari de sessions, reforçar la seguretat amb un límit d'intents als codis d'invitació i validació de fitxers, i un desplegament més barat i còmode amb gunicorn i integració i desplegament continus amb GitHub Actions.", '9. Millores');
  bullets(s, [
    'PNJ i bestiari, biblioteca de recursos i cerca',
    'Mapa interactiu i diari de sessions',
    "Seguretat: límit d'intents i validació de fitxers",
    'Desplegament més barat i continu (gunicorn, GitHub Actions)',
    "Continuïtat: usar-lo a la meva pròpia taula de rol",
  ], { fontSize: 23 });
}

// 12. Agraïments
{
  const s = base('Agraïments', "[9:10 - 9:20] Vull agrair el suport a Carles Canals, tutor del mòdul; a Costel Adi Huzum i Alejandro Cano Fiteni, de TravelgateX; i als companys de taula que han provat l'aplicació.", '10. Agraïments');
  bullets(s, [
    'Carles Canals, tutor del mòdul de projecte',
    'Costel Adi Huzum i Alejandro Cano Fiteni, de TravelgateX (FCT)',
    "[Els jugadors de la taula que han provat l'aplicació]",
  ], { fontSize: 24 });
}

// 13. Preguntes
{
  const s = base(null, "[9:20 - 9:25] Gràcies per la vostra atenció.", '11. Torn de preguntes');
  s.addText('Gràcies per la vostra atenció', { x: 0.9, y: 2.4, w: 11.5, h: 1.2, fontFace: TITLE_FONT, fontSize: 48, bold: true, color: C.gold });
  s.addText('Preguntes?', { x: 0.9, y: 3.8, w: 11.5, h: 0.9, fontFace: BODY_FONT, fontSize: 32, color: C.text });
}

pptx.writeFile({ fileName: 'C:/Users/albert.montes/Documents/Code/GitHub/Vampirol/docs/entregues/Entrega_4/Presentacio_Vampirol.pptx' }).then(f => console.log('OK', f));
