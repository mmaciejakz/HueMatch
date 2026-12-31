<?php
// Strona główna
session_start();
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HueMatch - Strona główna</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Darker+Grotesque:wght@900&display=swap">
    <link rel="stylesheet" href="style-nowy.css">
</head>
<body>

    <?php include "naglowek.php"; ?>
    <main class="glowna">
    <?php if (isset($_GET["konto"])): ?>
        <p class="konto-usuniete">Konto zostało usunięte.</p>
    <?php endif; ?>

    <!-- HERO -->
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

        <!-- FORMULARZ -->
    <section id="szukaj">
        <div class="srodek szukaj">

            <div>
                <h2>Masz już jeden kolor?</h2>
                <p>Podaj go, a dobierzemy resztę. Bez koloru wylosujemy wszystko.</p>
            </div>

            <form id="formularzFiltrow" class="formularz">

                <div>
                    <label class="nazwa-pola" for="kolorTekst">Twój kolor</label>
                    <div class="wybor-koloru">
                        <input type="text" id="kolorTekst" placeholder="np. #3A7BD5" maxlength="7">
                        <input type="color" id="kolorPicker" value="#3a7bd5" title="Wybierz kolor">
                    </div>
                    <span id="podpowiedzKoloru"></span>
                </div>

                <div>
                    <label class="nazwa-pola" for="rozmiarPalety">Rozmiar palety: <span id="etykietaRozmiaru">3 kolory</span></label>
                    <input type="range" id="rozmiarPalety" min="2" max="5" value="3">
                </div>

                <div class="caly-wiersz">
                    <span class="nazwa-pola">Styl</span>
                    <label class="styl"><input type="radio" name="styl" value="dowolny" checked> Dowolny</label>
                    <label class="styl"><input type="radio" name="styl" value="pastelowy"> Pastelowy</label>
                    <label class="styl"><input type="radio" name="styl" value="stonowany"> Stonowany</label>
                    <label class="styl"><input type="radio" name="styl" value="zywy"> Żywy</label>
                    <label class="styl"><input type="radio" name="styl" value="ciemny"> Ciemny</label>
                </div>

                <div>
                    <label class="nazwa-pola" for="temperatura">Temperatura</label>
                    <input type="range" id="temperatura" min="0" max="2" value="1">
                    <div class="opisy-suwaka">
                        <span>zimne</span><span>neutralne</span><span>ciepłe</span>
                    </div>
                </div>

                <button type="submit" class="guzik guzik--glowny">Pokaż 6 palet</button>

            </form>
        </div>
    </section>

    <!-- Wyniki wyszukiwania -->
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

    <!-- Popularne teraz -->
    <section class="srodek" id="popularne">
        <h2>Popularne teraz</h2>
        <div class="siatka-palet" id="kontenerPopularnych"></div>
        <div class="wiecej">
            <button type="button" id="przyciskWiecej" class="guzik">Zobacz więcej palet</button>
            <button type="button" id="przyciskMniej" class="guzik ukryty">Zobacz mniej palet</button>
        </div>
    </section>
    
    </main>

    <?php include "stopka.php"; ?>

    <?php include "moje_ulubione.php"; ?>
    <script src="kolory.js"></script>
    <script src="script.js"></script>
</body>
</html>
