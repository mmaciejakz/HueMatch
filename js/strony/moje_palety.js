// moje_palety.php - własne palety z przyciskami pod kartą.
// MOJE_PALETY ustawia moje_palety.php.
let html = "";
for (let i = 0; i < MOJE_PALETY.length; i++) {
    const paleta = MOJE_PALETY[i];

    // jeden przycisk działa w obie strony, zmienia się tylko napis
    let napis = "Opublikuj";
    if (paleta.publiczna == 1) {
        napis = "Cofnij publikację";
    }

    // przyciski to małe formularze, które wysyłają id palety z powrotem do PHP
    html += `<div>
                 ${htmlKartyPalety(kodNaKolory(paleta.kolory), paleta.nazwa, false)}
                 <div class="przyciski-palety">
                     <form method="POST" action="moje_palety.php">
                         <input type="hidden" name="publikuj" value="${paleta.id}">
                         <button type="submit" class="przycisk przycisk--tekstowy">${napis}</button>
                     </form>
                     <form method="POST" action="moje_palety.php" onsubmit="return confirm('Usunąć tę paletę?')">
                         <input type="hidden" name="usun" value="${paleta.id}">
                         <button type="submit" class="przycisk przycisk--tekstowy">Usuń</button>
                     </form>
                 </div>
             </div>`;
}
document.getElementById("kontenerMoich").innerHTML = html;
