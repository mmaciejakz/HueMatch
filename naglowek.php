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
        <a href="ulubione.php">Ulubione</a>
        <?php if (isset($_SESSION["uzytkownik_id"])): ?>
            <a href="profil.php"><?= htmlspecialchars($_SESSION["nazwa_uzytkownika"]) ?></a>
        <?php else: ?>
            <a href="logowanie.php">Zaloguj się</a>
        <?php endif; ?>
    </nav>
</header>

<!-- dymek "Skopiowano #XXXXXX" (pokazuje go funkcja pokazPowiadomienie w kolory.js) -->
<div id="powiadomienie" class="powiadomienie"></div>
