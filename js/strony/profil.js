// profil.php - karty ostatnio polubionych palet.
// PALETY (najwyżej 3 kody) ustawia profil.php.
let html = "";
for (let i = 0; i < PALETY.length; i++) {
    const kolory = kodNaKolory(PALETY[i]);
    html += htmlKartyPalety(kolory, slowoKolory(kolory.length), false);
}
document.getElementById("kontenerPalet").innerHTML = html;
