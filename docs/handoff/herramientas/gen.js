const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType,
  HeadingLevel, ShadingType, BorderStyle, ImageRun, PageBreak, LevelFormat,
} = require('docx');

const REPO = 'C:\\Users\\albert.montes\\Documents\\Code\\GitHub\\Vampirol';
const DIAG = path.join(REPO, 'docs', 'entregues', 'Entrega_3', 'diagrames');
const OUT = path.join(REPO, 'docs', 'entregues', 'Entrega_3', 'Vampirol_3a_part.docx');
const FONT = 'Calibri';
const TEXT_W = 9072; // A4 amb marges de 2,5 cm

let figN = 11; // l'última figura de la 2a part és la 11
let tabN = 7; // l'última taula de la 2a part és la 7

// ---------- utilitats ----------
function runs(text, base = {}) {
  const out = [];
  const parts = String(text).split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/);
  for (const p of parts) {
    if (!p) continue;
    if (p.startsWith('**')) out.push(new TextRun({ text: p.slice(2, -2), bold: true, font: FONT, ...base }));
    else if (p.startsWith('[[')) out.push(new TextRun({ text: '[' + p.slice(2, -2) + ']', highlight: 'yellow', font: FONT, ...base }));
    else out.push(new TextRun({ text: p, font: FONT, ...base }));
  }
  return out;
}

const body = [];
const push = (...x) => body.push(...x);

function H1(t) { push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t, font: FONT })], spacing: { before: 360, after: 200 } })); }
function H2(t) { push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t, font: FONT })], spacing: { before: 280, after: 160 } })); }
function H3(t) { push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: t, font: FONT })], spacing: { before: 200, after: 120 } })); }
function P(t, opts = {}) {
  push(new Paragraph({ children: runs(t), alignment: opts.align || AlignmentType.JUSTIFIED, spacing: { line: 360, after: 120 } }));
}
function BUL(t) {
  push(new Paragraph({ numbering: { reference: 'bul', level: 0 }, children: runs(t), alignment: AlignmentType.JUSTIFIED, spacing: { line: 320, after: 60 } }));
}
function BREAK() { push(new Paragraph({ children: [new PageBreak()] })); }
function NOTE(t) {
  push(new Paragraph({
    children: runs(t, { italics: true }),
    shading: { type: ShadingType.CLEAR, fill: 'FFF2CC' },
    spacing: { line: 300, after: 160, before: 80 },
  }));
}

const border = { style: BorderStyle.SINGLE, size: 4, color: '999999' };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(text, w, opts = {}) {
  const lines = String(text).split('\n');
  return new TableCell({
    width: { size: w, type: WidthType.DXA },
    borders,
    shading: opts.fill ? { type: ShadingType.CLEAR, fill: opts.fill } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: lines.map(l => new Paragraph({ children: runs(l, { size: 19, bold: !!opts.bold }), spacing: { line: 252, after: 20 } })),
  });
}

function caption(kind, text) {
  const n = kind === 'Taula' ? ++tabN : ++figN;
  console.log(kind, n);
  return `${kind} ${n}. ${text}`;
}

function TABLE(title, headers, rows, widths) {
  if (title) push(new Paragraph({ children: runs(caption('Taula', title), { bold: true, size: 20 }), spacing: { before: 160, after: 80 }, keepNext: true }));
  const total = widths.reduce((a, b) => a + b, 0);
  const ws = widths.map(w => Math.round(w * TEXT_W / total));
  push(new Table({
    width: { size: TEXT_W, type: WidthType.DXA },
    columnWidths: ws,
    rows: [
      new TableRow({ tableHeader: true, children: headers.map((h, i) => cell(h, ws[i], { fill: 'D9E2F3', bold: true })) }),
      ...rows.map(r => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, ws[i])) })),
    ],
  }));
  push(new Paragraph({ children: [], spacing: { after: 120 } }));
}

// Taula tipus "fitxa" (propi del pla de proves): 2 columnes
function KV(titleRow, pairs) {
  const ws = [2600, 6472];
  push(new Table({
    width: { size: TEXT_W, type: WidthType.DXA },
    columnWidths: ws,
    rows: [
      new TableRow({ cantSplit: true, children: [new TableCell({
        width: { size: TEXT_W, type: WidthType.DXA }, columnSpan: 2, borders,
        shading: { type: ShadingType.CLEAR, fill: 'D9E2F3' },
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        children: [new Paragraph({ children: runs(titleRow, { size: 19, bold: true }) })],
      })] }),
      ...pairs.map(([k, v]) => new TableRow({ cantSplit: true, children: [cell(k, ws[0], { fill: 'F2F2F2', bold: true }), cell(v, ws[1])] })),
    ],
  }));
  push(new Paragraph({ children: [], spacing: { after: 100 } }));
}

function pngSize(buf) { return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) }; }

function FIG(file, text, maxW = 567, maxH = 760) {
  const p = path.join(DIAG, file);
  const data = fs.readFileSync(p);
  const { w, h } = pngSize(data);
  const k = Math.min(maxW / w, maxH / h, 1);
  push(new Paragraph({
    alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60 },
    children: [new ImageRun({ data, transformation: { width: Math.round(w * k), height: Math.round(h * k) } })],
  }));
  push(new Paragraph({ alignment: AlignmentType.CENTER, children: runs(caption('Figura', text), { italics: true, size: 20 }), spacing: { after: 200 } }));
}

function FIGPLACE(text, hint) {
  push(new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 120, after: 60 },
    border: { top: border, bottom: border, left: border, right: border },
    shading: { type: ShadingType.CLEAR, fill: 'FFF2CC' },
    children: runs(`[[Inserir captura: ${hint}]]`, { size: 20 }),
  }));
  push(new Paragraph({ alignment: AlignmentType.CENTER, children: runs(caption('Figura', text), { italics: true, size: 20 }), spacing: { after: 200 } }));
}

// ====================================================================
// GUIA D'ÚS (s'esborra abans de lliurar)
// ====================================================================
H1('Guia d\'ús d\'aquest document (esborrar abans de lliurar)');
NOTE('Aquest document conté el material que s\'ha d\'afegir a la memòria de la 3a part. Els fragments ressaltats en groc són dades que només tens tu i s\'han de completar.');
TABLE(null, ['Secció d\'aquest document', 'On va a la memòria'], [
  ['3.4 Empresa on es realitza l\'FCT', 'Substitueix l\'apartat 3.4 actual'],
  ['6.1 i 6.2 Anàlisi de la competència (amb citacions)', 'Substitueix els apartats 6.1 i 6.2 (les Taules 3 i 4 conserven el seu número)'],
  ['8.3 Diagrama de casos d\'ús', 'Substitueix l\'apartat 8.3 (la nova figura substitueix la Figura 11)'],
  ['9. Fase de disseny', 'Apartat nou'],
  ['10. Fase de proves', 'Apartat nou'],
  ['11. Anàlisi de recursos i costos', 'Apartat nou'],
  ['12. Relació final del compliment de les tasques', 'Apartat nou'],
], [5, 5]);
P('La numeració de figures continua des de la Figura 12 i la de taules des de la Taula 8, ja que la 2a part acaba a la Figura 11 i a la Taula 7. Si el teu document té una numeració diferent, renumera-la.');
BREAK();

// ====================================================================
// 3.4
// ====================================================================
H1('3. Dades personals, del centre i de l\'empresa');
H2('3.4. Empresa on es realitza l\'FCT');
P('TravelgateX és una empresa tecnològica fundada el 2012 i ubicada al ParcBIT de Palma (Mallorca). Actua com a mercat B2B de connectivitat líder en el sector turístic global, i posa en contacte proveïdors de serveis de viatges (cadenes hoteleres, companyies aèries i distribuïdors) amb les empreses que els comercialitzen (Última Hora, 2022).');
P('Segons el seu organigrama corporatiu (TravelgateX, 2026, document intern), l\'empresa compta amb 104 persones repartides en sis nivells jeràrquics i cinc àrees: Tecnologia/IT, Comercial, Expansió, Financera i Persones, i Producte i Tecnologia (CTPO). L\'alumne treballa a l\'àrea de Producte i Tecnologia, dins de la línia d\'Enginyeria, tal com mostra la Taula ' + (tabN + 1) + '.');
TABLE('Ubicació de l\'alumne dins l\'estructura organitzativa de TravelgateX.', ['Nivell', 'Càrrec', 'Àrea'], [
  ['1', 'CEO', 'Direcció'],
  ['2', 'CTPO (Chief Technology & Product Officer)', 'Producte i Tecnologia (CTPO)'],
  ['3', 'Engineering Director', 'Enginyeria'],
  ['4', 'Engineering Manager', 'Enginyeria'],
  ['5', 'Squad Integration Manager', 'Squad d\'integracions'],
  ['6', '**Entry Integrations Engineer (alumne)**', 'Squad d\'integracions'],
], [1, 5, 4]);
P('L\'alumne s\'integra en un squad d\'integracions format per un Squad Integration Manager i cinc enginyers d\'integració i de programari de diferents nivells d\'experiència. Les seves tasques a l\'FCT són les assignades pel squad. [[Descriu aquí, en una o dues frases, les tasques concretes que fas a l\'FCT i indica el nom del tutor/a d\'empresa]].');
P('El projecte Vampírol és una proposta personal de l\'estudiant i es desenvolupa de manera totalment independent i externa a l\'empresa, en hores no presencials al domicili particular de l\'alumne.');
BREAK();

// ====================================================================
// 6
// ====================================================================
H1('6. Anàlisi de la competència');
H2('6.1. Situació actual: productes relacionats i cost');
P('En l\'actualitat existeixen diverses plataformes digitals per a jocs de rol, però cap no s\'adapta exactament a les necessitats de Vampírol. Els productes del mercat es poden classificar en quatre grans grups: companys específics de Vampire (GhoulApp, Demiplane), gestors de món i campanya generalistes (World Anvil, Kanka, Obsidian Portal), taulers virtuals VTT (Roll20, Foundry VTT) i la solució informal casolana (WhatsApp i Google Drive). Els preus orientatius de la Taula 3 provenen de les fonts indicades a la mateixa taula i es van consultar a l\'1 de novembre de 2026.');
tabN = 2; // les Taules 3 i 4 conserven el número de la 2a part
TABLE('Resum de productes analitzats, tipus i cost orientatiu (consultats a 01/11/2026).', ['Producte', 'Tipus d\'aplicació', 'Model de cost orientatiu', 'Font'], [
  ['GhoulApp', 'Company específic de Vampire: The Masquerade', 'Gratuït i sense anuncis (finançat via Patreon)', '(GhoulApp, 2026)'],
  ['Demiplane (NEXUS)', 'Eina digital oficial 5a edició (V5/V6)', 'Eines bàsiques gratis; llibres de pagament; subscripció <5 USD/mes', '(Demiplane, 2026)'],
  ['World Anvil', 'Gestor de móns i campanyes generalista', 'Pla gratuït limitat; subscripcions des de ~4,50 a 8,25 USD/mes', '(Automateed, 2026)'],
  ['Kanka', 'Wiki de campanya generalista', 'Pla gratuït amb límits; subscripcions des de ~4 USD/mes; opció autoallotjada', '(Kanka, 2022)'],
  ['Obsidian Portal', 'Gestor de campanyes generalista', 'Pla bàsic gratuït (2 campanyes); Ascendant 5-7 USD/mes', '(StartPlaying.Games, 2026) [[verifica la font d\'aquest preu]]'],
  ['Roll20', 'Tauler virtual (VTT) per a sessions en línia', 'Gratuït bàsic; Plus ~50 USD/any; Pro ~100 USD/any', '(Wargamer, 2026) [[verifica la font d\'aquest preu]]'],
  ['Foundry VTT', 'Tauler virtual (VTT) autoallotjat', 'Llicència única de 50 USD (només l\'amfitrió) + allotjament', '(Foundry Gaming, 2026)'],
  ['WhatsApp + Drive', 'Alternativa informal casolana', 'Gratuït (amb límits d\'emmagatzematge i nul·la organització)', 'Elaboració pròpia'],
  ['VAMPÍROL', 'Gestor de campanyes senzill i autoallotjat', 'Gratuït i de codi obert per als usuaris (allotjament propi)', 'Elaboració pròpia'],
], [2, 3, 4, 2.5]);

H3('Anàlisi individualitzada dels competidors');
P('**GhoulApp** (el competidor més proper): aplicació web no oficial gratuïta per a World of Darkness. Admet edicions V5, V20, Dark Ages i prova de V6. Inclou creador de fitxes, seguiment de XP, tirador de daus mecànic i gestor de cròniques (PNJ, mapes, sessions, notes i aprovació de sol·licituds) (GhoulApp, 2026). Motiu de diferenciació: depèn d\'un servidor tercer i la seva interfície pot ser massa complexa per a una taula petita que busca senzillesa i control total de dades.');
P('**Demiplane (Vampire NEXUS):** plataforma digital oficial de la 5a edició. Agrupa compendi de regles, eines de personatge i seguiment de sessions, però requereix comprar llibres digitals i pagar subscripció per compartir contingut (Demiplane, 2026). Motiu de diferenciació: centrat en V5, sense suport confirmat per a Edad Oscura i d\'accés privat de pagament.');
P('**World Anvil:** plataforma de worldbuilding i gestió de campanyes estil wiki, amb mapes interactius, cronologies i manuscrits (Automateed, 2026). Motiu de diferenciació: molt complexa, corba d\'aprenentatge elevada, privacitat de pagament i sense fitxes específiques de Vampiro.');
P('**Kanka:** gestor de campanyes tipus wiki molt flexible, basat en entitats (personatges, llocs, missions) i amb permisos per rol (Kanka, 2022). Motiu de diferenciació: és genèric, requereix configurar-ho tot des de zero i no porta les regles ni la fitxa automàtica de Vampiro.');
P('**Obsidian Portal:** plataforma tradicional de gestió de campanyes amb wiki i diari d\'aventures (StartPlaying.Games, 2026). Motiu de diferenciació: disseny obsolet, pàgines privades restringides al pla de pagament i sense adaptació al sistema narratiu de Vampiro.');
P('**Roll20 i Foundry VTT:** taulers virtuals dissenyats per jugar partides en línia amb mapes, fitxes i visió dinàmica (Wargamer, 2026; Foundry Gaming, 2026). Motiu de diferenciació: estan orientats a la sessió de combat en directe, no a la gestió organitzada del lore i la documentació de la crònica, i tenen un cost econòmic més elevat o una configuració complexa.');
P('**WhatsApp i Google Drive:** alternativa informal utilitzada actualment pel grup. Motiu de diferenciació: informació desordenada, pèrdua de missatges, duplicació de fitxers i impossibilitat d\'ocultar secrets del Narrador en carpetes compartides.');

H2('6.2. Avantatges i inconvenients dels productes respecte a Vampírol');
P('La Taula 4 compara els avantatges i inconvenients de cada producte respecte a Vampírol, a partir de les característiques i els preus documentats a les fonts citades a la Taula 3.');
TABLE('Comparació d\'avantatges i inconvenients de la competència respecte a Vampírol.', ['Producte', 'Avantatges respecte a Vampírol', 'Inconvenients respecte a Vampírol'], [
  ['GhoulApp (GhoulApp, 2026)', 'Molt complet, suport multi-edició, daus i sessions en directe', 'Depèn d\'un tercer, dades externes, sobrecarregat per a una taula petita'],
  ['Demiplane (Demiplane, 2026)', 'Llicència oficial, compendi integrat i integració amb Roll20', 'Cost elevat (llibres + subscripció), centrat en V5, nul·la atenció a Edad Oscura'],
  ['World Anvil (Automateed, 2026)', 'Extremadament potent en worldbuilding, mapes i cronologies', 'Interfície aclaparadora, privacitat de pagament, no té fitxes de Vampiro'],
  ['Kanka (Kanka, 2022)', 'Molt flexible, permisos per rol, versió autoallotjable', 'Totalment genèric, no inclou automatisme de regles de Vampiro'],
  ['Obsidian Portal (StartPlaying.Games, 2026)', 'Senzill i conegut per la comunitat', 'Disseny antic, opcions privades de pagament, generalista'],
  ['Roll20 / Foundry (Wargamer, 2026; Foundry Gaming, 2026)', 'Excel·lents per jugar la partida en viu (mapes i fitxes)', 'No resolen l\'organització del lore; car o complex d\'allotjar'],
  ['WhatsApp / Drive', 'Gratuït, accessible i d\'ús immediat', 'Informació dispersa, versions duplicades, nul·la gestió de secrets'],
], [2.5, 3.5, 3.5]);
tabN = 8; // seguim la numeració des de la Taula 8 (la 3.4 n'ha fet servir una)

H2('6.5. Webgrafia consultada');
P('Fonts directes i secundàries consultades a novembre de 2026. Comprova que aquesta llista coincideix amb la de la teva memòria i que totes les fonts citades al text hi apareixen:');
[
  'Automateed. (2026). Precios de World Anvil: niveles de gremio y guía de suscripción 2026. https://www.automateed.com/es/precios-world-anvil',
  'Demiplane. (2026). Subscription Benefits & Vampire: The Masquerade NEXUS FAQ. https://demiplane.com/blog/subscription-benefits',
  'Foundry Gaming. (2026). Frequently Asked Questions & Licensing. https://foundryvtt.com/article/faq/',
  'GhoulApp. (2026). What GhoulApp is & Chronicle Manager. https://help.ghoulapp.com/docs/start-here/what-is-ghoulapp',
  'Kanka. (2022). Changes to the Kanka free campaign tier. https://blog.kanka.io/2022/07/14/changes-to-kanka-free-campaign-tier',
  'StartPlaying.Games. (2026). The top lore tracking apps for game masters. https://startplaying.games/blog/posts/the-top-lore-tracking-apps-for-game-masters',
  'TravelgateX. (2026). Organigrama corporatiu [document intern].',
  'Última Hora. (2022). TravelgateX conecta los actores turísticos globales desde el ParcBIT. https://www.ultimahora.es/noticias/economico/2022/04/29/1727623/travelgatex-conecta-actores-turisticos.html',
  'Wargamer. (2026). Best virtual tabletops for tabletop RPGs. https://www.wargamer.com/virtual-tabletops',
].forEach(BUL);
BREAK();

// ====================================================================
// 8.3
// ====================================================================
figN = 10; // la figura de casos d'ús substitueix la Figura 11
H1('8. Fase d\'anàlisi');
H2('8.3. Diagrama de casos d\'ús');
P('El diagrama de casos d\'ús modela les interaccions entre els diferents perfils d\'usuari i el sistema web Vampírol, incloent-hi tots els requisits funcionals, el panell d\'administració i la distinció entre rols per campanya.');
H3('Actors del sistema');
BUL('**Usuari no registrat:** visitant que encara no s\'ha autenticat; només pot accedir al registre i a l\'inici de sessió.');
BUL('**Usuari autenticat (actor base):** usuari que ha iniciat sessió; pot crear una campanya o unir-se a una d\'existent amb un codi d\'invitació.');
BUL('**Jugador:** rol que s\'assigna **dins d\'una campanya concreta**. Pot consultar el contingut públic i modificar només les seves pròpies fitxes.');
BUL('**Narrador:** rol que s\'assigna **dins d\'una campanya concreta** i que hereta del Jugador. Gestiona la campanya, els PNJ i el bestiari, la biblioteca, la visibilitat i les notes secretes.');
BUL('**Administrador del sistema:** usuari amb permisos de personal (is_staff o superusuari) que accedeix al panell d\'administració de Django per supervisar usuaris, campanyes i dades.');
P('Els rols de Narrador i Jugador **no pertanyen al compte d\'usuari sinó a la participació en cada campanya** (taula MEMBRE_CAMPANYA, camp rol). Per això, un mateix usuari pot ser Narrador en una crònica i Jugador en una altra, amb aïllament total de dades entre cròniques (RF-11).');
H3('Relació de casos d\'ús');
TABLE('Relació de casos d\'ús i requisits funcionals que cobreixen.', ['Cas d\'ús', 'Descripció', 'Actor', 'Requisit'], [
  ['CU-01', 'Registrar-se al sistema: alta d\'un nou compte d\'usuari.', 'Usuari no registrat', 'RF-01'],
  ['CU-02', 'Iniciar i tancar sessió: validació de credencials i tancament segur.', 'Usuari no registrat / autenticat', 'RF-02'],
  ['CU-03', 'Gestionar campanyes: creació, modificació i eliminació d\'una crònica, i gestió de membres.', 'Usuari autenticat (Narrador de la campanya)', 'RF-03, RF-04'],
  ['CU-04', 'Unir-se a una campanya mitjançant el codi d\'invitació (s\'assigna el rol de Jugador).', 'Usuari autenticat', 'RF-04, RF-11'],
  ['CU-05', 'Gestionar la fitxa de personatge (PJ): creació, edició i actualització durant la partida.', 'Jugador i Narrador', 'RF-05'],
  ['CU-06', 'Consultar les fitxes de la campanya (dades públiques de la coterie).', 'Jugador i Narrador', 'RF-06'],
  ['CU-07', 'Gestionar PNJ i bestiari. Inclou el CU-08.', 'Narrador', 'RF-07'],
  ['CU-08', 'Controlar la visibilitat pública o privada i les notes secretes.', 'Narrador', 'RF-08'],
  ['CU-09', 'Pujar i gestionar recursos de la biblioteca. Inclou el CU-08.', 'Narrador', 'RF-09'],
  ['CU-10', 'Consultar i cercar la biblioteca i els PNJ públics.', 'Jugador i Narrador', 'RF-10'],
  ['CU-11', 'Accedir al panell d\'administració (Django Admin).', 'Administrador', 'RF-12'],
  ['CU-12', 'Gestionar usuaris, campanyes i dades globals. Inclòs en el CU-11.', 'Administrador', 'RF-12'],
  ['CU-13', 'Diari de sessions (millora opcional).', 'Narrador', 'RF-13'],
  ['CU-14', 'Mapa de campanya (millora opcional).', 'Narrador', 'RF-14'],
], [1, 5.5, 3, 1.6]);
FIG('casos_us.png', 'Diagrama de casos d\'ús de Vampírol amb actors, rols per campanya, panell d\'administració i relacions d\'inclusió.');
BREAK();

// ====================================================================
// 9. DISSENY
// ====================================================================
figN = 11; // les figures noves continuen des de la 12
H1('9. Fase de disseny');
P('En aquesta fase es defineix com s\'implementa la solució analitzada a l\'apartat anterior: el model relacional de la base de dades, el disseny de la interfície d\'usuari, el model estàtic del sistema, la infraestructura física i les maquetes de navegació.');

H2('9.1. Model relacional de la base de dades');
P('El model conceptual Entitat-Relació (apartat 8.2) s\'ha traduït al model relacional que implementa l\'ORM de Django sobre MariaDB. Respecte a l\'esbós inicial, la taula PERSONATGE_PJ s\'ha refinat per reflectir les quatre pàgines de la fitxa oficial de Vampiro: Edad Oscura 20è aniversari. Els comptadors que canvien durant la partida (sang, força de voluntat, camí i experiència) són columnes pròpies, i els blocs complexos s\'emmagatzemen en camps JSON temàtics. Així s\'eviten desenes de taules auxiliars amb relacions 1:1 i es poden ampliar els camps sense alterar l\'esquema físic.');
FIG('model_relacional.png', 'Model relacional de la base de dades de Vampírol amb claus primàries, claus foranes i cardinalitats.');
P('Les taules següents detallen els camps, els tipus i les restriccions de cada entitat.');
TABLE('Taula USUARI (auth_user, model natiu de Django).', ['Camp', 'Tipus', 'Restriccions'], [
  ['id', 'int', 'Clau primària'],
  ['username', 'varchar(150)', 'Únic, obligatori'],
  ['email', 'varchar(254)', 'Opcional'],
  ['password', 'varchar(128)', 'Hash de la contrasenya (mai en text pla)'],
  ['is_staff / is_superuser', 'bool', 'Accés al panell d\'administració'],
  ['date_joined', 'datetime', 'Automàtic'],
], [3, 2.5, 5]);
TABLE('Taula CAMPANYA.', ['Camp', 'Tipus', 'Restriccions'], [
  ['id', 'int', 'Clau primària'],
  ['narrador_id', 'int', 'Clau forana → USUARI (creador de la crònica)'],
  ['titol', 'varchar(120)', 'Obligatori'],
  ['descripcio', 'text', 'Opcional'],
  ['codi_invitacio', 'varchar(12)', 'Únic; generat automàticament (8 caràcters)'],
  ['data_creacio', 'datetime', 'Automàtic'],
], [3, 2.5, 5]);
TABLE('Taula MEMBRE_CAMPANYA.', ['Camp', 'Tipus', 'Restriccions'], [
  ['id', 'int', 'Clau primària'],
  ['usuari_id', 'int', 'Clau forana → USUARI'],
  ['campanya_id', 'int', 'Clau forana → CAMPANYA'],
  ['rol', 'varchar(20)', 'Valors: narrador o jugador (per defecte: jugador). El rol és per campanya'],
  ['data_unio', 'datetime', 'Automàtic'],
  ['(usuari_id, campanya_id)', '—', 'Restricció única composta: evita participacions duplicades'],
], [3, 2.5, 5]);
TABLE('Taula PERSONATGE_PJ.', ['Camp', 'Tipus', 'Restriccions / contingut'], [
  ['id', 'int', 'Clau primària'],
  ['campanya_id, jugador_id', 'int', 'Claus foranes → CAMPANYA i USUARI'],
  ['nom, clan, sire, naturalesa, conducta, concepte', 'varchar', 'Identitat del personatge (nom i clan obligatoris)'],
  ['generacio', 'smallint', 'Per defecte 12 (rang 7 a 13)'],
  ['imatge', 'image', 'Retrat, opcional'],
  ['cami, puntuacio_cami, aura', 'varchar / smallint', 'Camí moral i puntuació (1 a 10)'],
  ['forca_voluntat_max / _actual', 'smallint', 'Comptador de partida'],
  ['reserva_sang_max / _actual', 'smallint', 'Comptador de partida (màxim segons la generació)'],
  ['xp_total, xp_gastada', 'int', 'Experiència (mai negativa)'],
  ['atributs_json', 'JSON', 'Atributs físics, socials i mentals'],
  ['habilitats_json', 'JSON', 'Talents, tècniques i coneixements (amb espais lliures)'],
  ['poders_json', 'JSON', 'Disciplines, sendes i rituals'],
  ['virtuts_rerefons_json', 'JSON', 'Virtuts i rerefons (trasfondos)'],
  ['merits_defectes_json', 'JSON', 'Debilitat de clan, mèrits i defectes (nom, tipus, cost)'],
  ['altres_trets_json', 'JSON', 'Altres trets, trastorns i detall de l\'experiència gastada'],
  ['salut_armadura_json', 'JSON', 'Nivells de salut i armadura'],
  ['possessions_json', 'JSON', 'Monedes, armes, equip, refugi, terrenys i transport'],
  ['historia_json', 'JSON', 'Edat, descripció física, preludi, objectius i aliats'],
  ['notes_privades', 'text', 'Només visibles pel propietari i pel Narrador'],
], [3.5, 2, 5]);
TABLE('Taula PNJ_BESTIARI.', ['Camp', 'Tipus', 'Restriccions'], [
  ['id', 'int', 'Clau primària'],
  ['campanya_id', 'int', 'Clau forana → CAMPANYA'],
  ['nom, clan_especie', 'varchar', 'Nom obligatori'],
  ['tipus', 'varchar(20)', 'PNJ o Bèstia'],
  ['descripcio_publica, estadistiques', 'text', 'Visibles segons es_public'],
  ['notes_secretes', 'text', 'Només per al Narrador'],
  ['es_public', 'bool', 'Per defecte fals (privat)'],
  ['imatge', 'image', 'Opcional'],
], [3, 2.5, 5]);
TABLE('Taula RECURS.', ['Camp', 'Tipus', 'Restriccions'], [
  ['id', 'int', 'Clau primària'],
  ['campanya_id, autor_id', 'int', 'Claus foranes → CAMPANYA i USUARI'],
  ['titol', 'varchar(150)', 'Obligatori'],
  ['categoria', 'varchar(30)', 'Lore, Mapa, Regles o Document'],
  ['tipus_recurs', 'varchar(20)', 'Fitxer o Enllaç'],
  ['fitxer, url_externa', 'file / url', 'Un dels dos, segons el tipus'],
  ['descripcio', 'text', 'Opcional'],
  ['es_public', 'bool', 'Per defecte cert'],
  ['data_pujada', 'datetime', 'Automàtic'],
], [3, 2.5, 5]);

H2('9.2. Disseny de la interfície d\'usuari');
P('La interfície segueix una estètica fosca inspirada en el llibre de Vampiro: Edad Oscura, amb fons de pissarra carbó, panells de pedra fosca, bordes en roig sang envellit i detalls en or pergamí. Es construeix amb Bootstrap 5, una plantilla base comuna i fulls d\'estil i scripts separats de les plantilles HTML (cap codi JavaScript dins dels HTML).');
H3('Paleta de colors');
TABLE('Paleta de colors de la interfície.', ['Ús', 'Color', 'Codi'], [
  ['Fons general (pissarra carbó)', 'Gris molt fosc', '#111215'],
  ['Panells (pedra fosca)', 'Gris fosc', '#191B20'],
  ['Camps de formulari', 'Gris fosc profund', '#121317'],
  ['Bordes i cenefes', 'Roig sang envellit', '#7A1F1D'],
  ['Accions i accents', 'Carmesí oxidat', '#A82C28'],
  ['Títols de secció', 'Or envellit / pergamí', '#C5A880'],
  ['Text principal', 'Blanc ós', '#E6DFD3'],
], [4, 3, 2]);
H3('Tipografia');
P('Els títols utilitzen la tipografia **Cinzel** (d\'aire medieval) i els textos **Crimson Pro** (llegible i amb serifa), ambdues de Google Fonts.');
H3('Pantalles principals');
TABLE('Pantalles principals de l\'aplicació.', ['Pantalla', 'Funció'], [
  ['Portada', 'Presentació del projecte i accés a les cròniques'],
  ['Registre i inici de sessió', 'Alta i autenticació d\'usuaris'],
  ['Les meves cròniques', 'Llistat de cròniques, creació i unió amb codi d\'invitació'],
  ['Detall de la crònica', 'Membres amb el seu rol, personatges i accessos a PNJ i recursos'],
  ['Crear / editar personatge', 'Formulari guiat per les regles del llibre amb boles clicables, comptador de punts fix i avisos de validació'],
  ['Fitxa del personatge (consulta i partida)', 'Fitxa completa; el propietari i el Narrador poden actualitzar sang, voluntat, salut, experiència i notes durant la partida'],
  ['Panell d\'administració', 'Gestió global de dades (Django Admin)'],
], [3.5, 6.5]);
FIG('mapa_navegacio.png', 'Mapa de navegació de Vampírol (les pantalles de PNJ i recursos estan pendents).', 567, 500);

H2('9.3. Model estàtic del sistema (diagrama de classes)');
P('El diagrama de classes representa els models de Django (Campanya, MembreCampanya, PersonatgePJ, PnjBestiari i Recurs) juntament amb el model User natiu, amb els seus atributs, mètodes i relacions. La lògica de validació de la fitxa (conversió segura a enters, límits de rang, validació de JSON i aplicació dels canvis de partida) s\'ha separat dels models i de les vistes al mòdul fitxa.py.');
FIG('diagrama_classes.png', 'Diagrama de classes dels models de Vampírol.');

H2('9.4. Disseny de la infraestructura física');
P('La infraestructura es dissenya amb dues màquines virtuals de VirtualBox amb Ubuntu Server 24.04 LTS, connectades per una xarxa només d\'amfitrió (host-only). Aquesta separació en capes simula un entorn de producció: una màquina dedicada a l\'aplicació i una altra a la base de dades.');
FIG('infraestructura.png', 'Infraestructura física de Vampírol: dues màquines virtuals en xarxa interna.');
TABLE('Característiques de les màquines virtuals.', ['Element', 'VM1: servidor web', 'VM2: base de dades'], [
  ['Adreça IP (exemple)', '192.168.56.101', '192.168.56.102'],
  ['Programari', 'Apache 2.4 amb mod_wsgi, Python 3, Django', 'MariaDB 10.11 (opcional: phpMyAdmin)'],
  ['Serveis i ports', 'HTTPS (443); HTTP (80) redirigit a 443; VirtualHost vampirol.local', 'MySQL (3306)'],
  ['Tallafoc (UFW)', 'Permet 80, 443 i 22', 'Permet 22 i 3306 només des de la VM1'],
  ['Seguretat', 'Certificat TLS; DEBUG desactivat; clau secreta per variable d\'entorn', 'Usuari dedicat de la base de dades amb permisos només sobre vampirol_db'],
], [2.5, 4, 4]);
P('L\'aplicació es configura amb variables d\'entorn (clau secreta, mode de depuració, hosts permesos, orígens de confiança CSRF i dades de connexió a la base de dades), de manera que no hi ha cap credencial al codi font. Actualment el disseny és complet, però el desplegament real a les màquines virtuals encara no s\'ha fet (vegeu l\'apartat 12).');

H2('9.5. Wireframes i maquetes de navegació');
P('Les maquetes següents mostren les pantalles principals de la versió Beta en funcionament, i el mapa de navegació de l\'apartat 9.2 en descriu les relacions.');
FIGPLACE('Pantalla d\'inici de sessió.', 'captura de /login/');
FIGPLACE('Pantalla Les meves cròniques.', 'captura de /campanyes/');
FIGPLACE('Detall d\'una crònica amb els membres i els seus rols.', 'captura del detall de la crònica');
FIGPLACE('Formulari de creació de la fitxa amb la barra de punts fixa.', 'captura del formulari de creació, amb la barra de punts');
FIGPLACE('Fitxa del personatge en mode partida.', 'captura de la fitxa en consulta/partida');
BREAK();

// ====================================================================
// 10. PROVES
// ====================================================================
H1('10. Fase de proves');
P('Aquesta fase verifica que la versió Beta, amb funcionalitat reduïda, compleix els requisits establerts. La Beta inclou el registre i l\'accés, les cròniques amb rols per campanya, les fitxes de personatge (creació, edició i mode de partida) i el panell d\'administració. La galeria de PNJ i bestiari i la biblioteca de recursos tenen model de dades però encara no tenen interfície, i queden fora de la Beta.');

H2('10.1. Planificació de les proves');
P('Per planificar les proves s\'ha seguit aquest procés: comprendre els requisits, identificar els tipus de prova, dissenyar els casos de prova (objectiu, dades d\'entrada i resultat esperat), executar-los i documentar els resultats i les incidències.');
TABLE('Tipus de proves aplicades.', ['Tipus', 'Objectiu', 'Com s\'ha fet'], [
  ['Unitàries', 'Verificar funcions individuals (conversió i límit de valors, validació de JSON)', 'Proves automàtiques de Django'],
  ['D\'integració', 'Comprovar que vistes, models i permisos funcionen conjuntament (cròniques, fitxes, desat de partida)', 'Proves automàtiques de Django amb client HTTP simulat'],
  ['De seguretat', 'Injecció SQL, XSS, CSRF, contrasenyes xifrades i permisos', 'Proves automàtiques de Django'],
  ['Funcionals (interfície)', 'Validar el comportament de la interfície (boles, barra de punts, avisos, mode partida)', 'Comprovació manual per l\'autor'],
  ['D\'usabilitat', 'Valorar si la interfície és fàcil d\'utilitzar', 'Simulació i proves amb jugadors (apartat 10.7)'],
  ['De preproducció', 'Comprovar el funcionament a les màquines virtuals', 'Pendent (apartat 10.6)'],
], [2, 5, 3]);
H3('Entorn de proves');
BUL('Sistema operatiu: Windows 11, amb Python 3.13 i Django 6.1.');
BUL('Base de dades de proves: SQLite en memòria, creada i destruïda en cada execució.');
BUL('Execució: python manage.py test core -v 2');
BUL('Resultat global a 04/12/2026: **32 proves executades, 32 correctes**.');

H2('10.2. Cobertura de requisits');
TABLE('Estat de la Beta respecte als requisits funcionals.', ['Requisit', 'Descripció', 'Estat a la Beta', 'Proves'], [
  ['RF-01', 'Registre d\'usuaris', 'Implementat', 'TEST01, TEST02'],
  ['RF-02', 'Autenticació i sessió', 'Implementat', 'TEST03, TEST04'],
  ['RF-03', 'Creació i gestió de campanyes', 'Parcial (crear; falta editar i eliminar)', 'TEST05, TEST06'],
  ['RF-04', 'Invitació i unió a campanyes', 'Implementat (falta gestió de membres)', 'TEST07, TEST08, TEST09'],
  ['RF-05', 'Creació i edició de fitxes (PJ)', 'Implementat', 'TEST12 a TEST16, TEST18 a TEST25'],
  ['RF-06', 'Consulta de fitxes de la taula', 'Implementat', 'TEST17'],
  ['RF-07', 'Gestió de PNJ i bestiari', 'Pendent', '—'],
  ['RF-08', 'Control de visibilitat i secrets', 'Parcial (notes privades de la fitxa; falta PNJ i recursos)', 'TEST17'],
  ['RF-09', 'Biblioteca de recursos', 'Pendent', '—'],
  ['RF-10', 'Cerca i filtratge', 'Pendent', '—'],
  ['RF-11', 'Arquitectura multicampanya', 'Implementat', 'TEST10, TEST11'],
  ['RF-12', 'Panell d\'administració', 'Implementat (Django Admin amb els models registrats)', 'Comprovació manual'],
  ['RF-13, RF-14', 'Diari de sessions i mapa (opcionals)', 'No previst a la Beta', '—'],
], [1.3, 3.5, 3.5, 2.2]);

H2('10.3. Pla de proves dels mòduls principals');
const T = [
  ['Autenticació: vista registre', 'Nom d\'usuari nou i contrasenya vàlida repetida correctament', 'Usuari creat, sessió iniciada i redirecció a Les meves cròniques'],
  ['Autenticació: vista registre', 'Contrasenyes que no coincideixen', 'Usuari no creat; el formulari mostra l\'error'],
  ['Autenticació: vista iniciar_sessio', 'Credencials incorrectes i, després, correctes', 'Rebuig amb missatge d\'error amb les incorrectes; accés i redirecció amb les correctes'],
  ['Autenticació: llista de cròniques', 'Visita anònima a Les meves cròniques', 'Redirecció a la pàgina d\'inici de sessió'],
  ['Cròniques: vista crear_campanya', 'Títol vàlid', 'Crònica creada amb codi d\'invitació de 8 caràcters i el creador com a Narrador'],
  ['Cròniques: vista crear_campanya', 'Títol buit', 'La crònica no es crea'],
  ['Cròniques: vista unirse_campanya', 'Codi d\'invitació vàlid (escrit en minúscules)', 'Es crea la participació amb rol de Jugador'],
  ['Cròniques: vista unirse_campanya', 'Codi inexistent', 'No es crea cap participació'],
  ['Cròniques: vista unirse_campanya', 'El mateix codi enviat dues vegades', 'Una sola participació'],
  ['Cròniques: rols per campanya', 'Mateix usuari en dues cròniques', 'Narrador en una i Jugador en l\'altra'],
  ['Cròniques: vista detall_campanya', 'Usuari que no és membre de la crònica', 'Error 404'],
  ['Fitxa: vista crear_personatge', 'Nom, clan, força 3, generació 11 i sang 12', 'Fitxa guardada amb les dades correctes'],
  ['Fitxa: vista crear_personatge', 'Nom buit', 'La fitxa no es crea'],
  ['Fitxa: validació de dades', 'Força "abc", XP negatiu i generació 99', 'Sense error de servidor: força 1, XP 0 i generació limitada a 13'],
  ['Fitxa: regla del clan Nosferatu', 'Aparença 0 per a Nosferatu i per a Ventrue', 'Nosferatu pot tenir 0; la resta té mínim 1'],
  ['Fitxa: permisos de creació', 'Usuari que no és membre de la crònica', 'Error 404'],
  ['Fitxa: notes privades', 'Consulta del propietari, del Narrador i d\'un altre jugador', 'Només el propietari i el Narrador veuen les notes'],
  ['Fitxa: vista editar_personatge', 'Canvi de nom pel propietari', 'El personatge es modifica i no es duplica'],
  ['Fitxa: permisos d\'edició', 'Un altre jugador intenta editar la fitxa', 'Error 403 i dades intactes'],
  ['Fitxa: permisos d\'edició', 'El Narrador obre l\'edició', 'Accés permès'],
  ['Fitxa: edició', 'Editar una fitxa amb un nivell de salut marcat', 'La salut es conserva'],
  ['Partida: desat de sessió', 'Sang 99 i voluntat -4', 'Valors limitats entre 0 i el màxim'],
  ['Partida: desat de sessió', 'Salut, XP, un atribut i una habilitat', 'Tots els canvis es guarden'],
  ['Partida: desat de sessió', 'Un atribut que no existeix a la fitxa', 'S\'ignora'],
  ['Partida: permisos i mètode', 'Altre jugador i petició GET', 'Error 403 i error 405; dades intactes'],
  ['Seguretat: injecció SQL', 'Codi d\'invitació amb \' OR \'1\'=\'1', 'No dona accés a cap crònica'],
  ['Seguretat: injecció SQL', 'Nom d\'usuari amb \' -- al formulari d\'accés', 'Sessió no iniciada'],
  ['Seguretat: XSS', 'Nom de personatge amb etiqueta de script', 'El text s\'escapa i no s\'executa'],
  ['Seguretat: CSRF', 'Petició POST sense token CSRF', 'Error 403 i cap dada creada'],
  ['Seguretat: contrasenyes', 'Consulta de la contrasenya guardada d\'un usuari', 'Està xifrada (hash), no en text pla'],
  ['Utilitats: conversió d\'enters', '"7", "abc", -5 i 50 amb límit 10', '7; valor per defecte; 0; 10'],
  ['Utilitats: validació de JSON', 'JSON mal format i JSON de tipus incorrecte', 'Es descarten i s\'usa un valor buit'],
];
T.forEach((t, i) => {
  const id = 'TEST' + String(i + 1).padStart(2, '0');
  KV(id, [['Quin mòdul es comprova?', t[0]], ['Dades d\'entrada', t[1]], ['Sortida esperada', t[2]], ['Sortida obtinguda', 'Coincideix amb l\'esperada (correcte).']]);
});
P('Durant l\'execució de les proves es va detectar i corregir un error real: en refactoritzar l\'edició de la fitxa s\'havia perdut l\'actualització del nom, i la prova TEST18 el va revelar abans del desplegament.');

H2('10.4. Proves funcionals de la interfície');
P('El comportament de la interfície (JavaScript) s\'ha comprovat manualment, ja que les proves automàtiques cobreixen el servidor. L\'autor va verificar, amb les dades reals de la Beta, els punts de la Taula ' + (tabN + 1) + '.');
TABLE('Comprovacions manuals de la interfície.', ['Funció', 'Comprovació'], [
  ['Boles clicables', 'Es poden posar i treure punts en tornar a clicar la mateixa bola'],
  ['Barra de punts fixa', 'La barra de punts gratuïts es manté visible en fer scroll'],
  ['Avisos de validació', 'Surten avisos en superar els topes de repartiment, en gastar punts gratuïts de més, amb defectes superiors a 7 i en escriure lletres en camps numèrics'],
  ['Desplegables', 'No es poden repetir disciplines, rerefons, mèrits ni defectes'],
  ['Camí i Força de Voluntat', 'Se sincronitzen amb les virtuts i el cost en punts gratuïts s\'aplica'],
  ['Edició de la fitxa', 'El formulari es carrega amb les dades guardades'],
  ['Mode partida', 'Es poden actualitzar sang, voluntat, salut, experiència i notes, i es guarden'],
], [3, 7]);
P('Resultat: funcionament general correcte amb alguns detalls de polit pendents, que s\'inclouen a la fase de correcció d\'errors.');

H2('10.5. Conclusions de les proves');
BUL('Les funcions bàsiques (accés, cròniques, rols per campanya i fitxa de personatge) funcionen segons els requisits.');
BUL('Els permisos impedeixen que un jugador modifiqui fitxes alienes o vegi les notes privades d\'altres jugadors, i que un usuari aliè accedeixi a una crònica.');
BUL('L\'aplicació és resistent a injecció SQL, XSS i a peticions sense token CSRF, i les contrasenyes no es guarden en text pla.');
BUL('Queden fora de la Beta, i per tant sense proves, PNJ i bestiari, biblioteca de recursos i cerca.');
BUL('Queden pendents proves de seguretat addicionals (límit d\'intents sobre els codis d\'invitació i validació de fitxers pujats) i les proves de rendiment.');

H2('10.6. Proves a l\'entorn de preproducció (màquines virtuals)');
P('Un cop desplegada l\'aplicació a les dues màquines virtuals, es repetiran les proves en un entorn que simula la producció. Aquestes proves es realitzaran abans del lliurament final.');
TABLE('Proves previstes a l\'entorn de preproducció.', ['Prova', 'Resultat esperat', 'Estat'], [
  ['Accés a https://vampirol.local des de l\'amfitrió', 'Es carrega la portada amb certificat HTTPS', 'Pendent'],
  ['HTTP redirigeix a HTTPS', 'Redirecció automàtica al port 443', 'Pendent'],
  ['La VM1 es connecta a MariaDB a la VM2', 'Connexió correcta amb l\'usuari dedicat', 'Pendent'],
  ['Connexió a MariaDB des d\'una IP no autoritzada', 'Rebutjada pel tallafoc', 'Pendent'],
  ['Execució de les migracions i del conjunt de proves', 'Totes les proves correctes sobre MariaDB', 'Pendent'],
  ['Recorregut complet: registre, crònica, fitxa i partida', 'Funciona igual que en local', 'Pendent'],
  ['Fitxers estàtics i de mitjans', 'S\'ofereixen correctament pel servidor web', 'Pendent'],
], [4.5, 4, 1.5]);

H2('10.7. Proves d\'usabilitat');
H3('Simulació: avaluació de l\'autor');
P('L\'autor va recórrer la Beta actuant com a Narrador i com a Jugador i va anotar els problemes d\'ús. Cada problema es va corregir en iteracions successives, com mostra la Taula ' + (tabN + 1) + '.');
TABLE('Problemes d\'usabilitat detectats i correccions aplicades.', ['Problema detectat', 'Correcció aplicada'], [
  ['Es podien superar els topes de repartiment sense cap avís', 'Avisos en una barra fixa i confirmació en desar'],
  ['Calia pujar contadors per posar o treure punts', 'Boles clicables com a la fitxa original; es treuen en tornar a clicar'],
  ['La barra de punts es perdia en fer scroll', 'Barra de punts fixa'],
  ['Es podia afegir dues vegades la mateixa disciplina o el mateix mèrit', 'Desplegables que amaguen les opcions ja triades'],
  ['Camí i Força de Voluntat no seguien les virtuts', 'Càlcul automàtic i cost en punts gratuïts'],
  ['Una fitxa guardada no es podia editar', 'Edició completa de la fitxa'],
  ['La fitxa de consulta no tenia boles i no era editable en partida', 'Fitxa de partida editable (sang, voluntat, salut, XP, notes)'],
  ['Faltaven seccions de la fitxa oficial (sendes, rituals, armadura, equip, experiència)', 'Seccions afegides'],
  ['La paleta de colors era poc llegible', 'Nova paleta inspirada en el llibre'],
], [5, 5]);
H3('Proves amb jugadors');
P('Es faran proves amb dos o tres jugadors de la taula, que recorreran les tasques principals i valoraran l\'experiència. La Taula ' + (tabN + 1) + ' recull el format dels resultats.');
TABLE('Resultats de les proves d\'usabilitat amb jugadors (a completar).', ['Participant', 'Tasca', 'Temps', 'Dificultats', 'Valoració (1-5)', 'Suggeriments'], [
  ['[[Jugador 1]]', 'Unir-se a una crònica i crear una fitxa', '[[ ]]', '[[ ]]', '[[ ]]', '[[ ]]'],
  ['[[Jugador 2]]', 'Actualitzar la fitxa durant la partida', '[[ ]]', '[[ ]]', '[[ ]]', '[[ ]]'],
], [2, 3, 1, 2, 1.5, 2.5]);
BREAK();

// ====================================================================
// 11. RECURSOS I COSTOS
// ====================================================================
H1('11. Anàlisi de recursos i costos');
P('Aquest apartat desglossa els recursos necessaris per desenvolupar Vampírol i el seu cost, a partir de les 60 hores de la planificació inicial.');
H2('11.1. Recursos');
BUL('**Recursos humans:** el desenvolupament es fa de manera individual. L\'autor assumeix els perfils de cap de projecte, analista, dissenyador, programador, tècnic de sistemes i tester, amb una dedicació prevista de 60 hores.');
BUL('**Recursos materials:** un portàtil personal ASUS ROG Strix GL704GM (processador Intel Core i7-8750H de 12 fils, 32 GB de RAM, Windows 11 Pro) per a la programació i les proves. L\'entorn de preproducció es munta amb màquines virtuals sobre el mateix equip, per la qual cosa no cal maquinari addicional.');
BUL('**Eines de desenvolupament:** Visual Studio Code, Git i GitHub (pla gratuït), tots sense cost.');
BUL('**Subministraments:** electricitat i connexió a Internet, calculats proporcionalment a les hores dedicades.');
H3('Llicències de programari');
TABLE('Llicències del programari utilitzat.', ['Programari', 'Llicència', 'Cost'], [
  ['Python', 'PSF (lliure)', '0 €'],
  ['Django', 'BSD', '0 €'],
  ['Pillow', 'HPND (lliure)', '0 €'],
  ['Bootstrap 5', 'MIT', '0 €'],
  ['MariaDB', 'GPL', '0 €'],
  ['Apache HTTP Server', 'Apache 2.0', '0 €'],
  ['Ubuntu Server', 'Lliure', '0 €'],
  ['VirtualBox', 'GPL', '0 €'],
  ['Visual Studio Code, Git i GitHub (pla gratuït)', 'Lliure o gratuït', '0 €'],
], [5, 3, 2]);
P('**El cost total de llicències és de 0 €**, ja que tot el programari és lliure o gratuït.');

H2('11.2. Estimació d\'hores segons perfils');
P('Les 60 hores de la planificació inicial es distribueixen entre els perfils professionals que assumeix l\'autor. Les hores per perfil s\'han assignat a partir de les tasques de la planificació.');
TABLE('Distribució prevista d\'hores per perfil.', ['Perfil', 'Tasques de la planificació', 'Hores'], [
  ['Cap de projecte', 'Lliuraments i redacció de la documentació (T5, T22, T23, T24, T25)', '12'],
  ['Analista', 'Recursos, requisits, model E/R, casos d\'ús, model relacional i diagrama de classes (T1, T2, T3, T4, T6, T8)', '13'],
  ['Dissenyador', 'Disseny de la interfície i wireframes (T7)', '3'],
  ['Programador', 'Entorn i esquelet, rols, cròniques, fitxes, PNJ i recursos, plantilles i correcció d\'errors (T10 a T15, T18)', '19'],
  ['Tècnic de sistemes', 'Infraestructura, màquines virtuals, Apache, MariaDB i HTTPS (T9, T19, T20, T21)', '8'],
  ['Tester', 'Proves funcionals, de seguretat i d\'usabilitat (T16, T17)', '5'],
  ['**Total**', '', '**60**'],
], [2.5, 6, 1.2]);
P('Les hores de cada perfil s\'han calculat sumant les hores estimades de les tasques de la planificació inicial que corresponen a cada perfil; el total coincideix amb les 60 hores previstes.');
H3('Cost del personal');
P('Les tarifes horàries s\'han estimat per a perfils de nivell júnior en el sector de les tecnologies de la informació i són una aproximació de l\'autor, no provenen d\'una font publicada.');
TABLE('Cost de les hores per perfil.', ['Perfil', 'Hores', 'Tarifa (€/h)', 'Cost (€)'], [
  ['Cap de projecte', '12', '35,00', '420,00'],
  ['Analista', '13', '30,00', '390,00'],
  ['Dissenyador', '3', '25,00', '75,00'],
  ['Programador', '19', '28,00', '532,00'],
  ['Tècnic de sistemes', '8', '28,00', '224,00'],
  ['Tester', '5', '20,00', '100,00'],
  ['**Subtotal personal**', '**60**', '', '**1.741,00**'],
], [4, 1.5, 2.5, 2.5]);

H2('11.3. Costos');
H3('Cost de desenvolupament');
TABLE('Costos de desenvolupament.', ['Concepte', 'Quantitat', 'Cost unitari', 'Cost total'], [
  ['Hores de personal', '60 h', 'Segons perfil', '1.741,00 €'],
  ['Amortització del portàtil', '60 h', '0,1683 €/h', '10,10 €'],
  ['Electricitat i Internet', '60 h', '0,30 €/h', '18,00 €'],
  ['Llicències de programari', '—', '0 €', '0,00 €'],
  ['**Subtotal desenvolupament**', '', '', '**1.769,10 €**'],
], [4, 2, 3, 2.5]);
P('L\'amortització del portàtil es calcula en proporció a la seva vida útil: cost del portàtil ÷ hores totals de vida útil × hores dedicades al projecte. S\'estima que el portàtil va costar uns 1.400 € i que té una vida útil de 4 anys, utilitzat 8 hores al dia, 5 dies a la setmana. Les hores totals de vida útil són: 4 anys × 52 setmanes × 5 dies × 8 hores = 8.320 hores. El cost per hora és 1.400 € ÷ 8.320 h = 0,1683 €/h, i per a les 60 hores del projecte: 0,1683 × 60 = 10,10 €.');
P('El cost d\'electricitat i Internet s\'estima en 0,30 € per hora de treball (consum del portàtil i part proporcional de la connexió a Internet), de manera que per a 60 hores són 18,00 €.');
H3('Cost de producció');
TABLE('Costos de producció.', ['Concepte', 'Quantitat', 'Cost unitari', 'Cost total'], [
  ['Màquines virtuals (VirtualBox sobre equip propi)', '2', '0 €', '0 €'],
  ['Domini (vampirol.local, intern)', '1', '0 €', '0 €'],
  ['Certificat TLS (autosignat)', '1', '0 €', '0 €'],
  ['**Subtotal producció**', '', '', '**0 €**'],
], [5, 1.5, 2, 2]);
P('En una posada en producció real, caldria afegir el cost d\'un servidor d\'allotjament (VPS), un domini i un certificat. En aquest projecte, l\'entorn es simula de manera local.');
H3('Cost total del projecte');
TABLE('Resum del cost total del projecte.', ['Bloc', 'Cost'], [
  ['Desenvolupament (personal, portàtil, electricitat i Internet, llicències)', '1.769,10 €'],
  ['Producció (màquines virtuals, domini i certificat)', '0,00 €'],
  ['**Cost total**', '**1.769,10 €**'],
], [7, 3]);
P('El cost total estimat del projecte és de **1.769,10 €**, dels quals el 98,4 % correspon a les hores de personal. El cost de llicències i de producció és nul perquè tot el programari és lliure i l\'entorn s\'executa sobre maquinari propi.');
BREAK();

// ====================================================================
// 12. RELACIÓ DEL COMPLIMENT DE TASQUES
// ====================================================================
H1('12. Relació final del compliment de les tasques');
P('Aquest apartat compara el cronograma previst, conservat com a línia base, amb el resultat real a 4 de desembre de 2026, i explica les desviacions detectades.');
H2('12.1. Cronograma inicial');
P('El cronograma inicial es va elaborar a GitHub Projects (Figures 3 a 5 de la memòria) i es conserva sense modificacions com a referència.');
FIGPLACE('Còpia del cronograma inicial previst a GitHub Projects.', 'captura de la vista Roadmap de GitHub Projects amb la planificació inicial');
H2('12.2. Comparació entre el previst i el real');
TABLE('Compliment de les tasques: previst i resultat real a 04/12/2026.', ['Codi', 'Tasca', 'Previst (inici - fi)', 'Hores', 'Estat real', 'Observacions'], [
  ['F0.1', 'Proposta inicial', '09/10 - 11/10', '0', 'Completada', ''],
  ['F0.2', 'Competència i cronograma (1a part)', '30/10 - 01/11', '0', 'Completada', ''],
  ['T1', 'Recursos de programari', '02/11 - 04/11', '2', 'Completada', ''],
  ['T2', 'Requisits funcionals i no funcionals', '03/11 - 07/11', '3', 'Completada', ''],
  ['T3', 'Model E/R', '08/11 - 11/11', '3', 'Completada', ''],
  ['T4', 'Diagrama de casos d\'ús', '10/11 - 12/11', '2', 'Completada', 'Revisat en aquesta entrega'],
  ['T5', 'Lliurament de la 2a part', '14/11 - 18/11', '2', 'Completada (APTE)', ''],
  ['T6', 'Model relacional', '12/11 - 14/11', '2', 'Completada amb retard', 'Redactat a l\'apartat 9.1'],
  ['T7', 'Interfície i wireframes', '15/11 - 19/11', '3', 'Parcial', 'Interfície feta; captures a l\'apartat 9.5'],
  ['T8', 'Diagrama de classes', '19/11 - 21/11', '1', 'Completada amb retard', 'Apartat 9.3'],
  ['T9', 'Infraestructura física', '21/11 - 22/11', '1', 'Dissenyada amb retard', 'Desplegament pendent'],
  ['T10', 'Entorn, Git i esquelet Django', '05/11 - 08/11', '2', 'Completada amb retard', 'Repositori creat el 15/11; primer codi al repositori el 04/12 [[confirma la data real d\'inici]]'],
  ['T11', 'Registre, accés i rols', '07/11 - 14/11', '3', 'Completada amb retard', ''],
  ['T12', 'Cròniques i permisos', '18/11 - 25/11', '3', 'Completada amb retard', ''],
  ['T13', 'Fitxes (versió simplificada)', '21/11 - 29/11', '4', 'Completada i ampliada', 'S\'ha implementat la fitxa oficial completa'],
  ['T14', 'Galeria PNJ/bestiari i recursos', '24/11 - 02/12', '4', 'No iniciada', 'Només hi ha els models; reprogramada del 05/12 al 07/12'],
  ['T15', 'Plantilles HTML/CSS i interfície', '26/11 - 02/12', '2', 'Completada en gran part', 'Detalls per polir'],
  ['T16', 'Pla de proves funcionals i seguretat', '29/11 - 03/12', '3', 'Completada amb retard', '32 proves automàtiques'],
  ['T17', 'Proves d\'usabilitat amb jugadors', '01/12 - 03/12', '2', 'Parcial', 'Simulació feta; proves reals pendents'],
  ['T18', 'Correcció d\'errors', '07/12 - 09/12', '1', 'En curs', 'Ja s\'han corregit errors detectats'],
  ['T19', 'Creació de les 2 màquines virtuals i la xarxa', '20/11 - 24/11', '2', 'No iniciada', 'Reprogramada: 05/12 - 06/12'],
  ['T20', 'Apache, MariaDB i desplegament', '26/11 - 30/11', '3', 'No iniciada', 'Reprogramada: 06/12 - 08/12'],
  ['T21', 'HTTPS, VirtualHost i tallafoc', '30/11 - 02/12', '2', 'No iniciada', 'Reprogramada: 08/12 - 09/12'],
  ['T22', 'Lliurament de la 3a part', '29/11 - 04/12', '3', 'Completada', 'Lliurada el 04/12'],
  ['T23 a T25', 'Documentació final, vídeo i lliurament', '05/12 - 10/12', '7', 'Pendent', 'Dins del termini'],
], [1.1, 3.2, 2, 0.9, 2.2, 3.4]);
NOTE('Afegeix a la taula anterior les columnes "Inici real", "Fi real" i "Hores reals" a partir de GitHub Projects (aquests camps només els tens tu).');
H2('12.3. Desviacions detectades');
BUL('**La implementació va començar molt més tard del previst.** Les tasques T10 a T15, previstes del 5/11 al 2/12, es van fer majoritàriament al desembre. [[Confirma i explica la causa: per exemple, la dedicació al projecte va competir amb les pràctiques a l\'empresa (FCT) i amb altres lliuraments.]]');
BUL('**La fitxa de personatge va créixer respecte a la versió simplificada planificada (T13).** S\'ha implementat la fitxa oficial completa amb regles de creació, edició i mode de partida. Va costar més de les 4 hores previstes i és la causa principal de l\'endarreriment de la resta de tasques.');
BUL('**Les dues màquines virtuals i el desplegament (T19 a T21) no s\'han fet.** Depenien de tenir la Beta acabada. Es mantenen com a objectiu, amb les dues màquines tal com es va planificar, i es faran entre el 5 i el 9/12.');
BUL('**La galeria de PNJ i bestiari i la biblioteca de recursos (T14) queden fora de la Beta.** Es limita la Beta als mòduls essencials de la funcionalitat reduïda que demana la fase de proves, i s\'afegiran en la fase de correcció.');
BUL('**Les proves d\'usabilitat amb jugadors (T17) es faran la setmana següent.** Mentrestant es presenta una simulació d\'avaluació.');
H2('12.4. Actualització del cronograma');
P('Un cop conegudes les desviacions, el cronograma i el tauler Kanban de GitHub Projects s\'han actualitzat perquè reflecteixin l\'estat real: les tasques completades figuren a la columna de finalitzades i les pendents tenen noves dates a partir del 5 de desembre.');
FIGPLACE('Cronograma actualitzat amb l\'estat real a 04/12/2026.', 'captura del Roadmap de GitHub Projects actualitzat');
FIGPLACE('Tauler Kanban actualitzat amb l\'estat real a 04/12/2026.', 'captura del tauler Kanban actualitzat');

// ====================================================================
const doc = new Document({
  creator: 'Albert Montes Miracle',
  title: 'Vampírol — Documentació del projecte (3a part)',
  styles: {
    default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 32, bold: true, font: FONT, color: '1F3864' }, paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 28, bold: true, font: FONT, color: '2F5496' }, paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 24, bold: true, font: FONT, color: '2F5496' }, paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 } },
    ],
  },
  numbering: { config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1417, right: 1417, bottom: 1417, left: 1417 } } },
    children: body,
  }],
});

Packer.toBuffer(doc).then(buf => { fs.writeFileSync(OUT, buf); console.log('OK', OUT, buf.length); });
