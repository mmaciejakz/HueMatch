// =====================================================================
//  glowna.js - góra strony głównej i "Popularne teraz" (index.php)
//  Formularz generatora jest osobno w wyszukiwarka.js.
// =====================================================================


// ---------- 1. Kolorowe pasy na górze ----------

function pokazPaski(kolory) {
    let html = "";
    for (let i = 0; i < kolory.length; i++) {
        const kolor = kolory[i];
        html += `<div class="pasek" style="background: ${kolor}; color: ${kolorNapisuNa(kolor)}"
                      onclick="kopiujKolor('${kolor}')">${kolor.substring(1)}</div>`;
    }
    document.getElementById("paski").innerHTML = html;
}

// "Losuj paletę": bierzemy gotowy generator (5 kolorów, bez filtrów)
// i z 6 wyników wybieramy jeden
function losujPalete() {
    const palety = wyszukajPalety("", 5, "dowolny", "neutralne");
    const numer = losowa(0, palety.length - 1);
    pokazPaski(palety[numer].kolory);
}

document.getElementById("przyciskLosuj").onclick = losujPalete;

// na start zawsze ta sama, sprawdzona paleta - losowa potrafi wyjść średnio
pokazPaski(["#1F4E5F", "#79A8A9", "#DCE8E4", "#F0B67F", "#D65F4C"]);


// ---------- 2. Popularne teraz ----------
// Listę układa serwer (api/popularne.php), tu ją tylko rysujemy.

let ilePopularnych = 6;

// więcej = jeszcze 6 i zamiana przycisków
document.getElementById("przyciskWiecej").onclick = function () {
    ilePopularnych = ilePopularnych + 6;
    pokazPopularne();
    document.getElementById("przyciskWiecej").classList.add("ukryty");
    document.getElementById("przyciskMniej").classList.remove("ukryty");
};

// mniej = z powrotem 6, przewijamy do góry sekcji, żeby nie zostać w pustce
document.getElementById("przyciskMniej").onclick = function () {
    ilePopularnych = 6;
    pokazPopularne();
    document.getElementById("przyciskWiecej").classList.remove("ukryty");
    document.getElementById("przyciskMniej").classList.add("ukryty");
    document.getElementById("popularne").scrollIntoView();
};

// woła to też karta.js po kliknięciu serduszka
function pokazPopularne() {
    fetch("api/popularne.php?ile=" + ilePopularnych)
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
