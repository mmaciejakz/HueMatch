<?php
// Dodaje paletę do ulubionych albo ją usuwa (po kliknięciu serduszka).
// Wywołuje to funkcja kliknijSerduszko z kolory.js.
// Odpowiada jednym słowem: "dodano", "usunieto" albo "zaloguj".
session_start();

if (!isset($_SESSION["uzytkownik_id"])) {
    echo "zaloguj";
    exit;
}

require_once "db.php";
$idUzytkownika = $_SESSION["uzytkownik_id"];
$kod = $_POST["kolory"] ?? "";

// kod palety to od 2 do 5 kolorów, np. 2F4565-59A0A1
if (!preg_match('/^[0-9A-F]{6}(-[0-9A-F]{6}){1,4}$/', $kod)) {
    echo "blad";
    exit;
}

// 1. Próbujemy usunąć paletę z ulubionych
$zapytanie = mysqli_prepare($polaczenie, "DELETE FROM favorites WHERE user_id = ? AND colors = ?");
mysqli_stmt_bind_param($zapytanie, "is", $idUzytkownika, $kod);
mysqli_stmt_execute($zapytanie);
$ileUsunieto = mysqli_stmt_affected_rows($zapytanie);
mysqli_stmt_close($zapytanie);

if ($ileUsunieto > 0) {
    echo "usunieto";
    exit;
}

// 2. Nic nie usunięto, czyli palety tam nie było - dodajemy ją
$zapytanie = mysqli_prepare($polaczenie, "INSERT INTO favorites (user_id, colors) VALUES (?, ?)");
mysqli_stmt_bind_param($zapytanie, "is", $idUzytkownika, $kod);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_close($zapytanie);

echo "dodano";
