// =====================================================================
//  paleta.js - podstrona palety (paleta.php)
//  KOLORY_PALETY ustawia paleta.php, wspólne funkcje są w kolory.js.
// =====================================================================


// ---------- 1. Pod każdym kolorem wypisujemy jego RGB i HSL ----------

for (let i = 0; i < KOLORY_PALETY.length; i++) {
    const rgb = hexNaRgb(KOLORY_PALETY[i]);
    const hsl = hexNaHsl(KOLORY_PALETY[i]);

    document.getElementById("rgb" + i).textContent = "RGB " + rgb.r + ", " + rgb.g + ", " + rgb.b;
    document.getElementById("hsl" + i).textContent = "HSL " + hsl.h + "°, " + hsl.s + "%, " + hsl.l + "%";
}


// ---------- 2. Udostępnianie: link do palety i przycisk "Kopiuj link" ----------

document.getElementById("linkPalety").value = location.href;

document.getElementById("przyciskKopiuj").onclick = function () {
    navigator.clipboard.writeText(location.href);
    pokazPowiadomienie("Skopiowano link do palety");
};


// ---------- 3. Makieta strony w kolorach palety ----------
// Każdy kolor dostaje swoją rolę:
//   tło     - najjaśniejszy kolor
//   tekst   - najciemniejszy kolor
//   akcent  - najbardziej nasycony z pozostałych (przyciski)
//   dodatek - jeszcze inny kolor z palety (wyróżniona karta, kształty w "obrazku")

// szukamy najjaśniejszego i najciemniejszego koloru
let tlo = KOLORY_PALETY[0];
let tekst = KOLORY_PALETY[0];
for (let i = 1; i < KOLORY_PALETY.length; i++) {
    if (jasnoscDlaOka(KOLORY_PALETY[i]) > jasnoscDlaOka(tlo)) {
        tlo = KOLORY_PALETY[i];
    }
    if (jasnoscDlaOka(KOLORY_PALETY[i]) < jasnoscDlaOka(tekst)) {
        tekst = KOLORY_PALETY[i];
    }
}

// z pozostałych kolorów wybieramy najbardziej nasycony
// (gdy paleta ma tylko 2 kolory, akcentem zostaje kolor tekstu)
let akcent = tekst;
let najwiekszeNasycenie = -1;
for (let i = 0; i < KOLORY_PALETY.length; i++) {
    const kolor = KOLORY_PALETY[i];
    if (kolor != tlo && kolor != tekst && hexNaHsl(kolor).s > najwiekszeNasycenie) {
        akcent = kolor;
        najwiekszeNasycenie = hexNaHsl(kolor).s;
    }
}

// dodatek: kolor, który nie dostał jeszcze żadnej roli (jeśli go nie ma - kolor tekstu)
let dodatek = tekst;
for (let i = 0; i < KOLORY_PALETY.length; i++) {
    const kolor = KOLORY_PALETY[i];
    if (kolor != tlo && kolor != tekst && kolor != akcent) {
        dodatek = kolor;
    }
}

// gdy nawet najciemniejszy kolor jest za jasny na czytelny tekst (np. paleta pastelowa),
// tekst piszemy prawie czarnym kolorem
if (jasnoscDlaOka(tekst) > 110) {
    tekst = "#111111";
}

// wpisujemy kolory do zmiennych CSS makiety - resztę robi style.css
const makieta = document.getElementById("makieta");
makieta.style.setProperty("--tlo", tlo);
makieta.style.setProperty("--tekst", tekst);
makieta.style.setProperty("--akcent", akcent);
makieta.style.setProperty("--napis-na-akcencie", kolorNapisuNa(akcent));
makieta.style.setProperty("--dodatek", dodatek);
makieta.style.setProperty("--napis-na-dodatku", kolorNapisuNa(dodatek));
