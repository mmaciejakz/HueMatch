// spolecznosc.php - opublikowane palety z autorem i liczbą polubień.
// PALETY ustawia spolecznosc.php.
let html = "";
for (let i = 0; i < PALETY.length; i++) {
    const paleta = PALETY[i];
    // data-licznik pozwala karta.js zmienić liczbę od razu po kliknięciu serca
    html += `<div>
                 ${htmlKartyPalety(kodNaKolory(paleta.kolory), paleta.nazwa, false)}
                 <p class="autor-palety">
                     od: ${paleta.autor} · ♥ <span data-licznik="${paleta.kolory}">${paleta.polubienia}</span>
                 </p>
             </div>`;
}
document.getElementById("kontenerSpolecznosci").innerHTML = html;
