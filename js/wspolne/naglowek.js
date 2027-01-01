// Górny pasek: menu na telefonie i przełącznik motywu (na każdej stronie).

const menu = document.querySelector(".menu");
const ikona = document.querySelector("#hamburger i");

// hamburger otwiera i zamyka menu na telefonie
document.getElementById("hamburger").onclick = function () {
    menu.classList.toggle("otwarte");
    ikona.classList.toggle("fa-bars");
    ikona.classList.toggle("fa-xmark");
};

// po kliknięciu "Dobierz paletę" menu się zamyka
// (na głównej to tylko przewinięcie, więc bez tego menu by zostało)
document.querySelector(".menu a").onclick = function () {
    menu.classList.remove("otwarte");
    ikona.classList.add("fa-bars");
    ikona.classList.remove("fa-xmark");
};

// suwak przełącza motyw. Same kolory są w css/zmienne.css pod body.ciemny
document.getElementById("suwak").onclick = function () {
    document.body.classList.toggle("ciemny");

    if (document.body.classList.contains("ciemny")) {
        localStorage.setItem("motyw", "ciemny");
    } else {
        localStorage.setItem("motyw", "jasny");
    }
};

// po wejściu na stronę przywracamy to, co było wybrane ostatnio
if (localStorage.getItem("motyw") == "ciemny") {
    document.body.classList.add("ciemny");
}
