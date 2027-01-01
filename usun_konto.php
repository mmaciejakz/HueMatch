<?php
// Usuwa konto zalogowanego użytkownika (formularz jest na dole profil.php)
session_start();

// wpuszczamy tylko zalogowanych, którzy wysłali formularz
if (!isset($_SESSION["uzytkownik_id"]) || !isset($_POST["haslo"])) {
    header("Location: profil.php");
    exit;
}

require_once "includes/db.php";
$idUzytkownika = $_SESSION["uzytkownik_id"];

// 1. Pobieramy z bazy zaszyfrowane hasło użytkownika
$zapytanie = mysqli_prepare($polaczenie, "SELECT password_hash FROM users WHERE id = ?");
mysqli_stmt_bind_param($zapytanie, "i", $idUzytkownika);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_bind_result($zapytanie, $skrotHasla);
mysqli_stmt_fetch($zapytanie);
mysqli_stmt_close($zapytanie);

// 2. Złe hasło - wracamy na profil i nic nie usuwamy
if (!password_verify($_POST["haslo"], $skrotHasla)) {
    header("Location: profil.php?zle_haslo=1#usunKonto");
    exit;
}

// 3. Dobre hasło - usuwamy użytkownika.
//    Jego ulubione palety baza usuwa sama (ON DELETE CASCADE w baza/huematch.sql).
$zapytanie = mysqli_prepare($polaczenie, "DELETE FROM users WHERE id = ?");
mysqli_stmt_bind_param($zapytanie, "i", $idUzytkownika);
mysqli_stmt_execute($zapytanie);
mysqli_stmt_close($zapytanie);

// 4. Wylogowujemy i przenosimy na stronę główną
$_SESSION = [];
session_destroy();

header("Location: index.php?konto=usuniete");
exit;
