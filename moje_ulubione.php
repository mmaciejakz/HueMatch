<?php
// Przekazuje do JavaScriptu listę ulubionych palet zalogowanego użytkownika,
// żeby było wiadomo, które serduszka mają być pełne.
// Dołączamy to przed kolory.js na stronach, które pokazują karty palet.
$mojeUlubione = [];

if (isset($_SESSION["uzytkownik_id"])) {
    require_once "db.php";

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
