<?php
// Wspólny pasek nawigacji dla wszystkich stron.
// Strona, która go dołącza, musi wcześniej wywołać session_start().
?>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.1/css/all.min.css">
<header class="naglowek">
    <div class="naglowek_srodek">
        <a href="index.php" class="logo">HueMatch</a>
        <button type="button" class="hamburger" id="hamburger" title="Menu">
            <i class="fa-solid fa-bars"></i>
        </button>
        <nav class="menu">
            <a href="index.php#szukaj">Dobierz paletę</a>
            <a href="spolecznosc.php">Społeczność</a>
            <a href="stworz.php">Stwórz paletę</a>
            <?php if (isset($_SESSION["uzytkownik_id"])): ?>
                <!-- menu rozwijane: <summary> widać zawsze, resztę dopiero po kliknięciu -->
                <details class="menu-profilu" id="menuProfilu">
                    <summary>
                        <img src="img/ludzik.svg" alt="" class="ikona-profilu">
                        <?= htmlspecialchars($_SESSION["nazwa_uzytkownika"]) ?> ▾
                    </summary>
                    <div class="menu-profilu_lista">
                        <a href="profil.php">Mój profil</a>
                        <a href="moje_palety.php">Moje palety</a>
                        <a href="ulubione.php">Ulubione palety</a>
                        <a href="wyloguj.php">Wyloguj się</a>
                    </div>
                </details>
                <script src="js/wspolne/menu.js"></script>
            <?php else: ?>
                <a href="logowanie.php" class="menu_logowanie">Zaloguj się</a>
            <?php endif; ?>

            <button type="button" class="suwak" id="suwak" title="Jasna lub ciemna wersja">
                <span class="suwak_kolko"></span>
                <i class="fa-solid fa-sun"></i>
                <i class="fa-solid fa-moon"></i>
            </button>
        </nav>
    </div>
</header>
<div id="powiadomienie" class="powiadomienie"></div>
<script src="js/wspolne/naglowek.js"></script>
