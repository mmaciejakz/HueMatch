// =====================================================================
//  paleta.js - podstrona jednej palety (paleta.php)
//  KOLORY_PALETY ustawia paleta.php na podstawie adresu.
// =====================================================================


// ---------- 1. RGB i HSL pod każdym kolorem ----------
// HEX wypisuje już PHP, resztę liczymy tu, bo przeliczniki są w kolory.js

for (let i = 0; i < KOLORY_PALETY.length; i++) {
    const rgb = hexNaRgb(KOLORY_PALETY[i]);
    const hsl = hexNaHsl(KOLORY_PALETY[i]);

    document.getElementById("rgb" + i).textContent = "RGB " + rgb.r + ", " + rgb.g + ", " + rgb.b;
    document.getElementById("hsl" + i).textContent = "HSL " + hsl.h + "°, " + hsl.s + "%, " + hsl.l + "%";
}


// ---------- 2. Udostępnianie ----------
// cała paleta siedzi w adresie, więc wystarczy skopiować adres strony

document.getElementById("linkPalety").value = location.href;

document.getElementById("przyciskKopiuj").onclick = function () {
    navigator.clipboard.writeText(location.href);
    pokazPowiadomienie("Skopiowano link do palety");
};


// ---------- 3. Makieta ----------

pomalujMakiete(KOLORY_PALETY);
