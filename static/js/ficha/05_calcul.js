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
        const nom = nomFilaDinamica(row);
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
        if (nom) arrMerits.push({ nom, cost, tipus: tipusMeritDefecte(MERITS_V20, nom) });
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
        if (nom) arrDefectes.push({ nom, cost, tipus: tipusMeritDefecte(DEFECTES_V20, nom) });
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
                abast: row.querySelector('.arma-abast')?.value.trim() || "",
                frequencia: row.querySelector('.arma-freq')?.value.trim() || "",
                carregador: row.querySelector('.arma-carg')?.value.trim() || "",
                ocultacio: row.querySelector('.arma-ocult')?.value.trim() || ""
            });
        }
    });
    document.getElementById('armes_json').value = JSON.stringify(arrArmes);
    actualitzarEstatArmes();

    const estat = {
        gratuitsDisponibles, guanyDefectes, extraAttr, extraHab, circulosSobreTres,
        extraDisc, extraRer, extraVirt, extraCami, extraVol,
    };
    mostrarAvisosEstat(construirAvisosEstat(estat));
    return estat;
}
// #endregion

