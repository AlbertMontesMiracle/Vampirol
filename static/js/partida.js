// Fitxa de personatge en mode partida: boletes editables, sang, voluntat, salut, XP i notes; es desa tot per AJAX.

document.addEventListener('DOMContentLoaded', () => {
    const panell = document.getElementById('panellPartidaV20');
    if (!panell) return;

    const editable = panell.dataset.editable === '1';
    const inpVol = document.getElementById('sessio_voluntat_actual');
    const inpSangMax = document.getElementById('sessio_sang_max');
    const inpSangAct = document.getElementById('sessio_sang_actual');
    const graellaSang = document.getElementById('sessioGraellaSang');
    const infoSang = document.getElementById('sessioInfoSang');
    const estat = document.getElementById('estatGuardatPartida');
    const btnGuardar = document.getElementById('btnGuardarPartida');

    function pintar(groupEl, val) {
        groupEl.querySelectorAll('.dot-v20').forEach(dot => {
            dot.classList.toggle('actiu', parseInt(dot.dataset.val, 10) <= val);
        });
    }

    panell.querySelectorAll('.dots-group').forEach(group => {
        const inp = document.getElementById(group.dataset.target);
        if (!inp) return;
        if (inp === inpVol) {
            const max = parseInt(inp.dataset.max || '10', 10);
            group.querySelectorAll('.dot-v20').forEach(dot => {
                if (parseInt(dot.dataset.val, 10) > max) dot.classList.add('bloquejat');
            });
        }
        if (!editable) {
            group.querySelectorAll('.dot-v20').forEach(dot => dot.classList.add('readonly'));
        }
        pintar(group, parseInt(inp.value || '0', 10));
    });

    function pintarSang() {
        if (!graellaSang || !inpSangMax || !inpSangAct) return;
        const max = parseInt(inpSangMax.value, 10) || 0;
        const actual = parseInt(inpSangAct.value, 10) || 0;
        graellaSang.innerHTML = '';
        for (let i = 1; i <= max; i++) {
            const caseta = document.createElement('span');
            caseta.className = 'blood-box' + (i <= actual ? ' plena' : '');
            caseta.dataset.val = String(i);
            caseta.title = 'Punto de sangre ' + i;
            graellaSang.appendChild(caseta);
        }
        if (infoSang) infoSang.textContent = `${actual} / ${max} puntos de sangre`;
    }
    pintarSang();

    const filesSalut = [...panell.querySelectorAll('.sessio-salut-nivell')];
    function completarSalutInicial(selector) {
        const ultimaMarcada = filesSalut.reduce(
            (ultima, fila, index) => fila.querySelector(selector).checked ? index : ultima,
            -1,
        );
        filesSalut.forEach((fila, index) => {
            if (index <= ultimaMarcada) fila.querySelector(selector).checked = true;
        });
    }
    completarSalutInicial('.sessio-salut');
    completarSalutInicial('.sessio-salut-agravat');

    if (!editable) {
        panell.querySelectorAll('input[type="number"], textarea, .sessio-salut')
            .forEach(el => { el.disabled = true; });
        panell.querySelectorAll('.sessio-salut-agravat')
            .forEach(el => { el.disabled = true; });
        return;
    }

    panell.addEventListener('change', e => {
        const control = e.target.closest('.sessio-salut, .sessio-salut-agravat');
        const fila = control && control.closest('.sessio-salut-nivell');
        if (!fila) return;

        const files = [...panell.querySelectorAll('.sessio-salut-nivell')];
        const index = files.indexOf(fila);
        const selector = control.classList.contains('sessio-salut-agravat')
            ? '.sessio-salut-agravat'
            : '.sessio-salut';
        if (control.checked) {
            files.slice(0, index).forEach(filaAnterior => {
                filaAnterior.querySelector(selector).checked = true;
            });
        } else {
            files.slice(index + 1).forEach(filaPosterior => {
                filaPosterior.querySelector(selector).checked = false;
            });
        }
    });

    panell.addEventListener('click', e => {
        const dot = e.target.closest('.dot-v20');
        if (dot) {
            const group = dot.closest('.dots-group');
            const inp = group && document.getElementById(group.dataset.target);
            if (!inp) return;
            const minim = parseInt(inp.dataset.min || '0', 10);
            const clicat = parseInt(dot.dataset.val, 10);
            const actual = parseInt(inp.value || '0', 10);
            if (inp === inpVol && clicat > parseInt(inp.dataset.max || '10', 10)) return;
            inp.value = String(Math.max(minim, clicat === actual ? clicat - 1 : clicat));
            pintar(group, parseInt(inp.value, 10));
            return;
        }
        const caseta = e.target.closest('.blood-box');
        if (caseta) {
            const val = parseInt(caseta.dataset.val, 10);
            const actual = parseInt(inpSangAct.value, 10);
            inpSangAct.value = String(val === actual ? val - 1 : val);
            pintarSang();
        }
    });

    function valorsPerClau(selector, clauAtribut) {
        const resultat = {};
        panell.querySelectorAll(selector).forEach(inp => {
            resultat[inp.dataset[clauAtribut]] = inp.value;
        });
        return resultat;
    }

    function valorsAgrupats(selector) {
        const resultat = {};
        panell.querySelectorAll(selector).forEach(inp => {
            (resultat[inp.dataset.grup] ||= {})[inp.dataset.clau] = inp.value;
        });
        return resultat;
    }

    function recollirDades() {
        const salut = {};
        panell.querySelectorAll('.sessio-salut').forEach(chk => {
            salut[chk.closest('.sessio-salut-nivell').dataset.nivell] = chk.checked;
        });
        const salutAgravada = {};
        panell.querySelectorAll('.sessio-salut-agravat').forEach(chk => {
            salutAgravada[chk.closest('.sessio-salut-nivell').dataset.nivell] = chk.checked;
        });
        const dades = {
            reserva_sang_actual: inpSangAct?.value,
            forca_voluntat_actual: inpVol?.value,
            xp_total: document.getElementById('sessio_xp_total')?.value,
            xp_gastada: document.getElementById('sessio_xp_gastada')?.value,
            puntuacio_cami: document.getElementById('sessio_puntuacio_cami')?.value,
            salut,
            salut_agravat: salutAgravada,
            atributs: valorsAgrupats('.sessio-attr'),
            habilitats: valorsAgrupats('.sessio-hab'),
            disciplines: valorsPerClau('.sessio-disc', 'nom'),
            rerefons: valorsPerClau('.sessio-rer', 'nom'),
            virtuts: {
                conciencia: document.getElementById('sessio_virtut_conciencia')?.value,
                autocontrol: document.getElementById('sessio_virtut_autocontrol')?.value,
                coratge: document.getElementById('sessio_virtut_coratge')?.value,
            },
        };
        const notes = document.getElementById('sessio_notes_privades');
        if (notes) dades.notes_privades = notes.value;
        return dades;
    }

    btnGuardar?.addEventListener('click', async () => {
        const csrf = document.querySelector('input[name="csrfmiddlewaretoken"]')?.value || '';
        estat.textContent = 'Guardando...';
        try {
            const resp = await fetch(btnGuardar.dataset.url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrf },
                body: JSON.stringify(recollirDades()),
            });
            const json = await resp.json();
            if (!resp.ok || !json.ok) throw new Error(json.error || 'Error');
            estat.textContent = 'Cambios guardados.';
        } catch (err) {
            estat.textContent = 'No se han podido guardar los cambios.';
        }
    });
});
