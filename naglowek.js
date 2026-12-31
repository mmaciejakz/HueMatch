const menu = document.querySelector(".menu");
const ikona = document.querySelector("#hamburger i");

// Hamburger otwiera i zamyka menu na telefonie
document.getElementById("hamburger").onclick = function () {
    menu.classList.toggle("otwarte");
    ikona.classList.toggle("fa-bars");
    ikona.classList.toggle("fa-xmark");
};

// Po kliknięciu "Dobierz paletę" menu się zamyka
document.querySelector(".menu a").onclick = function () {
    menu.classList.remove("otwarte");
    ikona.classList.add("fa-bars");
    ikona.classList.remove("fa-xmark");
};

// Suwak przełącza jasną i ciemną wersję
document.getElementById("suwak").onclick = function () {
    document.body.classList.toggle("ciemny");

    if (document.body.classList.contains("ciemny")) {
        localStorage.setItem("motyw", "ciemny");
    } else {
        localStorage.setItem("motyw", "jasny");
    }
};

 // po wejściu na stronę sprawdzamy, co było wybrane ostatnio
    if (localStorage.getItem("motyw") == "ciemny") {
    document.body.classList.add("ciemny");
    };
