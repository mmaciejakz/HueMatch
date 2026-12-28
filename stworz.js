// stworz.js - kreator własnej palety (stworz.php)

// Odczytuje wybrane kolory i od razu pokazuje je w podglądzie.
// Uruchamia się po wejściu na stronę i po każdej zmianie w formularzu.
function pokazPalete() {
    const ile = document.getElementById("ileKolorow").value;
    const kolory = [];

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
    document.getElementById("kodPalety").value = koloryNaKod(kolory);   // to wysyłamy do PHP
    pomalujMakiete(kolory);                                             // podgląd na stronie
}
pokazPalete();
