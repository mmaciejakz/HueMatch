// =====================================================================
//  script.js - strona główna (index.php)
//  Wspólne funkcje (kolory, karta palety, generator) są w kolory.js.
// =====================================================================


// ---------- 1. Palety z bazy: hero i "Popularne teraz" ----------

let htmlHero = "";
for (let i = 0; i < PALETY_HERO.length; i++) {
    htmlHero += htmlKartyPalety(kodNaKolory(PALETY_HERO[i]), "", false);
}
document.getElementById("kontenerHero").innerHTML = htmlHero;

// Pobiera z serwera listę popularnych palet i rysuje ją na stronie.
// Uruchamiamy to po wejściu na stronę i po każdym kliknięciu serduszka (kolory.js).
function pokazPopularne() {
    fetch("popularne.php")
        .then(function (odpowiedz) {
            return odpowiedz.json();
        })
        .then(function (palety) {
            let html = "";
            for (let i = 0; i < palety.length; i++) {
                html += htmlKartyPalety(kodNaKolory(palety[i].kolory), palety[i].opis, false);
            }
            document.getElementById("kontenerPopularnych").innerHTML = html;
        });
}
pokazPopularne();


// ---------- 2. Otwieranie panelu wyszukiwania ----------

const panelWyszukiwania = document.getElementById("panelWyszukiwania");

// kliknięcie "Wyszukaj palet…" w pasku pokazuje albo chowa panel
document.getElementById("przyciskWyszukiwania").onclick = function () {
    panelWyszukiwania.classList.toggle("ukryty");
    return false; // to jest link - "return false" sprawia, że strona się nie przeładuje
};

// z podstron przychodzimy pod adres index.php#szukaj - wtedy panel od razu jest otwarty
if (location.hash == "#szukaj") {
    panelWyszukiwania.classList.remove("ukryty");
}


// ---------- 3. Pola formularza ----------

const kolorTekst = document.getElementById("kolorTekst");
const kolorPicker = document.getElementById("kolorPicker");
const podpowiedzKoloru = document.getElementById("podpowiedzKoloru");
const rozmiarPalety = document.getElementById("rozmiarPalety");

// wybór koloru w próbniku -> wpisujemy go do pola tekstowego
kolorPicker.oninput = function () {
    kolorTekst.value = kolorPicker.value.toUpperCase();
    podpowiedzKoloru.textContent = "";
};

// wpisywanie koloru ręcznie -> sprawdzamy, czy jest poprawny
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

// suwak rozmiaru -> napis "3 kolory" / "5 kolorów"
rozmiarPalety.oninput = function () {
    document.getElementById("etykietaRozmiaru").textContent = slowoKolory(rozmiarPalety.value);
};


// ---------- 4. Szukanie palet ----------

const TEMPERATURY = ["zimne", "neutralne", "cieple"];        // pozycje suwaka 0, 1, 2
const NAPISY_TEMPERATURY = ["Zimne", "Neutralne", "Ciepłe"];
const NAPISY_STYLU = { dowolny: "Dowolny styl", pastelowy: "Pastelowy", stonowany: "Stonowany", zywy: "Żywy", ciemny: "Ciemny" };

const sekcjaWynikow = document.getElementById("sekcjaWynikow");
const kontenerWynikow = document.getElementById("kontenerWynikow");
const pigulkiFiltrow = document.getElementById("pigulkiFiltrow");

// kliknięcie "Zobaczmy →"
document.getElementById("formularzFiltrow").onsubmit = function () {

    // 1. odczytujemy filtry
    let kolor = "";
    if (czyPoprawnyHex(kolorTekst.value)) {
        kolor = ujednolicHex(kolorTekst.value);
    }
    const rozmiar = parseInt(rozmiarPalety.value);
    const styl = document.querySelector("input[name='styl']:checked").value;
    const numerTemperatury = parseInt(document.getElementById("temperatura").value);

    // 2. generujemy 6 palet (funkcja z kolory.js)
    const wyniki = wyszukajPalety(kolor, rozmiar, styl, TEMPERATURY[numerTemperatury]);

    // 3. pigułki z wybranymi filtrami nad wynikami
    let htmlPigulek = "";
    if (kolor != "") {
        htmlPigulek += `<span class="pigulka-filtra"><i class="pigulka-filtra_kropka" style="background-color: ${kolor}"></i>${kolor}</span>`;
    }
    htmlPigulek += `<span class="pigulka-filtra">${slowoKolory(rozmiar)}</span>`;
    htmlPigulek += `<span class="pigulka-filtra">${NAPISY_STYLU[styl]}</span>`;
    htmlPigulek += `<span class="pigulka-filtra">${NAPISY_TEMPERATURY[numerTemperatury]}</span>`;
    pigulkiFiltrow.innerHTML = htmlPigulek;

    // 4. karty z wynikami
    let htmlWynikow = "";
    for (let i = 0; i < wyniki.length; i++) {
        htmlWynikow += htmlKartyPalety(wyniki[i].kolory, wyniki[i].opis, kolor != "");
    }
    kontenerWynikow.innerHTML = htmlWynikow;

    // 5. pokazujemy wyniki i chowamy panel
    sekcjaWynikow.classList.remove("ukryty");
    panelWyszukiwania.classList.add("ukryty");
    sekcjaWynikow.scrollIntoView();

    return false; // nie wysyłamy formularza na serwer, wszystko dzieje się na stronie
};

// "Wyczyść wyniki"
document.getElementById("przyciskWyczysc").onclick = function () {
    kontenerWynikow.innerHTML = "";
    pigulkiFiltrow.innerHTML = "";
    sekcjaWynikow.classList.add("ukryty");
};
