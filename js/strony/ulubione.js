// ulubione.php - karty ulubionych palet.
// ULUBIONE (kody palet z bazy) ustawia ulubione.php.
let html = "";
for (let i = 0; i < ULUBIONE.length; i++) {
    const kolory = kodNaKolory(ULUBIONE[i]);
    html += htmlKartyPalety(kolory, slowoKolory(kolory.length), false);
}
document.getElementById("kontenerUlubionych").innerHTML = html;
