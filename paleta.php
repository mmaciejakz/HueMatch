<?php
// Podstrona jednej palety. Cała paleta siedzi w adresie:
// paleta.php?kolory=2F4565-59A0A1-7B77B8
// Nie trzeba jej więc nigdzie zapisywać, a link pokaże każdemu to samo.
session_start();

// 1. Adres może ktoś przerobić ręcznie, więc sprawdzamy: 2-5 poprawnych kodów HEX.
//    Dopiero po tym wolno je wstawiać do HTML i bazy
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
    require_once "includes/db.php";
    $idUzytkownika = $_SESSION["uzytkownik_id"];

    // 2. Duży przycisk ulubionych - zwykły formularz (serduszka na kartach idą przez api/polub.php)
    if ($_SERVER["REQUEST_METHOD"] === "POST") {
        if (($_POST["akcja"] ?? "") === "dodaj") {
            $zapytanie = mysqli_prepare($polaczenie, "INSERT IGNORE INTO favorites (user_id, colors) VALUES (?, ?)");
        } else {
            $zapytanie = mysqli_prepare($polaczenie, "DELETE FROM favorites WHERE user_id = ? AND colors = ?");
        }
        mysqli_stmt_bind_param($zapytanie, "is", $idUzytkownika, $kod);
        mysqli_stmt_execute($zapytanie);
        mysqli_stmt_close($zapytanie);

        // przekierowanie, żeby F5 nie wysłało formularza drugi raz
        header("Location: paleta.php?kolory=" . $kod);
        exit;
    }

    // 3. Od tego zależy, który przycisk pokazać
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
    <?php $tytul = "Paleta - HueMatch"; include "includes/head.php"; ?>
</head>
<body>

    <?php include "includes/naglowek.php"; ?>

    <main class="widok-palety">

    <?php if (!$poprawna): ?>

        <p class="komunikat-pusty">Ten link nie zawiera poprawnej palety.</p>
        <a href="index.php" class="powrot-glowna">← Powrót do strony głównej</a>

    <?php else: ?>

        <div class="widok-palety_naglowek">
            <h1>Paleta - <?= $liczbaKolorow ?> <?= $slowoKolory ?></h1>
            <a href="index.php" class="powrot-glowna">← Powrót</a>
        </div>

        <!-- duże pola kolorów: klik kopiuje HEX, puste <span> na RGB i HSL wypełnia paleta.js -->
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

        <?php include "includes/makieta.php"; ?>

        <script src="js/palety/kolory.js"></script>
        <script src="js/palety/schowek.js"></script>
        <script src="js/palety/makieta.js"></script>
        <script>
            // kod z adresu zamieniamy na tablicę, np. ["#2F4565", "#59A0A1"]
            const KOLORY_PALETY = kodNaKolory("<?= $kod ?>");
        </script>
        <script src="js/strony/paleta.js"></script>

    <?php endif; ?>

    </main>
</body>
</html>
