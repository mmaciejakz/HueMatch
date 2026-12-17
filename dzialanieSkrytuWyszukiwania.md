# HueMatch – jak działa wyszukiwanie palet

## Pliki

| Plik | Co robi |
|---|---|
| `kolory.js` | wspólne funkcje: konwersje kolorów, algorytm, karta palety |
| `script.js` | strona główna: formularz, wyniki, „Popular right now” |
| `paleta.php` + `paleta.js` | podstrona jednej palety (szczegóły, udostępnianie, ulubione) |
| `ulubione.php` | lista ulubionych palet zalogowanego użytkownika |
| `naglowek.php` | wspólny pasek nawigacji podstron PHP |

`kolory.js` trzeba dołączyć **przed** skryptem danej strony.

## Filtry w formularzu

- **Twój kolor** (opcjonalny) – HEX `#RRGGBB`. Puste = odcień jest losowany osobno dla każdej palety.
- **Rozmiar palety** – 2–5 kolorów.
- **Styl** – jeden z: Dowolny, Pastelowy, Stonowany, Żywy, Ciemny.
- **Temperatura** – Zimne / Neutralne / Ciepłe.

## Algorytm krok po kroku (`kolory.js`)

Kolory liczymy w HSL: `h` – odcień (miejsce na kole kolorów 0–360°), `s` – nasycenie (0–100), `l` – jasność (0–100).

1. **Styl** (`STYLE`) mówi, z jakiego zakresu losujemy nasycenie i jasność.
   Np. pastelowy: s 35–65, l 68–90.
2. **Harmonie** (`HARMONIE`) mówią, o ile stopni przesunąć odcień kolejnych kolorów
   względem koloru bazowego (np. komplementarna: +180°). Jest 6 harmonii i **każda karta
   w wynikach dostaje inną** – dlatego wyniki wyraźnie się od siebie różnią.
3. **Kolor bazowy** – kolor użytkownika (zawsze pierwszy w palecie, bez zmian) albo losowy odcień.
4. **Jasności** (`policzJasnosci`) – równo rozłożone od `lMin` do `lMax` i wymieszane,
   więc kolory w palecie zawsze różnią się jasnością (jest kontrast).
5. **Każdy kolejny kolor:** odcień = bazowy + przesunięcie z harmonii + mały losowy szum (±8°),
   nasycenie losowe z zakresu stylu, jasność z punktu 4.
6. **Temperatura:** przy „ciepłe” / „zimne” przesunięcia są 3 razy mniejsze, żeby kolory
   zostały w swojej strefie (ciepłe: 320°–80°, zimne: 160°–280°). Jeśli odcień i tak wypadnie
   ze strefy, przesuwamy go w drugą stronę koła.
7. `wyszukajPalety()` powtarza to dla każdej harmonii i zwraca 6 palet `{ kolory, opis }`.

## Podstrona palety

Paleta jest zapisana w adresie: `paleta.php?kolory=2F4565-59A0A1-7B77B8`
(kody HEX bez `#`, połączone myślnikami – buduje go `adresPalety()`).

- Kliknięcie dowolnej karty (wyniki, popularne, ulubione) przenosi na ten adres.
- Link można skopiować i wysłać komuś – zobaczy tę samą paletę.
- `paleta.php` sprawdza, czy adres zawiera 2–5 poprawnych kolorów.
- Zalogowany użytkownik może dodać / usunąć paletę z ulubionych (formularz POST).

## Baza danych

Tabela `favorites` (w `huematch.sql`): `user_id` + `colors` w tym samym zapisie co w adresie.
Para (`user_id`, `colors`) jest unikalna, więc tej samej palety nie da się polubić dwa razy.

## Co łatwo zmienić

- liczba wyników = liczba elementów w `HARMONIE`
- zakresy stylów – obiekt `STYLE`
- strefy temperatury – funkcje `pasujeDoTemperatury()` i `losowyOdcien()`
- jak bardzo kolory w palecie się „trzęsą” – `losowa(-8, 8)` w `generujPalete()`
