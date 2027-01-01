<?php
// Lista do sekcji "Popularne teraz" w formacie JSON. Woła to pokazPopularne()
// z js/strony/glowna.js, ?ile= mówi ile palet (6 albo 12).
require_once __DIR__ . "/../includes/db.php";
require_once __DIR__ . "/../includes/przykladowe.php";
$ile = (int)($_GET["ile"] ?? 6);

// 1. Ile osób polubiło każdą paletę, od najczęściej lubianej.
//    Przy remisie wyżej ta, która trafiła do ulubionych wcześniej (MIN(id))
$wynik = mysqli_query(
    $polaczenie,
    "SELECT colors, COUNT(*) AS polubienia FROM favorites
     GROUP BY colors ORDER BY polubienia DESC, MIN(id) LIMIT $ile"
);
$palety = [];
$kody = [];
while ($wiersz = mysqli_fetch_assoc($wynik)) {
    $palety[] = ["kolory" => $wiersz["colors"], "opis" => "♥ " . $wiersz["polubienia"]];
    $kody[] = $wiersz["colors"];
}

// 2. Brakuje do pełnej liczby - dokładamy przykładowe (bez powtórek)
foreach ($przykladowePalety as $kod) {
    if (count($palety) < $ile && !in_array($kod, $kody)) {
        $palety[] = ["kolory" => $kod, "opis" => "Przykładowa paleta"];
    }
}

// 3. Oddajemy JSON, karty rysuje już JavaScript
echo json_encode($palety);
