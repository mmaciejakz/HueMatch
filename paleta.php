<?php
// Podstrona jednej palety. Paleta jest zapisana w adresie, np.
// paleta.php?kolory=2F4565-59A0A1-7B77B8
// Dzięki temu link można komuś wysłać - zobaczy dokładnie tę samą paletę.
session_start();

// 1. Odczyt i sprawdzenie kolorów z adresu
$kod = strtoupper(trim($_GET["kolory"] ?? ""));
$kolory = explode("-", $kod);

$poprawna = count($kolory) >= 2 && count($kolory) <= 5;
foreach ($kolory as $kolor) {
    if (!preg_match('/^[0-9A-F]{6}$/', $kolor)) {
        $poprawna = false;
    }
}

$zalogowany = isset($_SESSION["uzytkownik_id"]);
$wUlubionych = false;

if ($poprawna && $zalogowany) {
    require_once "db.php";
    $idUzytkownika = $_SESSION["uzytkownik_id"];

    // 2. Kliknięcie "Dodaj do ulubionych" / "Usuń z ulubionych"
    if ($_SERVER["REQUEST_METHOD"] === "POST") {
        if (($_POST["akcja"] ?? "") === "dodaj") {
            $zapytanie = mysqli_prepare($polaczenie, "INSERT IGNORE INTO favorites (user_id, colors) VALUES (?, ?)");
        } else {
            $zapytanie = mysqli_prepare($polaczenie, "DELETE FROM favorites WHERE user_id = ? AND colors = ?");
        }
        mysqli_stmt_bind_param($zapytanie, "is", $idUzytkownika, $kod);
        mysqli_stmt_execute($zapytanie);
        mysqli_stmt_close($zapytanie);

        // przeładowanie strony, żeby odświeżenie nie wysyłało formularza ponownie
        header("Location: paleta.php?kolory=" . $kod);
        exit;
    }

    // 3. Czy ta paleta jest już w ulubionych?
    $zapytanie = mysqli_prepare($polaczenie, "SELECT id FROM favorites WHERE user_id = ? AND colors = ?");
    mysqli_stmt_bind_param($zapytanie, "is", $idUzytkownika, $kod);
    mysqli_stmt_execute($zapytanie);
    mysqli_stmt_store_result($zapytanie);
    $wUlubionych = mysqli_stmt_num_rows($zapytanie) > 0;
    mysqli_stmt_close($zapytanie);
}

$liczbaKolorow = count($kolory);
$slowoKolory = $liczbaKolorow < 5 ? "kolory" : "kolorów";
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Paleta - HueMatch</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <?php include "naglowek.php"; ?>

    <main class="widok-palety">

    <?php if (!$poprawna): ?>

        <p class="komunikat-pusty">Ten link nie zawiera poprawnej palety.</p>
        <a href="index.php" class="powrot-glowna">← Powrót do strony głównej</a>

    <?php else: ?>

        <div class="widok-palety_naglowek">
            <h1>Paleta - <?= $liczbaKolorow ?> <?= $slowoKolory ?></h1>
            <a href="index.php" class="powrot-glowna">← Powrót</a>
        </div>

        <!-- duże pola kolorów; kliknięcie kopiuje HEX, RGB i HSL uzupełnia paleta.js -->
        <div class="widok-palety_kolory">
            <?php for ($i = 0; $i < $liczbaKolorow; $i++): ?>
                <div class="widok-palety_kolumna" onclick="kopiujKolor('#<?= $kolory[$i] ?>')" title="Kliknij, aby skopiować">
                    <div class="widok-palety_swatch" style="background-color: #<?= $kolory[$i] ?>"></div>
                    <div class="widok-palety_info">
                        <b>#<?= $kolory[$i] ?></b>
                        <span id="rgb<?= $i ?>"></span>
                        <span id="hsl<?= $i ?>"></span>
                    </div>
                </div>
            <?php endfor; ?>
        </div>

        <div class="widok-palety_akcje">
            <div class="pole">
                <label for="linkPalety">Udostępnij paletę</label>
                <div class="widok-palety_udostepnij">
                    <input type="text" id="linkPalety" readonly>
                    <button type="button" id="przyciskKopiuj" class="przycisk przycisk--glowny">Kopiuj link</button>
                </div>
            </div>

            <?php if ($zalogowany): ?>
                <form method="POST" action="paleta.php?kolory=<?= $kod ?>">
                    <?php if ($wUlubionych): ?>
                        <input type="hidden" name="akcja" value="usun">
                        <button type="submit" class="przycisk przycisk--jasny">♥ Usuń z ulubionych</button>
                    <?php else: ?>
                        <input type="hidden" name="akcja" value="dodaj">
                        <button type="submit" class="przycisk przycisk--glowny">♡ Dodaj do ulubionych</button>
                    <?php endif; ?>
                </form>
            <?php else: ?>
                <a href="logowanie.php" class="przycisk przycisk--jasny">♡ Zaloguj się, aby polubić</a>
            <?php endif; ?>
        </div>

        <!-- MAKIETA: przykładowa strona pomalowana kolorami tej palety.
             paleta.js wybiera, który kolor jest tłem, tekstem, akcentem i dodatkiem,
             i wpisuje je do zmiennych CSS (--tlo, --tekst, --akcent, --dodatek). -->
        <section class="makieta-sekcja">
            <h2>Podgląd na stronie</h2>
            <p class="makieta-sekcja_opis">
                Najjaśniejszy kolor jest tłem, najciemniejszy tekstem, a najbardziej nasycony przyciskami.
            </p>

            <div class="makieta" id="makieta">
                <div class="makieta_pasek">
                    <b class="makieta_logo">Pracownia Lato</b>
                    <span class="makieta_linki">Oferta &nbsp; Realizacje &nbsp; Kontakt</span>
                    <span class="makieta_przycisk">Umów się</span>
                </div>

                <div class="makieta_hero">
                    <div>
                        <span class="makieta_etykieta">Nowość</span>
                        <h3>Wnętrza, w których chce się zostać dłużej</h3>
                        <p>Projektujemy mieszkania i małe lokale od pierwszego szkicu po ostatnią lampę.</p>
                        <span class="makieta_przycisk">Zobacz projekty</span>
                        <span class="makieta_przycisk makieta_przycisk--obrys">Cennik</span>
                    </div>
                    <!-- "obrazek" złożony z prostych kształtów w kolorach palety -->
                    <div class="makieta_obraz">
                        <div class="makieta_kolo"></div>
                        <div class="makieta_prostokat"></div>
                    </div>
                </div>

                <div class="makieta_karty">
                    <div class="makieta_karta makieta_karta--wyrozniona">
                        <b>01</b><h4>Konsultacja</h4><p>Godzina rozmowy o tym, czego potrzebujesz.</p>
                    </div>
                    <div class="makieta_karta">
                        <b>02</b><h4>Projekt</h4><p>Układ, kolory i lista zakupów.</p>
                    </div>
                    <div class="makieta_karta">
                        <b>03</b><h4>Realizacja</h4><p>Pilnujemy ekipy aż do odbioru.</p>
                    </div>
                </div>

                <div class="makieta_stopka">© Pracownia Lato · ul. Słoneczna 4</div>
            </div>
        </section>

        <script src="kolory.js"></script>
        <script>
            // kolory tej palety przekazane z PHP do JavaScriptu, np. ["#2F4565", "#59A0A1"]
            const KOLORY_PALETY = kodNaKolory("<?= $kod ?>");
        </script>
        <script src="paleta.js"></script>

    <?php endif; ?>

    </main>
</body>
</html>
