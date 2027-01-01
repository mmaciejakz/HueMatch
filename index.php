<?php
// Strona główna. PHP prawie nic tu nie robi - palety generuje i rysuje JavaScript.
session_start();
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <?php $tytul = "HueMatch - Strona główna"; include "includes/head.php"; ?>
</head>
<body>

    <?php include "includes/naglowek.php"; ?>
    <main class="glowna">
    <?php if (isset($_GET["konto"])): ?>
        <p class="konto-usuniete">Konto zostało usunięte.</p>
    <?php endif; ?>

    <!-- GÓRA: hasło i kolorowe pasy (pasy wstawia glowna.js) -->
    <section class="gora">
        <div class="srodek">

            <div>
                <h1>Kolory, które do siebie pasują</h1>
                <p>Znajdź paletę dla swojej strony, marki albo projektu. Kliknij kolor, żeby skopiować jego kod.</p>
                <button type="button" class="guzik guzik--glowny" id="przyciskLosuj">Losuj paletę</button>
                <a href="#szukaj" class="guzik">Dobierz do koloru</a>
            </div>

            <div class="paski" id="paski">
            </div>

        </div>
    </section>

    <!-- FORMULARZ generatora, obsługuje go wyszukiwarka.js -->
    <section id="szukaj">
        <div class="srodek szukaj">

            <div>
                <h2>Masz już jeden kolor?</h2>
                <p>Podaj go, a dobierzemy resztę. Bez koloru wylosujemy wszystko.</p>
            </div>

            <form id="formularzFiltrow" class="formularz">

                <div class="komorka">
                    <label class="nazwa-pola" for="kolorTekst">Twój kolor</label>
                    <div class="wybor-koloru">
                        <input type="text" id="kolorTekst" placeholder="np. #3A7BD5" maxlength="7">
                        <input type="color" id="kolorPicker" value="#3a7bd5" title="Wybierz kolor">
                    </div>
                    <span id="podpowiedzKoloru"></span>
                </div>

                <div class="komorka">
                    <label class="nazwa-pola" for="rozmiarPalety">Rozmiar palety: <span id="etykietaRozmiaru">3 kolory</span></label>
                    <input type="range" id="rozmiarPalety" min="2" max="5" value="3">
                    <div class="opisy-suwaka">
                        <span>2</span><span>3</span><span>4</span><span>5</span>
                    </div>
                </div>

                <div class="komorka caly-wiersz">
                    <span class="nazwa-pola">Styl</span>
                    <!-- zwykłe radio, tylko kółko schowane i klikalny jest cały kafelek -->
                    <div class="wybor-stylu">
                        <label class="styl"><input type="radio" name="styl" value="dowolny" checked><span>Dowolny</span></label>
                        <label class="styl"><input type="radio" name="styl" value="pastelowy"><span>Pastelowy</span></label>
                        <label class="styl"><input type="radio" name="styl" value="stonowany"><span>Stonowany</span></label>
                        <label class="styl"><input type="radio" name="styl" value="zywy"><span>Żywy</span></label>
                        <label class="styl"><input type="radio" name="styl" value="ciemny"><span>Ciemny</span></label>
                    </div>
                </div>

                <div class="komorka">
                    <label class="nazwa-pola" for="temperatura">Temperatura</label>
                    <input type="range" id="temperatura" min="0" max="2" value="1">
                    <div class="opisy-suwaka">
                        <span>zimne</span><span>neutralne</span><span>ciepłe</span>
                    </div>
                </div>

                <button type="submit" class="guzik guzik--glowny">Pokaż 6 palet <span class="strzalka">→</span></button>

            </form>
        </div>
    </section>

    <!-- Wyniki: ukryte, dopóki ktoś nie kliknie "Pokaż 6 palet" -->
    <section class="ukryty" id="sekcjaWynikow">
        <div class="srodek">
            <div class="sekcja-wynikow_naglowek">
                <h2>Wyniki</h2>
                <button type="button" id="przyciskWyczysc" class="guzik-tekst"><span class="strzalka">←</span> Wyczyść wyniki</button>
            </div>
            <div class="pigulki-filtrow" id="pigulkiFiltrow"></div>
            <div class="siatka-palet" id="kontenerWynikow"></div>
        </div>
    </section>

    <!-- Popularne teraz: dane z api/popularne.php -->
    <section class="srodek" id="popularne">
        <h2>Popularne teraz</h2>
        <div class="siatka-palet" id="kontenerPopularnych"></div>
        <div class="wiecej">
            <button type="button" id="przyciskWiecej" class="guzik">Zobacz więcej palet</button>
            <button type="button" id="przyciskMniej" class="guzik ukryty">Zobacz mniej palet</button>
        </div>
    </section>

    </main>

    <?php include "includes/stopka.php"; ?>

    <?php include "includes/moje_ulubione.php"; ?>
    <script src="js/palety/kolory.js"></script>
    <script src="js/palety/schowek.js"></script>
    <script src="js/palety/karta.js"></script>
    <script src="js/palety/generator.js"></script>
    <script src="js/strony/glowna.js"></script>
    <script src="js/strony/wyszukiwarka.js"></script>
</body>
</html>
