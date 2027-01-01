# HueMatch – jak to działa

## Układ folderów

| Gdzie | Co tam jest |
|---|---|
| główny folder | strony, które widać w adresie (`index.php`, `paleta.php`, `logowanie.php` itd.) |
| `includes/` | kawałki PHP dołączane do stron: `head`, nagłówek, stopka, baza, makieta, ulubione |
| `api/` | pliki PHP wołane przez `fetch` (popularne, serduszko) |
| `js/palety/` | logika palet: `kolory`, `generator`, `karta`, `schowek`, `makieta` |
| `js/strony/` | po jednym skrypcie na stronę (główna ma dwa: `glowna` i `wyszukiwarka`) |
| `js/wspolne/` | nagłówek, menu, hasło |
| `css/` | style podzielone tematycznie, kolory obu motywów w `zmienne.css` |
| `img/`, `baza/`, `docs/`, `stare/` | ikonki, SQL, notatki, nieużywane stare pliki |

Kolejność skryptów ma znaczenie: `kolory.js` zawsze pierwszy.

## Na całej stronie

- **Kliknięcie w kolor kopiuje HEX.** Każde pole koloru ma `onclick="kopiujKolor('#3A7BD5')"`.
  Funkcja kopiuje kod i na 1,5 s pokazuje dymek „Skopiowano #3A7BD5”.
- **Rozsuwanie kolorów robi sam CSS.** Każdy kolor ma `flex: 1` (1 część szerokości),
  a kolor pod myszką `flex: 3`, więc pozostałe same się zwężają.
- **Karta palety** jest wszędzie taka sama: tworzy ją funkcja `htmlKartyPalety()` w `js/palety/karta.js`.
  Kliknięcie w kolor kopiuje HEX, kliknięcie w dolny pasek („Otwórz →”) otwiera paletę.

## Strona główna

- **Góra:** kolorowe pasy. Na start stała paleta, „Losuj paletę” bierze jedną z generatora.
- **Formularz:** kolor, rozmiar, styl i temperatura, wyniki to 6 palet liczonych w przeglądarce.
- **Popularne teraz:** 6 palet (po „Zobacz więcej” 12), które najwięcej osób dodało do ulubionych
  (`COUNT(*)` + `GROUP BY`). Wolne miejsca zajmują przykładowe palety z `includes/przykladowe.php`.
- Listę zwraca `api/popularne.php` jako JSON.

## Generator palet krok po kroku (`js/palety/generator.js`)

Kolory liczymy w HSL: odcień (miejsce na kole barw 0–359°), nasycenie (0–100) i jasność (0–100).

1. **Styl** (`STYLE`) mówi, z jakiego zakresu brać nasycenie i jasność.
   „Dowolny” losuje osobny styl dla każdej z 6 palet, a opis karty mówi, który wypadł.
2. **Odcień bazowy:** kolor użytkownika albo losowy odcień. Przy wybranej temperaturze
   losowy odcień jest blisko środka strefy (ciepłe: 15°, zimne: 220°).
3. **Jasności** są rozłożone równo od najciemniejszej do najjaśniejszej, więc kolory
   w palecie zawsze się od siebie odróżniają.
4. **Harmonia** (`HARMONIE`) mówi, o ile stopni przesunąć odcień kolejnych kolorów
   (np. komplementarna: +180°, czyli kolor naprzeciwko na kole). Każda z 6 kart ma inną harmonię.
5. **Temperatura:** przesunięcia są 3 razy mniejsze, a kolor, który mimo to wyjdzie
   poza strefę (środek ± 55°), cofamy na jej brzeg. Dzięki temu „ciepłe” i „zimne”
   naprawdę zawierają tylko ciepłe albo zimne kolory.
6. Kolor użytkownika zawsze jest pierwszy i się nie zmienia. Jeśli nie pasuje do temperatury,
   pozostałe kolory i tak trzymają się wybranej temperatury.

## Podstrona palety

Paleta jest zapisana w adresie: `paleta.php?kolory=2F4565-59A0A1-7B77B8`.

- Link można wysłać komuś innemu, a zobaczy tę samą paletę.
- Zalogowany użytkownik może dodać albo usunąć paletę z ulubionych.
- **Makieta:** `js/palety/makieta.js` daje każdemu kolorowi rolę: najjaśniejszy to tło, najciemniejszy to tekst,
  najbardziej nasycony to przyciski, kolejny to dodatek. Kolory trafiają do zmiennych CSS
  (`--tlo`, `--tekst`, `--akcent`, `--dodatek`), a resztę robi `css/makieta.css`.
  Gdy paleta jest bardzo jasna, tekst jest prawie czarny, żeby dało się go przeczytać.

## Co łatwo zmienić

- zakresy stylów: obiekt `STYLE`
- harmonie i liczba wyników: tablica `HARMONIE`
- strefy temperatury: `SRODEK_STREFY` i `SZEROKOSC_STREFY`
- przykładowe palety: `$przykladowePalety` w `includes/przykladowe.php`
