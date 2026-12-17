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

// każda paleta zamieniana z "2F4565-59A0A1" na ["#2F4565", "#59A0A1"]
$palety = [];
while (mysqli_stmt_fetch($zapytanie)) {
    $kolory = explode("-", $kod);
    for ($i = 0; $i < count($kolory); $i++) {
        $kolory[$i] = "#" . $kolory[$i];
    }
    $palety[] = $kolory;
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

    <script src="kolory.js"></script>
    <script>
        // karty rysujemy tą samą funkcją co na stronie głównej (kolory.js)
        const ULUBIONE = <?= json_encode($palety) ?>;
        const kontenerUlubionych = document.getElementById("kontenerUlubionych");

        for (let i = 0; i < ULUBIONE.length; i++) {
            const liczba = ULUBIONE[i].length;
            const opis = liczba + (liczba < 5 ? " kolory" : " kolorów");
            kontenerUlubionych.appendChild(utworzKartePalety(ULUBIONE[i], opis, false));
        }
    </script>
</body>
</html>
