// =====================================================================
//  stworz.js - kreator własnej palety (stworz.php)
// =====================================================================

// Odświeża cały podgląd. Leci na start i przy każdej zmianie w formularzu
// (oninput na <form> w stworz.php).
function pokazPalete() {
    const ile = document.getElementById("ileKolorow").value;
    const kolory = [];

    // próbników jest zawsze 5, te ponad wybrany rozmiar tylko chowamy,
    // więc po zwiększeniu suwaka wybrane wcześniej kolory wracają
    for (let i = 0; i < 5; i++) {
        const pole = document.getElementById("pole" + i);
        const kolor = document.getElementById("kolor" + i).value.toUpperCase();
        document.getElementById("hex" + i).textContent = kolor;

        if (i < ile) {
            pole.classList.remove("ukryty");
            kolory.push(kolor);
        } else {
            pole.classList.add("ukryty");
        }
    }

    document.getElementById("etykietaRozmiaru").textContent = slowoKolory(ile);
    // PHP dostaje paletę jako jeden napis w ukrytym polu
    document.getElementById("kodPalety").value = koloryNaKod(kolory);
    pomalujMakiete(kolory);
}
pokazPalete();
