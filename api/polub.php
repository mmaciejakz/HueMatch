<?php
// Serduszko: jest w ulubionych -> usuń, nie ma -> dodaj.
// Woła to kliknijSerduszko() z js/palety/karta.js i czyta jedno słowo odpowiedzi:
// "dodano", "usunieto", "zaloguj" albo "blad".
session_start();

if (!isset($_SESSION["uzytkownik_id"])) {
    echo "zaloguj";
    exit;
}

require_once __DIR__ . "/../includes/db.php";
$idUzytkownika = $_SESSION["uzytkownik_id"];
$kod = $_POST["kolory"] ?? "";

// przyjmujemy tylko 2-5 kolorów w zapisie 2F4565-59A0A1, żeby nie dało się
// wrzucić do bazy byle czego
if (!preg_match('/^[0-9A-F]{6}(-[0-9A-F]{6}){1,4}$/', $kod)) {
    echo "blad";
    exit;
}

// 1. Od razu próbujemy usunąć - dzięki temu nie trzeba osobnego SELECT-a
$zapytanie = mysqli_prepare($polaczenie, "DELETE FROM favorites WHERE user_id = ? AND colors = ?");
mysqli_stmt_bind_param($zapytanie, "is", $idUzytkownika, $kod);
mysqli_stmt_execute($zapytanie);
$ileUsunieto = mysqli_stmt_affected_rows($zapytanie);
mysqli_stmt_close($zapytanie);

if ($ileUsunieto > 0) {
    echo "usunieto";
    exit;
}

// 2. Nic nie usunięto, czyli jej nie było - dodajemy
$zapytanie = mysqli_prepare($polaczenie, "INSERT INTO favorites (user_id, colors) VALUES (?, ?)");
mysqli_stmt_bind_param($zapytanie, "is", $idUzytkownika, $kod);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_close($zapytanie);

echo "dodano";
