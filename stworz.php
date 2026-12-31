<?php
// Kreator: użytkownik wybiera kolory, nadaje nazwę i zapisuje własną paletę
session_start();

if (!isset($_SESSION["uzytkownik_id"])) {
    header("Location: logowanie.php");
    exit;
}

$komunikat = "";

// Kliknięto "Zapisz paletę"
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nazwa = trim($_POST["nazwa"] ?? "");
    $kod = $_POST["kolory"] ?? "";      // np. 1F2A44-3E5C76, składa to stworz.js

    if ($nazwa === "") {
        $komunikat = "Podaj nazwę palety.";
    } elseif (mb_strlen($nazwa) > 50) {
        $komunikat = "Nazwa może mieć maksymalnie 50 znaków.";
    } elseif (!preg_match('/^[0-9A-F]{6}(-[0-9A-F]{6}){1,4}$/', $kod)) {
        $komunikat = "Paleta musi mieć od 2 do 5 kolorów.";
    } else {
        require_once "db.php";
        $zapytanie = mysqli_prepare($polaczenie, "INSERT INTO my_palettes (user_id, name, colors) VALUES (?, ?, ?)");
        mysqli_stmt_bind_param($zapytanie, "iss", $_SESSION["uzytkownik_id"], $nazwa, $kod);
        mysqli_stmt_execute($zapytanie);
        mysqli_stmt_close($zapytanie);

        header("Location: moje_palety.php");
        exit;
    }
}

// kolory, od których zaczyna użytkownik
$kolory = ["#1f2a44", "#3e5c76", "#e7d7c1", "#c97b63", "#8c3b2e"];
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Stwórz paletę - HueMatch</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Darker+Grotesque:wght@900&display=swap">
    <link rel="stylesheet" href="style-nowy.css">
</head>
<body>

    <?php include "naglowek.php"; ?>

    <main class="widok-palety">
        <h1>Stwórz własną paletę</h1>

        <?php if ($komunikat !== ""): ?>
            <p class="komunikat-konta blad"><?= $komunikat ?></p>
        <?php endif; ?>

        <!-- każda zmiana w formularzu uruchamia pokazPalete() ze stworz.js -->
        <form method="POST" action="stworz.php" oninput="pokazPalete()">
            <div class="kreator_pola">
                <div class="pole">
                    <label for="nazwa">Nazwa palety</label>
                    <input type="text" id="nazwa" name="nazwa" maxlength="50" placeholder="np. Kolory do sklepu"
                           value="<?= htmlspecialchars($_POST["nazwa"] ?? "") ?>" required>
                </div>

                <div class="pole">
                    <label for="ileKolorow">Rozmiar palety: <span id="etykietaRozmiaru"></span></label>
                    <input type="range" id="ileKolorow" min="2" max="5" value="4">
                </div>
            </div>

            <!-- 5 próbników; te ponad wybraną liczbę chowa stworz.js -->
            <div class="kreator_kolory">
                <?php for ($i = 0; $i < 5; $i++): ?>
                    <label class="kreator_kolor" id="pole<?= $i ?>">
                        <input type="color" id="kolor<?= $i ?>" value="<?= $kolory[$i] ?>">
                        <b id="hex<?= $i ?>"></b>
                    </label>
                <?php endfor; ?>
            </div>

            <!-- tu stworz.js wpisuje kod całej palety, żeby wysłać go do PHP -->
            <input type="hidden" id="kodPalety" name="kolory">

            <button type="submit" class="przycisk przycisk--glowny">Zapisz paletę</button>
        </form>

        <?php include "makieta.php"; ?>
    </main>

    <script src="kolory.js"></script>
    <script src="makieta.js"></script>
    <script src="stworz.js"></script>
</body>
</html>
