<?php
// Wstawia do strony listę ulubionych palet zalogowanej osoby (MOJE_ULUBIONE),
// żeby karta.js wiedziała, które serduszka narysować pełne.
// Niezalogowany dostaje pustą listę. Musi być przed skryptami z kartami.
$mojeUlubione = [];

if (isset($_SESSION["uzytkownik_id"])) {
    require_once __DIR__ . "/db.php";

    $zapytanie = mysqli_prepare($polaczenie, "SELECT colors FROM favorites WHERE user_id = ?");
    mysqli_stmt_bind_param($zapytanie, "i", $_SESSION["uzytkownik_id"]);
    mysqli_stmt_execute($zapytanie);
    mysqli_stmt_bind_result($zapytanie, $kodUlubionej);

    while (mysqli_stmt_fetch($zapytanie)) {
        $mojeUlubione[] = $kodUlubionej;
    }
    mysqli_stmt_close($zapytanie);
}
?>
<script>
    const MOJE_ULUBIONE = <?= json_encode($mojeUlubione) ?>;
</script>
