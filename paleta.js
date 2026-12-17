// =====================================================================
//  paleta.js - podstrona palety (paleta.php)
//  Funkcje kolorów są w pliku kolory.js
// =====================================================================

// 1. Pod każdym kolorem wypisujemy jego wartości RGB i HSL
const informacje = document.querySelectorAll(".widok-palety_info");

for (let i = 0; i < informacje.length; i++) {
    const hex = informacje[i].dataset.hex;
    const rgb = hexNaRgb(hex);
    const hsl = hexNaHsl(hex);

    informacje[i].querySelector(".rgb").textContent = "RGB " + rgb.r + ", " + rgb.g + ", " + rgb.b;
    informacje[i].querySelector(".hsl").textContent = "HSL " + hsl.h + "°, " + hsl.s + "%, " + hsl.l + "%";
}

// 2. Udostępnianie - w polu pokazujemy link do tej palety, przycisk go kopiuje
const poleLink = document.getElementById("linkPalety");
const przyciskKopiuj = document.getElementById("przyciskKopiuj");

if (poleLink) {
    poleLink.value = window.location.href;

    przyciskKopiuj.addEventListener("click", function () {
        poleLink.select();
        if (navigator.clipboard) {
            navigator.clipboard.writeText(poleLink.value);
        } else {
            document.execCommand("copy"); // starsze przeglądarki / strona bez https
        }
        przyciskKopiuj.textContent = "Skopiowano!";
    });
}
