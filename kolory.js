// =====================================================================
//  kolory.js - wspólne funkcje HueMatch
//  1. Funkcje pomocnicze
//  2. Konwersje kolorów (HEX <-> RGB <-> HSL)
//  3. Ustawienia algorytmu (style i harmonie)
//  4. Algorytm generowania palet
//  5. Karta palety (używana na stronie głównej i w ulubionych)
//
//  Plik dołączamy na każdej stronie PRZED jej własnym skryptem.
// =====================================================================


// ---------- 1. Funkcje pomocnicze ----------

// losowa liczba całkowita z przedziału <min, max>
function losowa(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// sprowadza odcień do zakresu 0-359 (np. 400 -> 40, -30 -> 330)
function normalizujOdcien(h) {
    h = h % 360;
    if (h < 0) {
        h = h + 360;
    }
    return h;
}

// sprawdza, czy tekst to poprawny kolor HEX: 6 znaków 0-9 / A-F, z "#" albo bez
function czyPoprawnyHex(tekst) {
    tekst = tekst.trim();
    if (tekst.charAt(0) == "#") {
        tekst = tekst.substring(1);
    }
    if (tekst.length != 6) {
        return false;
    }
    const dozwolone = "0123456789ABCDEF";
    for (let i = 0; i < tekst.length; i++) {
        if (dozwolone.indexOf(tekst.charAt(i).toUpperCase()) == -1) {
            return false;
        }
    }
    return true;
}

// zamienia dowolny poprawny zapis na "#RRGGBB" (wielkie litery)
function ujednolicHex(tekst) {
    tekst = tekst.trim().toUpperCase();
    if (tekst.charAt(0) != "#") {
        tekst = "#" + tekst;
    }
    return tekst;
}


// ---------- 2. Konwersje kolorów ----------
// Algorytm pracuje w HSL: h = odcień (0-360, miejsce na kole kolorów),
// s = nasycenie (0-100), l = jasność (0-100).
// Przesuwając h po kole, dostajemy kolory, które do siebie pasują.

// liczba 0-255 -> dwa znaki szesnastkowe, np. 10 -> "0A"
function liczbaNaHex(liczba) {
    let tekst = Math.round(liczba).toString(16).toUpperCase();
    if (tekst.length < 2) {
        tekst = "0" + tekst;
    }
    return tekst;
}

// "#3A7BD5" -> { r: 58, g: 123, b: 213 }
function hexNaRgb(hex) {
    hex = hex.replace("#", "");
    return {
        r: parseInt(hex.substring(0, 2), 16),
        g: parseInt(hex.substring(2, 4), 16),
        b: parseInt(hex.substring(4, 6), 16)
    };
}

// 58, 123, 213 -> "#3A7BD5"
function rgbNaHex(r, g, b) {
    return "#" + liczbaNaHex(r) + liczbaNaHex(g) + liczbaNaHex(b);
}

// "#3A7BD5" -> { h: 215, s: 65, l: 53 }
function hexNaHsl(hex) {
    const rgb = hexNaRgb(hex);
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const roznica = max - min;

    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (roznica != 0) {
        s = roznica / (1 - Math.abs(2 * l - 1));

        if (max == r) {
            h = 60 * (((g - b) / roznica) % 6);
        } else if (max == g) {
            h = 60 * ((b - r) / roznica + 2);
        } else {
            h = 60 * ((r - g) / roznica + 4);
        }
    }

    return {
        h: Math.round(normalizujOdcien(h)),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

// (215, 65, 53) -> "#3A7BD5"
function hslNaHex(h, s, l) {
    h = normalizujOdcien(h);
    s = s / 100;
    l = l / 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;          // "siła" barwy
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));   // druga składowa
    const m = l - c / 2;                               // dodatek jasności

    let r = 0;
    let g = 0;
    let b = 0;

    if (h < 60) {
        r = c; g = x; b = 0;
    } else if (h < 120) {
        r = x; g = c; b = 0;
    } else if (h < 180) {
        r = 0; g = c; b = x;
    } else if (h < 240) {
        r = 0; g = x; b = c;
    } else if (h < 300) {
        r = x; g = 0; b = c;
    } else {
        r = c; g = 0; b = x;
    }

    return rgbNaHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

// Zwraca nazwę klasy CSS dla etykiety z kodem HEX, żeby była czytelna.
// Jasne tło -> "ciemna" (ciemna plakietka z białym tekstem),
// ciemne tło -> "jasna" (jasna plakietka z ciemnym tekstem).
function kolorTekstuDlaTla(hex) {
    const rgb = hexNaRgb(hex);
    const jasnosc = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000; // 0-255
    if (jasnosc > 170) {
        return "ciemna";
    }
    return "jasna";
}


// ---------- 3. Ustawienia algorytmu ----------

// Style palety: z jakiego zakresu losujemy nasycenie (s) i jasność (l)
const STYLE = {
    dowolny:   { nazwa: "Dowolny",    sMin: 40, sMax: 80,  lMin: 25, lMax: 82 },
    pastelowy: { nazwa: "Pastelowy",  sMin: 35, sMax: 65,  lMin: 68, lMax: 90 },
    stonowany: { nazwa: "Stonowany",  sMin: 12, sMax: 35,  lMin: 22, lMax: 78 },
    zywy:      { nazwa: "Żywy",       sMin: 80, sMax: 100, lMin: 42, lMax: 62 },
    ciemny:    { nazwa: "Ciemny",     sMin: 30, sMax: 70,  lMin: 10, lMax: 42 }
};

// Harmonie kolorów: o ile stopni na kole przesuwamy odcień kolejnych kolorów
// względem koloru bazowego. Każda karta w wynikach dostaje INNĄ harmonię,
// dlatego wyniki wyraźnie się od siebie różnią.
// (4 przesunięcia, bo paleta ma maks. 5 kolorów = kolor bazowy + 4)
const HARMONIE = [
    { nazwa: "Analogiczna",      przesuniecia: [30, -30, 60, -60] },
    { nazwa: "Komplementarna",   przesuniecia: [180, 0, 180, 0] },
    { nazwa: "Triadyczna",       przesuniecia: [120, 240, 120, 240] },
    { nazwa: "Rozszczepiona",    przesuniecia: [150, 210, 0, 180] },
    { nazwa: "Kwadratowa",       przesuniecia: [90, 180, 270, 0] },
    { nazwa: "Monochromatyczna", przesuniecia: [0, 0, 0, 0] }
];

// Temperatura barwy: ciepłe = róże, czerwienie, pomarańcze, żółcie;
// zimne = turkusy, błękity, fiolety
function pasujeDoTemperatury(h, temperatura) {
    if (temperatura == "cieple") {
        return h >= 320 || h <= 80;
    }
    if (temperatura == "zimne") {
        return h >= 160 && h <= 280;
    }
    return true; // neutralne - każdy odcień pasuje
}

// losowy odcień bazowy z wybranej strefy temperatury
function losowyOdcien(temperatura) {
    if (temperatura == "cieple") {
        return normalizujOdcien(20 + losowa(-40, 40));
    }
    if (temperatura == "zimne") {
        return 220 + losowa(-40, 40);
    }
    return losowa(0, 359);
}


// ---------- 4. Algorytm generowania palet ----------

// Równo rozłożone jasności od lMin do lMax, np. dla 3 kolorów: 25, 53, 82.
// Dzięki temu kolory w palecie zawsze różnią się jasnością (jest kontrast).
function policzJasnosci(ilosc, styl) {
    const jasnosci = [];
    if (ilosc == 1) {
        jasnosci.push(Math.round((styl.lMin + styl.lMax) / 2));
        return jasnosci;
    }
    const krok = (styl.lMax - styl.lMin) / (ilosc - 1);
    for (let i = 0; i < ilosc; i++) {
        jasnosci.push(Math.round(styl.lMin + krok * i));
    }
    return jasnosci;
}

// miesza elementy tablicy w losowej kolejności
function wymieszaj(tablica) {
    for (let i = tablica.length - 1; i > 0; i--) {
        const j = losowa(0, i);
        const pomocnicza = tablica[i];
        tablica[i] = tablica[j];
        tablica[j] = pomocnicza;
    }
}

// Tworzy jedną paletę (tablicę kodów HEX) według podanej harmonii.
//   kolorUzytkownika - "#RRGGBB" albo "" (wtedy odcień bazowy jest losowy)
//   rozmiar          - liczba kolorów 2-5
//   nazwaStylu       - klucz z obiektu STYLE
//   temperatura      - "zimne", "neutralne" albo "cieple"
//   harmonia         - jeden element tablicy HARMONIE
function generujPalete(kolorUzytkownika, rozmiar, nazwaStylu, temperatura, harmonia) {
    const styl = STYLE[nazwaStylu];
    const paleta = [];
    let odcienBazowy = losowyOdcien(temperatura);
    let jasnosci;

    if (kolorUzytkownika != "") {
        // kolor użytkownika jest zawsze pierwszy i się nie zmienia
        paleta.push(kolorUzytkownika);
        const hsl = hexNaHsl(kolorUzytkownika);

        // jeśli pasuje do temperatury, budujemy paletę wokół niego
        if (pasujeDoTemperatury(hsl.h, temperatura)) {
            odcienBazowy = hsl.h;
        }
        jasnosci = policzJasnosci(rozmiar - 1, styl);
    } else {
        jasnosci = policzJasnosci(rozmiar, styl);
    }
    wymieszaj(jasnosci);

    const start = paleta.length; // 1 gdy jest kolor użytkownika, 0 gdy nie ma

    for (let i = start; i < rozmiar; i++) {
        // pierwszy kolor (gdy brak koloru użytkownika) to sam odcień bazowy
        let przesuniecie = 0;
        if (i > 0) {
            przesuniecie = harmonia.przesuniecia[i - 1];
        }

        // przy wybranej temperaturze zmniejszamy rozrzut odcieni 3 razy,
        // żeby kolory zostały w strefie ciepłej / zimnej
        if (temperatura != "neutralne") {
            przesuniecie = przesuniecie / 3;
        }

        let h = normalizujOdcien(odcienBazowy + przesuniecie + losowa(-8, 8));

        // jeśli mimo to odcień wypadł ze strefy, przesuwamy go w drugą stronę koła,
        // a gdy i to nie pomoże - zostajemy przy odcieniu bazowym
        if (!pasujeDoTemperatury(h, temperatura)) {
            h = normalizujOdcien(odcienBazowy - przesuniecie);
            if (!pasujeDoTemperatury(h, temperatura)) {
                h = odcienBazowy;
            }
        }

        const s = losowa(styl.sMin, styl.sMax);
        const l = jasnosci[i - start];

        paleta.push(hslNaHex(h, s, l));
    }

    return paleta;
}

// Główna funkcja wyszukiwania: zwraca tyle palet, ile jest harmonii (6).
// Każdy wynik to obiekt { kolory: [...], opis: "..." }.
function wyszukajPalety(kolorUzytkownika, rozmiar, nazwaStylu, temperatura) {
    const wyniki = [];

    for (let i = 0; i < HARMONIE.length; i++) {
        const harmonia = HARMONIE[i];
        const kolory = generujPalete(kolorUzytkownika, rozmiar, nazwaStylu, temperatura, harmonia);

        let opis = harmonia.nazwa;
        if (nazwaStylu != "dowolny") {
            opis = opis + ", " + STYLE[nazwaStylu].nazwa;
        }

        wyniki.push({ kolory: kolory, opis: opis });
    }

    return wyniki;
}


// ---------- 5. Karta palety ----------

// Adres podstrony palety budujemy z kolorów, np.
// ["#2F4565", "#59A0A1"] -> "paleta.php?kolory=2F4565-59A0A1"
function adresPalety(kolory) {
    let kod = "";
    for (let i = 0; i < kolory.length; i++) {
        if (i > 0) {
            kod = kod + "-";
        }
        kod = kod + kolory[i].replace("#", "").toUpperCase();
    }
    return "paleta.php?kolory=" + kod;
}

// Tworzy kartę palety jako link do jej podstrony.
//   kolory         - tablica kodów HEX
//   opis           - tekst pod kolorami
//   pierwszyTwoj   - true = na pierwszym kolorze pokaż plakietkę "Your color"
function utworzKartePalety(kolory, opis, pierwszyTwoj) {
    const karta = document.createElement("a");
    karta.className = "karta-palety";
    karta.href = adresPalety(kolory);

    const paskiKolorow = document.createElement("div");
    paskiKolorow.className = "karta-palety_kolory";

    for (let i = 0; i < kolory.length; i++) {
        const swatch = document.createElement("div");
        swatch.className = "karta-palety_swatch";
        swatch.style.backgroundColor = kolory[i];

        if (i == 0 && pierwszyTwoj) {
            const tag = document.createElement("span");
            tag.className = "karta-palety_tag-referencyjny";
            tag.textContent = "Your color";
            swatch.appendChild(tag);
        }

        const etykietaHex = document.createElement("span");
        etykietaHex.className = "karta-palety_etykieta-hex " + kolorTekstuDlaTla(kolory[i]);
        etykietaHex.textContent = kolory[i].toUpperCase();
        swatch.appendChild(etykietaHex);

        paskiKolorow.appendChild(swatch);
    }

    const info = document.createElement("div");
    info.className = "karta-palety_info";
    const tekst = document.createElement("p");
    tekst.className = "karta-palety_opis";
    tekst.textContent = opis;
    info.appendChild(tekst);

    karta.appendChild(paskiKolorow);
    karta.appendChild(info);
    return karta;
}
