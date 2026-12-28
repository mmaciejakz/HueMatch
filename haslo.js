// Pokazuje albo ukrywa hasło po kliknięciu w oczko.
//   id    - id pola z hasłem
//   oczko - kliknięty przycisk (w środku ma obrazek oka)
// Używają tego logowanie.php i rejestracja.php.
function pokazHaslo(id, oczko) {
    const pole = document.getElementById(id);
    const obrazek = oczko.querySelector("img");

    if (pole.type == "password") {
        pole.type = "text";                     // zwykły tekst - hasło widać
        obrazek.src = "oko-przekreslone.svg";
    } else {
        pole.type = "password";                 // kropki - hasła nie widać
        obrazek.src = "oko.svg";
    }
}
