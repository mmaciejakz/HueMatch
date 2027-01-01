<!-- Makieta: udawana strona firmy, żeby zobaczyć paletę "w użyciu", a nie tylko w paskach.
     Jest w paleta.php i stworz.php, a koloruje ją js/palety/makieta.js. -->
<section class="makieta-sekcja">
    <h2>Podgląd na stronie</h2>
    <p class="makieta-sekcja_opis">
        Najjaśniejszy kolor jest tłem, najciemniejszy tekstem, a najbardziej nasycony przyciskami.
    </p>

    <div class="makieta" id="makieta">
        <div class="makieta_pasek">
            <b class="makieta_logo">Pracownia Lato</b>
            <span class="makieta_linki">Oferta &nbsp; Realizacje &nbsp; Kontakt</span>
            <span class="makieta_przycisk">Umów się</span>
        </div>

        <div class="makieta_hero">
            <div>
                <span class="makieta_etykieta">Nowość</span>
                <h3>Wnętrza, w których chce się zostać dłużej</h3>
                <p>Projektujemy mieszkania i małe lokale od pierwszego szkicu po ostatnią lampę.</p>
                <span class="makieta_przycisk">Zobacz projekty</span>
                <span class="makieta_przycisk makieta_przycisk--obrys">Cennik</span>
            </div>
            <!-- "obrazek" z samych kształtów, więc nie trzeba żadnego pliku i bierze kolory palety -->
            <div class="makieta_obraz">
                <div class="makieta_kolo"></div>
                <div class="makieta_prostokat"></div>
            </div>
        </div>

        <div class="makieta_karty">
            <div class="makieta_karta makieta_karta--wyrozniona">
                <b>01</b><h4>Konsultacja</h4><p>Godzina rozmowy o tym, czego potrzebujesz.</p>
            </div>
            <div class="makieta_karta">
                <b>02</b><h4>Projekt</h4><p>Układ, kolory i lista zakupów.</p>
            </div>
            <div class="makieta_karta">
                <b>03</b><h4>Realizacja</h4><p>Pilnujemy ekipy aż do odbioru.</p>
            </div>
        </div>

        <div class="makieta_stopka">© Pracownia Lato · ul. Słoneczna 4</div>
    </div>
</section>
