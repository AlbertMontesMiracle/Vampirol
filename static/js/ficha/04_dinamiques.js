// ============================================================================
// #region 4. FILAS DINÁMICAS (DISCIPLINAS, SENDAS, RITUALES, MÉRITOS, ARMAS)
// ============================================================================

function nomFilaDinamica(row) {
    const nom = row.querySelector('.nom-item')?.value;
    if (nom !== 'Otro') return nom;
    const personalitzat = row.querySelector('.nom-custom')?.value.trim();
    return personalitzat ? `Otro (${personalitzat})` : 'Otro';
}

function tipusMeritDefecte(catalog, nom) {
    return (catalog.find(item => item.nom === nom) || {}).grup || "";
}

function actualitzarCampPersonalitzat(selectEl) {
    const custom = selectEl.closest('.fila-dinamica')?.querySelector('.nom-custom');
    if (custom) custom.classList.toggle('d-none', selectEl.value !== 'Otro');
}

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
        ${tipus === 'rerefons' ? '<input type="text" class="form-control form-control-sm nom-custom d-none" maxlength="40" placeholder="Nombre del trasfondo...">' : ''}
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
        <div class="col-md-3"><input type="text" class="form-control form-control-sm arma-nom" placeholder="Arma (Ej: Espada larga)"></div>
        <div class="col-md-1"><input type="text" class="form-control form-control-sm arma-dif" placeholder="Dif."></div>
        <div class="col-md-2"><input type="text" class="form-control form-control-sm arma-dany" placeholder="Daño"></div>
        <div class="col-md-1"><input type="text" class="form-control form-control-sm arma-abast" placeholder="Alc."></div>
        <div class="col-md-1"><input type="text" class="form-control form-control-sm arma-freq" placeholder="Frec."></div>
        <div class="col-md-1"><input type="text" class="form-control form-control-sm arma-carg" placeholder="Carg."></div>
        <div class="col-md-2"><input type="text" class="form-control form-control-sm arma-ocult" placeholder="Ocultación"></div>
        <div class="col-md-1"><button type="button" class="btn btn-sm btn-outline-secondary w-100 btn-eliminar-fila">&times;</button></div>
    `;
    document.getElementById('llistaArmes').appendChild(div);
    actualitzarEstatArmes();
}
// #endregion

