// =====================================================================
//  schowek.js - kopiowanie koloru i dymek "Skopiowano"
// =====================================================================

// wszystkie pola kolorów w serwisie mają onclick="kopiujKolor('#...')"
function kopiujKolor(hex) {
    navigator.clipboard.writeText(hex);
    pokazPowiadomienie("Skopiowano " + hex);
}

// numer odliczania, które chowa dymek
let zegarPowiadomienia;

// dymek na dole ekranu, #powiadomienie siedzi w includes/naglowek.php
function pokazPowiadomienie(tekst) {
    const dymek = document.getElementById("powiadomienie");
    dymek.textContent = tekst;
    dymek.classList.add("widoczne");

    // bez tego przy szybkim klikaniu stare odliczanie schowałoby nowy dymek za wcześnie
    clearTimeout(zegarPowiadomienia);
    zegarPowiadomienia = setTimeout(function () {
        dymek.classList.remove("widoczne");
    }, 1500);
}
