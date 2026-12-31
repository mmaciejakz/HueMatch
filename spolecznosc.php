<?php
// Palety opublikowane przez użytkowników (public = 1), od najnowszej
session_start();
require_once "db.php";

// JOIN dołącza nazwę autora, a COUNT liczy, ile osób polubiło paletę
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
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Społeczność - HueMatch</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Darker+Grotesque:wght@900&display=swap">
    <link rel="stylesheet" href="style-nowy.css">
</head>
<body>

    <?php include "naglowek.php"; ?>

    <section class="sekcja-popularne">
        <h2>Palety użytkowników</h2>

        <?php if (count($palety) == 0): ?>
            <p class="komunikat-pusty">Nikt jeszcze nie opublikował palety. Stwórz własną i opublikuj ją w „Moje palety”.</p>
        <?php endif; ?>

        <div class="siatka-palet" id="kontenerSpolecznosci"></div>
    </section>

    <?php include "moje_ulubione.php"; ?>
    <script src="kolory.js"></script>
    <script>
        // palety przekazane z PHP do JavaScriptu
        const PALETY = <?= json_encode($palety) ?>;

        // zwykła karta palety (kolory.js), a pod nią autor i liczba polubień
        let html = "";
        for (let i = 0; i < PALETY.length; i++) {
            const paleta = PALETY[i];
            html += `<div>
                         ${htmlKartyPalety(kodNaKolory(paleta.kolory), paleta.nazwa, false)}
                         <p class="autor-palety">
                             od: ${paleta.autor} · ♥ <span data-licznik="${paleta.kolory}">${paleta.polubienia}</span>
                         </p>
                     </div>`;
        }
        document.getElementById("kontenerSpolecznosci").innerHTML = html;
    </script>
</body>
</html>
