// ---------- Elementy strony ----------
const przyciskWyszukiwania = document.getElementById("przyciskWyszukiwania");
const panelWyszukiwania = document.getElementById("panelWyszukiwania");
const formularzFiltrow = document.getElementById("formularzFiltrow");

const poleKolorTekst = document.getElementById("kolorReferencyjny");
const poleKolorPicker = document.getElementById("kolorReferencyjnyPicker");
const podpowiedzKoloru = document.getElementById("podpowiedzKoloru");
const poleRozmiarPalety = document.getElementById("rozmiarPalety");
const etykietaRozmiaruPalety = document.getElementById("etykietaRozmiaruPalety");
const grupaStylu = document.getElementById("grupaStylu");
const poleTemperatura = document.getElementById("temperatura");

const sekcjaWynikow = document.getElementById("sekcjaWynikow");
const kontenerWynikow = document.getElementById("kontenerWynikow");
const pigulkiFiltrow = document.getElementById("pigulkiFiltrow");
const przyciskWyczyscWyniki = document.getElementById("przyciskWyczyscWyniki");
const kontenerPopularnych = document.getElementById("kontenerPopularnych");

// pozycja suwaka temperatury (0, 1, 2) -> nazwa używana w algorytmie
const NAZWY_TEMPERATURY = ["zimne", "neutralne", "cieple"];
const OPISY_TEMPERATURY = ["Zimne", "Neutralne", "Ciepłe"];


// ---------- Panel wyszukiwania ----------

// pokazywanie / chowanie panelu
przyciskWyszukiwania.addEventListener("click", function () {
    panelWyszukiwania.classList.toggle("ukryty");
});

// link "index.html#szukaj" z podstron od razu otwiera panel
if (window.location.hash == "#szukaj") {
    panelWyszukiwania.classList.remove("ukryty");
}

// wybór koloru w pickerze -> wpisujemy go do pola tekstowego
poleKolorPicker.addEventListener("input", function () {
    poleKolorTekst.value = poleKolorPicker.value.toUpperCase();
    podpowiedzKoloru.textContent = "";
});

// wpisywanie koloru w pole tekstowe -> sprawdzamy, czy jest poprawny
poleKolorTekst.addEventListener("input", function () {
    const tekst = poleKolorTekst.value.trim();

    if (tekst == "" || czyPoprawnyHex(tekst)) {
        podpowiedzKoloru.textContent = "";
        podpowiedzKoloru.classList.remove("pole_podpowiedz--blad");
        if (tekst != "") {
            poleKolorPicker.value = ujednolicHex(tekst);
        }
    } else {
        podpowiedzKoloru.textContent = "Podaj kolor w formacie #RRGGBB, np. #3A7BD5.";
        podpowiedzKoloru.classList.add("pole_podpowiedz--blad");
    }
});

// suwak rozmiaru -> liczba kolorów w etykiecie
poleRozmiarPalety.addEventListener("input", function () {
    etykietaRozmiaruPalety.textContent = poleRozmiarPalety.value;
});

// chipy stylu - można wybrać tylko jeden
grupaStylu.addEventListener("click", function (zdarzenie) {
    const kliknietyChip = zdarzenie.target.closest(".chip");
    if (!kliknietyChip) {
        return;
    }
    const chipy = grupaStylu.querySelectorAll(".chip");
    for (let i = 0; i < chipy.length; i++) {
        chipy[i].classList.remove("aktywny");
    }
    kliknietyChip.classList.add("aktywny");
});

function pobierzWybranyStyl() {
    const aktywny = grupaStylu.querySelector(".chip.aktywny");
    return aktywny.dataset.value;
}


// ---------- Wyniki ----------

// mała pigułka z nazwą filtra nad wynikami
function utworzPigulkeFiltra(tekst, kolorKropki) {
    const pigulka = document.createElement("span");
    pigulka.className = "pigulka-filtra";
    if (kolorKropki) {
        const kropka = document.createElement("i");
        kropka.className = "pigulka-filtra_kropka";
        kropka.style.backgroundColor = kolorKropki;
        pigulka.appendChild(kropka);
    }
    pigulka.appendChild(document.createTextNode(tekst));
    return pigulka;
}

function pokazPigulkiFiltrow(kolor, rozmiar, styl, numerTemperatury) {
    pigulkiFiltrow.innerHTML = "";
    if (kolor != "") {
        pigulkiFiltrow.appendChild(utworzPigulkeFiltra(kolor, kolor));
    }
    pigulkiFiltrow.appendChild(utworzPigulkeFiltra(rozmiar + (rozmiar < 5 ? " kolory" : " kolorów")));
    if (styl != "dowolny") {
        pigulkiFiltrow.appendChild(utworzPigulkeFiltra(STYLE[styl].nazwa));
    }
    if (numerTemperatury != 1) {
        pigulkiFiltrow.appendChild(utworzPigulkeFiltra(OPISY_TEMPERATURY[numerTemperatury]));
    }
}

// kliknięcie "Zobaczmy ->"
formularzFiltrow.addEventListener("submit", function (zdarzenie) {
    zdarzenie.preventDefault();

    // 1. odczyt filtrów (niepoprawny lub pusty kolor = brak koloru)
    let kolor = poleKolorTekst.value.trim();
    if (czyPoprawnyHex(kolor)) {
        kolor = ujednolicHex(kolor);
        poleKolorTekst.value = kolor;
    } else {
        kolor = "";
    }
    const rozmiar = parseInt(poleRozmiarPalety.value);
    const styl = pobierzWybranyStyl();
    const numerTemperatury = parseInt(poleTemperatura.value);

    // 2. algorytm
    const wyniki = wyszukajPalety(kolor, rozmiar, styl, NAZWY_TEMPERATURY[numerTemperatury]);

    // 3. wyświetlenie
    pokazPigulkiFiltrow(kolor, rozmiar, styl, numerTemperatury);

    kontenerWynikow.innerHTML = "";
    for (let i = 0; i < wyniki.length; i++) {
        const karta = utworzKartePalety(wyniki[i].kolory, wyniki[i].opis, kolor != "");
        kontenerWynikow.appendChild(karta);
    }

    sekcjaWynikow.classList.remove("ukryty");
    panelWyszukiwania.classList.add("ukryty");
    sekcjaWynikow.scrollIntoView({ behavior: "smooth" });
});

// Clear results
przyciskWyczyscWyniki.addEventListener("click", function () {
    kontenerWynikow.innerHTML = "";
    pigulkiFiltrow.innerHTML = "";
    sekcjaWynikow.classList.add("ukryty");
});


// ---------- Popular right now ----------
// Przykładowe palety
const POPULARNE_PALETY = [
    { kolory: ["#4B3DF5", "#E3E0FD", "#1B2233"], opis: "Calm, nature, clean" },
    { kolory: ["#155C3B", "#A9F5C9", "#FBF8E3"], opis: "Fresh, natural, clean" },
    { kolory: ["#5C2A2A", "#F9D7DC", "#C96B74"], opis: "Warm, romantic, soft" },
    { kolory: ["#161616", "#B3835A", "#5A3A24"], opis: "Earthy, professional" },
    { kolory: ["#D1651B", "#ECDCCB", "#8D7A6B"], opis: "Warm, energetic, cozy" },
    { kolory: ["#3F8C73", "#EEEEEE", "#7A5EA8"], opis: "Calm, modern, balanced" }
];

for (let i = 0; i < POPULARNE_PALETY.length; i++) {
    const karta = utworzKartePalety(POPULARNE_PALETY[i].kolory, POPULARNE_PALETY[i].opis, false);
    kontenerPopularnych.appendChild(karta);
}


// ---------- Link "Profil" w menu (nazwa zalogowanego użytkownika) ----------
fetch("status_logowania.php")
    .then(function (odpowiedz) {
        return odpowiedz.json();
    })
    .then(function (dane) {
        const linkProfilu = document.getElementById("linkProfilu");
        if (dane.zalogowany) {
            linkProfilu.textContent = dane.nazwa;
            linkProfilu.href = "profil.php";
        }
    })
    .catch(function () {
    });
