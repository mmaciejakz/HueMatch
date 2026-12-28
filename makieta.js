// Maluje makietę strony (makieta.php) podanymi kolorami.
// Używają tego paleta.js i stworz.js.
// Każdy kolor dostaje swoją rolę:
//   tło     - najjaśniejszy kolor
//   tekst   - najciemniejszy kolor
//   akcent  - najbardziej nasycony z pozostałych (przyciski)
//   dodatek - jeszcze inny kolor z palety (wyróżniona karta, kształty w "obrazku")
function pomalujMakiete(kolory) {

    // szukamy najjaśniejszego i najciemniejszego koloru
    let tlo = kolory[0];
    let tekst = kolory[0];
    for (let i = 1; i < kolory.length; i++) {
        if (jasnoscDlaOka(kolory[i]) > jasnoscDlaOka(tlo)) {
            tlo = kolory[i];
        }
        if (jasnoscDlaOka(kolory[i]) < jasnoscDlaOka(tekst)) {
            tekst = kolory[i];
        }
    }

    // z pozostałych kolorów wybieramy najbardziej nasycony
    // (gdy paleta ma tylko 2 kolory, akcentem zostaje kolor tekstu)
    let akcent = tekst;
    let najwiekszeNasycenie = -1;
    for (let i = 0; i < kolory.length; i++) {
        const kolor = kolory[i];
        if (kolor != tlo && kolor != tekst && hexNaHsl(kolor).s > najwiekszeNasycenie) {
            akcent = kolor;
            najwiekszeNasycenie = hexNaHsl(kolor).s;
        }
    }

    // dodatek: kolor, który nie dostał jeszcze żadnej roli (jeśli go nie ma - kolor tekstu)
    let dodatek = tekst;
    for (let i = 0; i < kolory.length; i++) {
        const kolor = kolory[i];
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
}
