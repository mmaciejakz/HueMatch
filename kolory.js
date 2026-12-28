// =====================================================================
//  kolory.js - wspólne funkcje HueMatch (dołączamy go na każdej stronie)
//
//  1. Drobne funkcje pomocnicze
//  2. Zamiana zapisu koloru: HEX <-> RGB <-> HSL
//  3. Kopiowanie koloru po kliknięciu
//  4. Karta palety (ten sam wygląd na każdej stronie)
//  5. Generator palet
// =====================================================================


// ---------- 1. Drobne funkcje pomocnicze ----------

// losowa liczba całkowita od min do max, np. losowa(1, 6) to rzut kostką
function losowa(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Odcień koloru to kąt na kole barw: od 0 do 359 stopni.
// Po przejściu pełnego koła wracamy na początek, więc 370° to 10°, a -20° to 340°.
function naKolo(kat) {
    kat = kat % 360;
    if (kat < 0) {
        kat = kat + 360;
    }
    return kat;
}

// Czy tekst jest poprawnym kolorem HEX? Wzór: opcjonalny "#" i dokładnie 6 znaków 0-9 / A-F.
function czyPoprawnyHex(tekst) {
    return /^#?[0-9A-Fa-f]{6}$/.test(tekst.trim());
}

// "3a7bd5" -> "#3A7BD5" (zawsze z "#" i wielkimi literami)
function ujednolicHex(tekst) {
    tekst = tekst.trim().toUpperCase();
    if (tekst.charAt(0) != "#") {
        tekst = "#" + tekst;
    }
    return tekst;
}

// poprawna odmiana: 2, 3, 4 "kolory", ale 5 "kolorów"
function slowoKolory(liczba) {
    if (liczba < 5) {
        return liczba + " kolory";
    }
    return liczba + " kolorów";
}


// ---------- 2. Zamiana zapisu koloru ----------
// HEX  - zapis używany w CSS, np. #3A7BD5
// RGB  - ile czerwonego, zielonego i niebieskiego światła (każde 0-255)
// HSL  - odcień (miejsce na kole barw 0-359), nasycenie (0-100) i jasność (0-100).
//        Na HSL najłatwiej liczyć pasujące kolory, więc generator pracuje właśnie na nim.

// "#3A7BD5" -> { r: 58, g: 123, b: 213 }
// Każda para znaków to jedna liczba zapisana szesnastkowo.
function hexNaRgb(hex) {
    return {
        r: parseInt(hex.substring(1, 3), 16),
        g: parseInt(hex.substring(3, 5), 16),
        b: parseInt(hex.substring(5, 7), 16)
    };
}

// liczba 0-255 -> dwa znaki szesnastkowe, np. 10 -> "0A"
function liczbaNaHex(liczba) {
    let tekst = Math.round(liczba).toString(16).toUpperCase();
    if (tekst.length == 1) {
        tekst = "0" + tekst;
    }
    return tekst;
}

// 58, 123, 213 -> "#3A7BD5"
function rgbNaHex(r, g, b) {
    return "#" + liczbaNaHex(r) + liczbaNaHex(g) + liczbaNaHex(b);
}

// "#3A7BD5" -> { h: 215, s: 65, l: 53 }  (standardowy wzór na zamianę RGB na HSL)
function hexNaHsl(hex) {
    const rgb = hexNaRgb(hex);
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const roznica = max - min;

    // jasność = średnia najmocniejszej i najsłabszej składowej
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;

    // gdy wszystkie składowe są równe, to kolor szary: nie ma odcienia ani nasycenia
    if (roznica != 0) {
        s = roznica / (1 - Math.abs(2 * l - 1));

        // odcień zależy od tego, która składowa jest najmocniejsza
        if (max == r) {
            h = 60 * ((g - b) / roznica);
        } else if (max == g) {
            h = 60 * ((b - r) / roznica + 2);
        } else {
            h = 60 * ((r - g) / roznica + 4);
        }
    }

    return {
        h: Math.round(naKolo(h)),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

// (215, 65, 53) -> "#3A7BD5"  (standardowy wzór na zamianę HSL na RGB)
// Koło barw dzielimy na 6 części po 60°. W każdej części inna składowa
// (czerwona, zielona albo niebieska) jest najmocniejsza.
function hslNaHex(h, s, l) {
    h = naKolo(h);
    s = s / 100;
    l = l / 100;

    const mocna = (1 - Math.abs(2 * l - 1)) * s;            // najmocniejsza składowa
    const srednia = mocna * (1 - Math.abs((h / 60) % 2 - 1)); // składowa pośrednia
    const dodatek = l - mocna / 2;                           // rozjaśnienie wszystkich trzech

    let r = 0;
    let g = 0;
    let b = 0;

    if (h < 60) {
        r = mocna; g = srednia;
    } else if (h < 120) {
        r = srednia; g = mocna;
    } else if (h < 180) {
        g = mocna; b = srednia;
    } else if (h < 240) {
        g = srednia; b = mocna;
    } else if (h < 300) {
        r = srednia; b = mocna;
    } else {
        r = mocna; b = srednia;
    }

    return rgbNaHex((r + dodatek) * 255, (g + dodatek) * 255, (b + dodatek) * 255);
}

// Jak jasny wydaje się kolor ludzkiemu oku (0 = czarny, 255 = biały).
// Oko najmocniej widzi zieleń, a najsłabiej niebieski, stąd różne mnożniki.
function jasnoscDlaOka(hex) {
    const rgb = hexNaRgb(hex);
    return rgb.r * 0.299 + rgb.g * 0.587 + rgb.b * 0.114;
}

// Jakim kolorem pisać na danym tle, żeby napis był czytelny?
// Na jasnym tle piszemy prawie czarnym, na ciemnym białym.
function kolorNapisuNa(hex) {
    if (jasnoscDlaOka(hex) > 160) {
        return "#111111";
    }
    return "#FFFFFF";
}


// ---------- 3. Kopiowanie koloru po kliknięciu ----------
// Każde pole koloru w serwisie ma onclick="kopiujKolor('#3A7BD5')".

function kopiujKolor(hex) {
    navigator.clipboard.writeText(hex);
    pokazPowiadomienie("Skopiowano " + hex);
}

// Mały dymek na dole ekranu (element #powiadomienie jest w naglowek.php).
// Pojawia się na 1,5 sekundy i znika.
let zegarPowiadomienia;

function pokazPowiadomienie(tekst) {
    const dymek = document.getElementById("powiadomienie");
    dymek.textContent = tekst;
    dymek.classList.add("widoczne");

    clearTimeout(zegarPowiadomienia); // gdy ktoś klika szybko, liczymy czas od nowa
    zegarPowiadomienia = setTimeout(function () {
        dymek.classList.remove("widoczne");
    }, 1500);
}


// ---------- 4. Karta palety ----------
// Palety w bazie i w adresie zapisujemy jako "2F4565-59A0A1-7B77B8".

// "2F4565-59A0A1" -> ["#2F4565", "#59A0A1"]
function kodNaKolory(kod) {
    const czesci = kod.split("-");
    const kolory = [];
    for (let i = 0; i < czesci.length; i++) {
        kolory.push("#" + czesci[i]);
    }
    return kolory;
}

// ["#2F4565", "#59A0A1"] -> "2F4565-59A0A1"
function koloryNaKod(kolory) {
    let kod = kolory[0].substring(1);          // substring(1) obcina "#"
    for (let i = 1; i < kolory.length; i++) {
        kod = kod + "-" + kolory[i].substring(1);
    }
    return kod;
}

// Zwraca kod HTML jednej karty palety.
//   kolory       - tablica kolorów HEX
//   opis         - tekst pod kolorami
//   pierwszyTwoj - true = na pierwszym kolorze pokaż plakietkę "Twój kolor"
// Kliknięcie w kolor kopiuje jego HEX, kliknięcie w dolny pasek otwiera paletę.
// Rozsuwanie koloru po najechaniu myszką robi sam CSS (style.css, "karta-palety_swatch").
function htmlKartyPalety(kolory, opis, pierwszyTwoj) {
    const kod = koloryNaKod(kolory);
    let html = `<div class="karta-palety"><div class="karta-palety_kolory">`;

    for (let i = 0; i < kolory.length; i++) {
        const kolor = kolory[i];
        html += `<div class="karta-palety_swatch" style="background-color: ${kolor}; color: ${kolorNapisuNa(kolor)}"
                      onclick="kopiujKolor('${kolor}')" title="Kliknij, aby skopiować">`;
        if (i == 0 && pierwszyTwoj) {
            html += `<span class="karta-palety_tag">Twój kolor</span>`;
        }
        html += `<span class="karta-palety_hex">${kolor.substring(1)}</span>`;
        html += `</div>`;
    }

    // serduszko: pełne, gdy paleta jest w ulubionych, puste, gdy jej tam nie ma
    let serce = "serce.svg";
    if (MOJE_ULUBIONE.includes(kod)) {
        serce = "serce-pelne.svg";
    }
    html += `<button type="button" class="serduszko" onclick="kliknijSerduszko('${kod}')" title="Dodaj lub usuń z ulubionych">
                 <img src="${serce}" alt="Dodaj lub usuń z ulubionych" data-kod="${kod}">
             </button>`;

    html += `</div>`;
    html += `<a class="karta-palety_info" href="paleta.php?kolory=${kod}">
                 <span>${opis}</span><span class="karta-palety_otworz">Otwórz →</span>
             </a>`;
    html += `</div>`;
    return html;
}

// Kliknięcie w serduszko: wysyłamy kod palety do polub.php, a on dodaje ją
// do ulubionych albo usuwa i odpowiada, co zrobił. Strona się nie przeładowuje.
function kliknijSerduszko(kod) {
    const dane = new FormData();
    dane.append("kolory", kod);

    fetch("polub.php", { method: "POST", body: dane })
        .then(function (odpowiedz) {
            return odpowiedz.text();
        })
        .then(function (wynik) {
            if (wynik == "zaloguj") {
                location.href = "logowanie.php";
            }
            if (wynik == "dodano") {
                MOJE_ULUBIONE.push(kod);                              // dopisujemy do listy
                zmienSerduszka(kod, "serce-pelne.svg");
                zmienLiczniki(kod, 1);
                pokazPowiadomienie("Dodano do ulubionych");
            }
            if (wynik == "usunieto") {
                MOJE_ULUBIONE.splice(MOJE_ULUBIONE.indexOf(kod), 1);  // wykreślamy z listy
                zmienSerduszka(kod, "serce.svg");
                zmienLiczniki(kod, -1);
                pokazPowiadomienie("Usunięto z ulubionych");
            }

            // na stronie głównej odświeżamy "Popularne teraz"
            if (document.getElementById("kontenerPopularnych")) {
                pokazPopularne();
            }
        });
}

// Ta sama paleta może być na stronie dwa razy, więc zmieniamy wszystkie jej serduszka.
function zmienSerduszka(kod, obrazek) {
    const serduszka = document.querySelectorAll(`[data-kod="${kod}"]`);
    for (let i = 0; i < serduszka.length; i++) {
        serduszka[i].src = obrazek;
    }
}

// Zmienia liczbę polubień pod paletą na stronie spolecznosc.php (o 1 w górę albo w dół).
function zmienLiczniki(kod, oIle) {
    const liczniki = document.querySelectorAll(`[data-licznik="${kod}"]`);
    for (let i = 0; i < liczniki.length; i++) {
        liczniki[i].textContent = parseInt(liczniki[i].textContent) + oIle;
    }
}


// ---------- 5. Generator palet ----------

// Style: z jakiego zakresu losujemy nasycenie i jasność kolorów.
const STYLE = {
    pastelowy: { nazwa: "Pastelowy", nasycenieOd: 35, nasycenieDo: 65,  jasnoscOd: 68, jasnoscDo: 90 },
    stonowany: { nazwa: "Stonowany", nasycenieOd: 12, nasycenieDo: 35,  jasnoscOd: 22, jasnoscDo: 78 },
    zywy:      { nazwa: "Żywy",      nasycenieOd: 80, nasycenieDo: 100, jasnoscOd: 30, jasnoscDo: 70 },
    ciemny:    { nazwa: "Ciemny",    nasycenieOd: 30, nasycenieDo: 70,  jasnoscOd: 10, jasnoscDo: 42 }
};

// Styl "Dowolny" losuje dla każdej palety jeden z powyższych stylów.
const NAZWY_STYLOW = ["pastelowy", "stonowany", "zywy", "ciemny"];

// Harmonie: o ile stopni na kole barw przesunąć odcień kolejnych kolorów
// względem koloru bazowego. Pierwsze przesunięcie (0) to sam kolor bazowy.
// Każda karta w wynikach dostaje inną harmonię, więc wyniki są różne.
const HARMONIE = [
    { nazwa: "Analogiczna",      przesuniecia: [0, 30, -30, 60, -60] },   // sąsiedzi na kole
    { nazwa: "Komplementarna",   przesuniecia: [0, 180, 0, 180, 0] },     // kolor naprzeciwko
    { nazwa: "Triadyczna",       przesuniecia: [0, 120, 240, 120, 240] }, // trójkąt na kole
    { nazwa: "Rozszczepiona",    przesuniecia: [0, 150, 210, 0, 180] },   // dwaj sąsiedzi koloru naprzeciwko
    { nazwa: "Kwadratowa",       przesuniecia: [0, 90, 180, 270, 0] },    // kwadrat na kole
    { nazwa: "Monochromatyczna", przesuniecia: [0, 0, 0, 0, 0] }          // jeden odcień, różne jasności
];

// Temperatura: środek strefy na kole barw. Kolory mogą odejść od środka najwyżej o 55°.
//   ciepłe:  15° ± 55°  (od różu przez czerwień i pomarańcz do złotej żółci)
//   zimne:  220° ± 55°  (od turkusu przez błękit do fioletu)
const SRODEK_STREFY = { cieple: 15, zimne: 220 };
const SZEROKOSC_STREFY = 55;

// O ile stopni odcień jest oddalony od środka strefy (wynik od -180 do 180).
function odlegloscOdSrodka(odcien, temperatura) {
    let odleglosc = naKolo(odcien - SRODEK_STREFY[temperatura]);
    if (odleglosc > 180) {
        odleglosc = odleglosc - 360;   // np. 350° w prawo to tak naprawdę 10° w lewo
    }
    return odleglosc;
}

// Jeśli odcień wyszedł poza strefę temperatury, cofamy go na jej brzeg.
function trzymajWStrefie(odcien, temperatura) {
    let odleglosc = odlegloscOdSrodka(odcien, temperatura);
    if (odleglosc > SZEROKOSC_STREFY) {
        odleglosc = SZEROKOSC_STREFY;
    }
    if (odleglosc < -SZEROKOSC_STREFY) {
        odleglosc = -SZEROKOSC_STREFY;
    }
    return naKolo(SRODEK_STREFY[temperatura] + odleglosc);
}

// Jasności rozłożone równo od najciemniejszej do najjaśniejszej w danym stylu,
// np. 3 kolory w stylu stonowanym: 22, 50, 78. Dzięki temu kolory w palecie
// zawsze różnią się jasnością i jest między nimi kontrast.
function rozlozJasnosci(ilosc, styl) {
    const jasnosci = [];
    if (ilosc == 1) {
        jasnosci.push((styl.jasnoscOd + styl.jasnoscDo) / 2);
        return jasnosci;
    }
    const krok = (styl.jasnoscDo - styl.jasnoscOd) / (ilosc - 1);
    for (let i = 0; i < ilosc; i++) {
        jasnosci.push(styl.jasnoscOd + krok * i);
    }
    return jasnosci;
}

// Tworzy jedną paletę (tablicę kolorów HEX).
//   kolorUzytkownika - "#RRGGBB" albo "" (gdy pusty, kolor bazowy jest losowy)
//   rozmiar          - ile kolorów (2-5)
//   styl             - jeden obiekt z STYLE
//   temperatura      - "zimne", "neutralne" albo "cieple"
//   harmonia         - jeden obiekt z HARMONIE
function generujPalete(kolorUzytkownika, rozmiar, styl, temperatura, harmonia) {
    const paleta = [];

    // KROK 1: odcień bazowy, od którego liczymy resztę kolorów
    let odcienBazowy = losowa(0, 359);
    if (temperatura != "neutralne") {
        odcienBazowy = SRODEK_STREFY[temperatura] + losowa(-20, 20);
    }

    // kolor użytkownika zawsze jest pierwszy i się nie zmienia;
    // budujemy paletę wokół niego, jeśli pasuje do wybranej temperatury
    if (kolorUzytkownika != "") {
        paleta.push(kolorUzytkownika);
        const odcienUzytkownika = hexNaHsl(kolorUzytkownika).h;
        if (temperatura == "neutralne" ||
            Math.abs(odlegloscOdSrodka(odcienUzytkownika, temperatura)) <= SZEROKOSC_STREFY) {
            odcienBazowy = odcienUzytkownika;
        }
    }

    // KROK 2: jasności brakujących kolorów (od ciemnego do jasnego)
    const start = paleta.length;   // 1, gdy jest kolor użytkownika, 0, gdy go nie ma
    const jasnosci = rozlozJasnosci(rozmiar - start, styl);

    // KROK 3: dokładamy brakujące kolory
    for (let i = start; i < rozmiar; i++) {
        let przesuniecie = harmonia.przesuniecia[i];

        // przy temperaturze ciepłej/zimnej przesuwamy 3 razy mniej,
        // żeby kolory zostały w swojej strefie koła
        if (temperatura != "neutralne") {
            przesuniecie = przesuniecie / 3;
        }

        // odcień = bazowy + przesunięcie z harmonii + odrobina losowości (±8°)
        let odcien = odcienBazowy + przesuniecie + losowa(-8, 8);
        if (temperatura != "neutralne") {
            odcien = trzymajWStrefie(odcien, temperatura);
        }

        const nasycenie = losowa(styl.nasycenieOd, styl.nasycenieDo);
        const jasnosc = jasnosci[i - start];

        paleta.push(hslNaHex(odcien, nasycenie, jasnosc));
    }

    return paleta;
}

// Główna funkcja wyszukiwarki: zwraca 6 palet, każdą w innej harmonii.
// Każdy wynik to obiekt { kolory: [...], opis: "Triadyczna, Pastelowy" }.
function wyszukajPalety(kolorUzytkownika, rozmiar, nazwaStylu, temperatura) {
    const wyniki = [];

    for (let i = 0; i < HARMONIE.length; i++) {
        // "Dowolny" = dla każdej palety losujemy inny styl
        let stylTejPalety = nazwaStylu;
        if (nazwaStylu == "dowolny") {
            stylTejPalety = NAZWY_STYLOW[losowa(0, NAZWY_STYLOW.length - 1)];
        }
        const styl = STYLE[stylTejPalety];

        const kolory = generujPalete(kolorUzytkownika, rozmiar, styl, temperatura, HARMONIE[i]);
        wyniki.push({ kolory: kolory, opis: HARMONIE[i].nazwa + ", " + styl.nazwa });
    }

    return wyniki;
}
