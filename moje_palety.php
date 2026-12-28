<?php
// Palety stworzone przez zalogowanego użytkownika
session_start();

if (!isset($_SESSION["uzytkownik_id"])) {
    header("Location: logowanie.php");
    exit;
}

require_once "db.php";
$idUzytkownika = $_SESSION["uzytkownik_id"];

// 1. Kliknięto "Usuń" przy palecie (user_id pilnuje, żeby nikt nie usunął cudzej)
if (isset($_POST["usun"])) {
    $zapytanie = mysqli_prepare($polaczenie, "DELETE FROM my_palettes WHERE id = ? AND user_id = ?");
    mysqli_stmt_bind_param($zapytanie, "ii", $_POST["usun"], $idUzytkownika);
    mysqli_stmt_execute($zapytanie);
    mysqli_stmt_close($zapytanie);

    header("Location: moje_palety.php");
    exit;
}

// 2. Pobieramy palety użytkownika, od najnowszej
$zapytanie = mysqli_prepare($polaczenie, "SELECT id, name, colors FROM my_palettes WHERE user_id = ? ORDER BY id DESC");
mysqli_stmt_bind_param($zapytanie, "i", $idUzytkownika);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_bind_result($zapytanie, $id, $nazwa, $kod);

$palety = [];
while (mysqli_stmt_fetch($zapytanie)) {
    $palety[] = ["id" => $id, "nazwa" => htmlspecialchars($nazwa), "kolory" => $kod];
}
mysqli_stmt_close($zapytanie);
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moje palety - HueMatch</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <?php include "naglowek.php"; ?>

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

    <?php include "moje_ulubione.php"; ?>
    <script src="kolory.js"></script>
    <script>
        // palety użytkownika przekazane z PHP do JavaScriptu
        const MOJE_PALETY = <?= json_encode($palety) ?>;

        // zwykła karta palety (kolory.js), a pod nią przycisk "Usuń"
        let html = "";
        for (let i = 0; i < MOJE_PALETY.length; i++) {
            const paleta = MOJE_PALETY[i];
            html += `<div>
                         ${htmlKartyPalety(kodNaKolory(paleta.kolory), paleta.nazwa, false)}
                         <form method="POST" action="moje_palety.php" onsubmit="return confirm('Usunąć tę paletę?')">
                             <input type="hidden" name="usun" value="${paleta.id}">
                             <button type="submit" class="przycisk przycisk--tekstowy">Usuń</button>
                         </form>
                     </div>`;
        }
        document.getElementById("kontenerMoich").innerHTML = html;
    </script>
</body>
</html>
