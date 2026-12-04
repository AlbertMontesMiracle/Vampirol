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

    const contAltres = document.getElementById('contenidorAltresTrets');
    if (contAltres && !contAltres.dataset.init) {
        contAltres.dataset.init = "1";
        for (let i = 1; i <= NUM_ALTRES_TRETS; i++) {
            contAltres.innerHTML += `<div class="col-md-6 d-flex justify-content-between align-items-center gap-2">
                <input type="text" name="altre_nom_${i}" class="form-control form-control-sm py-0" placeholder="Otro rasgo..." style="font-size: 0.8rem;">
                ${crearDotsHTML(`altre_val_${i}`, 0, 0, 'altre')}
            </div>`;
        }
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

