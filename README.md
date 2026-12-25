# Agencija

Prezentacioni veb sajt digitalne agencije iz Beograda koja radi veb sajtove i web shopove, mobilne i veb aplikacije i snimanje dronom za mala i srednja preduzeća širom Srbije.

> **Status:** u razvoju. Dizajn je implementiran; privremeni sadržaj je označen komentarom `PRIVREMENO` u kodu. Kontakt forma šalje upite preko Resend-a; bez verifikovanog domena oni stižu samo na adresu Resend naloga.

---

## O projektu

Ovaj repozitorijum sadrži izvorni kod sajta agencije. Sajt ima tri cilja:

- **Predstavi agenciju** i usluge koje nudi na jasan i pregledan način.
- **Pokaže kvalitet rada** kroz primere projekata, fotografije i video snimke.
- **Omogući lak kontakt.** Posetilac popuni formu, a upit stiže direktno na e-mail agencije.

Sajt je namenjen malim i srednjim preduzećima kojima treba sajt, aplikacija ili snimak iz vazduha.

## Usluge koje sajt predstavlja

| Usluga | Opis |
|---|---|
| 🌐 **Izrada veb sajtova** | Prezentacioni sajtovi i web shopovi koji se brzo učitavaju, pripremljeni su za pretraživače i koje klijent sam menja. |
| 📱 **Mobilne aplikacije** | Aplikacije za iOS i Android, od ideje i dizajna do objave u prodavnicama aplikacija. |
| 🖥️ **Veb aplikacije** | Softver po meri, dashboardi i SaaS proizvodi koji zamenjuju Excel tabele i ručni rad. |
| 🚁 **Snimanje dronom** | Video i fotografije iz vazduha za nekretnine, evente, turizam i industriju, kao i za emisije i produkcije. |

Tekstovi usluga su u `src/content/services.ts`.

## Sadržaj sajta

- **Početna strana** sa predstavljanjem agencije i pregledom usluga
- **Usluge**: pregled i posebna stranica za svaku uslugu
- **Portfolio**: primeri radova i stranica za svaki projekat
- **O nama**
- **Kontakt** sa formom za slanje upita
- **Politika privatnosti**

## Tehnologije

| Tehnologija | Namena |
|---|---|
| [Next.js](https://nextjs.org/) | React framework za izradu brzog sajta prilagođenog pretraživačima (SEO) |
| [TypeScript](https://www.typescriptlang.org/) | JavaScript sa tipovima, za pouzdaniji kod sa manje grešaka |
| [Tailwind CSS](https://tailwindcss.com/) | Stilizovanje i responzivni dizajn |
| [Resend](https://resend.com/) | Slanje upita sa kontakt forme na e-mail |
| [Playwright](https://playwright.dev/) | Automatski testovi u pregledaču |









## Licenca

Projekat je objavljen pod [MIT licencom](LICENSE).
