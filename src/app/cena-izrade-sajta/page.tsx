import Link from "next/link";
import { fromPrice, priceHref } from "@/content/pricing";
import { serviceHref, type Faq } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/sections/FaqSection";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = pageMetadata({
  title: "Cena izrade sajta: od 150 €, web shop od 600 €",
  description:
    "Koliko košta izrada sajta: prezentacioni sajt od 150 €, mobilna aplikacija od 200 €, web shop i veb aplikacija od 600 €. Šta utiče na cenu.",
  path: priceHref,
});

const prices = [
  {
    slug: "izrada-sajtova",
    name: "Prezentacioni sajt",
    text: "Za firme i preduzetnike kojima treba da ih klijenti nađu i kontaktiraju.",
    link: "Izrada sajtova",
  },
  {
    slug: "mobilne-aplikacije",
    name: "Mobilna aplikacija",
    text: "Za rezervacije, loyalty programe i interne procese, na iOS-u i Android-u.",
    link: "Mobilne aplikacije",
  },
  {
    slug: "izrada-web-shopa",
    name: "Web shop",
    text: "Za prodaju preko interneta: katalog, korpa i plaćanje karticom ili pouzećem.",
    link: "Izrada web shopa",
  },
  {
    slug: "veb-aplikacije",
    name: "Veb aplikacija",
    text: "Za interne alate, evidencije i izveštaje koje danas vodite u Excel-u.",
    link: "Veb aplikacije",
  },
];

const factors = [
  { title: "Broj stranica", text: "Sajt sa nekoliko stranica je manji posao od sajta na kome svaka usluga ima svoju." },
  { title: "Posebne funkcije", text: "Zakazivanje, prijava korisnika, kalkulator ili prodaja traže dodatno programiranje." },
  { title: "Tekstovi i slike", text: "Kada su spremni pre početka, posao je kraći. Ako ih nemate, recite nam na vreme da to uđe u ponudu." },
  { title: "Broj jezika", text: "Svaki novi jezik znači još jednu verziju svih stranica." },
  { title: "Broj proizvoda", text: "Kod web shopa cenu menjaju količina proizvoda i varijante, kao što su veličine i boje." },
  { title: "Povezivanje", text: "Plaćanje karticom, dostava i programi koje već koristite povezuju se posebno." },
];

const faq: Faq[] = [
  {
    question: "Koliko košta izrada sajta u Srbiji?",
    answer: `Kod nas prezentacioni sajt počinje ${fromPrice("izrada-sajtova")}, mobilna aplikacija ${fromPrice("mobilne-aplikacije")}, a web shop i veb aplikacija ${fromPrice("izrada-web-shopa")}. Konačna cena zavisi od broja stranica, funkcija i materijala koji imate. Dobijate je u pisanoj ponudi, pre početka rada.`,
  },
  {
    question: "Da li se cena menja tokom izrade?",
    answer: "Ne. Cena iz pisane ponude je fiksna. Ako usput poželite nešto što nije u ponudi, prvo dogovaramo cenu za taj deo.",
  },
  {
    question: "Šta plaćam posle izrade sajta?",
    answer:
      "Domen i hosting se plaćaju dokle god sajt postoji, obično jednom godišnje ili mesečno. Kod web shopa računajte i na proviziju banke ili pružaoca platnih usluga za plaćanje karticom.",
  },
  {
    question: "Zašto je web shop skuplji od običnog sajta?",
    answer:
      "Web shop pored stranica ima katalog, korpu, naplatu i pregled porudžbina. Sve to mora da radi pouzdano kada kupac plaća, pa ima više programiranja i provere.",
  },
  {
    question: "Kako da dobijem tačnu cenu?",
    answer: "Popunite upitnik na stranici Kontakt, traje oko 3 minuta. Pisanu ponudu dobijate za 24 sata, bez obaveze.",
  },
];

export default function PricePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Cena izrade sajta", path: priceHref }])} />
      <section aria-labelledby="cena-naslov" className="pt-[clamp(48px,6vw,96px)]">
        <div className="container-page flex flex-col gap-12">
          <div className="flex max-w-180 flex-col gap-5">
            <h1 id="cena-naslov" className="text-page-title">
              Cena izrade sajta, web shopa i aplikacije
            </h1>
            <p className="text-lead">
              Prezentacioni sajt počinje {fromPrice("izrada-sajtova")}, mobilna aplikacija{" "}
              {fromPrice("mobilne-aplikacije")}, a web shop i veb aplikacija{" "}
              {fromPrice("izrada-web-shopa")}. Tačnu cenu dobijate u pisanoj ponudi i ona se ne menja tokom rada.
            </p>
          </div>

          <ul className="border-t border-line">
            {prices.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <Link
                  href={serviceHref(p.slug)}
                  className="group grid items-baseline gap-x-10 gap-y-3 py-8 md:grid-cols-[220px_1fr_auto]"
                >
                  <span className="text-[clamp(30px,3vw,40px)] leading-none font-semibold tracking-[-0.035em]">
                    {fromPrice(p.slug)}
                  </span>
                  <span className="flex flex-col gap-1.5">
                    <span className="text-xl leading-[1.3] font-semibold">{p.name}</span>
                    <span className="text-base leading-[1.55] text-muted">{p.text}</span>
                  </span>
                  <span className="flex items-center gap-2 text-[15px] font-semibold text-accent-text">
                    {p.link}
                    <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faktori-naslov" className="section-y">
        <div className="container-page flex flex-wrap gap-x-16 gap-y-10">
          <SectionHeading id="faktori-naslov" title="Šta najviše utiče na cenu sajta." className="max-w-90 flex-[1_1_280px]" />
          <ul className="grid flex-[2_1_520px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] border-t border-line">
            {factors.map((f) => (
              <li key={f.title} className="flex flex-col gap-2 border-b border-line pt-6 pr-6 pb-7">
                <h3 className="text-[17px] leading-[1.3] font-semibold">{f.title}</h3>
                <p className="text-[15px] leading-[1.55] text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection title="Pitanja o ceni." items={faq} />

      <section aria-labelledby="cena-cta-naslov" className="section-y pb-[clamp(88px,9.5vw,144px)]">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-xl border border-line bg-surface p-[clamp(32px,4vw,56px)]">
            <div className="flex flex-[1_1_420px] flex-col gap-3">
              <h2 id="cena-cta-naslov" className="text-[clamp(28px,2.6vw,36px)] leading-[1.15] font-semibold tracking-[-0.03em] text-balance">
                Recite nam šta vam treba. Ponudu dobijate za 24 sata.
              </h2>
              <p className="text-base leading-[1.6] text-muted">Upitnik traje oko 3 minuta. Bez obaveze i bez tehničkog žargona.</p>
            </div>
            <ButtonLink href="/kontakt" arrow>
              Zatraži ponudu
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
