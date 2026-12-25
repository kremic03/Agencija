# Dnevnik promena

Šta je promenjeno na sajtu, kada i zašto. Najnovije je na vrhu.
Tačne izmene u kodu: [istorija na GitHub-u](https://github.com/kremic03/Agencija/commits/main).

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
