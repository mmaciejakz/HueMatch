<?php
// Profil zalogowanego użytkownika: jego dane i 3 ostatnio polubione palety
session_start();

if (!isset($_SESSION["uzytkownik_id"])) {
    header("Location: logowanie.php");
    exit;
}

require_once "db.php";
$idUzytkownika = $_SESSION["uzytkownik_id"];

// 1. Pobieramy e-mail i datę założenia konta
$zapytanie = mysqli_prepare($polaczenie, "SELECT email, created_at FROM users WHERE id = ?");
mysqli_stmt_bind_param($zapytanie, "i", $idUzytkownika);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_bind_result($zapytanie, $email, $dataZalozenia);
mysqli_stmt_fetch($zapytanie);
mysqli_stmt_close($zapytanie);

// 2. Pobieramy ulubione palety, od najnowszej
$zapytanie = mysqli_prepare(
    $polaczenie,
    "SELECT colors FROM favorites WHERE user_id = ? ORDER BY created_at DESC"
);
mysqli_stmt_bind_param($zapytanie, "i", $idUzytkownika);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_bind_result($zapytanie, $kod);

$palety = [];
while (mysqli_stmt_fetch($zapytanie)) {
    $palety[] = $kod;
}
mysqli_stmt_close($zapytanie);

// 3. Na profilu pokazujemy tylko 3 pierwsze
$ostatniePalety = array_slice($palety, 0, 3);

$zleHaslo = isset($_GET["zle_haslo"]);
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mój profil - HueMatch</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Darker+Grotesque:wght@900&display=swap">
    <link rel="stylesheet" href="style-nowy.css">
</head>
<body>

    <?php include "naglowek.php"; ?>

    <main class="widok-palety">

        <!-- dane użytkownika -->
        <div class="profil">
            <div class="profil_zdjecie"></div>
            <div>
                <h1><?= htmlspecialchars($_SESSION["nazwa_uzytkownika"]) ?></h1>
                <p><?= htmlspecialchars($email) ?></p>
                <p>W HueMatch od <?= date("d.m.Y", strtotime($dataZalozenia)) ?></p>
                <p>Ulubione palety: <?= count($palety) ?></p>
            </div>
        </div>

        <!-- ostatnio polubione palety -->
        <div class="sekcja-wynikow_naglowek">
            <h2>Ostatnio polubione</h2>
            <?php if (count($palety) > 0): ?>
                <a href="ulubione.php" class="przycisk przycisk--tekstowy">Zobacz wszystkie</a>
            <?php endif; ?>
        </div>

        <?php if (count($palety) == 0): ?>
            <div class="komunikat-pusty">
                <p>Nie masz jeszcze ulubionych palet.</p>
                <a href="index.php#popularne" class="przycisk przycisk--glowny">Przeglądaj palety</a>
            </div>
        <?php endif; ?>

        <div class="siatka-palet" id="kontenerPalet"></div>

        <!-- usuwanie konta: rozwija się po kliknięciu, a po złym haśle jest od razu otwarte -->
        <details class="usun-konto" id="usunKonto" <?= $zleHaslo ? "open" : "" ?>>
            <summary>Usuń konto ▾</summary>

            <form method="POST" action="usun_konto.php" class="formularz-konto">
                <h3>Na pewno chcesz usunąć konto?</h3>

                <?php if ($zleHaslo): ?>
                    <p class="komunikat-konta blad">Nieprawidłowe hasło.</p>
                <?php endif; ?>

                <div class="pole">
                    <label for="haslo">Wpisz hasło, żeby potwierdzić</label>
                    <div class="pole-haslo">
                        <input type="password" id="haslo" name="haslo" autocomplete="current-password" required>
                        <button type="button" class="oczko" onclick="pokazHaslo('haslo', this)" title="Pokaż lub ukryj hasło"><img src="oko.svg" alt="Pokaż lub ukryj hasło"></button>
                    </div>
                </div>

                <button type="submit" class="przycisk przycisk--usun">Usuń konto na zawsze</button>
            </form>
        </details>
    </main>

    <script src="haslo.js"></script>
    <?php include "moje_ulubione.php"; ?>
    <script src="kolory.js"></script>
    <script>
        // kody palet przekazane z PHP do JavaScriptu
        const PALETY = <?= json_encode($ostatniePalety) ?>;

        // karty rysujemy tą samą funkcją co na innych stronach (kolory.js)
        let html = "";
        for (let i = 0; i < PALETY.length; i++) {
            const kolory = kodNaKolory(PALETY[i]);
            html += htmlKartyPalety(kolory, slowoKolory(kolory.length), false);
        }
        document.getElementById("kontenerPalet").innerHTML = html;
    </script>
</body>
</html>
