// =========================================================================
// PLAYGROUND 2: NIVELL INTERMIG (7 TASQUES)
// Recorda: Pots accedir directament als elements HTML pel seu ID (ex: outT1.textContent...)
// =========================================================================

// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================

// TASCA 1: Calculadora d'IMC amb semàfor visual
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    const pes = Number(inT1Pes.value);
    const alcada = Number(inT1Alcada.value);

    // Si falta alguna dada (o no és positiva) no es pot calcular
    if (pes <= 0 || alcada <= 0) {
        outT1.textContent = 'Introdueix un pes i una alçada vàlids';
        outT1.classList.remove('alerta-activa');
        return;
    }

    const imc = pes / (alcada * alcada);
    outT1.textContent = 'IMC: ' + imc.toFixed(2);

    if (imc < 18.5 || imc > 25) {
        outT1.classList.add('alerta-activa');
    } else {
        outT1.classList.remove('alerta-activa');
    }
}

// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)
btnT2Entrar.addEventListener('click', entrarTasca2);
btnT2Sortir.addEventListener('click', sortirTasca2);

// La variable va fora de les funcions perquè la comparteixen els dos botons
let persones = 0;

function entrarTasca2() {
    if (persones < 5) {
        persones = persones + 1;
    }
    mostrarAforament();
}

function sortirTasca2() {
    if (persones > 0) {
        persones = persones - 1;
    }
    mostrarAforament();
}

function mostrarAforament() {
    if (persones === 5) {
        outT2.textContent = 'AFORAMENT COMPLET';
        outT2.classList.add('alerta-activa');
    } else {
        outT2.textContent = 'Persones dins: ' + persones + ' / 5';
        outT2.classList.remove('alerta-activa');
    }
}

// TASCA 3: Validador de fortalesa de contrasenya
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    const longitud = inT3Pass.value.length;

    if (longitud < 6) {
        outT3.textContent = 'Dèbil';
        outT3.style.backgroundColor = '#fee2e2';
    } else if (longitud <= 10) {
        outT3.textContent = 'Mitjana';
        outT3.style.backgroundColor = '#fef08a';
    } else {
        outT3.textContent = 'Forta';
        outT3.style.backgroundColor = '#dcfce7';
    }
}

// TASCA 4: Calculadora de descompte en botiga
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    const preu = Number(inT4Preu.value);
    // Passem el codi a majúscules perquè "promo10" també sigui vàlid
    const codi = inT4Codi.value.trim().toUpperCase();

    if (preu <= 0) {
        outT4.textContent = 'Introdueix un import vàlid';
        return;
    }

    const superaImport = preu > 50;
    const codiValid = codi === 'PROMO10';
    let descompte = 0;

    // Primer mirem el cas més restrictiu (les dues condicions alhora)
    if (superaImport && codiValid) {
        descompte = 20;
    } else if (superaImport || codiValid) {
        descompte = 10;
    }

    const preuFinal = preu - (preu * descompte / 100);
    outT4.textContent = 'Descompte: ' + descompte + '% - Preu final: ' + preuFinal.toFixed(2) + ' €';
}


// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================

// TASCA 5: Suma només dels números parells fins a N
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    const max = Number(inT5Max.value);
    let suma = 0;

    for (let i = 1; i <= max; i++) {
        if (i % 2 === 0) {
            suma = suma + i;
        }
    }

    outT5.textContent = 'Suma dels parells: ' + suma;
}

// TASCA 6: Taula de multiplicar amb destacat
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
    const num = Number(inT6Num.value);
    let taula = '';

    for (let i = 1; i <= 10; i++) {
        const res = num * i;
        taula = taula + num + ' x ' + i + ' = ' + res;

        if (res % 5 === 0) {
            taula = taula + ' ⭐';
        }

        taula = taula + '<br>';
    }

    // La caixa de sortida és flex: amb un div les línies queden una sota l'altra
    outT6.innerHTML = '<div>' + taula + '</div>';
}


// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================

// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents
btnT7.addEventListener('click', executarTasca7);

// El número es genera un sol cop en carregar la pàgina i ja no canvia
const numeroSecret = Math.floor(Math.random() * 10) + 1;
let intents = 3;

function executarTasca7() {
    const numero = Number(inT7Intent.value);

    // Un valor fora de rang no gasta cap intent
    if (numero < 1 || numero > 10) {
        outT7.textContent = "Escriu un número de l'1 al 10";
        return;
    }

    intents = intents - 1;

    if (numero === numeroSecret) {
        outT7.textContent = 'Has encertat! El número secret era el ' + numeroSecret;
        btnT7.disabled = true;
    } else if (intents === 0) {
        outT7.textContent = "T'has quedat sense intents. El número secret era el " + numeroSecret;
        btnT7.disabled = true;
    } else if (numeroSecret > numero) {
        outT7.textContent = 'El número secret és més alt. Intents restants: ' + intents;
    } else {
        outT7.textContent = 'El número secret és més baix. Intents restants: ' + intents;
    }
}
