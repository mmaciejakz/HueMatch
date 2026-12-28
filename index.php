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

    <!-- Panel wyszukiwania (domyślnie ukryty, otwiera go przycisk w pasku) -->
    <section class="panel-wyszukiwania ukryty" id="panelWyszukiwania">
        <form id="formularzFiltrow" class="panel-wyszukiwania_siatka">

            <div class="pole">
                <label for="kolorTekst">Twój kolor <span class="pole_podpowiedz">(opcjonalnie)</span></label>
                <div class="pole_kolor-wrapper">
                    <input type="text" id="kolorTekst" placeholder="puste = losowy" maxlength="7">
                    <input type="color" id="kolorPicker" value="#3a7bd5" title="Wybierz kolor">
                </div>
                <span class="pole_podpowiedz" id="podpowiedzKoloru"></span>
            </div>

            <div class="pole">
                <label for="rozmiarPalety">Rozmiar palety: <span id="etykietaRozmiaru">3 kolory</span></label>
                <input type="range" id="rozmiarPalety" min="2" max="5" step="1" value="3">
            </div>

            <!-- styl to zwykłe przyciski radio, wyglądające jak "chipy" -->
            <div class="pole">
                <label>Styl</label>
                <div class="chip-grupa">
                    <label><input type="radio" name="styl" value="dowolny" checked><span class="chip">Dowolny</span></label>
                    <label><input type="radio" name="styl" value="pastelowy"><span class="chip">Pastelowy</span></label>
                    <label><input type="radio" name="styl" value="stonowany"><span class="chip">Stonowany</span></label>
                    <label><input type="radio" name="styl" value="zywy"><span class="chip">Żywy</span></label>
                    <label><input type="radio" name="styl" value="ciemny"><span class="chip">Ciemny</span></label>
                </div>
            </div>

            <div class="pole">
                <label class="pole_etykiety-suwaka" for="temperatura">
                    <span>Zimne</span><span>Neutralne</span><span>Ciepłe</span>
                </label>
                <input type="range" id="temperatura" min="0" max="2" step="1" value="1">
            </div>

            <div class="pole pole--przycisk">
                <button type="submit" class="przycisk przycisk--glowny">Zobaczmy →</button>
            </div>
        </form>
    </section>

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
                <div class="pasek" style="background: #1F4E5F; color: #FFFFFF">1F4E5F</div>
                <div class="pasek" style="background: #79A8A9; color: #111111">79A8A9</div>
                <div class="pasek" style="background: #DCE8E4; color: #111111">DCE8E4</div>
                <div class="pasek" style="background: #F0B67F; color: #111111">F0B67F</div>
                <div class="pasek" style="background: #D65F4C; color: #111111">D65F4C</div>
            </div>

        </div>
    </section>

    <!-- Wyniki wyszukiwania -->
    <section class="sekcja-wynikow ukryty" id="sekcjaWynikow">
        <div class="sekcja-wynikow_naglowek">
            <h2>Wyniki</h2>
            <button type="button" id="przyciskWyczysc" class="przycisk przycisk--tekstowy">Wyczyść wyniki</button>
        </div>
        <div class="pigulki-filtrow" id="pigulkiFiltrow"></div>
        <div class="siatka-palet" id="kontenerWynikow"></div>
    </section>

    <!-- Popularne teraz -->
    <section class="sekcja-popularne" id="popularne">
        <h2>Popularne teraz</h2>
        <div class="siatka-palet" id="kontenerPopularnych"></div>
    </section>
    
    </main>

    <?php include "moje_ulubione.php"; ?>
    <script src="kolory.js"></script>
    <script src="script.js"></script>
</body>
</html>
