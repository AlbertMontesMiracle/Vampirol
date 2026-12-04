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
    "Mentor", "Posición Militar", "Rebaño", "Recursos", "Refugio", "Reliquia", "Otro"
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
const NUM_ALTRES_TRETS = 9;
// #endregion

