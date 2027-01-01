// =====================================================================
//  wyszukiwarka.js - formularz generatora na stronie głównej
//
//  Czyta filtry, woła wyszukajPalety() z generator.js i pokazuje wyniki.
//  Wszystko dzieje się w przeglądarce, serwer nie bierze w tym udziału.
// =====================================================================


// ---------- 1. Pola formularza ----------

const kolorTekst = document.getElementById("kolorTekst");
const kolorPicker = document.getElementById("kolorPicker");
const podpowiedzKoloru = document.getElementById("podpowiedzKoloru");
const rozmiarPalety = document.getElementById("rozmiarPalety");

// próbnik i pole tekstowe pokazują ten sam kolor: próbnik -> tekst...
kolorPicker.oninput = function () {
    kolorTekst.value = kolorPicker.value.toUpperCase();
    podpowiedzKoloru.textContent = "";
};

// ...i tekst -> próbnik, ale dopiero gdy wpisany kod ma sens
kolorTekst.oninput = function () {
    const tekst = kolorTekst.value.trim();

    if (tekst == "") {
        podpowiedzKoloru.textContent = "";
    } else if (czyPoprawnyHex(tekst)) {
        podpowiedzKoloru.textContent = "";
        kolorPicker.value = ujednolicHex(tekst);
    } else {
        podpowiedzKoloru.textContent = "Podaj kolor w formacie #RRGGBB, np. #3A7BD5.";
    }
};

// podpis przy suwaku rozmiaru
rozmiarPalety.oninput = function () {
    document.getElementById("etykietaRozmiaru").textContent = slowoKolory(rozmiarPalety.value);
};


// ---------- 2. Szukanie ----------

// suwak temperatury daje 0, 1 albo 2, a generator chce nazwę
const TEMPERATURY = ["zimne", "neutralne", "cieple"];
const NAPISY_TEMPERATURY = ["Zimne", "Neutralne", "Ciepłe"];
const NAPISY_STYLU = { dowolny: "Dowolny styl", pastelowy: "Pastelowy", stonowany: "Stonowany", zywy: "Żywy", ciemny: "Ciemny" };

const sekcjaWynikow = document.getElementById("sekcjaWynikow");
const kontenerWynikow = document.getElementById("kontenerWynikow");
const pigulkiFiltrow = document.getElementById("pigulkiFiltrow");

document.getElementById("formularzFiltrow").onsubmit = function () {

    // 1. filtry. Błędnie wpisany kolor po prostu pomijamy
    let kolor = "";
    if (czyPoprawnyHex(kolorTekst.value)) {
        kolor = ujednolicHex(kolorTekst.value);
    }
    const rozmiar = parseInt(rozmiarPalety.value);
    const styl = document.querySelector("input[name='styl']:checked").value;
    const numerTemperatury = parseInt(document.getElementById("temperatura").value);

    // 2. generujemy
    const wyniki = wyszukajPalety(kolor, rozmiar, styl, TEMPERATURY[numerTemperatury]);

    // 3. pigułki nad wynikami - żeby było widać, czego szukaliśmy
    let htmlPigulek = "";
    if (kolor != "") {
        htmlPigulek += `<span class="pigulka-filtra"><i class="pigulka-filtra_kropka" style="background-color: ${kolor}"></i>${kolor}</span>`;
    }
    htmlPigulek += `<span class="pigulka-filtra">${slowoKolory(rozmiar)}</span>`;
    htmlPigulek += `<span class="pigulka-filtra">${NAPISY_STYLU[styl]}</span>`;
    htmlPigulek += `<span class="pigulka-filtra">${NAPISY_TEMPERATURY[numerTemperatury]}</span>`;
    pigulkiFiltrow.innerHTML = htmlPigulek;

    // 4. karty
    let htmlWynikow = "";
    for (let i = 0; i < wyniki.length; i++) {
        htmlWynikow += htmlKartyPalety(wyniki[i].kolory, wyniki[i].opis, kolor != "");
    }
    kontenerWynikow.innerHTML = htmlWynikow;

    // 5. odkrywamy sekcję wyników i zjeżdżamy do niej
    sekcjaWynikow.classList.remove("ukryty");
    sekcjaWynikow.scrollIntoView();

    return false; // blokuje zwykłe wysłanie formularza (przeładowałoby stronę)
};

// "Wyczyść wyniki"
document.getElementById("przyciskWyczysc").onclick = function () {
    kontenerWynikow.innerHTML = "";
    pigulkiFiltrow.innerHTML = "";
    sekcjaWynikow.classList.add("ukryty");
};
