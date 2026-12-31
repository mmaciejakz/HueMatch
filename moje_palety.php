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

// 2. Kliknięto "Opublikuj" albo "Cofnij publikację": zamieniamy 0 na 1 albo 1 na 0
if (isset($_POST["publikuj"])) {
    $zapytanie = mysqli_prepare($polaczenie, "UPDATE my_palettes SET public = 1 - public WHERE id = ? AND user_id = ?");
    mysqli_stmt_bind_param($zapytanie, "ii", $_POST["publikuj"], $idUzytkownika);
    mysqli_stmt_execute($zapytanie);
    mysqli_stmt_close($zapytanie);

    header("Location: moje_palety.php");
    exit;
}

// 3. Pobieramy palety użytkownika, od najnowszej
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
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moje palety - HueMatch</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Darker+Grotesque:wght@900&display=swap">
    <link rel="stylesheet" href="style-nowy.css">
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

        // zwykła karta palety (kolory.js), a pod nią przyciski
        let html = "";
        for (let i = 0; i < MOJE_PALETY.length; i++) {
            const paleta = MOJE_PALETY[i];

            let napis = "Opublikuj";
            if (paleta.publiczna == 1) {
                napis = "Cofnij publikację";
            }

            html += `<div>
                         ${htmlKartyPalety(kodNaKolory(paleta.kolory), paleta.nazwa, false)}
                         <div class="przyciski-palety">
                             <form method="POST" action="moje_palety.php">
                                 <input type="hidden" name="publikuj" value="${paleta.id}">
                                 <button type="submit" class="przycisk przycisk--tekstowy">${napis}</button>
                             </form>
                             <form method="POST" action="moje_palety.php" onsubmit="return confirm('Usunąć tę paletę?')">
                                 <input type="hidden" name="usun" value="${paleta.id}">
                                 <button type="submit" class="przycisk przycisk--tekstowy">Usuń</button>
                             </form>
                         </div>
                     </div>`;
        }
        document.getElementById("kontenerMoich").innerHTML = html;
    </script>
</body>
</html>
