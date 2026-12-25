/*
 * Usluge — nazivi, opisi, SEO tekstovi i sadržaj stranica usluga.
 * Meni, početna, footer, forma, sitemap i stranice usluga čitaju odavde.
 */

import { fromPrice, priceHref } from "./pricing";
import { belgradeVideo, droneVideo, liveSites, media, type Media, type VideoSource } from "./media";

export type ServiceGroup = "digital" | "video";

export const serviceGroups: Record<ServiceGroup, string> = {
  digital: "Digitalni proizvodi",
  video: "Video produkcija",
};

export type ServiceIconName = "web" | "mobile" | "webapp" | "drone";

export type Step = { title: string; description: string };
export type Faq = {
  question: string;
  answer: string;
  /** Link ispod odgovora, ka stranici koja o tome govori detaljnije */
  link?: { href: string; label: string };
};
export type Package = {
  name: string;
  audience: string;
  /** Početna cena, npr. „od 150 €” (pricing.ts) */
  price?: string;
  items: string[];
  highlighted?: boolean;
  /** Paket koji ima svoju stranicu: dugme vodi na nju umesto na formu */
  link?: { slug: string; label: string };
};

/** Primer rada sa pravom fotografijom ili videom */
export type Example = {
  title: string;
  tag: string;
  image: Media;
  video?: { sources: VideoSource[]; duration: string };
  /** Screenshot sajta: prikazuje se od gornjeg levog ugla, da naslov ne bude odsečen */
  screenshot?: boolean;
  /** Adresa objavljenog rada; klik na primer je otvara u novom prozoru */
  url?: string;
};

/** Medij u uvodu stranice usluge */
export type HeroMedia =
  | { kind: "browser"; image: Media; fit: "natural" | "cover" }
  | { kind: "phone"; image: Media }
  | { kind: "photo"; image: Media }
  /** Bez `clip` ide snimak utvrđenja (droneVideo) */
  | { kind: "video"; clip?: { sources: VideoSource[]; poster: Media } };

export type Service = {
  slug: string;
  /** Slug nadređene usluge: podstranica (npr. snimanje nekretnina) ne ide u meni ni u formu */
  parent?: string;
  name: string;
  shortName: string;
  group: ServiceGroup;
  icon: ServiceIconName;
  /** Kratak opis za meni i formu */
  summary: string;
  /** Opis na kartici na početnoj */
  cardText: string;
  seo: { title: string; description: string };
  page: {
    title: string;
    intro: string;
    heroMedia: HeroMedia;
    heroOverlay?: { left: string; right: string };
    included: { title: string; items: { title: string; description: string }[] };
    /** Duži tekst o usluzi: za koga je i kako radimo */
    about?: { title: string; paragraphs: string[] };
    /** Naslov sekcije sa podstranicama (specialties); obavezan za uslugu koja ih ima */
    childrenTitle?: string;
    /** Prikazuje izdvojene produkcije (home.ts) pre primera radova */
    showProductions?: boolean;
    examplesTitle: string;
    /** Pravi primeri; bez njih se prikazuju projekti iz portfolija */
    examples?: Example[];
    packages: { title: string; note?: string; items: Package[] };
    process: { title: string; steps: Step[] };
    faqTitle: string;
    faq: Faq[];
    cta: { title: string; text: string };
  };
};

export const defaultProcess: Step[] = [
  {
    title: "Razgovor",
    description:
      "Besplatne konsultacije. Slušamo šta vam treba i predlažemo rešenje — ponekad i jeftinije od planiranog.",
  },
  {
    title: "Ponuda i plan",
    description: "Pisana ponuda sa fiksnom cenom i spiskom svega što je uključeno.",
  },
  {
    title: "Izrada",
    description: "Radimo u kratkim ciklusima. Svake nedelje vidite napredak i šaljete komentare.",
  },
  {
    title: "Lansiranje i podrška",
    description:
      "Puštamo projekat u rad, obučavamo vaš tim i ostajemo uz vas i posle objave.",
  },
];

const defaultCta = {
  title: "Recite nam šta vam treba. Ponudu dobijate za 24 sata.",
  text: "Upitnik traje oko 3 minuta. Bez obaveze i bez tehničkog žargona.",
};

// Zajedničko za snimanje dronom i njegove podstranice
const droneProcess: Step[] = [
  { title: "Poziv i plan kadrova", description: "Dogovaramo šta želite da pokažete i u koje doba dana je svetlo najbolje." },
  { title: "Izviđanje", description: "Proveravamo zonu leta i pratimo prognozu." },
  { title: "Snimanje", description: "Dolazimo na lokaciju. Vi ne morate da budete prisutni." },
  { title: "Montaža i isporuka", description: "Montiramo, radimo color grading i šaljemo link za preuzimanje." },
];

const droneFaq = {
  weather: {
    question: "Šta ako pada kiša ili duva jak vetar?",
    answer: "Termin pomeramo bez doplate. Vremensku prognozu proveravamo unapred i na vreme vam se javljamo.",
  },
  format: {
    question: "U kom formatu dobijam materijal?",
    answer: "Montiran video i verzija za društvene mreže (9:16), fotografije u JPG i RAW formatu. Sve preko linka za preuzimanje.",
  },
} satisfies Record<string, Faq>;

const droneIncluded = {
  pilot: { title: "Licencirani pilot", description: "Pilot je licenciran i registrovan kod DCV." },
  edit: { title: "Montaža i color grading", description: "Gotov video sa licenciranom muzikom, spreman za objavu." },
  social: { title: "Verzije za mreže", description: "Isti materijal isečen u 9:16 za Instagram, TikTok i Reels." },
  delivery: { title: "Isporuka preko linka", description: "Gotov materijal dobijate preko linka za preuzimanje." },
};

const droneCta = {
  title: "Pošaljite lokaciju i datum — javljamo se sa terminom i cenom.",
  text: "Odgovor stiže u roku od 24 sata.",
};

export const services: Service[] = [
  {
    slug: "izrada-sajtova",
    name: "Izrada sajtova",
    shortName: "Veb sajtovi",
    group: "digital",
    icon: "web",
    summary: "Prezentacioni sajtovi za firme i preduzetnike",
    cardText:
      "Prezentacioni sajtovi za firme: brzo se učitavaju, pripremljeni su za Google i sami ih menjate.",
    seo: {
      title: "Izrada sajtova u Beogradu i Srbiji za firme",
      description:
        "Izrada sajta za firme i preduzetnike iz Beograda i cele Srbije: brz, prilagođen telefonu, sami ga menjate. Cena od 150 €, fiksna pre početka.",
    },
    page: {
      title: "Izrada sajtova u Beogradu koje sami menjate.",
      intro:
        "Prezentacioni sajtovi za mala i srednja preduzeća i preduzetnike iz Beograda i cele Srbije. Tekstove, slike i cene menjate sami, bez programera.",
      heroMedia: { kind: "browser", image: media.webShopHome, fit: "natural" },
      included: {
        title: "Sve što sajtu treba za početak rada.",
        items: [
          { title: "Dizajn po meri", description: "Izgled usklađen sa vašim brendom, bez generičkih šablona." },
          { title: "Prilagođen telefonu", description: "Sajt se jednako dobro koristi na telefonu, tabletu i računaru." },
          { title: "Tehnička SEO osnova", description: "Naslovi, opisi, sitemap i brzina pripremljeni za pretraživače." },
          { title: "Jednostavno uređivanje", description: "Sami menjate tekstove, slike i cene kroz pregledan panel." },
          { title: "Kontakt forma", description: "Upiti sa sajta stižu direktno na vaš e-mail." },
          { title: "Obuka i podrška", description: "Obučavamo vaš tim i ostajemo uz vas i posle objave." },
        ],
      },
      about: {
        title: "Šta sajt treba da uradi za vašu firmu.",
        paragraphs: [
          "Posetilac u prvih nekoliko sekundi traži odgovor na tri pitanja: čime se bavite, da li je to za njega i kako da vas kontaktira. Zato izrada sajta počinje od tih odgovora, a ne od boja i animacija.",
          "Svaka važna usluga dobija svoju stranicu, sa jasnim opisom, primerima i pozivom na kontakt. Tako posetilac brže nalazi ono što traži, a Google lakše razume za koje pretrage stranica odgovara.",
          "Sajt mora da radi i na telefonu sa sporijim internetom, pa slike i kod pripremamo tako da se stranica brzo otvori. Kada je sajt objavljen, tekstove, slike i cene menjate sami.",
        ],
      },
      childrenTitle: "Treba vam prodavnica ili novi izgled sajta?",
      examplesTitle: "Sajtovi koje smo napravili.",
      examples: [
        {
          title: "Web shop modne kolekcije",
          tag: "Web shop",
          image: media.webShopHome,
          screenshot: true,
          url: liveSites.webShopHome,
        },
        {
          title: "Prijava kupaca",
          tag: "Web shop",
          image: media.webShopLogin,
          screenshot: true,
          url: liveSites.webShopLogin,
        },
      ],
      packages: {
        title: "Izaberite paket koji vam odgovara.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Prezentacioni sajt",
            audience: "Za firme kojima treba predstavljanje i upiti.",
            price: fromPrice("izrada-sajtova"),
            items: ["Predstavljanje firme i usluga", "Kontakt forma", "Osnovna SEO podešavanja", "Obuka za uređivanje"],
          },
          {
            name: "Web shop",
            audience: "Za prodaju proizvoda preko interneta.",
            price: fromPrice("izrada-web-shopa"),
            items: ["Katalog proizvoda i korpa", "Plaćanje karticom ili pouzećem", "Pregled porudžbina", "Obuka za vaš tim"],
            link: { slug: "izrada-web-shopa", label: "Pogledajte izradu web shopa" },
          },
          {
            name: "Po meri",
            audience: "Za složenije sajtove sa posebnim funkcijama.",
            items: ["Analiza potreba", "Integracije sa vašim sistemima", "Višejezični sadržaj", "Podrška posle objave"],
          },
        ],
      },
      process: { title: "Četiri koraka. Bez iznenađenja.", steps: defaultProcess },
      faqTitle: "Pitanja o izradi sajtova.",
      faq: [
        {
          question: "Koliko košta izrada sajta?",
          answer:
            `Izrada sajta kod nas počinje ${fromPrice("izrada-sajtova")}. Na cenu najviše utiču broj stranica, posebne funkcije (npr. zakazivanje ili prodaja), broj jezika i to da li su tekstovi i slike već spremni. Posle besplatnih konsultacija dobijate pisanu ponudu sa fiksnom cenom, koja se ne menja tokom rada.`,
          link: { href: priceHref, label: "Pogledajte početne cene" },
        },
        {
          question: "Koliko traje izrada sajta?",
          answer:
            "Zavisi od broja stranica i funkcija, a najčešće i od toga koliko brzo stignu tekstovi, slike i vaši komentari. Tačan rok dobijate u pisanoj ponudi, a napredak vidite svake nedelje.",
        },
        {
          question: "Šta treba da pripremim pre početka?",
          answer:
            "Dovoljno je da znate čime se bavite i šta želite da posetilac uradi. Od pomoći su i logo, fotografije, spisak usluga i primeri sajtova koji vam se dopadaju. Ako nešto nemate, dogovaramo se kako da to rešimo.",
        },
        {
          question: "Da li mi trebaju domen i hosting?",
          answer:
            "Da. Domen je adresa sajta, a hosting mesto na kome se sajt nalazi. Objašnjavamo šta da izaberete, a domen uvek treba da bude registrovan na vašu firmu.",
        },
        {
          question: "Da li će sajt biti prvi na Google-u?",
          answer:
            "To niko ne može pošteno da garantuje. Pripremamo sve što zavisi od sajta: brzinu, naslove, opise, sitemap i jasnu strukturu. Pozicija zavisi i od konkurencije, sadržaja i preporuka drugih sajtova.",
        },
        {
          question: "Da li mogu sam da menjam sadržaj?",
          answer: "Da. Na kraju vas obučimo da sami menjate tekstove, slike i cene.",
        },
        {
          question: "Da li radite i redizajn postojećeg sajta?",
          answer: "Da. Preuzimamo postojeći sadržaj, a adrese stranica čuvamo ili preusmeravamo da posetioci i pretraživači ne izgube put.",
          link: { href: "/usluge/redizajn-sajta", label: "Pogledajte redizajn sajta" },
        },
        {
          question: "Da li pravite sajtove u WordPress-u?",
          answer:
            "Ne. Sajt programiramo od početka za vašu firmu, bez gotovih tema i dodataka koje morate redovno da ažurirate. Tekstove, slike i cene i dalje menjate sami, kroz pregledan panel.",
        },
        {
          question: "Šta treba da ima sajt za moju delatnost?",
          answer:
            "Zavisi od toga zašto vas klijent traži. Restoranu su najvažniji meni, radno vreme i rezervacija, advokatu oblasti rada i kontakt, agenciji za nekretnine ponuda sa fotografijama i lokacijom. Pre izrade dogovaramo koje stranice vam zaista trebaju.",
        },
        {
          question: "Da li radite sa firmama van Beograda?",
          answer:
            "Da. Nalazimo se u Beogradu, a radimo sa klijentima iz cele Srbije, pa i sa firmama iz Novog Sada, Niša ili Kragujevca možemo sve da dogovorimo online.",
        },
      ],
      cta: defaultCta,
    },
  },
  {
    slug: "mobilne-aplikacije",
    name: "Mobilne aplikacije",
    shortName: "Mobilne aplikacije",
    group: "digital",
    icon: "mobile",
    summary: "Nativne iOS i Android aplikacije",
    cardText: "Aplikacije za iOS i Android — za rezervacije, loyalty programe ili interne procese.",
    seo: {
      title: "Izrada mobilnih aplikacija za iOS i Android",
      description:
        "Izrada mobilnih aplikacija za iOS i Android, cena od 200 €: rezervacije, loyalty programi i interni alati, od ideje do objave u prodavnicama.",
    },
    page: {
      title: "Izrada mobilnih aplikacija koje vaši klijenti zaista koriste.",
      intro:
        "Aplikacije za mobilne telefone, za iOS i Android: rezervacije, loyalty programi ili interni procesi. Vodimo ih od ideje i dizajna do objave u App Store-u i Google Play-u.",
      heroMedia: { kind: "phone", image: media.webShopLogin },
      included: {
        title: "Od ideje do objave u prodavnici.",
        items: [
          { title: "UX i dizajn ekrana", description: "Prototip koji probate na telefonu pre početka programiranja." },
          { title: "iOS i Android", description: "Jedna aplikacija za obe platforme, sa izvornim ponašanjem." },
          { title: "Admin panel", description: "Sadržaj, korisnike i porudžbine vodite iz pregledača." },
          { title: "Push notifikacije", description: "Obaveštenja o akcijama, terminima i novostima." },
          { title: "Objava u prodavnicama", description: "Pripremamo i predajemo aplikaciju na App Store i Google Play." },
          { title: "Podrška posle objave", description: "Ostajemo uz vas i posle objave, uz ažuriranja za nove verzije iOS-a i Android-a." },
        ],
      },
      about: {
        title: "Kada vam aplikacija zaista treba.",
        paragraphs: [
          "Aplikacija ima smisla kada je ljudi koriste često: za zakazivanje, poručivanje, skupljanje poena ili posao na terenu. Ako vas klijent traži jednom godišnje, dobar sajt je obično bolji i jeftiniji izbor, i to ćemo vam reći na prvom razgovoru.",
          "Zato izrada mobilne aplikacije počinje od jedne radnje koju korisnik treba da završi bez razmišljanja. Prvo pravimo prototip koji probate na svom telefonu, pa tek onda programiramo.",
          "Pametno je krenuti od manje verzije: osnovna funkcija, prvi korisnici, pa dorada prema onome što stvarno koriste. Tako ne plaćate funkcije koje niko ne otvara.",
        ],
      },
      examplesTitle: "Aplikacije koje smo napravili.",
      packages: {
        title: "Cena zavisi od obima. Okvir znate unapred.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "MVP",
            audience: "Za proveru ideje sa prvim korisnicima.",
            price: fromPrice("mobilne-aplikacije"),
            items: ["Dizajn ekrana", "Osnovna funkcija aplikacije", "Objava u prodavnicama"],
          },
          {
            name: "Standard",
            audience: "Za rezervacije, loyalty i porudžbine.",
            highlighted: true,
            items: ["Korisnički nalozi", "Admin panel", "Push notifikacije", "Analitika korišćenja"],
          },
          {
            name: "Po meri",
            audience: "Za složene i interne sisteme.",
            items: ["Integracije sa postojećim sistemima", "Offline rad", "Napredne uloge i dozvole"],
          },
        ],
      },
      process: { title: "Četiri koraka. Bez iznenađenja.", steps: defaultProcess },
      faqTitle: "Pitanja o mobilnim aplikacijama.",
      faq: [
        {
          question: "Koliko košta izrada mobilne aplikacije?",
          answer:
            `Izrada mobilne aplikacije kod nas počinje ${fromPrice("mobilne-aplikacije")}. Na cenu najviše utiču broj ekrana, korisnički nalozi, plaćanje u aplikaciji, admin panel i povezivanje sa sistemima koje već koristite. Posle besplatnih konsultacija dobijate pisanu ponudu sa fiksnom cenom.`,
        },
        {
          question: "Koliko traje izrada aplikacije?",
          answer:
            "Zavisi od broja ekrana i funkcija. U plan ulazi i pregled koji Apple i Google rade pre objave. Tačan rok dobijate u pisanoj ponudi.",
        },
        {
          question: "Da li mi treba aplikacija ili je dovoljan sajt?",
          answer:
            "Ako korisnik dolazi retko i traži informacije, dovoljan je sajt. Aplikacija se isplati kada je koristi redovno, kada su važna obaveštenja na telefonu ili kada mora da radi i bez interneta.",
          link: { href: "/usluge/izrada-sajtova", label: "Pogledajte izradu sajtova" },
        },
        {
          question: "Čiji su nalozi u App Store-u i Google Play-u?",
          answer:
            "Preporučujemo da nalozi budu na ime vaše firme, da aplikacija ostane pod vašom kontrolom. Apple naplaćuje nalog godišnje, a Google jednokratno.",
        },
        {
          question: "Da li aplikacija radi i na iOS-u i na Android-u?",
          answer: "Da. Pravimo jednu aplikaciju koja radi na obe platforme.",
        },
        {
          question: "Šta je sa aplikacijom posle objave?",
          answer: "Ostajemo uz vas i posle objave: pratimo kako aplikacija radi i pomažemo kada zatreba.",
        },
      ],
      cta: defaultCta,
    },
  },
  {
    slug: "veb-aplikacije",
    name: "Veb aplikacije",
    shortName: "Veb aplikacije",
    group: "digital",
    icon: "webapp",
    summary: "Custom softver, dashboardi i SaaS",
    cardText:
      "Custom softver, dashboardi i SaaS. Zamenite Excel tabele alatom napravljenim baš za vaš posao.",
    seo: {
      title: "Izrada web aplikacija i softvera po meri",
      description:
        "Izrada web aplikacija i softvera po meri za firme iz Beograda i cele Srbije: interni alati, izveštaji i SaaS umesto Excel tabela i ručnog rada.",
    },
    page: {
      title: "Izrada web aplikacija po meri, za vaš način rada.",
      intro:
        "Poslovni softver, interni alati i SaaS proizvodi za firme iz Beograda i cele Srbije. Zamenite Excel tabele i ručni rad aplikacijom koja radi u pregledaču, na svakom uređaju.",
      heroMedia: { kind: "browser", image: media.webShopLogin, fit: "cover" },
      included: {
        title: "Alat koji vaš tim koristi svaki dan.",
        items: [
          { title: "Analiza procesa", description: "Mapiramo kako radite danas i gde gubite vreme." },
          { title: "Korisničke uloge", description: "Svako vidi i menja samo ono što mu je potrebno." },
          { title: "Izveštaji i dashboardi", description: "Ključni brojevi na jednom ekranu, uz izvoz u Excel i PDF." },
          { title: "Integracije", description: "Povezivanje sa knjigovodstvom, e-mailom i drugim alatima." },
          { title: "Bezbednost", description: "Šifrovane veze, rezervne kopije i evidencija promena." },
          { title: "Podrška posle objave", description: "Ostajemo uz vas i posle objave, da aplikacija nastavi da radi kako treba." },
        ],
      },
      about: {
        title: "Kada tabela više nije dovoljna.",
        paragraphs: [
          "Excel je odličan dok jedna osoba vodi jednu evidenciju. Problem nastaje kada istu tabelu menja više ljudi, kada postoje tri verzije istog fajla ili kada izveštaj svakog meseca neko sastavlja ručno.",
          "Veb aplikacija po meri tada sve podatke drži na jednom mestu. Svako vidi svoj deo posla, izmene su odmah vidljive celom timu, a izveštaj nastaje sam. Otvara se u pregledaču, pa nema instalacije na svakom računaru.",
          "Pre izrade prolazimo kroz vaš proces korak po korak. Ako posao već dobro rešava neki gotov program, reći ćemo vam. Aplikacija po meri se isplati kada se vi prilagođavate programu, a ne on vama.",
        ],
      },
      examplesTitle: "Aplikacije koje rade za naše klijente.",
      packages: {
        title: "Počinjemo malim korakom, rastemo sa vama.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Interni alat",
            audience: "Za jedan proces koji danas radite ručno.",
            price: fromPrice("veb-aplikacije"),
            items: ["Analiza procesa", "Korisničke uloge", "Izvoz podataka"],
          },
          {
            name: "Poslovna aplikacija",
            audience: "Za više timova i povezane procese.",
            highlighted: true,
            items: ["Dashboard i izveštaji", "Integracije sa postojećim alatima", "Napredne dozvole", "Obuka za tim"],
          },
          {
            name: "SaaS",
            audience: "Za softver koji prodajete drugim firmama.",
            items: ["Pretplate i naplata", "Više klijenata u jednom sistemu", "Skaliranje infrastrukture"],
          },
        ],
      },
      process: { title: "Četiri koraka. Bez iznenađenja.", steps: defaultProcess },
      faqTitle: "Pitanja o veb aplikacijama.",
      faq: [
        {
          question: "Koliko košta izrada veb aplikacije?",
          answer:
            `Izrada veb aplikacije kod nas počinje ${fromPrice("veb-aplikacije")}. Na cenu najviše utiču broj procesa koje aplikacija pokriva, korisničke uloge, izveštaji i povezivanje sa drugim programima. Posle besplatnih konsultacija dobijate pisanu ponudu sa fiksnom cenom.`,
        },
        {
          question: "Koliko traje izrada?",
          answer:
            "Zavisi od obima. Najbrže se stiže do rezultata kada prvo rešimo jedan proces, pa ga proširujemo. Tačan rok dobijate u pisanoj ponudi, a napredak vidite svake nedelje.",
        },
        {
          question: "Koja je razlika između sajta i veb aplikacije?",
          answer: "Sajt predstavlja firmu posetiocima. Veb aplikacija je alat za rad — korisnici se prijavljuju, unose i obrađuju podatke.",
        },
        {
          question: "Da li možemo da prenesemo podatke iz Excel-a?",
          answer:
            "U većini slučajeva da. Pre ponude pogledamo vaše tabele, jer od toga koliko su uredne zavisi koliko posla traži prenos.",
        },
        {
          question: "Možemo li da krenemo sa manjom verzijom?",
          answer: "Da, i to preporučujemo. Prvo rešavamo najveći problem, pa dodajemo funkcije prema stvarnom korišćenju.",
        },
      ],
      cta: defaultCta,
    },
  },
  {
    slug: "snimanje-dronom",
    name: "Snimanje dronom",
    shortName: "Snimanje dronom",
    group: "video",
    icon: "drone",
    summary: "Nekretnine, svadbe, gradilišta, emisije, priroda",
    cardText:
      "Nekretnine, svadbe, gradilišta, emisije i priroda — sa pilotima licenciranim kod DCV.",
    seo: {
      title: "Snimanje dronom u Beogradu, cena od 100 €",
      description:
        "Snimanje dronom u Beogradu i širom Srbije, cena od 100 €: nekretnine, svadbe, gradilišta, emisije i turizam. Video, fotografije i montaža.",
    },
    page: {
      title: "Snimanje dronom u Beogradu i celoj Srbiji.",
      intro:
        "Za agente za nekretnine, investitore, mladence, produkcije, hotele i organizatore događaja. Piloti licencirani kod DCV i gotov materijal spreman za objavu.",
      heroMedia: { kind: "video" },
      heroOverlay: { left: "REC 00:00:14", right: "ALT 85 M" },
      included: {
        title: "Vi birate lokaciju. Sve ostalo je na nama.",
        items: [
          droneIncluded.pilot,
          { title: "Video i fotografije", description: "Snimci i fotografije iz vazduha, obrađeni i spremni za objavu." },
          droneIncluded.edit,
          droneIncluded.social,
          droneIncluded.delivery,
        ],
      },
      about: {
        title: "Od čega zavisi cena snimanja dronom.",
        paragraphs: [
          `Snimanje dronom kod nas počinje ${fromPrice("snimanje-dronom")}. Na cenu najviše utiču lokacija i obim. Jedna zgrada u Beogradu i tura po više mesta u Srbiji nisu isti posao, pa cenu računamo prema broju lokacija, putu i trajanju snimanja.`,
          "Drugi deo je ono što dobijate na kraju: samo obrađene fotografije ili i montiran video sa muzikom i verzijama za društvene mreže. Recite nam gde ćete materijal objaviti, da ne plaćate ono što vam ne treba.",
          "Treći deo su pravila leta. Za svaku lokaciju unapred proveravamo zonu, a cenu dobijate u pisanoj ponudi pre nego što se odlučite.",
        ],
      },
      childrenTitle: "Šta snimamo.",
      showProductions: true,
      examplesTitle: "Četiri oblasti, isti standard.",
      examples: [
        {
          title: "Beograd na vodi i Kula Beograd",
          tag: "Grad · Nekretnine",
          image: media.belgradeSava,
          video: { sources: belgradeVideo.sources, duration: "0:15" },
        },
        { title: "Kula Beograd i obala Save", tag: "Nekretnine", image: media.belgradeTower },
        { title: "Mostovi na Savi i Beogradski sajam", tag: "Grad · Infrastruktura", image: media.belgradeBridges },
        {
          title: "Kameno utvrđenje",
          tag: "Turizam · Kulturna baština",
          image: media.droneOverview,
          video: { sources: droneVideo.sources, duration: "0:15" },
        },
      ],
      packages: {
        title: "Izaberite paket koji vam odgovara.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Foto",
            audience: "Za oglase nekretnina i sajtove hotela.",
            price: fromPrice("snimanje-dronom"),
            items: ["Snimanje na lokaciji", "Obrađene fotografije", "Isporuka preko linka"],
          },
          {
            name: "Video",
            audience: "Za prodaju nekretnina, promociju objekta i mreže.",
            highlighted: true,
            items: ["Snimanje na lokaciji", "Montiran video", "Verzija 9:16 za Reels i TikTok", "Obrađene fotografije"],
          },
          {
            name: "Kampanja",
            audience: "Za događaje, turizam i poslovne komplekse.",
            items: ["Snimanje na više lokacija", "Promo spot i kratki videi", "Snimatelj sa zemlje"],
          },
        ],
      },
      process: { title: "Od poziva do gotovog snimka.", steps: droneProcess },
      faqTitle: "Pitanja o snimanju dronom.",
      faq: [
        droneFaq.weather,
        {
          question: "Koliko košta snimanje dronom?",
          answer:
            `Snimanje dronom kod nas počinje ${fromPrice("snimanje-dronom")}. Na cenu najviše utiču lokacija, broj objekata ili mesta, trajanje snimanja i to da li vam trebaju samo fotografije ili i montiran video. Pošaljite lokaciju i datum, a pisanu ponudu dobijate u roku od 24 sata.`,
        },
        {
          question: "Koliko dugo traje snimanje?",
          answer: "Zavisi od lokacije i obima. Plan kadrova dogovaramo unapred.",
        },
        {
          // Izvor: https://www.mod.gov.rs/multimedia/dodaci/postupak_za_snimanje_iz_vazduha_lat_1725354788.pdf
          question: "Da li je potrebna dozvola za snimanje dronom?",
          answer:
            "Da. Naš pilot ima dozvolu Direktorata civilnog vazduhoplovstva za upravljanje dronom. Za snimanje iz vazduha potrebno je i odobrenje Ministarstva odbrane, a zahtev se podnosi 30 dana pre snimanja. Za pojedine lokacije i letove potrebno je i odobrenje Direktorata. Zato nam se javite što ranije. Pre dogovora o terminu proveravamo šta važi za vašu lokaciju.",
        },
        {
          question: "Snimate li i van Beograda?",
          answer: "Da, dolazimo na lokacije širom Srbije. Sve troškove vidite unapred, u pisanoj ponudi.",
        },
        droneFaq.format,
      ],
      cta: droneCta,
    },
  },
];

/*
 * Podstranice usluga: jedna stranica za jednu vrstu posla, sa svojim tekstom,
 * primerima i paketima. Ne ulaze u meni, početnu ni formu; povezane su sa
 * nadređenom uslugom (sekcija page.childrenTitle), međusobno i iz footera.
 *
 * PRIVREMENO: tvrdnje označene sa „PRIVREMENO” potvrditi pre objave.
 */
export const specialties: Service[] = [
  {
    slug: "izrada-web-shopa",
    parent: "izrada-sajtova",
    name: "Izrada web shopa",
    shortName: "Web shop",
    group: "digital",
    icon: "web",
    summary: "Internet prodavnice za firme iz Srbije",
    cardText:
      "Internet prodavnica sa katalogom, korpom i plaćanjem karticom ili pouzećem. Proizvode i cene menjate sami.",
    seo: {
      title: "Izrada web shopa i internet prodavnice",
      description:
        "Izrada web shopa za firme iz Beograda i cele Srbije: katalog, korpa, plaćanje karticom ili pouzećem. Cena od 600 €, fiksna pre početka.",
    },
    page: {
      title: "Izrada web shopa u kome se lako kupuje i koji sami vodite.",
      intro:
        "Internet prodavnice za mala i srednja preduzeća iz Beograda i cele Srbije. Kupac brzo nalazi proizvod i poručuje sa telefona, a vi proizvode, slike i cene menjate bez programera.",
      heroMedia: { kind: "browser", image: media.webShopHome, fit: "natural" },
      included: {
        title: "Sve što treba od proizvoda do porudžbine.",
        items: [
          { title: "Katalog i korpa", description: "Kategorije, stranice proizvoda i korpa, prilagođeni telefonu." },
          { title: "Kartica ili pouzeće", description: "Kupac na kraju kupovine bira kako želi da plati." },
          { title: "Pregled porudžbina", description: "Sve porudžbine vidite na jednom mestu." },
          { title: "Sami menjate ponudu", description: "Proizvode, slike i cene menjate kroz pregledan panel." },
          { title: "Tehnička SEO osnova", description: "Naslovi, opisi, sitemap i brzina pripremljeni za pretraživače." },
          { title: "Obuka i podrška", description: "Obučavamo vaš tim i ostajemo uz vas i posle objave." },
        ],
      },
      about: {
        title: "Zašto kupci odustanu, i kako to sprečavamo.",
        paragraphs: [
          "Kupac najčešće odustane kada ne može da nađe proizvod, kada tek na kraju vidi cenu dostave ili kada poručivanje traži previše podataka. Zato je u dobrom web shopu put od proizvoda do porudžbine kratak, a cena i uslovi isporuke vidljivi pre poslednjeg koraka.",
          "Većina odluka se donosi na stranici proizvoda. Tu treba da budu jasne fotografije, cena, dostupne veličine ili varijante, rok isporuke i pravila za zamenu i povraćaj. Te informacije umanjuju i broj pitanja koja vam stižu telefonom.",
          "Internet prodavnica je i posao iza ekrana: ko pakuje, ko odgovara kupcima, kako se prate zalihe. O tome razgovaramo pre izrade, da shop prati način na koji već radite.",
        ],
      },
      examplesTitle: "Web shop koji smo napravili.",
      examples: [
        {
          title: "Web shop modne kolekcije",
          tag: "Web shop",
          image: media.webShopHome,
          screenshot: true,
          url: liveSites.webShopHome,
        },
        {
          title: "Prijava kupaca",
          tag: "Web shop",
          image: media.webShopLogin,
          screenshot: true,
          url: liveSites.webShopLogin,
        },
      ],
      packages: {
        title: "Web shop prema vašoj ponudi.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Web shop",
            audience: "Za prodaju proizvoda preko interneta.",
            price: fromPrice("izrada-web-shopa"),
            highlighted: true,
            items: ["Katalog proizvoda i korpa", "Plaćanje karticom ili pouzećem", "Pregled porudžbina", "Obuka za vaš tim"],
          },
          {
            name: "Web shop po meri",
            audience: "Za složeniju ponudu i posebne funkcije.",
            items: ["Analiza potreba", "Integracije sa vašim sistemima", "Višejezični sadržaj", "Podrška posle objave"],
          },
        ],
      },
      process: { title: "Četiri koraka do prve porudžbine.", steps: defaultProcess },
      faqTitle: "Pitanja o izradi web shopa.",
      faq: [
        {
          question: "Koliko košta izrada web shopa?",
          answer:
            `Izrada web shopa kod nas počinje ${fromPrice("izrada-web-shopa")}. Na cenu najviše utiču broj i vrsta proizvoda (npr. veličine i boje), način plaćanja i dostave i povezivanje sa programima koje već koristite. Posle besplatnih konsultacija dobijate pisanu ponudu sa fiksnom cenom, koja se ne menja tokom rada.`,
          link: { href: priceHref, label: "Pogledajte početne cene" },
        },
        {
          question: "Koliko traje izrada web shopa?",
          answer:
            "Zavisi od broja proizvoda i funkcija, a često i od toga kada su spremne fotografije, opisi i ugovor za plaćanje karticom. Tačan rok dobijate u pisanoj ponudi.",
        },
        {
          question: "Šta treba da pripremim?",
          answer:
            "Spisak proizvoda sa cenama, fotografije, kratke opise i uslove isporuke, zamene i povraćaja. Ako nemate sve, možemo da krenemo sa delom ponude, a ostalo dodajete kasnije.",
        },
        {
          question: "Kako se uvodi plaćanje karticom?",
          answer:
            "Potreban vam je ugovor sa bankom ili pružaocem platnih usluga, a mi shop povezujemo sa njihovim sistemom. Dok se to završi, možete da prodajete uz plaćanje pouzećem.",
        },
        {
          question: "Mogu li sam da dodajem proizvode i menjam cene?",
          answer: "Da. Na kraju obučimo vas i vaš tim da sami dodajete proizvode, slike i cene.",
        },
        {
          question: "Može li shop da se poveže sa programom koji već koristim?",
          answer:
            "Zavisi od toga da li taj program podržava povezivanje. To proveravamo pre ponude, da unapred znate šta je moguće i koliko košta.",
        },
        {
          question: "Šta je bolje: Shopify ili web shop po meri?",
          answer:
            "Gotova platforma je dobra za brz početak i jednostavnu ponudu, ali plaćate pretplatu i prilagođavate se njenim pravilima. Online prodavnica po meri ima smisla kada imate posebne cene, varijante ili povezivanje sa svojim programima. Ako vam je gotova platforma dovoljna, reći ćemo vam.",
        },
      ],
      cta: {
        title: "Recite nam šta prodajete. Ponudu dobijate za 24 sata.",
        text: "Upitnik traje oko 3 minuta. Bez obaveze i bez tehničkog žargona.",
      },
    },
  },
  {
    slug: "redizajn-sajta",
    parent: "izrada-sajtova",
    name: "Redizajn sajta",
    shortName: "Redizajn sajta",
    group: "digital",
    icon: "web",
    summary: "Novi izgled za postojeći sajt",
    cardText: "Novi izgled za sajt koji već imate, uz čuvanje sadržaja i adresa stranica.",
    seo: {
      title: "Redizajn sajta za firme u Beogradu i Srbiji",
      description:
        "Redizajn sajta za firme iz Beograda i cele Srbije: novi izgled, prilagođen telefonu, uz čuvanje sadržaja i adresa stranica. Fiksna cena pre početka.",
    },
    page: {
      title: "Redizajn sajta, bez gubitka onoga što već radi.",
      intro:
        "Za firme čiji je sajt zastareo, spor ili nezgodan na telefonu. Zadržavamo sadržaj koji vredi, a ostalo pravimo iznova.",
      heroMedia: { kind: "browser", image: media.webShopHome, fit: "natural" },
      included: {
        title: "Šta dobijate redizajnom.",
        items: [
          { title: "Pregled postojećeg sajta", description: "Gledamo koje stranice posetioci koriste i šta ih zaustavlja." },
          { title: "Novi dizajn", description: "Izgled usklađen sa vašim brendom, bez generičkih šablona." },
          { title: "Prilagođen telefonu", description: "Sajt se lako koristi na telefonu, tabletu i računaru." },
          { title: "Prenos sadržaja", description: "Preuzimamo tekstove i slike koje želite da zadržite." },
          { title: "Sačuvane adrese", description: "Stare adrese stranica čuvamo ili preusmeravamo na nove." },
          { title: "Jednostavno uređivanje", description: "Posle obuke sami menjate tekstove, slike i cene." },
        ],
      },
      about: {
        title: "Kada je vreme za redizajn.",
        paragraphs: [
          "Redizajn ima smisla kada se sajt teško koristi na telefonu, sporo otvara ili više ne opisuje ono čime se bavite. Čest razlog je i to što za svaku izmenu morate da zovete programera.",
          "Najveći rizik su izgubljene adrese. Ako stara stranica nestane, posetilac i Google dolaze na grešku. Zato pre početka popisujemo postojeće stranice i za svaku određujemo gde vodi na novom sajtu.",
          "Ponekad je dovoljna manja izmena. Ako vam ne treba ceo redizajn, reći ćemo vam to na prvom razgovoru.",
        ],
      },
      // Web shop nije redizajn, pa naslov to jasno kaže; zameniti pravim redizajnom kada ga bude
      examplesTitle: "Web shop koji smo napravili.",
      examples: [
        {
          title: "Web shop modne kolekcije",
          tag: "Web shop",
          image: media.webShopHome,
          screenshot: true,
          url: liveSites.webShopHome,
        },
        {
          title: "Prijava kupaca",
          tag: "Web shop",
          image: media.webShopLogin,
          screenshot: true,
          url: liveSites.webShopLogin,
        },
      ],
      packages: {
        title: "Od osvežavanja do potpuno novog sajta.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Novi izgled",
            audience: "Za sajt čiji je sadržaj i dalje dobar.",
            items: ["Novi dizajn", "Prilagođen telefonu", "Prenos sadržaja", "Preusmerenje starih adresa"],
          },
          {
            name: "Novi izgled i sadržaj",
            audience: "Za firme koje su promenile ponudu.",
            items: ["Sve iz prvog paketa", "Nova struktura stranica", "Dorada tekstova", "Obuka za uređivanje"],
          },
        ],
      },
      process: { title: "Četiri koraka. Bez iznenađenja.", steps: defaultProcess },
      faqTitle: "Pitanja o redizajnu sajta.",
      faq: [
        {
          question: "Koliko košta redizajn sajta?",
          answer:
            "Zavisi od broja stranica, posebnih funkcija i toga koliko sadržaja prenosimo. Pošaljite nam adresu sajta, a pisanu ponudu sa fiksnom cenom dobijate posle besplatnih konsultacija.",
        },
        {
          question: "Da li ću izgubiti pozicije na Google-u?",
          answer:
            "Posle većih izmena pozicije mogu privremeno da se pomere i to niko ne može da isključi. Rizik smanjujemo tako što čuvamo dobar sadržaj i preusmeravamo stare adrese na nove.",
        },
        {
          question: "Da li stari sajt radi tokom izrade?",
          answer: "Da. Novi sajt pravimo odvojeno, a stari ostaje na internetu do objave novog.",
        },
        {
          question: "Da li možete da redizajnirate WordPress sajt?",
          answer:
            "Da. Preuzimamo sadržaj, a novi sajt programiramo od početka, bez WordPress-a. Tekstove, slike i cene i dalje menjate sami.",
        },
        {
          question: "Da li zadržavam isti domen?",
          answer: "Da. Domen ostaje isti i treba da bude registrovan na vašu firmu.",
        },
      ],
      cta: defaultCta,
    },
  },
  {
    slug: "snimanje-nekretnina-dronom",
    parent: "snimanje-dronom",
    name: "Snimanje nekretnina dronom",
    shortName: "Nekretnine",
    group: "video",
    icon: "drone",
    summary: "Stambeni objekti i poslovni kompleksi",
    cardText: "Video i fotografije iz vazduha za prodaju i zakup stanova, kuća i poslovnih kompleksa.",
    seo: {
      title: "Snimanje nekretnina dronom u Beogradu",
      description:
        "Snimanje nekretnina dronom u Beogradu i Srbiji: stambeni objekti i poslovni kompleksi iz vazduha, video i fotografije spremne za oglase.",
    },
    page: {
      title: "Snimanje nekretnina dronom koje pokazuje objekat i sve oko njega.",
      intro:
        "Za investitore, agencije za nekretnine i upravnike poslovnih kompleksa. Iz vazduha se vidi ono što fotografija sa ulice ne može: položaj, okolina i razmera objekta.",
      heroMedia: { kind: "photo", image: media.belgradeTower },
      included: {
        title: "Od stana u zgradi do celog kompleksa.",
        items: [
          { title: "Stambeni objekti", description: "Zgrade, kuće i placevi, zajedno sa okolinom i prilazom." },
          { title: "Poslovni kompleksi", description: "Poslovne zgrade, hale i kompleksi u punoj razmeri." },
          { title: "Fotografije za oglase", description: "Obrađene fotografije u JPG i RAW formatu, spremne za portale." },
          droneIncluded.edit,
          droneIncluded.social,
          droneIncluded.pilot,
        ],
      },
      about: {
        title: "Zašto snimak iz vazduha pomaže prodaji.",
        paragraphs: [
          "Kupac stana ili zakupac poslovnog prostora ne gleda samo kvadrate. Pita se koliko su daleko reka, park ili autoput, šta je u susedstvu i kako se do objekta stiže. Snimak iz drona odgovara na ta pitanja u nekoliko sekundi, pre prvog obilaska.",
          "Kod stambenih objekata zgradu pokazujemo u odnosu na okolinu: zelene površine, prilaz, obalu ili pogled koji se vidi sa viših spratova. Kod poslovnih kompleksa naglasak je na razmeri, pristupnim putevima, parkingu i vezi sa ostatkom grada.",
          "Isti materijal koristite na više mesta: u oglasima na portalima za nekretnine, na sajtu projekta, u prezentacijama za investitore i na društvenim mrežama, za koje dobijate i verzije u formatu 9:16.",
        ],
      },
      examplesTitle: "Stambeni tornjevi i obala Save iz vazduha.",
      examples: [
        {
          title: "Beograd na vodi i Kula Beograd",
          tag: "Stambeni kompleks · Video",
          image: media.belgradeSava,
          video: { sources: belgradeVideo.sources, duration: "0:15" },
        },
        { title: "Kula Beograd i obala Save", tag: "Stambeni objekti", image: media.belgradeTower },
      ],
      packages: {
        title: "Paket prema vrsti nekretnine.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Foto",
            audience: "Za oglase stanova, kuća i placeva.",
            items: ["Snimanje na lokaciji", "Obrađene fotografije (JPG i RAW)", "Isporuka preko linka"],
          },
          {
            name: "Video",
            audience: "Za prodaju stambenih projekata i zakup prostora.",
            highlighted: true,
            items: ["Snimanje na lokaciji", "Montiran video sa muzikom", "Verzija 9:16 za Reels i TikTok", "Obrađene fotografije"],
          },
          {
            name: "Kompleks",
            audience: "Za investitore i velike poslovne komplekse.",
            items: ["Snimanje celog kompleksa iz više uglova", "Promo video i kratki videi", "Snimatelj sa zemlje", "Obrađene fotografije"],
          },
        ],
      },
      process: { title: "Od adrese do gotovog snimka.", steps: droneProcess },
      faqTitle: "Pitanja o snimanju nekretnina.",
      faq: [
        {
          question: "Koliko košta snimanje nekretnine dronom?",
          answer: `Snimanje dronom kod nas počinje ${fromPrice("snimanje-dronom")}. Kod nekretnina na cenu najviše utiču lokacija, veličina objekta i to da li vam trebaju samo fotografije ili i montiran video. Pisanu ponudu dobijate u roku od 24 sata.`,
        },
        {
          question: "Da li moram da budem prisutan tokom snimanja?",
          answer: "Ne morate. Pošaljite adresu i recite šta želite da istaknemo, a mi se javljamo sa terminom.",
        },
        {
          // PRIVREMENO: potvrditi da se klijentu javlja pre termina kada lokacija traži posebno odobrenje
          question: "Da li smete da letite iznad grada?",
          answer:
            "Za svaku lokaciju unapred proveravamo zonu leta i pravila koja za nju važe. Pilot je licenciran i registrovan kod DCV. Ako lokacija traži posebno odobrenje, javljamo vam pre dogovora o terminu.",
        },
        {
          question: "Kada je najbolje snimati?",
          answer:
            "Zavisi od položaja objekta. Najčešće biramo jutro ili kasno popodne, kada je svetlo meko, a senke ne skrivaju fasadu. Doba dana dogovaramo u planu kadrova.",
        },
        {
          question: "Mogu li snimke da koristim na portalima za nekretnine?",
          answer: "Da. Fotografije i video dobijate spremne za objavu na portalima, sajtu i društvenim mrežama.",
        },
        droneFaq.weather,
        droneFaq.format,
      ],
      cta: {
        title: "Pošaljite adresu objekta — javljamo se sa terminom i cenom.",
        text: "Odgovor stiže u roku od 24 sata.",
      },
    },
  },
  {
    slug: "snimanje-dronom-za-tv-emisije",
    parent: "snimanje-dronom",
    name: "Snimanje dronom za TV emisije",
    shortName: "TV emisije i produkcije",
    group: "video",
    icon: "drone",
    summary: "Emisije, serije i produkcije",
    cardText: "Kadrovi iz vazduha za emisije i produkcije, od ekipe sa iskustvom na setu.",
    seo: {
      title: "Snimanje dronom za TV emisije i produkcije",
      description:
        "Dron snimatelj za TV emisije i produkcije: iskustvo na emisiji „Lepi Brka” i produkciji „Žigosani u reketu”, licencirani pilot, 15+ godina snimanja.",
    },
    page: {
      title: "Snimanje dronom za TV emisije i produkcije, sa iskustvom na setu.",
      intro:
        "Radimo kao deo vaše ekipe: pratimo plan snimanja, režisera i ritam seta. Iza nas je više od 15 godina snimanja dronom i rad na domaćim emisijama i produkcijama.",
      heroMedia: { kind: "video" },
      heroOverlay: { left: "REC 00:00:14", right: "ALT 85 M" },
      included: {
        title: "Dron koji se uklapa u vašu ekipu.",
        items: [
          { title: "Iskustvo na setu", description: "Rad sa režiserom, snimateljima i producentom po planu snimanja." },
          droneIncluded.pilot,
          { title: "Provera lokacija", description: "Zone leta i prognozu proveravamo za svaku lokaciju unapred." },
          { title: "Snimanje širom Srbije", description: "Dolazimo na lokacije van Beograda, za jedan dan ili celu turu." },
          // PRIVREMENO: potvrditi da se predaje i sirov materijal
          { title: "Sirov ili obrađen materijal", description: "Sirov materijal za vašu montažu ili kadrovi sa color grading-om." },
          droneIncluded.delivery,
        ],
      },
      about: {
        title: "Kako radimo na emisiji ili produkciji.",
        paragraphs: [
          "Snimanje za emisiju nije isto što i snimanje za oglas. Kadar mora da se uklopi u montažu, ritam epizode i ostatak materijala, a vreme na setu je ograničeno i skupo.",
          "Zato pre snimanja prolazimo kroz plan sa režiserom ili producentom, proveravamo zone leta za sve lokacije i pratimo prognozu. Na setu se prilagođavamo ekipi i pazimo da dron ne ometa ostatak snimanja.",
          "Za emisiju „Lepi Brka” snimali smo kadrove iz vazduha tokom obilaska mesta širom Srbije, uz profesionalnu ekipu snimatelja. Na produkciji „Žigosani u reketu” radili smo na setu, u saradnji sa ekipom produkcije.",
        ],
      },
      showProductions: true,
      // Kadrovi iz emisija i produkcija se ne objavljuju; ovo su naši snimci
      examplesTitle: "Kvalitet kadra koji isporučujemo.",
      examples: [
        {
          title: "Beograd na vodi i Kula Beograd",
          tag: "Naš snimak · Video",
          image: media.belgradeSava,
          video: { sources: belgradeVideo.sources, duration: "0:15" },
        },
        { title: "Mostovi na Savi i Beogradski sajam", tag: "Naš snimak · Foto", image: media.belgradeBridges },
      ],
      packages: {
        title: "Angažman prema obimu snimanja.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Dan snimanja",
            audience: "Za snimanje na jednoj ili više lokacija u jednom danu.",
            items: ["Pilot i dron na setu", "Plan kadrova sa režiserom", "Provera zona leta", "Predaja materijala preko linka"],
          },
          {
            name: "Tura",
            audience: "Za emisije koje obilaze više mesta.",
            highlighted: true,
            items: ["Snimanje na više lokacija", "Usklađivanje sa planom ekipe", "Provera zona leta za svaku lokaciju", "Materijal spreman za montažu"],
          },
          {
            name: "Produkcija",
            audience: "Za serije, filmove i duže projekte.",
            items: ["Pregled lokacija i kadrova", "Više snimajućih dana", "Snimatelj sa zemlje", "Predaja materijala po dogovoru"],
          },
        ],
      },
      process: {
        title: "Od plana snimanja do predaje materijala.",
        steps: [
          { title: "Brifing", description: "Prolazimo kroz plan snimanja, lokacije i kadrove koji vam trebaju." },
          { title: "Provera lokacija", description: "Proveravamo zone leta i pravila za svaku lokaciju i pratimo prognozu." },
          { title: "Snimanje na setu", description: "Radimo po planu ekipe i prilagođavamo se režiseru na licu mesta." },
          { title: "Predaja materijala", description: "Materijal šaljemo preko linka, u dogovorenom formatu." },
        ],
      },
      faqTitle: "Pitanja o snimanju za emisije.",
      faq: [
        {
          // PRIVREMENO: potvrditi da se radi i samostalno, bez ekipe naručioca
          question: "Radite li sa našom ekipom ili samostalno?",
          answer: "Oba. Možemo da budemo deo vaše ekipe na setu ili da samostalno snimimo kadrove iz vazduha po vašem planu.",
        },
        {
          question: "Snimate li van Beograda?",
          answer: "Da. Za emisiju „Lepi Brka” snimali smo na lokacijama širom Srbije.",
        },
        {
          question: "Šta ako vreme pokvari plan snimanja?",
          answer:
            "Prognozu pratimo unapred i na vreme javljamo ako uslovi nisu bezbedni za let, da plan snimanja može da se prilagodi.",
        },
        {
          // PRIVREMENO: potvrditi formate koji se predaju produkciji
          question: "U kom formatu predajete materijal?",
          answer: "Format i rezoluciju dogovaramo sa vašom postprodukcijom pre snimanja. Materijal šaljemo preko linka za preuzimanje.",
        },
      ],
      cta: {
        title: "Pošaljite plan snimanja — javljamo se sa terminom i cenom.",
        text: "Odgovor stiže u roku od 24 sata.",
      },
    },
  },
  {
    slug: "snimanje-prirode-dronom",
    parent: "snimanje-dronom",
    name: "Snimanje prirode dronom",
    shortName: "Priroda i lokaliteti",
    group: "video",
    icon: "drone",
    summary: "Predeli, lokaliteti i turizam",
    cardText: "Planine, reke, šume i kulturna baština iz vazduha, za promociju mesta koje vredi posetiti.",
    seo: {
      title: "Snimanje prirode i lokaliteta dronom",
      description:
        "Snimanje prirode dronom: planine, reke, šume i arheološki lokaliteti iz vazduha, za turističke organizacije, opštine, hotele i promotivne kampanje.",
    },
    page: {
      title: "Snimanje prirode dronom, za mesta koja vredi posetiti.",
      intro:
        "Za turističke organizacije, opštine, hotele i organizatore putovanja. Planine, reke, šume i kulturna baština snimljeni tako da gledalac poželi da dođe.",
      heroMedia: { kind: "video" },
      heroOverlay: { left: "REC 00:00:14", right: "ALT 85 M" },
      included: {
        title: "Predeo u najboljem svetlu.",
        items: [
          { title: "Plan svetla", description: "Biramo doba dana i vremenske uslove u kojima predeo najbolje izgleda." },
          { title: "Video i fotografije", description: "Snimci i fotografije iz vazduha, obrađeni i spremni za objavu." },
          droneIncluded.edit,
          droneIncluded.social,
          droneIncluded.pilot,
          droneIncluded.delivery,
        ],
      },
      about: {
        title: "Mesto se najbolje predstavlja odozgo.",
        paragraphs: [
          "Predeo koji se sa zemlje vidi u delovima iz vazduha postaje celina: vidi se kako reka prolazi kroz dolinu, gde se šuma spaja sa brdima i kako je lokalitet smešten u prostoru.",
          "Kod kulturne baštine i arheoloških lokaliteta snimak iz drona pokazuje raspored zidina i ostataka koji se sa tla ne može sagledati. Kod prirodnih predela biramo svetlo i doba dana u kojima mesto izgleda najbolje.",
          "Materijal je namenjen promociji: turističkim spotovima, sajtovima, prezentacijama i društvenim mrežama, uz verzije u formatu 9:16.",
        ],
      },
      examplesTitle: "Kameno utvrđenje iz vazduha.",
      examples: [
        {
          title: "Kameno utvrđenje",
          tag: "Kulturna baština · Video",
          image: media.droneOverview,
          video: { sources: droneVideo.sources, duration: "0:15" },
        },
        { title: "Utvrđenje i šumovita brda", tag: "Priroda · Foto", image: media.droneHorizon },
      ],
      packages: {
        title: "Paket prema nameni snimka.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Foto",
            audience: "Za sajtove, brošure i prezentacije.",
            items: ["Snimanje na lokaciji", "Obrađene fotografije (JPG i RAW)", "Isporuka preko linka"],
          },
          {
            name: "Video",
            audience: "Za turističke spotove i društvene mreže.",
            highlighted: true,
            items: ["Snimanje na lokaciji", "Montiran video sa muzikom", "Verzija 9:16 za Reels i TikTok", "Obrađene fotografije"],
          },
          {
            name: "Kampanja",
            audience: "Za destinacije sa više lokacija.",
            items: ["Snimanje na više lokacija", "Promo spot i kratki videi", "Snimatelj sa zemlje"],
          },
        ],
      },
      process: { title: "Od lokacije do gotovog snimka.", steps: droneProcess },
      faqTitle: "Pitanja o snimanju prirode.",
      faq: [
        {
          // PRIVREMENO: potvrditi postupak za zaštićena područja
          question: "Smete li da letite u nacionalnim parkovima i zaštićenim područjima?",
          answer:
            "Pravila zavise od područja. Pre dogovora o terminu proveravamo zonu leta i uslove koji važe za lokaciju, a ako je potrebna saglasnost upravljača, javljamo vam šta treba.",
        },
        {
          question: "Kada je najbolje vreme za snimanje prirode?",
          answer:
            "Zavisi od mesta i godišnjeg doba. Najlepše svetlo je najčešće rano ujutru i pred zalazak sunca, pa termin biramo prema lokaciji i prognozi.",
        },
        {
          question: "Snimate li van Beograda?",
          answer: "Da, na lokacijama širom Srbije. Sve troškove vidite unapred, u pisanoj ponudi.",
        },
        droneFaq.weather,
        droneFaq.format,
      ],
      cta: {
        title: "Pošaljite lokaciju — javljamo se sa planom snimanja i cenom.",
        text: "Odgovor stiže u roku od 24 sata.",
      },
    },
  },
  {
    slug: "snimanje-svadbi-dronom",
    parent: "snimanje-dronom",
    name: "Snimanje svadbi dronom",
    shortName: "Svadbe i proslave",
    group: "video",
    icon: "drone",
    summary: "Svadbe, rođendani i proslave",
    cardText: "Kadrovi mladenaca, gostiju i mesta slavlja iz vazduha, uz montiran video i fotografije.",
    seo: {
      title: "Snimanje svadbi dronom u Beogradu i Srbiji",
      description:
        "Snimanje svadbi i proslava dronom u Beogradu i širom Srbije: mladenci, gosti i mesto slavlja iz vazduha. Montiran video, fotografije i verzije za mreže.",
    },
    page: {
      title: "Snimanje svadbi dronom, za kadrove koje gosti ne mogu da snime.",
      intro:
        "Za mladence, porodice i organizatore proslava u Beogradu i širom Srbije. Iz vazduha se vide mesto, svi gosti na okupu i mladenci u sredini.",
      heroMedia: { kind: "photo", image: media.droneHorizon },
      included: {
        title: "Dan koji ostaje i iz vazduha.",
        items: [
          { title: "Plan kadrova", description: "Pre svadbe dogovaramo koje trenutke snimamo i kada dron poleće." },
          { title: "Mladenci i gosti", description: "Kadrovi mladenaca, zajednički snimak gostiju i mesto slavlja." },
          { title: "Video i fotografije", description: "Snimci i fotografije iz vazduha, obrađeni i spremni za objavu." },
          droneIncluded.edit,
          droneIncluded.social,
          droneIncluded.pilot,
        ],
      },
      about: {
        title: "Kako dron uklapamo u dan svadbe.",
        paragraphs: [
          "Dron ne mora da leti ceo dan. Najbolji kadrovi nastaju u nekoliko kratkih letova: dolazak, okupljanje ispred sale ili restorana, zajednički snimak gostiju i mladenci pred zalazak sunca.",
          "Dron se čuje, pa tokom same ceremonije ne letimo iznad vas. Trenutke za let biramo unapred, zajedno sa vama i fotografom ili snimateljem koji radi sa zemlje.",
          "Isto važi i za rođendane, krštenja i druge proslave na otvorenom. Recite nam mesto i satnicu, a mi predlažemo kada je najbolje snimati.",
        ],
      },
      examplesTitle: "Naši snimci iz vazduha.",
      examples: [
        {
          title: "Kameno utvrđenje",
          tag: "Naš snimak · Video",
          image: media.droneOverview,
          video: { sources: droneVideo.sources, duration: "0:15" },
        },
        { title: "Kula Beograd i obala Save", tag: "Naš snimak · Foto", image: media.belgradeTower },
      ],
      packages: {
        title: "Paket prema proslavi.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Kadrovi",
            audience: "Kada već imate snimatelja i treba vam samo pogled iz vazduha.",
            items: ["Dogovor sa vašim snimateljem", "Snimanje na lokaciji", "Snimci preko linka za preuzimanje"],
          },
          {
            name: "Video",
            audience: "Za gotov video iz vazduha koji možete odmah da podelite.",
            items: ["Snimanje na lokaciji", "Montiran video sa muzikom", "Verzija 9:16 za Instagram i TikTok", "Obrađene fotografije"],
          },
        ],
      },
      process: {
        title: "Od datuma do gotovog videa.",
        steps: [
          { title: "Datum i mesto", description: "Pošaljite datum, mesto i satnicu, a mi proveravamo termin i zonu leta." },
          { title: "Plan kadrova", description: "Dogovaramo trenutke za snimanje sa vama i vašim fotografom." },
          { title: "Snimanje", description: "Letimo u dogovorenim trenucima, na bezbednoj udaljenosti od gostiju." },
          { title: "Montaža i isporuka", description: "Montiramo, radimo color grading i šaljemo link za preuzimanje." },
        ],
      },
      faqTitle: "Pitanja o snimanju svadbi.",
      faq: [
        {
          question: "Koliko košta snimanje svadbe dronom?",
          answer:
            `Snimanje dronom kod nas počinje ${fromPrice("snimanje-dronom")}. Kod svadbe na cenu najviše utiču mesto, trajanje i to da li vam trebaju samo kadrovi ili i montiran video. Pošaljite datum i lokaciju, a pisanu ponudu dobijate u roku od 24 sata.`,
        },
        {
          question: "Šta ako na dan svadbe pada kiša?",
          answer:
            "Po kiši i jakom vetru dron ne leti, jer nije bezbedno. Prognozu pratimo unapred i dogovaramo drugi trenutak tokom dana kada vreme dozvoli snimanje.",
        },
        {
          question: "Možete li da radite sa našim fotografom?",
          answer: "Da. Pre svadbe se dogovorimo sa njim ko šta snima i kada dron poleće, da ne smetamo jedni drugima.",
        },
        {
          question: "Da li dron može da leti u sali?",
          answer: "Dronom snimamo na otvorenom. Kadrovi u sali su posao za snimatelja sa zemlje.",
        },
        {
          question: "Snimate li svadbe van Beograda?",
          answer: "Da, dolazimo na lokacije širom Srbije. Sve troškove vidite unapred, u pisanoj ponudi.",
        },
      ],
      cta: { title: "Pošaljite datum i mesto — javljamo se sa slobodnim terminom i cenom.", text: "Odgovor stiže u roku od 24 sata." },
    },
  },
  {
    slug: "snimanje-gradilista-dronom",
    parent: "snimanje-dronom",
    name: "Snimanje gradilišta dronom",
    shortName: "Gradilišta",
    group: "video",
    icon: "drone",
    summary: "Praćenje radova iz vazduha",
    cardText: "Snimci gradilišta iz vazduha, jednom ili redovno, da investitor i kupci vide kako radovi napreduju.",
    seo: {
      title: "Snimanje gradilišta dronom u Beogradu",
      description:
        "Snimanje gradilišta dronom u Beogradu i Srbiji: praćenje radova po fazama, video i fotografije iz vazduha za investitore, izvođače i prodaju stanova.",
    },
    page: {
      title: "Snimanje gradilišta dronom, od iskopa do krova.",
      intro:
        "Za investitore, izvođače i agencije koje prodaju stanove u izgradnji. Na jednom snimku se vidi celo gradilište i dokle su radovi stigli.",
      heroMedia: { kind: "photo", image: media.belgradeSava },
      included: {
        title: "Napredak radova, vidljiv svima.",
        items: [
          { title: "Snimanje po fazama", description: "Dolazimo jednom ili redovno, prema planu radova." },
          { title: "Isti uglovi", description: "Kadrove ponavljamo iz istih položaja, da se faze lako porede." },
          { title: "Video i fotografije", description: "Snimci i fotografije iz vazduha, obrađeni i spremni za objavu." },
          droneIncluded.edit,
          droneIncluded.pilot,
          droneIncluded.delivery,
        ],
      },
      about: {
        title: "Kome snimak gradilišta štedi vreme.",
        paragraphs: [
          "Investitor koji nije u Beogradu vidi stanje na terenu bez dolaska. Izvođač ima pregled celog gradilišta: raspored materijala, pristupne puteve i okolinu, a ne samo delove koji se vide sa zemlje.",
          "Kupci stanova u izgradnji žele da znaju da zgrada stvarno raste. Kratak video ili fotografija svake faze je jasan odgovor, na sajtu projekta i na društvenim mrežama.",
          "Kada snimamo redovno, na kraju dobijate i materijal za video cele izgradnje, od prvog dana do završenog objekta.",
        ],
      },
      examplesTitle: "Objekti iz vazduha.",
      examples: [
        {
          title: "Beograd na vodi i Kula Beograd",
          tag: "Naš snimak · Video",
          image: media.belgradeSava,
          video: { sources: belgradeVideo.sources, duration: "0:15" },
        },
        { title: "Mostovi na Savi i Beogradski sajam", tag: "Naš snimak · Foto", image: media.belgradeBridges },
      ],
      packages: {
        title: "Jednom ili tokom cele izgradnje.",
        note: "Tačnu cenu dobijate u pisanoj ponudi.",
        items: [
          {
            name: "Jedan dolazak",
            audience: "Za trenutno stanje radova ili završen objekat.",
            items: ["Snimanje na lokaciji", "Obrađene fotografije", "Montiran video", "Isporuka preko linka"],
          },
          {
            name: "Praćenje radova",
            audience: "Za investitore i izvođače, po fazama izgradnje.",
            items: ["Dolasci prema planu radova", "Kadrovi iz istih uglova", "Fotografije i video svake faze", "Video cele izgradnje na kraju"],
          },
        ],
      },
      process: {
        title: "Od adrese do snimka svake faze.",
        steps: [
          { title: "Dogovor", description: "Recite nam adresu, fazu radova i koliko često vam treba snimak." },
          { title: "Provera lokacije", description: "Proveravamo zonu leta i dogovaramo pristup sa rukovodiocem gradilišta." },
          { title: "Snimanje", description: "Snimamo u dogovoreno vreme, tako da ne ometamo radove i dizalice." },
          { title: "Isporuka", description: "Obrađen materijal šaljemo preko linka za preuzimanje." },
        ],
      },
      faqTitle: "Pitanja o snimanju gradilišta.",
      faq: [
        {
          question: "Koliko košta snimanje gradilišta dronom?",
          answer:
            `Snimanje dronom kod nas počinje ${fromPrice("snimanje-dronom")}. Kod gradilišta na cenu najviše utiču lokacija, veličina, broj dolazaka i to da li vam treba montiran video. Pisanu ponudu dobijate u roku od 24 sata.`,
        },
        {
          question: "Koliko često treba snimati gradilište?",
          answer: "Zavisi od namene. Za prodaju stanova je obično dovoljna svaka veća faza, a za praćenje radova dogovaramo redovan termin.",
        },
        {
          question: "Da li radovi moraju da stanu dok snimate?",
          answer: "Ne moraju. Vreme leta dogovaramo sa rukovodiocem gradilišta, posebno ako rade dizalice.",
        },
        {
          question: "Da li radite 3D mapiranje i merenja?",
          answer: "Ne. Radimo video i fotografije iz vazduha. Za merenja i geodetske snimke potrebna je geodetska firma.",
        },
        droneFaq.weather,
        droneFaq.format,
      ],
      cta: { title: "Pošaljite adresu gradilišta — javljamo se sa planom snimanja i cenom.", text: "Odgovor stiže u roku od 24 sata." },
    },
  },
];

export function getService(slug: string): Service {
  const service = services.find((s) => s.slug === slug) ?? specialties.find((s) => s.slug === slug);
  if (!service) throw new Error(`Nepoznata usluga: ${slug}`);
  return service;
}

/** Podstranice jedne usluge */
export const specialtiesOf = (slug: string) => specialties.filter((s) => s.parent === slug);

export const serviceHref = (slug: string) => `/usluge/${slug}`;

/** Usluge grupisane za meni i formu, redom kao u serviceGroups */
export function servicesByGroup() {
  return (Object.keys(serviceGroups) as ServiceGroup[]).map((group) => ({
    group,
    label: serviceGroups[group],
    items: services.filter((s) => s.group === group),
  }));
}
