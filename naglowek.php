<?php
// Wspólny pasek nawigacji dla podstron PHP (paleta.php, ulubione.php).
// Strona, która go dołącza, musi wcześniej wywołać session_start().
?>
<header class="navbar">
    <a href="index.html" class="navbar_logo">HueMatch</a>

    <!-- na podstronach wyszukiwarka prowadzi na stronę główną z otwartym panelem -->
    <a href="index.html#szukaj" class="navbar_search">
        <span class="navbar_search-icon">🔍</span>
        <span class="navbar_search-text">Wyszukaj palet…</span>
    </a>

    <nav class="navbar_links">
        <a href="ulubione.php">Ulubione</a>
        <?php if (isset($_SESSION["uzytkownik_id"])): ?>
            <a href="profil.php"><?= htmlspecialchars($_SESSION["nazwa_uzytkownika"], ENT_QUOTES, "UTF-8") ?></a>
        <?php else: ?>
            <a href="logowanie.php">Profil</a>
        <?php endif; ?>
        <a href="">About</a>
    </nav>
</header>
