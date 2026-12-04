document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formPersonatge');
    if (!form) return;

    inicialitzarGraelles();
    carregarPersonatgeExistent();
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
            actualitzarCampPersonalitzat(e.target);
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
            e.target.classList.contains('nom-custom') ||
            e.target.closest('#llistaArmes')
        ) {
            recalcularTot();
        }
    });

    form.addEventListener('submit', (e) => {
        sincronitzarNaturaConducta();
        const estat = recalcularTot();
        if (!validarAbansDeDesar(form, estat)) e.preventDefault();
    });

    inicialitzarAvisosEntrada(form);
});
// #endregion
