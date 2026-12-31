<?php
// Lista ulubionych palet zalogowanego użytkownika
session_start();

if (!isset($_SESSION["uzytkownik_id"])) {
    header("Location: logowanie.php");
    exit;
}

require_once "db.php";

$zapytanie = mysqli_prepare(
    $polaczenie,
    "SELECT colors FROM favorites WHERE user_id = ? ORDER BY created_at DESC"
);
mysqli_stmt_bind_param($zapytanie, "i", $_SESSION["uzytkownik_id"]);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_bind_result($zapytanie, $kod);

// zbieramy kody palet, np. "2F4565-59A0A1"
$palety = [];
while (mysqli_stmt_fetch($zapytanie)) {
    $palety[] = $kod;
}
mysqli_stmt_close($zapytanie);
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ulubione - HueMatch</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Darker+Grotesque:wght@900&display=swap">
    <link rel="stylesheet" href="style-nowy.css">
</head>
<body>

    <?php include "naglowek.php"; ?>

    <section class="sekcja-popularne">
        <h2>Ulubione palety</h2>

        <?php if (count($palety) == 0): ?>
            <p class="komunikat-pusty">Nie masz jeszcze ulubionych palet. Otwórz dowolną paletę i kliknij „Dodaj do ulubionych”.</p>
        <?php endif; ?>

        <div class="siatka-palet" id="kontenerUlubionych"></div>
    </section>

    <?php include "moje_ulubione.php"; ?>
    <script src="kolory.js"></script>
    <script>
        // kody ulubionych palet przekazane z PHP do JavaScriptu
        const ULUBIONE = <?= json_encode($palety) ?>;

        // karty rysujemy tą samą funkcją co na stronie głównej (kolory.js)
        let html = "";
        for (let i = 0; i < ULUBIONE.length; i++) {
            const kolory = kodNaKolory(ULUBIONE[i]);
            html += htmlKartyPalety(kolory, slowoKolory(kolory.length), false);
        }
        document.getElementById("kontenerUlubionych").innerHTML = html;
    </script>
</body>
</html>
