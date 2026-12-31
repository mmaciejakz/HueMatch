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