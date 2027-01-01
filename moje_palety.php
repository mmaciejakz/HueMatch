<?php
// Własne palety zalogowanej osoby: lista, publikowanie i usuwanie
session_start();

if (!isset($_SESSION["uzytkownik_id"])) {
    header("Location: logowanie.php");
    exit;
}

require_once "includes/db.php";
$idUzytkownika = $_SESSION["uzytkownik_id"];

// 1. "Usuń". Warunek na user_id: podmieniając id w formularzu nie skasujesz cudzej
if (isset($_POST["usun"])) {
    $zapytanie = mysqli_prepare($polaczenie, "DELETE FROM my_palettes WHERE id = ? AND user_id = ?");
    mysqli_stmt_bind_param($zapytanie, "ii", $_POST["usun"], $idUzytkownika);
    mysqli_stmt_execute($zapytanie);
    mysqli_stmt_close($zapytanie);

    header("Location: moje_palety.php");
    exit;
}

// 2. "Opublikuj" / "Cofnij" to jedno zapytanie: 1 - public robi z 0 jedynkę i odwrotnie
if (isset($_POST["publikuj"])) {
    $zapytanie = mysqli_prepare($polaczenie, "UPDATE my_palettes SET public = 1 - public WHERE id = ? AND user_id = ?");
    mysqli_stmt_bind_param($zapytanie, "ii", $_POST["publikuj"], $idUzytkownika);
    mysqli_stmt_execute($zapytanie);
    mysqli_stmt_close($zapytanie);

    header("Location: moje_palety.php");
    exit;
}

// 3. Lista, od najnowszej. Nazwę wpisał użytkownik, stąd htmlspecialchars
$zapytanie = mysqli_prepare($polaczenie, "SELECT id, name, colors, public FROM my_palettes WHERE user_id = ? ORDER BY id DESC");
mysqli_stmt_bind_param($zapytanie, "i", $idUzytkownika);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_bind_result($zapytanie, $id, $nazwa, $kod, $publiczna);

$palety = [];
while (mysqli_stmt_fetch($zapytanie)) {
    $palety[] = ["id" => $id, "nazwa" => htmlspecialchars($nazwa), "kolory" => $kod, "publiczna" => $publiczna];
}
mysqli_stmt_close($zapytanie);
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <?php $tytul = "Moje palety - HueMatch"; include "includes/head.php"; ?>
</head>
<body>

    <?php include "includes/naglowek.php"; ?>

    <main class="widok-palety">
        <div class="sekcja-wynikow_naglowek">
            <h1>Moje palety</h1>
            <a href="stworz.php" class="przycisk przycisk--glowny">+ Stwórz paletę</a>
        </div>

        <?php if (count($palety) == 0): ?>
            <p class="komunikat-pusty">Nie masz jeszcze własnych palet. Stwórz pierwszą!</p>
        <?php endif; ?>

        <div class="siatka-palet" id="kontenerMoich"></div>
    </main>

    <?php include "includes/moje_ulubione.php"; ?>
    <script src="js/palety/kolory.js"></script>
    <script src="js/palety/schowek.js"></script>
    <script src="js/palety/karta.js"></script>
    <script>
        // dane z bazy dla js/strony/moje_palety.js
        const MOJE_PALETY = <?= json_encode($palety) ?>;
    </script>
    <script src="js/strony/moje_palety.js"></script>
</body>
</html>
