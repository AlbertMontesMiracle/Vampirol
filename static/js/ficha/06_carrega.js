// ============================================================================
// #region 6. EVENT LISTENERS Y VALIDACIÓN DE EDAD NUMÉRICA
// ============================================================================

function afegirFilaCarregada(contId, claseSelect, claseVal, tipus, opcions, maxDots, dotClass, bloquejar, nom, valor) {
    crearFilaDotsDinamica(contId, claseSelect, claseVal, tipus, opcions, maxDots, dotClass, 1, bloquejar);
    const fila = document.getElementById(contId).lastElementChild;
    const sel = fila.querySelector('select');
    sel.value = nom;
    if (sel.value !== nom) {
        fila.remove();
        return;
    }
    if (bloquejar) {
        sel.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
        fila.querySelector(`.${claseVal.split(' ')[0]}`).value = String(valor);
        pintarDots(fila.querySelector('.dots-group'), valor);
    }
}

// Omple el formulari d'edició amb les dades del personatge existent (json_script #dadesPersonatge).
function carregarPersonatgeExistent() {
    const el = document.getElementById('dadesPersonatge');
    const form = document.getElementById('formPersonatge');
    if (!el || !form) return;
    const d = JSON.parse(el.textContent);

    const posar = (nom, val) => {
        const camp = form.elements[nom];
        if (camp && val !== undefined && val !== null) camp.value = val;
    };
    const posarDots = (nom, val) => establecerValorBolita(`inp_${nom}`, `group_${nom}`, val);

    ['nom', 'clan', 'generacio', 'sire', 'naturalesa', 'conducta', 'concepte', 'cami', 'aura', 'xp_total', 'xp_gastada']
        .forEach(k => posar(k, d[k]));
    posar('debilitat_clan', d.merits_defectes?.debilitat_clan);

    const hist = d.historia || {};
    posar('edat', hist.edat);
    posar('edat_aparent', hist.edat_aparent);
    posar('sexe', hist['aparença']?.sexe);
    posar('historia', hist.preludi);
    posar('aliats_detall', hist.aliats_detall);
    posar('descripcio_fisica', hist.descripcio);
    posar('objectius', hist.objectius);
    posar('data_naixement', hist.data_naixement);
    posar('rip', hist.rip);
    ['cabell', 'ulls', 'raca', 'nacionalitat', 'alcada', 'pes'].forEach(k => posar(k, hist['aparença']?.[k]));

    const altres = d.altres_trets || {};
    Object.entries(altres.altres_trets || {}).slice(0, NUM_ALTRES_TRETS).forEach(([nom, val], idx) => {
        posar(`altre_nom_${idx + 1}`, nom);
        posarDots(`altre_val_${idx + 1}`, val);
    });
    posar('trastorns', (altres.trastorns || []).join('\n'));
    posar('xp_gastada_en', altres.xp_gastada_en);

    if (d.clan === 'Nosferatu') {
        const inpAp = document.getElementById('inp_aparenca');
        if (inpAp) inpAp.dataset.min = '0';
    }
    Object.values(d.atributs || {}).forEach(grup => {
        Object.entries(grup).forEach(([k, v]) => posarDots(k, v));
    });

    ESTRUCTURA_HABILITATS.forEach(col => {
        const guardades = (d.habilitats || {})[col.clau] || {};
        const base = col.items.map(it => it.name.replace(/^hab_/, ''));
        let extra = 0;
        Object.entries(guardades).forEach(([k, v]) => {
            if (base.includes(k)) {
                posarDots(`hab_${k}`, v);
            } else if (extra < 2) {
                extra++;
                posar(`${col.prefixExtra}_nom_${extra}`, k);
                posarDots(`${col.prefixExtra}_val_${extra}`, v);
            }
        });
    });

    const virt = d.virtuts_rerefons?.virtuts || {};
    Object.entries(virt).forEach(([k, v]) => posarDots(`virtut_${k}`, v));
    establecerValorBolita('inp_puntuacio_cami', 'dots_cami', d.puntuacio_cami);
    establecerValorBolita('inp_forca_voluntat', 'dots_voluntat', d.forca_voluntat);

    Object.entries(d.poders?.disciplines || {}).forEach(([nom, val]) =>
        afegirFilaCarregada('llistaDisciplines', 'nom-item', 'val-item', 'disciplina', DISCIPLINES_V20, 5, '', false, nom, val));
    Object.entries(d.virtuts_rerefons?.rerefons || {}).forEach(([nom, val]) => {
        const personalitzat = /^Otro \((.+)\)$/.exec(nom);
        afegirFilaCarregada('llistaRerefons', 'nom-item', 'val-item', 'rerefons', REREFONS_V20, 5, '', false, personalitzat ? 'Otro' : nom, val);
        if (personalitzat) {
            const custom = document.getElementById('llistaRerefons').lastElementChild?.querySelector('.nom-custom');
            if (custom) {
                custom.value = personalitzat[1];
                custom.classList.remove('d-none');
            }
        }
    });
    Object.entries(d.poders?.sendes || {}).forEach(([nom, val]) =>
        afegirFilaCarregada('llistaSendes', 'nom-senda', 'val-senda', 'senda', SENDES_V20, 5, '', false, nom, val));
    (d.poders?.rituals || []).forEach(r =>
        afegirFilaCarregada('llistaRituals', 'nom-ritual sel-nivell-auto', 'val-ritual', 'ritual', RITUALS_V20, 5, '', true, r.nom, r.nivell));
    (d.merits_defectes?.merits || []).forEach(m =>
        afegirFilaCarregada('llistaMerits', 'nom-md sel-cost-auto', 'cost-md', 'merit', MERITS_V20, 7, 'merit', true, m.nom, m.cost));
    (d.merits_defectes?.defectes || []).forEach(m =>
        afegirFilaCarregada('llistaDefectes', 'nom-md sel-cost-auto', 'cost-md', 'defecte', DEFECTES_V20, 7, '', true, m.nom, m.cost));

    if ((d.poders?.sendes && Object.keys(d.poders.sendes).length) || (d.poders?.rituals || []).length) {
        document.getElementById('blocSendesRituals')?.classList.remove('d-none');
        const btn = document.getElementById('btnToggleMagia');
        if (btn) btn.textContent = '− Ocultar Sendas y Rituales';
    }

    const pos = d.possessions || {};
    posar('monedes_or', pos.monedes?.or);
    posar('monedes_plata', pos.monedes?.plata);
    posar('monedes_coure', pos.monedes?.coure);
    posar('refugi_localitzacio', pos.refugi?.localitzacio);
    posar('refugi_descripcio', pos.refugi?.descripcio);
    posar('terrenys_alimentacio', pos.terrenys_alimentacio);
    posar('transport', pos.transport);
    posar('equip_portat', (pos.equip_portat || []).join('\n'));
    posar('equip_permanent', (pos.equip_permanent || []).join('\n'));
    (pos.armes || []).forEach(a => {
        afegirArma();
        const fila = document.getElementById('llistaArmes').lastElementChild;
        fila.querySelector('.arma-nom').value = a.nom || '';
        fila.querySelector('.arma-dif').value = a.dif || '';
        fila.querySelector('.arma-dany').value = a.dany || '';
        fila.querySelector('.arma-abast').value = a.abast || '';
        fila.querySelector('.arma-freq').value = a.frequencia || '';
        fila.querySelector('.arma-carg').value = a.carregador || '';
        fila.querySelector('.arma-ocult').value = a.ocultacio || '';
    });

    const arm = d.salut_armadura?.armadura || {};
    posar('armadura_classe', arm.classe);
    posar('armadura_valor', arm.valor);
    posar('armadura_penalitzacio', arm.penalitzacio);
    posar('armadura_descripcio', arm.descripcio);

    document.getElementById('inp_sang_max').value = String(d.reserva_sang_max);
    document.getElementById('inp_sang_actual').value = String(d.reserva_sang_actual);
    renderitzarGraellaSang(d.reserva_sang_max, d.reserva_sang_actual);

    ['llistaDisciplines', 'llistaRerefons'].forEach(id => refrescarOpcionesUnicas(id, 'nom-item'));
    refrescarOpcionesUnicas('llistaSendes', 'nom-senda');
    refrescarOpcionesUnicas('llistaRituals', 'nom-ritual');
    ['llistaMerits', 'llistaDefectes'].forEach(id => refrescarOpcionesUnicas(id, 'nom-md'));
}

