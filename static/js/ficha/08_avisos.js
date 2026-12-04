// ============================================================================
// #region 8. AVISOS Y VALIDACIONES DE ENTRADA
// ============================================================================

let fitxaModificada = false;

// Pinta en la barra fija la lista de avisos del estado actual (puntos gastados de más, topes, etc.).
function mostrarAvisosEstat(avisos) {
    const cont = document.getElementById('avisosEstat');
    if (!cont) return;
    cont.innerHTML = '';
    cont.classList.toggle('d-none', avisos.length === 0);
    avisos.forEach(({ text, nivell }) => {
        const li = document.createElement('div');
        li.className = nivell === 'error' ? 'text-warning fw-bold' : 'text-secondary';
        li.textContent = (nivell === 'error' ? '⚠ ' : 'ℹ ') + text;
        cont.appendChild(li);
    });
}

function construirAvisosEstat(e) {
    const avisos = [];
    const guiat = document.getElementById('modeGuiat')?.checked;

    if (guiat) {
        if (e.extraAttr > 0) avisos.push({ nivell: 'info', text: `Atributos: te has pasado del reparto 7/5/3 en ${e.extraAttr} punto(s); cada uno cuesta 5 gratuitos.` });
        if (e.circulosSobreTres > 0) avisos.push({ nivell: 'info', text: `Habilidades por encima de 3: ${e.circulosSobreTres} círculo(s) pagado(s) con gratuitos.` });
        if (e.extraHab > 0) avisos.push({ nivell: 'info', text: `Habilidades: ${e.extraHab} punto(s) fuera del reparto 13/9/5 (2 gratuitos cada uno).` });
        if (e.extraDisc > 0) avisos.push({ nivell: 'info', text: `Disciplinas: ${e.extraDisc} punto(s) por encima de 4 (7 gratuitos cada uno).` });
        if (e.extraRer > 0) avisos.push({ nivell: 'info', text: `Trasfondos: ${e.extraRer} punto(s) por encima de 5 (1 gratuito cada uno).` });
        if (e.extraVirt > 0) avisos.push({ nivell: 'info', text: `Virtudes: ${e.extraVirt} punto(s) por encima de 7 (2 gratuitos cada uno).` });
        if (e.extraCami > 0) avisos.push({ nivell: 'info', text: `Camino: ${e.extraCami} punto(s) sobre su base (2 gratuitos cada uno).` });
        if (e.extraVol > 0) avisos.push({ nivell: 'info', text: `Fuerza de Voluntad: ${e.extraVol} punto(s) sobre Coraje (1 gratuito cada uno).` });
        if (e.guanyDefectes > 7) avisos.push({ nivell: 'error', text: `Defectos: suman ${e.guanyDefectes}, pero solo cuentan 7 puntos.` });
        if (e.gratuitsDisponibles < 0) avisos.push({ nivell: 'error', text: `Has gastado ${-e.gratuitsDisponibles} punto(s) gratuito(s) de más.` });
    }

    const xpTotal = parseInt(document.querySelector('[name="xp_total"]')?.value || '0', 10);
    const xpGastada = parseInt(document.querySelector('[name="xp_gastada"]')?.value || '0', 10);
    if (xpGastada > xpTotal) avisos.push({ nivell: 'error', text: 'La experiencia gastada es mayor que la experiencia total.' });

    return avisos;
}

// Valida el formulario antes de enviarlo; devuelve false para cancelar el envío.
function validarAbansDeDesar(form, estat) {
    const nom = form.elements['nom'];
    if (!nom.value.trim()) {
        mostrarAvis('El personaje necesita un nombre.');
        nom.focus();
        nom.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return false;
    }

    const guiat = document.getElementById('modeGuiat')?.checked;
    if (guiat && estat) {
        if (estat.gratuitsDisponibles < 0 &&
            !confirm(`Has gastado ${-estat.gratuitsDisponibles} punto(s) gratuito(s) de más. ¿Guardar igualmente?`)) {
            return false;
        }
        if (estat.gratuitsDisponibles > 0 &&
            !confirm(`Te quedan ${estat.gratuitsDisponibles} punto(s) gratuito(s) sin gastar. ¿Guardar igualmente?`)) {
            return false;
        }
        if (estat.guanyDefectes > 7 &&
            !confirm(`Los defectos suman ${estat.guanyDefectes} y solo cuentan 7 puntos. ¿Guardar igualmente?`)) {
            return false;
        }
    }

    fitxaModificada = false;
    return true;
}

// Avisos al escribir en campos numéricos y al abandonar la página con cambios sin guardar.
function inicialitzarAvisosEntrada(form) {
    const teclesNoPermeses = ['e', 'E', '+', '-', '.', ','];

    form.querySelectorAll('input[type="number"]').forEach(inp => {
        inp.addEventListener('keydown', ev => {
            if (teclesNoPermeses.includes(ev.key)) {
                ev.preventDefault();
                mostrarAvis('Este campo solo admite números enteros positivos.');
            } else if (ev.key.length === 1 && /\D/.test(ev.key) && !ev.ctrlKey && !ev.metaKey) {
                ev.preventDefault();
                mostrarAvis('Este campo solo admite números.');
            }
        });
        inp.addEventListener('input', () => {
            const min = inp.min !== '' ? parseInt(inp.min, 10) : null;
            const max = inp.max !== '' ? parseInt(inp.max, 10) : null;
            const valor = parseInt(inp.value, 10);
            if (Number.isNaN(valor)) return;
            if (max !== null && valor > max) {
                inp.value = String(max);
                mostrarAvis(`El valor máximo de este campo es ${max}.`);
            } else if (min !== null && valor < min) {
                inp.value = String(min);
                mostrarAvis(`El valor mínimo de este campo es ${min}.`);
            }
            recalcularTot();
        });
    });

    form.addEventListener('input', () => { fitxaModificada = true; });
    form.addEventListener('click', ev => {
        if (ev.target.closest('.dot-v20, .blood-box, .btn-eliminar-fila, button[id^="btnAdd"]')) {
            fitxaModificada = true;
        }
    });

    window.addEventListener('beforeunload', ev => {
        if (fitxaModificada) {
            ev.preventDefault();
            ev.returnValue = '';
        }
    });
}
// #endregion
