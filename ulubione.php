<?php
// Ulubione palety zalogowanej osoby, ostatnio dodane na początku
session_start();

if (!isset($_SESSION["uzytkownik_id"])) {
    header("Location: logowanie.php");
    exit;
}

require_once "includes/db.php";

$zapytanie = mysqli_prepare(
    $polaczenie,
    "SELECT colors FROM favorites WHERE user_id = ? ORDER BY created_at DESC"
);
mysqli_stmt_bind_param($zapytanie, "i", $_SESSION["uzytkownik_id"]);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_bind_result($zapytanie, $kod);

// same kody wystarczą, cała karta powstaje z kodu w JavaScripcie
$palety = [];
while (mysqli_stmt_fetch($zapytanie)) {
    $palety[] = $kod;
}
mysqli_stmt_close($zapytanie);
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <?php $tytul = "Ulubione - HueMatch"; include "includes/head.php"; ?>
</head>
<body>

    <?php include "includes/naglowek.php"; ?>

    <section class="sekcja-popularne">
        <h2>Ulubione palety</h2>

        <?php if (count($palety) == 0): ?>
            <p class="komunikat-pusty">Nie masz jeszcze ulubionych palet. Otwórz dowolną paletę i kliknij „Dodaj do ulubionych”.</p>
        <?php endif; ?>

        <div class="siatka-palet" id="kontenerUlubionych"></div>
    </section>

    <?php include "includes/moje_ulubione.php"; ?>
    <script src="js/palety/kolory.js"></script>
    <script src="js/palety/schowek.js"></script>
    <script src="js/palety/karta.js"></script>
    <script>
        // dane z bazy dla js/strony/ulubione.js
        const ULUBIONE = <?= json_encode($palety) ?>;
    </script>
    <script src="js/strony/ulubione.js"></script>
</body>
</html>
