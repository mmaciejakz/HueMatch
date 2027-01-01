// =====================================================================
//  kolory.js - podstawowe rzeczy o kolorach, z których korzysta reszta.
//  Musi być dołączony przed innymi skryptami od palet.
// =====================================================================


// ---------- 1. Drobne pomocnicze ----------

// losowa liczba całkowita od min do max (oba włącznie)
function losowa(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// odcień to kąt na kole barw, więc po 359 wracamy do 0: 370 -> 10, -20 -> 340
function naKolo(kat) {
    kat = kat % 360;
    if (kat < 0) {
        kat = kat + 360;
    }
    return kat;
}

// czy to kolor HEX: 6 znaków 0-9 / A-F, "#" może być albo nie
function czyPoprawnyHex(tekst) {
    return /^#?[0-9A-Fa-f]{6}$/.test(tekst.trim());
}

// "3a7bd5" -> "#3A7BD5", żeby wszędzie dalej mieć jeden zapis
function ujednolicHex(tekst) {
    tekst = tekst.trim().toUpperCase();
    if (tekst.charAt(0) != "#") {
        tekst = "#" + tekst;
    }
    return tekst;
}

// odmiana: 2-4 "kolory", 5 "kolorów" (więcej i tak nie ma)
function slowoKolory(liczba) {
    if (liczba < 5) {
        return liczba + " kolory";
    }
    return liczba + " kolorów";
}


// ---------- 2. Kod palety ----------
// W bazie i w adresie paleta to jeden napis bez "#": "2F4565-59A0A1-7B77B8".
// W JS wygodniej mieć tablicę kolorów, stąd te dwie zamiany.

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


// ---------- 3. Zamiany HEX / RGB / HSL ----------
// HEX - zapis z CSS (#3A7BD5)
// RGB - ile czerwonego, zielonego i niebieskiego (0-255)
// HSL - odcień (0-359), nasycenie i jasność (0-100)
// Generator liczy na HSL, bo tam "kolor naprzeciwko" to po prostu odcień + 180.

// "#3A7BD5" -> { r: 58, g: 123, b: 213 }, każde dwa znaki to liczba szesnastkowa
function hexNaRgb(hex) {
    return {
        r: parseInt(hex.substring(1, 3), 16),
        g: parseInt(hex.substring(3, 5), 16),
        b: parseInt(hex.substring(5, 7), 16)
    };
}

// 10 -> "0A" (zero z przodu, żeby zawsze były dwa znaki)
function liczbaNaHex(liczba) {
    let tekst = Math.round(liczba).toString(16).toUpperCase();
    if (tekst.length == 1) {
        tekst = "0" + tekst;
    }
    return tekst;
}

function rgbNaHex(r, g, b) {
    return "#" + liczbaNaHex(r) + liczbaNaHex(g) + liczbaNaHex(b);
}

// gotowy, standardowy wzór RGB -> HSL
function hexNaHsl(hex) {
    const rgb = hexNaRgb(hex);
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const roznica = max - min;

    // jasność = środek między najmocniejszą i najsłabszą składową
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;

    // jak wszystkie trzy są równe, to szary - zostaje h = 0 i s = 0
    if (roznica != 0) {
        s = roznica / (1 - Math.abs(2 * l - 1));

        // odcień zależy od tego, która składowa wygrywa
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

// standardowy wzór w drugą stronę (HSL -> HEX).
// Koło dzieli się na 6 kawałków po 60 stopni i w każdym inaczej rozdajemy r, g, b.
function hslNaHex(h, s, l) {
    h = naKolo(h);
    s = s / 100;
    l = l / 100;

    const mocna = (1 - Math.abs(2 * l - 1)) * s;               // największa składowa
    const srednia = mocna * (1 - Math.abs((h / 60) % 2 - 1));  // ta pośrednia
    const dodatek = l - mocna / 2;                             // dodawane do wszystkich, ustawia jasność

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


// ---------- 4. Czytelność napisów ----------

// jak jasny kolor wydaje się oku (0-255). Zieleń widzimy najmocniej,
// niebieski najsłabiej, dlatego składowe mają różne wagi.
function jasnoscDlaOka(hex) {
    const rgb = hexNaRgb(hex);
    return rgb.r * 0.299 + rgb.g * 0.587 + rgb.b * 0.114;
}

// na jasnym tle ciemny napis, na ciemnym biały (160 to próg dobrany na oko)
function kolorNapisuNa(hex) {
    if (jasnoscDlaOka(hex) > 160) {
        return "#111111";
    }
    return "#FFFFFF";
}
