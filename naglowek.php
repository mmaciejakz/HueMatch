<?php
// Wspólny pasek nawigacji dla wszystkich stron.
// Strona, która go dołącza, musi wcześniej wywołać session_start().
?>
<header class="navbar">
    <a href="index.php" class="navbar_logo">HueMatch</a>

    <!-- na stronie głównej otwiera panel wyszukiwania (script.js),
         na podstronach przenosi na stronę główną z otwartym panelem -->
    <a href="index.php#szukaj" class="navbar_search" id="przyciskWyszukiwania">
        <span class="navbar_search-icon">🔍</span>
        <span class="navbar_search-text">Wyszukaj palet…</span>
    </a>

    <nav class="navbar_links">
        <?php if (isset($_SESSION["uzytkownik_id"])): ?>
            <!-- menu rozwijane: <summary> widać zawsze, resztę dopiero po kliknięciu -->
            <details class="menu-profilu">
                <summary>
                    <img src="ludzik.svg" alt="" class="ikona-profilu">
                    <?= htmlspecialchars($_SESSION["nazwa_uzytkownika"]) ?> ▾
                </summary>
                <div class="menu-profilu_lista">
                    <a href="profil.php">Mój profil</a>
                    <a href="ulubione.php">Ulubione palety</a>
                    <a href="wyloguj.php">Wyloguj się</a>
                </div>
            </details>
        <?php else: ?>
            <a href="logowanie.php">Zaloguj się</a>
        <?php endif; ?>
    </nav>
</header>

<!-- dymek "Skopiowano #XXXXXX" (pokazuje go funkcja pokazPowiadomienie w kolory.js) -->
<div id="powiadomienie" class="powiadomienie"></div>
