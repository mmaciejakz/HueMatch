<?php
// Zwraca 6 palet do sekcji "Popularne teraz", od najbardziej lubianej.
// Pobiera je funkcja pokazPopularne ze script.js.
require_once "db.php";
require_once "przykladowe.php";

// 1. Palety z ulubionych: liczymy polubienia i ustawiamy od największej liczby
$wynik = mysqli_query(
    $polaczenie,
    "SELECT colors, COUNT(*) AS polubienia FROM favorites
     GROUP BY colors ORDER BY polubienia DESC, MIN(id) LIMIT 6"
);
$palety = [];
$kody = [];
while ($wiersz = mysqli_fetch_assoc($wynik)) {
    $palety[] = ["kolory" => $wiersz["colors"], "opis" => "♥ " . $wiersz["polubienia"]];
    $kody[] = $wiersz["colors"];
}

// 2. Wolne miejsca (do 6) uzupełniamy przykładowymi paletami
foreach ($przykladowePalety as $kod) {
    if (count($palety) < 6 && !in_array($kod, $kody)) {
        $palety[] = ["kolory" => $kod, "opis" => "Przykładowa paleta"];
    }
}

// 3. Wysyłamy listę do JavaScriptu
echo json_encode($palety);
