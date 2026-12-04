// ============================================================================
// #region 1. CONSTANTES Y TABLAS OFICIALES (VEO20)
// ============================================================================

const ESTRUCTURA_ATRIBUTS = [
    { titol: "Físicos", clau: "fisics", items: [
        { name: "forca", label: "Fuerza" },
        { name: "destresa", label: "Destreza" },
        { name: "resistencia", label: "Resistencia" }
    ]},
    { titol: "Sociales", clau: "socials", items: [
        { name: "carisma", label: "Carisma" },
        { name: "manipulacio", label: "Manipulación" },
        { name: "aparenca", label: "Apariencia" }
    ]},
    { titol: "Mentales", clau: "mentals", items: [
        { name: "percepcio", label: "Percepción" },
        { name: "inteligencia", label: "Inteligencia" },
        { name: "astucia", label: "Astucia" }
    ]}
];

const ESTRUCTURA_HABILITATS = [
    { titol: "Talentos", clau: "talents", prefixExtra: "extra_talent", items: [
        { name: "hab_alerta", label: "Alerta" },
        { name: "hab_atletisme", label: "Atletismo" },
        { name: "hab_consciencia", label: "Conciencia" },
        { name: "hab_empatia", label: "Empatía" },
        { name: "hab_expressio", label: "Expresión" },
        { name: "hab_intimidacio", label: "Intimidación" },
        { name: "hab_lideratge", label: "Liderazgo" },
        { name: "hab_baralla", label: "Pelea" },
        { name: "hab_prestidigitacio", label: "Prestidigitación" },
        { name: "hab_subterfugi", label: "Subterfugio" }
    ]},
    { titol: "Técnicas", clau: "tecniques", prefixExtra: "extra_tecnica", items: [
        { name: "hab_artesania", label: "Artesanía" },
        { name: "hab_comerc", label: "Comercio" },
        { name: "hab_equitacio", label: "Equitación" },
        { name: "hab_etiqueta", label: "Etiqueta" },
        { name: "hab_interpretacio", label: "Interpretación" },
        { name: "hab_armes", label: "Pelea con Armas" },
        { name: "hab_sigil", label: "Sigilo" },
        { name: "hab_supervivencia", label: "Supervivencia" },
        { name: "hab_tir_arc", label: "Tiro con Arco" },
        { name: "hab_tracte_animals", label: "Trato con Animales" }
    ]},
    { titol: "Conocimientos", clau: "coneixements", prefixExtra: "extra_coneixement", items: [
        { name: "hab_academicisme", label: "Academicismo" },
        { name: "hab_enigmes", label: "Enigmas" },
        { name: "hab_investigacio", label: "Investigación" },
        { name: "hab_lleis", label: "Leyes" },
        { name: "hab_medicina", label: "Medicina" },
        { name: "hab_ocultisme", label: "Ocultismo" },
        { name: "hab_politica", label: "Política" },
        { name: "hab_sab_popular", label: "Sabiduría Popular" },
        { name: "hab_senescal", label: "Senescal" },
        { name: "hab_teologia", label: "Teología" }
    ]}
];

const ESTRUCTURA_VIRTUTS = [
    { name: "virtut_conciencia", label: "Conciencia / Convicción" },
    { name: "virtut_autocontrol", label: "Autocontrol / Instinto" },
    { name: "virtut_coratge", label: "Coraje" }
];

const ARQUETIPS_VEO20 = [
    "Ansioso de Emociones", "Arquitecto", "Autócrata", "Bellaco", "Bestia",
    "Bravucón", "Bufón", "Camaleón", "Celebrante", "Competidor",
    "Confabulador", "Conformista", "Defensor", "Depravado", "Diletante",
    "Enigma", "Fanático", "Filósofo", "Gallardo", "Gurú", "Hedonista",
    "Hosco", "Idealista", "Juez", "Mártir", "Masoquista", "Mercenario",
    "Monstruo", "Niño", "Ojo de la Tormenta", "Pedagogo", "Penitente",
    "Perfeccionista", "Protector", "Rebelde", "Repulsivo", "Sádico",
    "Soldado", "Solitario", "Superviviente", "Tirano", "Tradicionalista",
    "Visionario"
];

const DISCIPLINES_V20 = [
    "Animalismo", "Auspex", "Celeridad", "Dementación", "Dominación",
    "Fortaleza", "Mortis", "Nigromancia", "Ofuscación", "Obtenebración",
    "Potencia", "Presencia", "Protean", "Quimerismo", "Quietus",
    "Serpentis", "Taumaturgia", "Taumaturgia Oscura", "Valeren",
    "Vicisitud", "Visceratika", "Daimoinon", "Obeah", "Temporis",
    "Hechicería Koldúnica", "Misticismo del Abismo"
];

const SENDES_V20 = [
    "Senda de la Sangre (Taumaturgia)",
    "Senda de la Seducción de las Llamas (Taumaturgia)",
    "Senda del Movimiento Mental (Taumaturgia)",
    "Senda de la Conjuración (Taumaturgia)",
    "Senda de la Corrupción (Taumaturgia)",
    "Control Atmosférico (Taumaturgia)",
    "Senda del Sepulcro (Nigromancia)",
    "Senda de las Cenizas (Nigromancia)",
    "Senda de los Huesos (Nigromancia)",
    "Senda del Cadáver (Mortis)",
    "Senda de la Putrefacción (Mortis)"
];

const RITUALS_V20 = [
    { grup: "Taumaturgia (Nivel 1)", nom: "Pureza de la Carne", nivell: 1 },
    { grup: "Taumaturgia (Nivel 1)", nom: "Toque del Sanador", nivell: 1 },
    { grup: "Taumaturgia (Nivel 1)", nom: "Defensa del Refugio Sagrado", nivell: 1 },
    { grup: "Taumaturgia (Nivel 2)", nom: "Caminante sobre Fuego", nivell: 2 },
    { grup: "Taumaturgia (Nivel 2)", nom: "Wanga", nivell: 2 },
    { grup: "Taumaturgia (Nivel 2)", nom: "Comunión con el Espíritu", nivell: 2 },
    { grup: "Taumaturgia (Nivel 3)", nom: "Contrato de Sangre", nivell: 3 },
    { grup: "Taumaturgia (Nivel 3)", nom: "Llamar a los Antiguos", nivell: 3 },
    { grup: "Taumaturgia (Nivel 4)", nom: "Protección contra el Círculo", nivell: 4 },
    { grup: "Taumaturgia (Nivel 5)", nom: "Abandonar los Grilletes", nivell: 5 },
    { grup: "Taumaturgia (Nivel 5)", nom: "Rito de Marduk Muerto y Resucitado", nivell: 5 },
    { grup: "Nigromancia / Mortis (Nivel 1)", nom: "Llamada del Sepulturero", nivell: 1 },
    { grup: "Nigromancia / Mortis (Nivel 2)", nom: "Mano de Gloria", nivell: 2 },
    { grup: "Nigromancia / Mortis (Nivel 2)", nom: "Memento Mori", nivell: 2 },
    { grup: "Nigromancia / Mortis (Nivel 3)", nom: "Negación de Antonius", nivell: 3 },
    { grup: "Nigromancia / Mortis (Nivel 4)", nom: "Frío del Olvido", nivell: 4 },
    { grup: "Nigromancia / Mortis (Nivel 5)", nom: "Estancia Órfica", nivell: 5 },
    { grup: "Nigromancia / Mortis (Nivel 5)", nom: "Trucar la Balanza de Hades", nivell: 5 }
];

const REREFONS_V20 = [
    "Aliados", "Contactos", "Criados", "Dominio", "Estatus",
    "Fama", "Generación", "Identidad Alternativa", "Influencia",
    "Mentor", "Posición Militar", "Rebaño", "Recursos", "Refugio", "Reliquia"
];

const MERITS_V20 = [
    { grup: "Físicos", nom: "Alimentación Engañosa", cost: 1 },
    { grup: "Físicos", nom: "Ambidiestro", cost: 1 },
    { grup: "Físicos", nom: "Equilibrio Felino", cost: 1 },
    { grup: "Físicos", nom: "Sentido Agudo", cost: 1 },
    { grup: "Físicos", nom: "Tolerancia al Dolor", cost: 2 },
    { grup: "Físicos", nom: "Temerario", cost: 3 },
    { grup: "Físicos", nom: "Tamaño Gigantesco", cost: 4 },
    { grup: "Mentales", nom: "Alfabetizado", cost: 1 },
    { grup: "Mentales", nom: "Concentración", cost: 1 },
    { grup: "Mentales", nom: "Multilingüe", cost: 1 },
    { grup: "Mentales", nom: "Sentido Común", cost: 1 },
    { grup: "Mentales", nom: "Sentido del Tiempo", cost: 1 },
    { grup: "Mentales", nom: "Código de Honor", cost: 2 },
    { grup: "Mentales", nom: "Memoria Eidética", cost: 2 },
    { grup: "Mentales", nom: "Sueño Ligero", cost: 2 },
    { grup: "Mentales", nom: "Voluntad de Hierro", cost: 3 },
    { grup: "Sociales", nom: "Deuda de Gratitud (1 pt)", cost: 1 },
    { grup: "Sociales", nom: "Liderazgo Natural", cost: 1 },
    { grup: "Sociales", nom: "Prestigio de Clan", cost: 1 },
    { grup: "Sociales", nom: "Sire Prestigioso", cost: 1 },
    { grup: "Sociales", nom: "Linaje Noble", cost: 2 },
    { grup: "Sociales", nom: "Deuda de Gratitud (3 pts)", cost: 3 },
    { grup: "Sociales", nom: "Nacido para Mandar", cost: 3 },
    { grup: "Sociales", nom: "Patrón (3 pts)", cost: 3 },
    { grup: "Sobrenaturales", nom: "Inofensivo a los Animales", cost: 1 },
    { grup: "Sobrenaturales", nom: "Sintonía Celestial", cost: 1 },
    { grup: "Sobrenaturales", nom: "Aptitud Mágica", cost: 2 },
    { grup: "Sobrenaturales", nom: "Médium", cost: 2 },
    { grup: "Sobrenaturales", nom: "Resistencia a la Magia", cost: 2 },
    { grup: "Sobrenaturales", nom: "Rubor de Salud", cost: 2 },
    { grup: "Sobrenaturales", nom: "Corazón Insensible", cost: 3 },
    { grup: "Sobrenaturales", nom: "Sin Rastro", cost: 3 },
    { grup: "Sobrenaturales", nom: "Amor Verdadero", cost: 4 },
    { grup: "Sobrenaturales", nom: "Destino", cost: 4 },
    { grup: "Sobrenaturales", nom: "Inmunidad al Vínculo de Sangre", cost: 5 },
    { grup: "Sobrenaturales", nom: "Fe Verdadera", cost: 7 }
];

const DEFECTES_V20 = [
    { grup: "Físicos", nom: "Baja Estatura", cost: 1 },
    { grup: "Físicos", nom: "Corto de Vista", cost: 1 },
    { grup: "Físicos", nom: "Duro de Oído", cost: 1 },
    { grup: "Físicos", nom: "Desfigurado", cost: 2 },
    { grup: "Físicos", nom: "Mordisco Infeccioso", cost: 2 },
    { grup: "Físicos", nom: "Cojo", cost: 3 },
    { grup: "Físicos", nom: "Manco", cost: 3 },
    { grup: "Físicos", nom: "Mudo", cost: 4 },
    { grup: "Físicos", nom: "Sordo", cost: 4 },
    { grup: "Físicos", nom: "Ciego", cost: 6 },
    { grup: "Mentales", nom: "Analfabeto", cost: 1 },
    { grup: "Mentales", nom: "Fobia (Leve)", cost: 1 },
    { grup: "Mentales", nom: "Pesadillas", cost: 1 },
    { grup: "Mentales", nom: "Sueño Profundo", cost: 1 },
    { grup: "Mentales", nom: "Impulsivo / Mal Genio", cost: 2 },
    { grup: "Mentales", nom: "Territorial", cost: 2 },
    { grup: "Mentales", nom: "Vengativo", cost: 2 },
    { grup: "Mentales", nom: "Fobia (Grave)", cost: 3 },
    { grup: "Mentales", nom: "Voluntad Débil", cost: 3 },
    { grup: "Sociales", nom: "Enemigo (1 pt)", cost: 1 },
    { grup: "Sociales", nom: "Secreto Oscuro", cost: 1 },
    { grup: "Sociales", nom: "Sire Infame", cost: 1 },
    { grup: "Sociales", nom: "Sire Resentido", cost: 1 },
    { grup: "Sociales", nom: "Deuda de Sangre", cost: 2 },
    { grup: "Sociales", nom: "Proscrito / Deshonrado", cost: 2 },
    { grup: "Sociales", nom: "Perseguido / Cazado", cost: 4 },
    { grup: "Sociales", nom: "Sin Nombre", cost: 5 },
    { grup: "Sobrenaturales", nom: "No Puede Abrazar", cost: 2 },
    { grup: "Sobrenaturales", nom: "Presencia Inquietante", cost: 2 },
    { grup: "Sobrenaturales", nom: "Sin Reflejo", cost: 2 },
    { grup: "Sobrenaturales", nom: "Envuelto en Sombras", cost: 3 },
    { grup: "Sobrenaturales", nom: "Repelido por las Cruces", cost: 3 },
    { grup: "Sobrenaturales", nom: "Sombra Animada", cost: 3 },
    { grup: "Sobrenaturales", nom: "Toque de Escarcha", cost: 3 },
    { grup: "Sobrenaturales", nom: "Sangre Débil", cost: 4 },
    { grup: "Sobrenaturales", nom: "Sino Aciago", cost: 4 },
    { grup: "Sobrenaturales", nom: "Sensibilidad a la Luz", cost: 5 }
];

const COST_GRATUITS_VEO20 = {
    atribut: 5,
    habilitat: 2,
    disciplina: 7,
    senda: 4,
    ritual: 1,
    rerefons: 1,
    virtut: 2,
    cami: 2,
    voluntat: 1
};

const SANG_PER_GENERACIO = {
    4: 50, 5: 40, 6: 30, 7: 20, 8: 15,
    9: 14, 10: 13, 11: 12, 12: 11, 13: 10, 14: 10, 15: 10
};

let comptadorDinamic = 0;
// #endregion

// ============================================================================
// #region 2. UTILIDADES DE BOLITAS (DOTS) Y DERIVADOS
// ============================================================================

function mostrarAvis(msg) {
    const el = document.getElementById('avisLimit');
    if (!el) return;
    el.textContent = "⚠️ " + msg;
    el.classList.remove('d-none');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.add('d-none'), 4000);
}

function crearDotsHTML(inputName, minVal, initialVal, tipus, grup = "", maxDots = 5, extraClass = "") {
    let dots = "";
    for (let i = 1; i <= maxDots; i++) {
        const actiu = i <= initialVal ? "actiu" : "";
        dots += `<span class="dot-v20 ${extraClass} ${actiu}" data-val="${i}"></span>`;
    }
    return `
        <input type="hidden" name="${inputName}" id="inp_${inputName}" value="${initialVal}" data-min="${minVal}" data-tipus="${tipus}" data-grup="${grup}">
        <div class="dots-group" id="group_${inputName}" data-target="inp_${inputName}">${dots}</div>
    `;
}

function pintarDots(groupEl, val) {
    if (!groupEl) return;
    const numVal = parseInt(val, 10) || 0;
    groupEl.querySelectorAll('.dot-v20').forEach(dot => {
        const dVal = parseInt(dot.dataset.val, 10);
        dot.classList.toggle('actiu', dVal <= numVal);
    });
}

function establecerValorBolita(inputId, groupId, nuevoValor) {
    const inp = document.getElementById(inputId);
    const grp = document.getElementById(groupId);
    if (!inp || !grp) return;
    const minVal = parseInt(inp.dataset.min ?? "0", 10);
    const maxDots = grp.querySelectorAll('.dot-v20').length || 10;
    const clamped = Math.max(minVal, Math.min(maxDots, parseInt(nuevoValor, 10) || 0));
    inp.value = String(clamped);
    pintarDots(grp, clamped);
}

function sincronizarCaminoYVoluntad(coratgePrevio, baseCamiPrevia) {
    const vConc = parseInt(document.getElementById('inp_virtut_conciencia')?.value || "1", 10);
    const vAuto = parseInt(document.getElementById('inp_virtut_autocontrol')?.value || "1", 10);
    const vCora = parseInt(document.getElementById('inp_virtut_coratge')?.value || "1", 10);

    const inpCami = document.getElementById('inp_puntuacio_cami');
    if (inpCami) {
        const baseCamiNueva = Math.max(1, Math.min(10, vConc + vAuto));
        let camiActual = parseInt(inpCami.value || String(baseCamiNueva), 10);
        const extraAnterior = Math.max(0, camiActual - baseCamiPrevia);

        if (baseCamiNueva !== baseCamiPrevia) {
            camiActual = Math.min(10, baseCamiNueva + extraAnterior);
        }
        camiActual = Math.max(1, Math.min(10, camiActual));
        establecerValorBolita('inp_puntuacio_cami', 'dots_cami', camiActual);
    }

    const inpVol = document.getElementById('inp_forca_voluntat');
    if (inpVol) {
        let volActual = parseInt(inpVol.value || String(vCora), 10);
        const extraVolAnterior = Math.max(0, volActual - coratgePrevio);

        if (vCora !== coratgePrevio) {
            volActual = Math.min(10, vCora + extraVolAnterior);
        }
        volActual = Math.max(1, Math.min(10, volActual));
        establecerValorBolita('inp_forca_voluntat', 'dots_voluntat', volActual);
    }
}

function comprobarClanNosferatu() {
    const selectClan = document.getElementById('selectClan');
    if (!selectClan) return;
    const clan = selectClan.value;
    const inpAp = document.getElementById('inp_aparenca');
    const grpAp = document.getElementById('group_aparenca');
    const inpDeb = document.getElementById('inp_debilitat_clan');

    if (clan === "Nosferatu") {
        if (inpAp) {
            inpAp.dataset.min = "0";
            if (parseInt(inpAp.value, 10) === 1) {
                inpAp.value = "0";
                pintarDots(grpAp, 0);
            }
        }
        if (inpDeb && !inpDeb.value.trim()) {
            inpDeb.value = "Empiezan con Apariencia 0; penalización por su aspecto monstruoso según el Narrador.";
        }
    } else if (inpAp) {
        inpAp.dataset.min = "1";
        if (parseInt(inpAp.value, 10) === 0) {
            inpAp.value = "1";
            pintarDots(grpAp, 1);
        }
    }
    recalcularTot();
}

function toggleSeccioMagia() {
    const bloc = document.getElementById('blocSendesRituals');
    const btn = document.getElementById('btnToggleMagia');
    if (!bloc || !btn) return;
    const ocult = bloc.classList.toggle('d-none');
    btn.textContent = ocult
        ? "+ Mostrar Sendas y Rituales (Taumaturgia / Nigromancia / Otros)"
        : "− Ocultar Sendas y Rituales";
}

function gestionarClicDot(dotEl) {
    const groupEl = dotEl.closest('.dots-group');
    if (!groupEl || !groupEl.dataset.target) return;
    const inputEl = document.getElementById(groupEl.dataset.target);
    if (!inputEl) return;

    const minVal = parseInt(inputEl.dataset.min ?? "0", 10);
    const actual = parseInt(inputEl.value || "0", 10);
    const clicat = parseInt(dotEl.dataset.val || "0", 10);

    const vConcAnt = parseInt(document.getElementById('inp_virtut_conciencia')?.value || "1", 10);
    const vAutoAnt = parseInt(document.getElementById('inp_virtut_autocontrol')?.value || "1", 10);
    const vCoraAnt = parseInt(document.getElementById('inp_virtut_coratge')?.value || "1", 10);
    const baseCamiAnt = Math.max(1, Math.min(10, vConcAnt + vAutoAnt));

    let nouVal = clicat;
    if (clicat === actual) {
        if (clicat === 1 && minVal === 0) {
            nouVal = 0;
        } else {
            nouVal = Math.max(minVal, clicat - 1);
        }
    }
    if (nouVal < minVal) nouVal = minVal;

    inputEl.value = String(nouVal);
    pintarDots(groupEl, nouVal);

    if (inputEl.dataset.tipus === 'virtut') {
        sincronizarCaminoYVoluntad(vCoraAnt, baseCamiAnt);
    }

    const estat = recalcularTot();
    if (document.getElementById('modeGuiat')?.checked && estat && estat.gratuitsDisponibles < 0) {
        mostrarAvis(`Has superado tus Puntos Gratuitos disponibles (${estat.gratuitsDisponibles}).`);
    }
}
// #endregion

// ============================================================================
// #region 3. INICIALIZACIÓN DE CUADRÍCULAS, NATURALEZA Y RESERVA DE SANGRE
// ============================================================================

function inicialitzarGraelles() {
    const contAttr = document.getElementById('contenidorAtributs');
    if (contAttr && !contAttr.dataset.init) {
        contAttr.dataset.init = "1";
        ESTRUCTURA_ATRIBUTS.forEach(col => {
            let rows = "";
            col.items.forEach(it => {
                rows += `<div class="mb-2 d-flex justify-content-between align-items-center">
                    <label class="small">${it.label}</label>
                    ${crearDotsHTML(it.name, 1, 1, 'atribut', col.clau)}
                </div>`;
            });
            contAttr.innerHTML += `<div class="col-md-4"><h6 class="small text-uppercase fw-bold mb-2" style="color: #c5a880;">${col.titol}</h6>${rows}</div>`;
        });
    }

    const contHab = document.getElementById('contenidorHabilitats');
    if (contHab && !contHab.dataset.init) {
        contHab.dataset.init = "1";
        ESTRUCTURA_HABILITATS.forEach(col => {
            let rows = "";
            col.items.forEach(it => {
                rows += `<div class="mb-2 d-flex justify-content-between align-items-center">
                    <label class="small">${it.label}</label>
                    ${crearDotsHTML(it.name, 0, 0, 'habilitat', col.clau)}
                </div>`;
            });
            for (let i = 1; i <= 2; i++) {
                const extraInputName = `${col.prefixExtra}_val_${i}`;
                rows += `<div class="mb-2 d-flex justify-content-between align-items-center gap-2">
                    <input type="text" name="${col.prefixExtra}_nom_${i}" class="form-control form-control-sm py-0" placeholder="Especialización / Otra..." style="font-size: 0.8rem;">
                    ${crearDotsHTML(extraInputName, 0, 0, 'habilitat', col.clau)}
                </div>`;
            }
            contHab.innerHTML += `<div class="col-md-4"><h6 class="small text-uppercase fw-bold mb-2" style="color: #c5a880;">${col.titol}</h6>${rows}</div>`;
        });
    }

    const contVirt = document.getElementById('contenidorVirtuts');
    if (contVirt && !contVirt.dataset.init) {
        contVirt.dataset.init = "1";
        ESTRUCTURA_VIRTUTS.forEach(it => {
            contVirt.innerHTML += `<div class="mb-2 d-flex justify-content-between align-items-center">
                <label class="small">${it.label}</label>
                ${crearDotsHTML(it.name, 1, 1, 'virtut')}
            </div>`;
        });
    }

    const dotsCami = document.getElementById('dots_cami');
    const inpCami = document.getElementById('inp_puntuacio_cami');
    if (dotsCami && inpCami && !dotsCami.dataset.init) {
        dotsCami.dataset.init = "1";
        dotsCami.dataset.target = "inp_puntuacio_cami";
        inpCami.dataset.min = "1";
        inpCami.dataset.tipus = "cami";
        const valIni = Math.max(1, parseInt(inpCami.value || "2", 10));
        inpCami.value = String(valIni);
        for (let i = 1; i <= 10; i++) {
            dotsCami.innerHTML += `<span class="dot-v20 ${i <= valIni ? 'actiu' : ''}" data-val="${i}"></span>`;
        }
    }

    const dotsVol = document.getElementById('dots_voluntat');
    const inpVol = document.getElementById('inp_forca_voluntat');
    if (dotsVol && inpVol && !dotsVol.dataset.init) {
        dotsVol.dataset.init = "1";
        dotsVol.dataset.target = "inp_forca_voluntat";
        inpVol.dataset.min = "1";
        inpVol.dataset.tipus = "voluntat";
        const valIni = Math.max(1, parseInt(inpVol.value || "1", 10));
        inpVol.value = String(valIni);
        for (let i = 1; i <= 10; i++) {
            dotsVol.innerHTML += `<span class="dot-v20 ${i <= valIni ? 'actiu' : ''}" data-val="${i}"></span>`;
        }
    }

    sincronizarCaminoYVoluntad(1, 2);
    actualitzarSangPerGeneracio();
    actualitzarEstatArmes();
}

function omplirDesplegablesNaturaConducta() {
    const configs = [
        { selId: 'selectNaturalesa', customId: 'inp_naturalesa_custom', hiddenId: 'inp_naturalesa_final' },
        { selId: 'selectConducta', customId: 'inp_conducta_custom', hiddenId: 'inp_conducta_final' }
    ];

    configs.forEach(({ selId, customId, hiddenId }) => {
        const sel = document.getElementById(selId);
        if (!sel) return;

        const hiddenInp = document.getElementById(hiddenId);
        const customInp = document.getElementById(customId);
        const inicial = (hiddenInp?.value || sel.dataset.initial || "").trim();
        const esOficial = ARQUETIPS_VEO20.some(a => a.toLowerCase() === inicial.toLowerCase());

        let html = `<option value="">-- Seleccionar Arquetipo VEO20 --</option>`;
        ARQUETIPS_VEO20.forEach(arq => {
            const selected = esOficial && arq.toLowerCase() === inicial.toLowerCase() ? "selected" : "";
            html += `<option value="${arq}" ${selected}>${arq}</option>`;
        });

        const customSelected = !esOficial && inicial !== "" ? "selected" : "";
        html += `<option value="__CUSTOM__" ${customSelected}>Personalizada (texto libre)...</option>`;
        sel.innerHTML = html;

        if (customInp) {
            if (customSelected) {
                customInp.value = inicial;
                customInp.classList.remove('d-none');
            } else {
                customInp.classList.add('d-none');
            }
        }
    });
}

function sincronitzarNaturaConducta() {
    const configs = [
        { selId: 'selectNaturalesa', customId: 'inp_naturalesa_custom', hiddenId: 'inp_naturalesa_final' },
        { selId: 'selectConducta', customId: 'inp_conducta_custom', hiddenId: 'inp_conducta_final' }
    ];

    configs.forEach(({ selId, customId, hiddenId }) => {
        const sel = document.getElementById(selId);
        const customInp = document.getElementById(customId);
        const hiddenInp = document.getElementById(hiddenId);
        if (!sel || !hiddenInp) return;

        if (sel.value === "__CUSTOM__") {
            if (customInp) customInp.classList.remove('d-none');
            hiddenInp.value = (customInp?.value || "").trim();
        } else {
            if (customInp) customInp.classList.add('d-none');
            hiddenInp.value = sel.value.trim();
        }
    });
}

function actualitzarSangPerGeneracio() {
    const selGen = document.getElementById('selectGeneracio');
    const inpMax = document.getElementById('inp_sang_max');
    const inpAct = document.getElementById('inp_sang_actual');
    if (!selGen || !inpMax || !inpAct) return;

    const gen = parseInt(selGen.value, 10) || 12;
    const maxSang = SANG_PER_GENERACIO[gen] || 11;
    inpMax.value = String(maxSang);
    inpAct.value = String(maxSang);
    renderitzarGraellaSang(maxSang, maxSang);
}

function renderitzarGraellaSang(maxSang, actualSang) {
    const cont = document.getElementById('graellaSang');
    if (!cont) return;
    cont.innerHTML = "";
    const totalCaselles = Math.max(20, maxSang);
    for (let i = 1; i <= totalCaselles; i++) {
        if (i <= maxSang) {
            const plena = i <= actualSang ? "plena" : "";
            cont.innerHTML += `<span class="blood-box ${plena}" data-val="${i}" title="Punto de sangre ${i}"></span>`;
        } else {
            cont.innerHTML += `<span class="blood-box inactiva" title="No disponible en esta generación"></span>`;
        }
    }
    const info = document.getElementById('infoSang');
    if (info) info.textContent = `${actualSang} / ${maxSang} puntos de sangre`;
}

function clicarSang(val) {
    const inpMax = document.getElementById('inp_sang_max');
    const inpAct = document.getElementById('inp_sang_actual');
    if (!inpMax || !inpAct) return;
    const maxSang = parseInt(inpMax.value, 10);
    const actual = parseInt(inpAct.value, 10);
    const nou = (val === 1 && actual === 1) ? 0 : val;
    inpAct.value = String(nou);
    renderitzarGraellaSang(maxSang, nou);
}
// #endregion

// ============================================================================
// #region 4. FILAS DINÁMICAS (DISCIPLINAS, SENDAS, RITUALES, MÉRITOS, ARMAS)
// ============================================================================

function refrescarOpcionesUnicas(contenidorId, selectorClase) {
    const cont = document.getElementById(contenidorId);
    if (!cont) return;
    const selects = Array.from(cont.querySelectorAll(`select.${selectorClase}`));
    const elegidos = selects.map(s => s.value).filter(v => v !== "");

    selects.forEach(sel => {
        const valorActual = sel.value;
        Array.from(sel.options).forEach(opt => {
            if (opt.value === valorActual) {
                opt.disabled = false;
                opt.hidden = false;
            } else {
                const yaUsado = elegidos.includes(opt.value);
                opt.disabled = yaUsado;
                opt.hidden = yaUsado;
            }
        });
    });
}

function crearFilaDotsDinamica(contenidorId, claseSelect, claseVal, tipus, opcionesLibres, maxDots = 5, dotClass = "", valorInicial = 1, bloquejarDots = false) {
    comptadorDinamic++;
    const uid = `${tipus}_${comptadorDinamic}`;
    const div = document.createElement('div');
    div.className = 'd-flex align-items-center justify-content-between gap-2 mb-2 fila-dinamica';

    let opcionsHTML = "";
    if (opcionesLibres.length > 0 && typeof opcionesLibres[0] === 'object') {
        const grups = {};
        opcionesLibres.forEach(item => {
            if (!grups[item.grup]) grups[item.grup] = [];
            if (item.cost !== undefined) {
                grups[item.grup].push(`<option value="${item.nom}" data-cost="${item.cost}">${item.nom} (${item.cost} pts)</option>`);
            } else if (item.nivell !== undefined) {
                grups[item.grup].push(`<option value="${item.nom}" data-nivell="${item.nivell}">${item.nom} (Nv. ${item.nivell})</option>`);
            }
        });
        opcionsHTML = Object.entries(grups).map(([g, opts]) => `<optgroup label="${g}">${opts.join('')}</optgroup>`).join('');
    } else {
        opcionsHTML = opcionesLibres.map(d => `<option value="${d}">${d}</option>`).join('');
    }

    let dots = "";
    for (let i = 1; i <= maxDots; i++) {
        const clsReadonly = bloquejarDots ? "readonly" : "";
        dots += `<span class="dot-v20 ${dotClass} ${clsReadonly} ${i <= valorInicial ? 'actiu' : ''}" data-val="${i}"></span>`;
    }

    div.innerHTML = `
        <select class="form-select form-select-sm ${claseSelect}">${opcionsHTML}</select>
        <input type="hidden" id="inp_${uid}" class="${claseVal}" value="${valorInicial}" data-min="1" data-tipus="${tipus}">
        <div class="dots-group" data-target="inp_${uid}">${dots}</div>
        <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 btn-eliminar-fila">&times;</button>
    `;

    const cont = document.getElementById(contenidorId);
    cont.appendChild(div);

    const sel = div.querySelector('select');
    if (sel && sel.options.length > 0) {
        if (sel.options[0].dataset.cost) {
            const primerCost = parseInt(sel.options[0].dataset.cost, 10) || 1;
            div.querySelector(`.${claseVal}`).value = String(primerCost);
            pintarDots(div.querySelector('.dots-group'), primerCost);
        } else if (sel.options[0].dataset.nivell) {
            const primerNiv = parseInt(sel.options[0].dataset.nivell, 10) || 1;
            div.querySelector(`.${claseVal}`).value = String(primerNiv);
            pintarDots(div.querySelector('.dots-group'), primerNiv);
        }
    }

    if (tipus === 'disciplina') {
        refrescarOpcionesUnicas('llistaDisciplines', 'nom-item');
    } else if (tipus === 'rerefons') {
        refrescarOpcionesUnicas('llistaRerefons', 'nom-item');
    } else if (tipus === 'senda') {
        refrescarOpcionesUnicas('llistaSendes', 'nom-senda');
    } else if (tipus === 'ritual') {
        refrescarOpcionesUnicas('llistaRituals', 'nom-ritual');
    } else if (tipus === 'merit') {
        refrescarOpcionesUnicas('llistaMerits', 'nom-md');
    } else if (tipus === 'defecte') {
        refrescarOpcionesUnicas('llistaDefectes', 'nom-md');
    }

    recalcularTot();
}

function afegirDisciplina() {
    const usadas = Array.from(document.querySelectorAll('#llistaDisciplines select.nom-item')).map(s => s.value);
    const libres = DISCIPLINES_V20.filter(d => !usadas.includes(d));
    if (libres.length === 0) {
        mostrarAvis("No quedan más Disciplinas disponibles.");
        return;
    }
    crearFilaDotsDinamica('llistaDisciplines', 'nom-item', 'val-item', 'disciplina', libres, 5, "", 1, false);
}

function afegirRerefons() {
    const usadas = Array.from(document.querySelectorAll('#llistaRerefons select.nom-item')).map(s => s.value);
    const libres = REREFONS_V20.filter(r => !usadas.includes(r));
    if (libres.length === 0) {
        mostrarAvis("No quedan más Trasfondos disponibles.");
        return;
    }
    crearFilaDotsDinamica('llistaRerefons', 'nom-item', 'val-item', 'rerefons', libres, 5, "", 1, false);
}

function afegirSenda() {
    const usadas = Array.from(document.querySelectorAll('#llistaSendes select.nom-senda')).map(s => s.value);
    const libres = SENDES_V20.filter(s => !usadas.includes(s));
    if (libres.length === 0) {
        mostrarAvis("No quedan más Sendas disponibles.");
        return;
    }
    crearFilaDotsDinamica('llistaSendes', 'nom-senda', 'val-senda', 'senda', libres, 5, "", 1, false);
}

function afegirRitual() {
    const usados = Array.from(document.querySelectorAll('#llistaRituals select.nom-ritual')).map(s => s.value);
    const libres = RITUALS_V20.filter(r => !usados.includes(r.nom));
    if (libres.length === 0) {
        mostrarAvis("No quedan más Rituales disponibles.");
        return;
    }
    crearFilaDotsDinamica('llistaRituals', 'nom-ritual sel-nivell-auto', 'val-ritual', 'ritual', libres, 5, "", libres[0].nivell, true);
}

function afegirMerit() {
    const usados = Array.from(document.querySelectorAll('#llistaMerits select.nom-md')).map(s => s.value);
    const libres = MERITS_V20.filter(m => !usados.includes(m.nom));
    if (libres.length === 0) {
        mostrarAvis("No quedan más Méritos disponibles.");
        return;
    }
    crearFilaDotsDinamica('llistaMerits', 'nom-md sel-cost-auto', 'cost-md', 'merit', libres, 7, 'merit', libres[0].cost, true);
}

function afegirDefecte() {
    const usados = Array.from(document.querySelectorAll('#llistaDefectes select.nom-md')).map(s => s.value);
    const libres = DEFECTES_V20.filter(d => !usados.includes(d.nom));
    if (libres.length === 0) {
        mostrarAvis("No quedan más Defectos disponibles.");
        return;
    }
    crearFilaDotsDinamica('llistaDefectes', 'nom-md sel-cost-auto', 'cost-md', 'defecte', libres, 7, "", libres[0].cost, true);
}

function actualitzarEstatArmes() {
    const buit = document.getElementById('armesVacio');
    const llista = document.getElementById('llistaArmes');
    if (!buit || !llista) return;
    const teArmes = llista.querySelectorAll('.fila-arma').length > 0;
    buit.classList.toggle('d-none', teArmes);
}

function afegirArma() {
    const div = document.createElement('div');
    div.className = 'row g-2 mb-2 fila-arma fila-dinamica';
    div.innerHTML = `
        <div class="col-md-4"><input type="text" class="form-control form-control-sm arma-nom" placeholder="Arma (Ej: Espada larga)"></div>
        <div class="col-md-2"><input type="text" class="form-control form-control-sm arma-dif" placeholder="Dif. (6)"></div>
        <div class="col-md-3"><input type="text" class="form-control form-control-sm arma-dany" placeholder="Daño (Fuerza+2 L)"></div>
        <div class="col-md-2"><input type="text" class="form-control form-control-sm arma-abast" placeholder="Alcance (C/C)"></div>
        <div class="col-md-1"><button type="button" class="btn btn-sm btn-outline-secondary w-100 btn-eliminar-fila">&times;</button></div>
    `;
    document.getElementById('llistaArmes').appendChild(div);
    actualitzarEstatArmes();
}
// #endregion

// ============================================================================
// #region 5. CÁLCULO DE PUNTOS BASE, GRATUITOS Y SERIALIZACIÓN JSON
// ============================================================================

function recalcularTot() {
    const form = document.getElementById('formPersonatge');
    if (!form) return null;

    sincronitzarNaturaConducta();

    let gastoGratuitos = 0;
    const desgloseGratuitos = [];

    // 1. Atributos (Prioridad base 7 / 5 / 3; cada punto extra cuesta 5 gratuitos)
    const grupsAttr = { fisics: 0, socials: 0, mentals: 0 };
    document.querySelectorAll('input[data-tipus="atribut"]').forEach(inp => {
        const minBase = parseInt(inp.dataset.min ?? "1", 10);
        grupsAttr[inp.dataset.grup] += Math.max(0, (parseInt(inp.value, 10) || 0) - minBase);
    });
    const ordAttr = Object.values(grupsAttr).sort((a, b) => b - a);
    const extraAttr = Math.max(0, ordAttr[0] - 7) + Math.max(0, ordAttr[1] - 5) + Math.max(0, ordAttr[2] - 3);
    if (extraAttr > 0) {
        const c = extraAttr * COST_GRATUITS_VEO20.atribut;
        gastoGratuitos += c;
        desgloseGratuitos.push(`Atrib. +${extraAttr} (-${c})`);
    }
    const infoAttr = document.getElementById('infoAtributs');
    const badgeAttr = document.getElementById('badgeAtributs');
    if (infoAttr) infoAttr.textContent = `Físicos: ${grupsAttr.fisics} · Sociales: ${grupsAttr.socials} · Mentales: ${grupsAttr.mentals}`;
    if (badgeAttr) {
        badgeAttr.textContent = `Atributos: ${ordAttr.join('/')} (base 7/5/3)`;
        badgeAttr.className = (ordAttr[0] >= 7 && ordAttr[1] >= 5 && ordAttr[2] >= 3) ? 'badge bg-success' : 'badge bg-dark border border-secondary';
    }

    // 2. Habilidades (Prioridad base 13 / 9 / 5, máx. 3 con puntos iniciales; cada círculo extra cuesta 2 gratuitos)
    const grupsHab = { talents: 0, tecniques: 0, coneixements: 0 };
    let circulosSobreTres = 0;
    document.querySelectorAll('input[data-tipus="habilitat"]').forEach(inp => {
        const val = parseInt(inp.value, 10) || 0;
        grupsHab[inp.dataset.grup] += val;
        if (val > 3) {
            circulosSobreTres += (val - 3);
        }
    });
    const ordHab = Object.values(grupsHab).sort((a, b) => b - a);
    const excesoPorCupo = Math.max(0, ordHab[0] - 13) + Math.max(0, ordHab[1] - 9) + Math.max(0, ordHab[2] - 5);
    const extraHab = Math.max(excesoPorCupo, circulosSobreTres);
    if (extraHab > 0) {
        const c = extraHab * COST_GRATUITS_VEO20.habilitat;
        gastoGratuitos += c;
        desgloseGratuitos.push(`Hab. +${extraHab} (-${c})`);
    }
    const infoHab = document.getElementById('infoHabilitats');
    const badgeHab = document.getElementById('badgeHabilitats');
    if (infoHab) infoHab.textContent = `Talentos: ${grupsHab.talents} · Técnicas: ${grupsHab.tecniques} · Conocimientos: ${grupsHab.coneixements}`;
    if (badgeHab) {
        badgeHab.textContent = `Habilidades: ${ordHab.join('/')} (base 13/9/5)`;
        badgeHab.className = (ordHab[0] >= 13 && ordHab[1] >= 9 && ordHab[2] >= 5) ? 'badge bg-success' : 'badge bg-dark border border-secondary';
    }

    // 3. Disciplinas (4 base; cada círculo extra cuesta 7 gratuitos)
    let ptsDisc = 0;
    const objDisc = {};
    document.querySelectorAll('#llistaDisciplines > div').forEach(row => {
        const nom = row.querySelector('.nom-item')?.value;
        const val = parseInt(row.querySelector('.val-item')?.value || "0", 10);
        ptsDisc += val;
        if (nom) objDisc[nom] = (objDisc[nom] || 0) + val;
    });
    document.getElementById('disciplines_json').value = JSON.stringify(objDisc);
    const extraDisc = Math.max(0, ptsDisc - 4);
    if (extraDisc > 0) {
        const c = extraDisc * COST_GRATUITS_VEO20.disciplina;
        gastoGratuitos += c;
        desgloseGratuitos.push(`Disc. +${extraDisc} (-${c})`);
    }
    const badgeDisc = document.getElementById('badgeDisciplines');
    if (badgeDisc) {
        badgeDisc.textContent = `Disciplinas: ${ptsDisc}/4`;
        badgeDisc.className = (ptsDisc >= 4) ? 'badge bg-success' : 'badge bg-dark border border-secondary';
    }

    // Sendas (4 gratuitos por círculo) y Rituales (1 gratuito por nivel)
    let ptsSendes = 0;
    const objSendes = {};
    document.querySelectorAll('#llistaSendes > div').forEach(row => {
        const nom = row.querySelector('.nom-senda')?.value;
        const val = parseInt(row.querySelector('.val-senda')?.value || "0", 10);
        ptsSendes += val;
        if (nom) objSendes[nom] = val;
    });
    document.getElementById('sendes_json').value = JSON.stringify(objSendes);
    if (ptsSendes > 0) {
        const c = ptsSendes * COST_GRATUITS_VEO20.senda;
        gastoGratuitos += c;
        desgloseGratuitos.push(`Sendas (-${c})`);
    }

    let nivellsRituals = 0;
    const arrRituals = [];
    document.querySelectorAll('#llistaRituals > div').forEach(row => {
        const nom = row.querySelector('.nom-ritual')?.value;
        const nivell = parseInt(row.querySelector('.val-ritual')?.value || "1", 10);
        nivellsRituals += nivell;
        if (nom) arrRituals.push({ nom, nivell });
    });
    document.getElementById('rituals_json').value = JSON.stringify(arrRituals);
    if (nivellsRituals > 0) {
        const c = nivellsRituals * COST_GRATUITS_VEO20.ritual;
        gastoGratuitos += c;
        desgloseGratuitos.push(`Rituales (-${c})`);
    }

    // 4. Trasfondos (5 base; cada círculo extra cuesta 1 gratuito)
    let ptsRer = 0;
    const objRer = {};
    document.querySelectorAll('#llistaRerefons > div').forEach(row => {
        const nom = row.querySelector('.nom-item')?.value;
        const val = parseInt(row.querySelector('.val-item')?.value || "0", 10);
        ptsRer += val;
        if (nom) objRer[nom] = (objRer[nom] || 0) + val;
    });
    document.getElementById('rerefons_json').value = JSON.stringify(objRer);
    const extraRer = Math.max(0, ptsRer - 5);
    if (extraRer > 0) {
        const c = extraRer * COST_GRATUITS_VEO20.rerefons;
        gastoGratuitos += c;
        desgloseGratuitos.push(`Trasf. +${extraRer} (-${c})`);
    }
    const badgeRer = document.getElementById('badgeRerefons');
    if (badgeRer) {
        badgeRer.textContent = `Trasfondos: ${ptsRer}/5`;
        badgeRer.className = (ptsRer >= 5) ? 'badge bg-success' : 'badge bg-dark border border-secondary';
    }

    // 5. Virtudes (7 base; extra 2/círculo), Camino (2/círculo) y Voluntad (1/círculo)
    const vConc = parseInt(document.getElementById('inp_virtut_conciencia')?.value || "1", 10);
    const vAuto = parseInt(document.getElementById('inp_virtut_autocontrol')?.value || "1", 10);
    const vCora = parseInt(document.getElementById('inp_virtut_coratge')?.value || "1", 10);
    const ptsVirt = (vConc - 1) + (vAuto - 1) + (vCora - 1);
    const extraVirt = Math.max(0, ptsVirt - 7);
    if (extraVirt > 0) {
        const c = extraVirt * COST_GRATUITS_VEO20.virtut;
        gastoGratuitos += c;
        desgloseGratuitos.push(`Virt. +${extraVirt} (-${c})`);
    }
    const badgeVirt = document.getElementById('badgeVirtuts');
    if (badgeVirt) {
        badgeVirt.textContent = `Virtudes: ${ptsVirt}/7`;
        badgeVirt.className = (ptsVirt >= 7) ? 'badge bg-success' : 'badge bg-dark border border-secondary';
    }

    const baseCami = Math.max(1, Math.min(10, vConc + vAuto));
    const valCami = parseInt(document.getElementById('inp_puntuacio_cami')?.value || String(baseCami), 10);
    const extraCami = Math.max(0, valCami - baseCami);
    const costCami = extraCami * COST_GRATUITS_VEO20.cami;
    if (costCami > 0) {
        gastoGratuitos += costCami;
        desgloseGratuitos.push(`Camino +${extraCami} (-${costCami})`);
    }

    const valVol = parseInt(document.getElementById('inp_forca_voluntat')?.value || String(vCora), 10);
    const extraVol = Math.max(0, valVol - vCora);
    const costVol = extraVol * COST_GRATUITS_VEO20.voluntat;
    if (costVol > 0) {
        gastoGratuitos += costVol;
        desgloseGratuitos.push(`Voluntad +${extraVol} (-${costVol})`);
    }

    const infoDer = document.getElementById('infoDerivatsVirtuts');
    if (infoDer) {
        infoDer.textContent = `Camino base: ${baseCami} (2 grat./círculo) · Voluntad base: ${vCora} (1 grat./círculo)`;
    }

    // 6. Méritos y Defectos (15 base + Defectos hasta +7 - Méritos)
    let costMerits = 0;
    const arrMerits = [];
    document.querySelectorAll('#llistaMerits > div').forEach(row => {
        const nom = row.querySelector('.nom-md')?.value;
        const cost = parseInt(row.querySelector('.cost-md')?.value || "0", 10);
        costMerits += cost;
        if (nom) arrMerits.push({ nom, cost });
    });
    if (costMerits > 0) {
        gastoGratuitos += costMerits;
        desgloseGratuitos.push(`Méritos (-${costMerits})`);
    }

    let guanyDefectes = 0;
    const arrDefectes = [];
    document.querySelectorAll('#llistaDefectes > div').forEach(row => {
        const nom = row.querySelector('.nom-md')?.value;
        const cost = parseInt(row.querySelector('.cost-md')?.value || "0", 10);
        guanyDefectes += cost;
        if (nom) arrDefectes.push({ nom, cost });
    });

    document.getElementById('merits_json').value = JSON.stringify(arrMerits);
    document.getElementById('defectes_json').value = JSON.stringify(arrDefectes);

    const defectesAplicats = Math.min(7, guanyDefectes);
    const gratuitsDisponibles = 15 + defectesAplicats - gastoGratuitos;
    const badgeGrat = document.getElementById('badgeGratuits');
    if (badgeGrat) {
        const detall = desgloseGratuitos.length > 0 ? ` [${desgloseGratuitos.join(', ')}]` : "";
        badgeGrat.textContent = guanyDefectes > 7
            ? `Puntos Gratuitos: ${gratuitsDisponibles} (Defectos: ${guanyDefectes}/7 máx!)${detall}`
            : `Puntos Gratuitos: ${gratuitsDisponibles}${detall}`;
        badgeGrat.className = (gratuitsDisponibles < 0 || guanyDefectes > 7) ? 'badge bg-warning text-dark' : 'badge bg-danger';
    }

    // 7. Armas
    const arrArmes = [];
    document.querySelectorAll('.fila-arma').forEach(row => {
        const nom = row.querySelector('.arma-nom')?.value.trim();
        if (nom) {
            arrArmes.push({
                nom,
                dif: row.querySelector('.arma-dif')?.value.trim() || "",
                dany: row.querySelector('.arma-dany')?.value.trim() || "",
                abast: row.querySelector('.arma-abast')?.value.trim() || ""
            });
        }
    });
    document.getElementById('armes_json').value = JSON.stringify(arrArmes);
    actualitzarEstatArmes();

    return { gratuitsDisponibles, guanyDefectes };
}
// #endregion

// ============================================================================
// #region 6. EVENT LISTENERS Y VALIDACIÓN DE EDAD NUMÉRICA
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formPersonatge');
    if (!form) return;

    inicialitzarGraelles();
    omplirDesplegablesNaturaConducta();
    recalcularTot();

    // Restricción estricta de solo números en Edad
    const inpEdat = document.getElementById('inp_edat');
    if (inpEdat) {
        inpEdat.addEventListener('keydown', (e) => {
            if (['e', 'E', '+', '-', '.', ','].includes(e.key)) {
                e.preventDefault();
            }
        });
        inpEdat.addEventListener('input', () => {
            inpEdat.value = inpEdat.value.replace(/\D+/g, '');
        });
    }

    document.getElementById('modeGuiat')?.addEventListener('change', recalcularTot);
    document.getElementById('selectClan')?.addEventListener('change', comprobarClanNosferatu);
    document.getElementById('selectGeneracio')?.addEventListener('change', actualitzarSangPerGeneracio);
    document.getElementById('btnToggleMagia')?.addEventListener('click', toggleSeccioMagia);

    document.getElementById('btnAddDisciplina')?.addEventListener('click', afegirDisciplina);
    document.getElementById('btnAddRerefons')?.addEventListener('click', afegirRerefons);
    document.getElementById('btnAddSenda')?.addEventListener('click', afegirSenda);
    document.getElementById('btnAddRitual')?.addEventListener('click', afegirRitual);
    document.getElementById('btnAddMerit')?.addEventListener('click', afegirMerit);
    document.getElementById('btnAddDefecte')?.addEventListener('click', afegirDefecte);
    document.getElementById('btnAddArma')?.addEventListener('click', afegirArma);

    form.addEventListener('click', (e) => {
        const dot = e.target.closest('.dot-v20');
        if (dot) {
            if (!dot.classList.contains('readonly')) {
                gestionarClicDot(dot);
            }
            return;
        }
        const bloodBox = e.target.closest('.blood-box:not(.inactiva)');
        if (bloodBox) {
            clicarSang(parseInt(bloodBox.dataset.val, 10));
            return;
        }
        const btnDel = e.target.closest('.btn-eliminar-fila');
        if (btnDel) {
            const fila = btnDel.closest('.fila-dinamica');
            const eraArma = fila && fila.classList.contains('fila-arma');
            if (fila) fila.remove();
            if (eraArma) actualitzarEstatArmes();
            refrescarOpcionesUnicas('llistaDisciplines', 'nom-item');
            refrescarOpcionesUnicas('llistaRerefons', 'nom-item');
            refrescarOpcionesUnicas('llistaSendes', 'nom-senda');
            refrescarOpcionesUnicas('llistaRituals', 'nom-ritual');
            refrescarOpcionesUnicas('llistaMerits', 'nom-md');
            refrescarOpcionesUnicas('llistaDefectes', 'nom-md');
            recalcularTot();
        }
    });

    form.addEventListener('change', (e) => {
        if (e.target.id === 'selectNaturalesa' || e.target.id === 'selectConducta') {
            sincronitzarNaturaConducta();
        }
        if (e.target.classList.contains('sel-cost-auto')) {
            const opt = e.target.options[e.target.selectedIndex];
            const cost = parseInt(opt?.getAttribute('data-cost') || "1", 10);
            const fila = e.target.closest('.fila-dinamica');
            if (fila) {
                fila.querySelector('.cost-md').value = String(cost);
                pintarDots(fila.querySelector('.dots-group'), cost);
            }
        }
        if (e.target.classList.contains('sel-nivell-auto')) {
            const opt = e.target.options[e.target.selectedIndex];
            const niv = parseInt(opt?.getAttribute('data-nivell') || "1", 10);
            const fila = e.target.closest('.fila-dinamica');
            if (fila) {
                fila.querySelector('.val-ritual').value = String(niv);
                pintarDots(fila.querySelector('.dots-group'), niv);
            }
        }
        if (e.target.classList.contains('nom-item')) {
            refrescarOpcionesUnicas('llistaDisciplines', 'nom-item');
            refrescarOpcionesUnicas('llistaRerefons', 'nom-item');
        }
        if (e.target.classList.contains('nom-senda')) {
            refrescarOpcionesUnicas('llistaSendes', 'nom-senda');
        }
        if (e.target.classList.contains('nom-ritual')) {
            refrescarOpcionesUnicas('llistaRituals', 'nom-ritual');
        }
        if (e.target.classList.contains('nom-md')) {
            refrescarOpcionesUnicas('llistaMerits', 'nom-md');
            refrescarOpcionesUnicas('llistaDefectes', 'nom-md');
        }
        recalcularTot();
    });

    form.addEventListener('input', (e) => {
        if (
            e.target.id === 'inp_naturalesa_custom' ||
            e.target.id === 'inp_conducta_custom' ||
            e.target.closest('#llistaArmes')
        ) {
            recalcularTot();
        }
    });

    form.addEventListener('submit', () => {
        sincronitzarNaturaConducta();
        recalcularTot();
    });
});
// #endregion