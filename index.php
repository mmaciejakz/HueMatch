<?php
// Strona główna. Palety w sekcji hero i w "Popularne teraz" pobieramy z bazy (tabela favorites).
session_start();
require_once "db.php";

// Przykładowe palety - pokazujemy je, gdy w bazie nie ma jeszcze ulubionych palet.
$przykladowePalety = [
    "1F2A44-3E5C76-E7D7C1-C97B63-8C3B2E",
    "0D3B26-2F6B4F-A8C686-F2E8CF-E0A458",
    "2B1E3F-6C4F8C-D8B4E2-F7EEF2-E36F7A",
    "112D32-254E58-88BDBC-E8E3D6-D96C3B",
    "4B3DF5-E3E0FD-1B2233",
    "155C3B-A9F5C9-FBF8E3"
];

// 1. HERO: 4 losowe palety z ulubionych
$wynik = mysqli_query($polaczenie, "SELECT colors FROM favorites GROUP BY colors ORDER BY RAND() LIMIT 4");
$paletyHero = [];
while ($wiersz = mysqli_fetch_assoc($wynik)) {
    $paletyHero[] = $wiersz["colors"];
}

// brakujące miejsca (do 4) uzupełniamy przykładowymi paletami
foreach ($przykladowePalety as $kod) {
    if (count($paletyHero) < 4 && !in_array($kod, $paletyHero)) {
        $paletyHero[] = $kod;
    }
}

// 2. POPULARNE TERAZ: 6 palet, które najwięcej osób dodało do ulubionych
$wynik = mysqli_query(
    $polaczenie,
    "SELECT colors, COUNT(*) AS polubienia FROM favorites
     GROUP BY colors ORDER BY polubienia DESC LIMIT 6"
);
$paletyPopularne = [];
while ($wiersz = mysqli_fetch_assoc($wynik)) {
    $paletyPopularne[] = ["kolory" => $wiersz["colors"], "opis" => "♥ " . $wiersz["polubienia"]];
}

// gdy nikt jeszcze nic nie polubił, pokazujemy przykłady
if (count($paletyPopularne) == 0) {
    foreach ($przykladowePalety as $kod) {
        $paletyPopularne[] = ["kolory" => $kod, "opis" => "Przykładowa paleta"];
    }
}
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HueMatch - Strona główna</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <?php include "naglowek.php"; ?>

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
    <section class="hero">
        <div class="hero_tekst">
            <h1>Kolory, które<br>do siebie pasują</h1>
            <p>Znajdź paletę dla swojej marki, produktu albo interfejsu. Kliknij kolor, żeby skopiować jego HEX.</p>
            <a href="#popularne" class="przycisk przycisk--glowny">Przeglądaj palety</a>
        </div>
        <!-- tu JS wstawi palety z bazy -->
        <div class="hero_palety" id="kontenerHero"></div>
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

    <script>
        // palety z bazy przekazane z PHP do JavaScriptu
        const PALETY_HERO = <?= json_encode($paletyHero) ?>;
        const PALETY_POPULARNE = <?= json_encode($paletyPopularne, JSON_UNESCAPED_UNICODE) ?>;
    </script>
    <script src="kolory.js"></script>
    <script src="script.js"></script>
</body>
</html>
