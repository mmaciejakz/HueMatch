// =====================================================================
//  generator.js - tworzenie i "wyszukiwanie" palet
//
//  Nic nie jest brane z bazy: każdą paletę liczymy od zera na kole barw.
//  Styl mówi, jak mocne i jasne mają być kolory, harmonia - jakie mają
//  mieć odcienie, a temperatura ogranicza wszystko do kawałka koła.
//  Potrzebuje kolory.js.
// =====================================================================


// ---------- 1. Ustawienia (tu się stroi wyniki) ----------

// z jakich zakresów losujemy nasycenie i jasność
const STYLE = {
    pastelowy: { nazwa: "Pastelowy", nasycenieOd: 35, nasycenieDo: 65,  jasnoscOd: 68, jasnoscDo: 90 },
    stonowany: { nazwa: "Stonowany", nasycenieOd: 12, nasycenieDo: 35,  jasnoscOd: 22, jasnoscDo: 78 },
    zywy:      { nazwa: "Żywy",      nasycenieOd: 80, nasycenieDo: 100, jasnoscOd: 30, jasnoscDo: 70 },
    ciemny:    { nazwa: "Ciemny",    nasycenieOd: 30, nasycenieDo: 70,  jasnoscOd: 10, jasnoscDo: 42 }
};

// z tej listy losuje styl "Dowolny"
const NAZWY_STYLOW = ["pastelowy", "stonowany", "zywy", "ciemny"];

// o ile stopni przesunąć odcień kolejnych kolorów względem bazowego
// (5 liczb, bo paleta ma najwyżej 5 kolorów).
// Harmonii jest 6 i stąd 6 wyników - każda karta dostaje inną.
const HARMONIE = [
    { nazwa: "Analogiczna",      przesuniecia: [0, 30, -30, 60, -60] },   // sąsiedzi na kole
    { nazwa: "Komplementarna",   przesuniecia: [0, 180, 0, 180, 0] },     // naprzeciwko
    { nazwa: "Triadyczna",       przesuniecia: [0, 120, 240, 120, 240] }, // trójkąt
    { nazwa: "Rozszczepiona",    przesuniecia: [0, 150, 210, 0, 180] },   // sąsiedzi tego z naprzeciwka
    { nazwa: "Kwadratowa",       przesuniecia: [0, 90, 180, 270, 0] },    // kwadrat
    { nazwa: "Monochromatyczna", przesuniecia: [0, 0, 0, 0, 0] }          // jeden odcień, różne jasności
];

// temperatura = środek strefy na kole i ile można od niego odejść:
// ciepłe 15 +/- 55 (róż -> czerwień -> żółć), zimne 220 +/- 55 (turkus -> fiolet)
const SRODEK_STREFY = { cieple: 15, zimne: 220 };
const SZEROKOSC_STREFY = 55;


// ---------- 2. Temperatura ----------

// jak daleko odcień jest od środka strefy, od -180 do 180
function odlegloscOdSrodka(odcien, temperatura) {
    let odleglosc = naKolo(odcien - SRODEK_STREFY[temperatura]);
    if (odleglosc > 180) {
        odleglosc = odleglosc - 360;   // 350 w prawo to to samo co 10 w lewo
    }
    return odleglosc;
}

// odcień spoza strefy cofamy na jej brzeg
function trzymajWStrefie(odcien, temperatura) {
    let odleglosc = odlegloscOdSrodka(odcien, temperatura);
    if (odleglosc > SZEROKOSC_STREFY) {
        odleglosc = SZEROKOSC_STREFY;
    }
    if (odleglosc < -SZEROKOSC_STREFY) {
        odleglosc = -SZEROKOSC_STREFY;
    }
    return naKolo(SRODEK_STREFY[temperatura] + odleglosc);
}


// ---------- 3. Jedna paleta ----------

// Jasności nie są losowe, tylko rozłożone po równo w zakresie stylu
// (np. stonowany, 3 kolory: 22, 50, 78). Inaczej czasem wychodziły
// kolory prawie nie do odróżnienia.
function rozlozJasnosci(ilosc, styl) {
    const jasnosci = [];
    if (ilosc == 1) {
        jasnosci.push((styl.jasnoscOd + styl.jasnoscDo) / 2);
        return jasnosci;
    }
    const krok = (styl.jasnoscDo - styl.jasnoscOd) / (ilosc - 1);
    for (let i = 0; i < ilosc; i++) {
        jasnosci.push(styl.jasnoscOd + krok * i);
    }
    return jasnosci;
}

//   kolorUzytkownika - "#RRGGBB" albo "" (wtedy baza jest losowa)
//   rozmiar          - 2-5
//   styl, harmonia   - po jednym obiekcie ze STYLE i HARMONIE
//   temperatura      - "zimne", "neutralne" albo "cieple"
function generujPalete(kolorUzytkownika, rozmiar, styl, temperatura, harmonia) {
    const paleta = [];

    // 1. odcień bazowy - od niego liczymy resztę
    let odcienBazowy = losowa(0, 359);
    if (temperatura != "neutralne") {
        odcienBazowy = SRODEK_STREFY[temperatura] + losowa(-20, 20);  // blisko środka strefy
    }

    // kolor użytkownika idzie na początek bez żadnych zmian.
    // Bazą zostaje tylko, jeśli nie kłóci się z temperaturą - np. niebieski
    // przy "ciepłe" zostaje w palecie, ale reszta i tak będzie ciepła.
    if (kolorUzytkownika != "") {
        paleta.push(kolorUzytkownika);
        const odcienUzytkownika = hexNaHsl(kolorUzytkownika).h;
        if (temperatura == "neutralne" ||
            Math.abs(odlegloscOdSrodka(odcienUzytkownika, temperatura)) <= SZEROKOSC_STREFY) {
            odcienBazowy = odcienUzytkownika;
        }
    }

    // 2. jasności tylko dla kolorów, których jeszcze brakuje
    const start = paleta.length;   // 1 z kolorem użytkownika, 0 bez
    const jasnosci = rozlozJasnosci(rozmiar - start, styl);

    // 3. dokładamy brakujące
    for (let i = start; i < rozmiar; i++) {
        let przesuniecie = harmonia.przesuniecia[i];

        // przy ciepłych/zimnych ściskamy harmonię 3 razy, bo inaczej
        // np. komplementarna od razu wyskakuje ze strefy
        if (temperatura != "neutralne") {
            przesuniecie = przesuniecie / 3;
        }

        // +/- 8 stopni losowo, żeby kolejne losowania nie wyglądały tak samo
        let odcien = odcienBazowy + przesuniecie + losowa(-8, 8);
        if (temperatura != "neutralne") {
            odcien = trzymajWStrefie(odcien, temperatura);
        }

        const nasycenie = losowa(styl.nasycenieOd, styl.nasycenieDo);
        const jasnosc = jasnosci[i - start];

        paleta.push(hslNaHex(odcien, nasycenie, jasnosc));
    }

    return paleta;
}


// ---------- 4. Zestaw wyników ----------

// Po jednej palecie na każdą harmonię.
// Zwraca tablicę obiektów { kolory: [...], opis: "Triadyczna, Pastelowy" }.
function wyszukajPalety(kolorUzytkownika, rozmiar, nazwaStylu, temperatura) {
    const wyniki = [];

    for (let i = 0; i < HARMONIE.length; i++) {
        // przy "Dowolny" styl losujemy osobno dla każdej karty
        let stylTejPalety = nazwaStylu;
        if (nazwaStylu == "dowolny") {
            stylTejPalety = NAZWY_STYLOW[losowa(0, NAZWY_STYLOW.length - 1)];
        }
        const styl = STYLE[stylTejPalety];

        const kolory = generujPalete(kolorUzytkownika, rozmiar, styl, temperatura, HARMONIE[i]);
        wyniki.push({ kolory: kolory, opis: HARMONIE[i].nazwa + ", " + styl.nazwa });
    }

    return wyniki;
}
