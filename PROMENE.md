# Dnevnik promena

Šta je promenjeno na sajtu, kada i zašto. Najnovije je na vrhu.
Tačne izmene u kodu: [istorija na GitHub-u](https://github.com/kremic03/Agencija/commits/main).

## 25. decembar 2026: osvežen opis web shopa

- **[Web shop modne kolekcije](https://webdron.live/portfolio/web-shop-pocetna):** opis sada pominje katalog, pretragu i filtere, jer u demo prodavnici ponovo rade. Izbačena je rečenica o rasprodatim artiklima, a za veliku fotografiju piše da je na računaru.
- **Nova slika početne strane shopa** u portfoliju i na stranicama usluga, jer su se tekst i artikli na njoj promenili.

## 25. decembar 2026: prvi opisan projekat u portfoliju

- **[Web shop modne kolekcije](https://webdron.live/portfolio/web-shop-pocetna)** ima opis, pa stranica sada sme u Google i nalazi se u sitemap-u. U tekstu piše da je to primer našeg rada, a ne klijentski projekat.
- **Kartica u portfoliju** vodi na taj opis. Dugme „Pogledajte sajt uživo” na stranici projekta otvara sam shop.

## 25. decembar 2026: linkovi u čestim pitanjima

- **Ispod odgovora sada može da stoji link.** Pitanja o ceni sajta i web shopa vode na [Cenu izrade sajta](https://webdron.live/cena-izrade-sajta), pitanje o redizajnu na [Redizajn sajta](https://webdron.live/usluge/redizajn-sajta), a pitanje „aplikacija ili sajt” na [Izradu sajtova](https://webdron.live/usluge/izrada-sajtova).

## 25. decembar 2026: redizajn sajta, linkovi sa početne i dozvole za dron

- **Nova stranica [Redizajn sajta](https://webdron.live/usluge/redizajn-sajta):** za firme koje već imaju sajt. Link ka njoj je na početnoj, na stranicama Izrada sajtova i Usluge i u footeru.
- **Dozvole za dron:** na stranici [Snimanje dronom](https://webdron.live/usluge/snimanje-dronom) sada piše da je za snimanje potrebno odobrenje Ministarstva odbrane i da se zahtev podnosi 30 dana ranije. Izvor: [postupak Ministarstva odbrane](https://www.mod.gov.rs/multimedia/dodaci/postupak_za_snimanje_iz_vazduha_lat_1725354788.pdf).
- **Početna:** ispod kartica usluga je red linkova ka web shopu, redizajnu, ceni i snimanju nekretnina, svadbi i gradilišta.

| Stranica | Glavni naslov (H1) pre | Glavni naslov (H1) posle |
|---|---|---|
| Izrada sajtova | Izrada sajtova koji se brzo učitavaju i koje sami menjate. | Izrada sajtova u Beogradu koje sami menjate. |
| Snimanje dronom | Snimanje dronom koje prodaje prostor, mesto i doživljaj. | Snimanje dronom u Beogradu i celoj Srbiji. |

## 25. decembar 2026: početna cena mobilnih aplikacija

- **Mobilna aplikacija od 200 €:** na stranici usluge (paket „MVP”, pitanje o ceni, opis za Google) i na stranici [Cena izrade sajta](https://webdron.live/cena-izrade-sajta).

## 25. decembar 2026: povezan naziv sa Google profila

- **Footer i Kontakt** kažu da je WebDron na Google-u i Instagramu „Izradi Sajt agencija”, da posetioci sa profila znaju da su na pravom sajtu.
- **Strukturirani podaci** navode taj naziv kao drugo ime firme. Menja se na jednom mestu: `profileName` u `src/content/site.ts`.

## 24. decembar 2026: SEO, drugi krug (ključne reči)

Osnova: upiti iz Search Console-a, Google predlozi pretrage i prva strana rezultata za Srbiju.

| Stranica | Glavna pretraga | Promena |
|---|---|---|
| Početna | WebDron (brend) | Naslov više ne gađa „izrada sajtova Beograd”, da se ne takmiči sa stranicom usluge |
| Izrada sajtova | izrada sajtova Beograd | Naslov, H1 i uvod; web shop je premešten na svoju stranicu; pitanja o WordPress-u, delatnostima i radu van Beograda |
| Izrada web shopa | izrada web shopa | Pitanje „Shopify ili web shop po meri” |
| Veb aplikacije | izrada web aplikacija | „Web” u naslovu i H1, jer ljudi tako pišu u pretrazi |
| Snimanje dronom | snimanje dronom | Tekst o ceni, pitanja o dozvoli i radu van Beograda |

- **Nova stranica [Cena izrade sajta](https://webdron.live/cena-izrade-sajta)** i početne cene na uslugama: sajt od 150 €, web shop i veb aplikacija od 600 €, snimanje dronom od 100 €. Cene se menjaju na jednom mestu: `src/content/pricing.ts`.
- **Nove stranice:** [Snimanje svadbi dronom](https://webdron.live/usluge/snimanje-svadbi-dronom) i [Snimanje gradilišta dronom](https://webdron.live/usluge/snimanje-gradilista-dronom).
- **O nama** jasno kaže ko je WebDron, gde je i šta radi. To čitaju i Google i ChatGPT.
- **Strukturirani podaci** povezuju sajt sa Google profilom preduzeća.

## 24. decembar 2026: SEO, prvi krug

### Novo

- **Stranica [Izrada web shopa](https://webdron.live/usluge/izrada-web-shopa).** Ranije je web shop bio samo deo stranice za izradu sajtova, a ljudi ga traže posebno.
- **Tekst „za koga je i kako radimo”** na stranicama za sajtove, mobilne i veb aplikacije.
- **Pitanja o ceni** na stranicama za sajtove, web shop, aplikacije i snimanje dronom: šta utiče na cenu. Dopunjeni su i odgovori o roku, pripremi, domenu i Google-u.

### Izmenjeno

| Stranica | Naslov pre | Naslov posle |
|---|---|---|
| Početna | Izrada sajtova, aplikacija i snimanje dronom | Izrada sajtova i snimanje dronom u Beogradu |
| Izrada sajtova | Izrada veb sajtova i web shopova u Beogradu | Izrada sajtova za firme u Beogradu i Srbiji |

- **Nastavak naslova** je „| WebDron” umesto „| WebDron agencija”, da naslov ne bude odsečen u rezultatima pretrage.
- **Glavni naslov (H1)** na stranicama Usluge i Portfolio sada kaže šta je na stranici, umesto jedne reči.
- **Linkovi:** sve stranice usluga su u footeru i na stranici Usluge. Ranije su podstranice za snimanje dronom imale link sa samo tri stranice.
- **Slika za deljenje** na društvenim mrežama prikazuje usluge i adresu webdron.live, umesto adrese koja ne postoji.

### Provere

- Naslov stranice najviše 60 znakova (ranije 70).
- Svaka stranica usluge mora da ima link iz footera i sa stranice Usluge.
