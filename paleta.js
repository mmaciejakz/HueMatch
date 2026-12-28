// =====================================================================
//  paleta.js - podstrona palety (paleta.php)
//  KOLORY_PALETY ustawia paleta.php, wspólne funkcje są w kolory.js.
// =====================================================================


// ---------- 1. Pod każdym kolorem wypisujemy jego RGB i HSL ----------

for (let i = 0; i < KOLORY_PALETY.length; i++) {
    const rgb = hexNaRgb(KOLORY_PALETY[i]);
    const hsl = hexNaHsl(KOLORY_PALETY[i]);

    document.getElementById("rgb" + i).textContent = "RGB " + rgb.r + ", " + rgb.g + ", " + rgb.b;
    document.getElementById("hsl" + i).textContent = "HSL " + hsl.h + "°, " + hsl.s + "%, " + hsl.l + "%";
}


// ---------- 2. Udostępnianie: link do palety i przycisk "Kopiuj link" ----------

document.getElementById("linkPalety").value = location.href;

document.getElementById("przyciskKopiuj").onclick = function () {
    navigator.clipboard.writeText(location.href);
    pokazPowiadomienie("Skopiowano link do palety");
};


// ---------- 3. Makieta strony w kolorach palety (makieta.js) ----------

pomalujMakiete(KOLORY_PALETY);
