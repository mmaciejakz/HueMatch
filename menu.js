// Zamyka menu profilu, gdy ktoś kliknie poza nim (dołączane w naglowek.php).
document.onclick = function (zdarzenie) {
    const menu = document.getElementById("menuProfilu");

    // zdarzenie.target to element, w który ktoś kliknął
    if (!menu.contains(zdarzenie.target)) {
        menu.open = false;
    }
};
