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

