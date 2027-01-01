// Pokazuje albo ukrywa hasło po kliknięciu w oczko.
//   id    - id pola z hasłem
//   oczko - kliknięty przycisk (w środku ma obrazek oka)
// Używają tego logowanie.php i rejestracja.php.
function pokazHaslo(id, oczko) {
    const pole = document.getElementById(id);
    const obrazek = oczko.querySelector("img");

    if (pole.type == "password") {
        pole.type = "text";                     // zwykły tekst - hasło widać
        obrazek.src = "img/oko-przekreslone.svg";
    } else {
        pole.type = "password";                 // kropki - hasła nie widać
        obrazek.src = "img/oko.svg";
    }
}

// Sprawdza wymagania podczas wpisywania hasła (rejestracja.php).
// Klasa "spelnione" zmienia kolor z czerwonego na zielony (css/konto.css).
function sprawdzHaslo() {
    const haslo = document.getElementById("haslo").value;
    const dlugosc = document.getElementById("wymaganieDlugosc");
    const cyfra = document.getElementById("wymaganieCyfra");

    // czy hasło ma minimum 8 znaków?
    if (haslo.length >= 8) {
        dlugosc.classList.add("spelnione");
    } else {
        dlugosc.classList.remove("spelnione");
    }

    // czy w haśle jest cyfra od 0 do 9?
    if (/[0-9]/.test(haslo)) {
        cyfra.classList.add("spelnione");
    } else {
        cyfra.classList.remove("spelnione");
    }
}
