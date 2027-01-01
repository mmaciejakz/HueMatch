<?php
// Społeczność: wszystkie opublikowane palety (public = 1), od najnowszej.
// Dostępne bez logowania.
session_start();
require_once "includes/db.php";

// JOIN daje nazwę autora. Polubienia liczymy po samych kolorach, więc identyczne
// palety mają wspólny licznik
$wynik = mysqli_query(
    $polaczenie,
    "SELECT my_palettes.name, my_palettes.colors, users.username,
            (SELECT COUNT(*) FROM favorites WHERE favorites.colors = my_palettes.colors) AS polubienia
     FROM my_palettes
     JOIN users ON users.id = my_palettes.user_id
     WHERE my_palettes.public = 1
     ORDER BY my_palettes.id DESC"
);

$palety = [];
while ($wiersz = mysqli_fetch_assoc($wynik)) {
    $palety[] = [
        "nazwa" => htmlspecialchars($wiersz["name"]),
        "autor" => htmlspecialchars($wiersz["username"]),
        "kolory" => $wiersz["colors"],
        "polubienia" => $wiersz["polubienia"]
    ];
}
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <?php $tytul = "Społeczność - HueMatch"; include "includes/head.php"; ?>
</head>
<body>

    <?php include "includes/naglowek.php"; ?>

    <section class="sekcja-popularne">
        <h2>Palety użytkowników</h2>

        <?php if (count($palety) == 0): ?>
            <p class="komunikat-pusty">Nikt jeszcze nie opublikował palety. Stwórz własną i opublikuj ją w „Moje palety”.</p>
        <?php endif; ?>

        <div class="siatka-palet" id="kontenerSpolecznosci"></div>
    </section>

    <?php include "includes/moje_ulubione.php"; ?>
    <script src="js/palety/kolory.js"></script>
    <script src="js/palety/schowek.js"></script>
    <script src="js/palety/karta.js"></script>
    <script>
        // dane z bazy dla js/strony/spolecznosc.js
        const PALETY = <?= json_encode($palety) ?>;
    </script>
    <script src="js/strony/spolecznosc.js"></script>
</body>
</html>
