// =====================================================================
//  makieta.js - maluje przykładową stronę kolorami palety
//  (includes/makieta.php; używane na paleta.php i stworz.php)
// =====================================================================

// Paleta nie mówi, który kolor jest od czego, więc zgadujemy:
//   tło     - najjaśniejszy
//   tekst   - najciemniejszy
//   akcent  - najbardziej nasycony z reszty (przyciski)
//   dodatek - jeszcze jakiś inny (wyróżniona karta, kształty w "obrazku")
function pomalujMakiete(kolory) {

    // tło i tekst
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

    // akcent. Przy 2 kolorach nie ma z czego wybrać i zostaje kolor tekstu
    let akcent = tekst;
    let najwiekszeNasycenie = -1;
    for (let i = 0; i < kolory.length; i++) {
        const kolor = kolory[i];
        if (kolor != tlo && kolor != tekst && hexNaHsl(kolor).s > najwiekszeNasycenie) {
            akcent = kolor;
            najwiekszeNasycenie = hexNaHsl(kolor).s;
        }
    }

    // dodatek - cokolwiek jeszcze niewykorzystanego, inaczej też kolor tekstu
    let dodatek = tekst;
    for (let i = 0; i < kolory.length; i++) {
        const kolor = kolory[i];
        if (kolor != tlo && kolor != tekst && kolor != akcent) {
            dodatek = kolor;
        }
    }

    // w jasnych paletach (pastele) nawet najciemniejszy kolor jest za blady
    // na tekst, więc wtedy dajemy prawie czarny. Robimy to na końcu,
    // żeby nie zepsuć wyboru akcentu i dodatku wyżej
    if (jasnoscDlaOka(tekst) > 110) {
        tekst = "#111111";
    }

    // wrzucamy do zmiennych CSS makiety, resztę robi css/makieta.css
    const makieta = document.getElementById("makieta");
    makieta.style.setProperty("--tlo", tlo);
    makieta.style.setProperty("--tekst", tekst);
    makieta.style.setProperty("--akcent", akcent);
    makieta.style.setProperty("--napis-na-akcencie", kolorNapisuNa(akcent));
    makieta.style.setProperty("--dodatek", dodatek);
    makieta.style.setProperty("--napis-na-dodatku", kolorNapisuNa(dodatek));
}
