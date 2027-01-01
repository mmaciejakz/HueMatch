// =====================================================================
//  karta.js - karta palety i serduszko (ulubione)
//
//  Potrzebuje: kolory.js, schowek.js oraz listy MOJE_ULUBIONE,
//  którą wstawia includes/moje_ulubione.php.
// =====================================================================


// ---------- 1. Karta ----------

// Składa HTML jednej karty. Używają jej wszystkie listy palet,
// więc wygląd zmienia się w jednym miejscu.
//   kolory       - tablica HEX
//   opis         - napis w dolnym pasku
//   pierwszyTwoj - true, gdy pierwszy kolor podał użytkownik (dostaje plakietkę)
// Rozsuwanie kolorów po najechaniu to sam CSS (css/karty-palet.css).
function htmlKartyPalety(kolory, opis, pierwszyTwoj) {
    const kod = koloryNaKod(kolory);
    let html = `<div class="karta-palety"><div class="karta-palety_kolory">`;

    // pola kolorów, klik kopiuje HEX
    for (let i = 0; i < kolory.length; i++) {
        const kolor = kolory[i];
        html += `<div class="karta-palety_swatch" style="background-color: ${kolor}; color: ${kolorNapisuNa(kolor)}"
                      onclick="kopiujKolor('${kolor}')" title="Kliknij, aby skopiować">`;
        if (i == 0 && pierwszyTwoj) {
            html += `<span class="karta-palety_tag">Twój kolor</span>`;
        }
        html += `<span class="karta-palety_hex">${kolor.substring(1)}</span>`;
        html += `</div>`;
    }

    // serduszko pełne, gdy paleta już jest w ulubionych
    let serce = "img/serce.svg";
    if (MOJE_ULUBIONE.includes(kod)) {
        serce = "img/serce-pelne.svg";
    }
    html += `<button type="button" class="serduszko" onclick="kliknijSerduszko('${kod}')" title="Dodaj lub usuń z ulubionych">
                 <img src="${serce}" alt="Dodaj lub usuń z ulubionych" data-kod="${kod}">
             </button>`;

    // dolny pasek prowadzi do podstrony palety, kolory idą w adresie
    html += `</div>`;
    html += `<a class="karta-palety_info" href="paleta.php?kolory=${kod}">
                 <span>${opis}</span><span class="karta-palety_otworz">Otwórz →</span>
             </a>`;
    html += `</div>`;
    return html;
}


// ---------- 2. Serduszko ----------

// Wysyła kod palety do api/polub.php, a ten sam decyduje: dodać czy usunąć.
// Dzięki fetch strona się nie przeładowuje (ważne, bo wyniki generatora by zniknęły).
function kliknijSerduszko(kod) {
    const dane = new FormData();
    dane.append("kolory", kod);

    fetch("api/polub.php", { method: "POST", body: dane })
        .then(function (odpowiedz) {
            return odpowiedz.text();
        })
        .then(function (wynik) {
            if (wynik == "zaloguj") {
                location.href = "logowanie.php";
            }
            if (wynik == "dodano") {
                MOJE_ULUBIONE.push(kod);
                zmienSerduszka(kod, "img/serce-pelne.svg");
                zmienLiczniki(kod, 1);
                pokazPowiadomienie("Dodano do ulubionych");
            }
            if (wynik == "usunieto") {
                MOJE_ULUBIONE.splice(MOJE_ULUBIONE.indexOf(kod), 1);
                zmienSerduszka(kod, "img/serce.svg");
                zmienLiczniki(kod, -1);
                pokazPowiadomienie("Usunięto z ulubionych");
            }

            // na głównej ranking "Popularne teraz" mógł się właśnie zmienić
            if (document.getElementById("kontenerPopularnych")) {
                pokazPopularne();
            }
        });
}

// ta sama paleta może być na stronie dwa razy, więc podmieniamy wszystkie jej serca
function zmienSerduszka(kod, obrazek) {
    const serduszka = document.querySelectorAll(`[data-kod="${kod}"]`);
    for (let i = 0; i < serduszka.length; i++) {
        serduszka[i].src = obrazek;
    }
}

// licznik polubień pod paletą (tylko spolecznosc.php), oIle to 1 albo -1
function zmienLiczniki(kod, oIle) {
    const liczniki = document.querySelectorAll(`[data-licznik="${kod}"]`);
    for (let i = 0; i < liczniki.length; i++) {
        liczniki[i].textContent = parseInt(liczniki[i].textContent) + oIle;
    }
}
