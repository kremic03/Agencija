import { expect, test } from "./support/fixtures";

const pages = [
  "/",
  "/usluge",
  "/usluge/izrada-sajtova",
  "/usluge/izrada-web-shopa",
  "/usluge/redizajn-sajta",
  "/usluge/mobilne-aplikacije",
  "/usluge/veb-aplikacije",
  "/usluge/snimanje-dronom",
  "/usluge/snimanje-nekretnina-dronom",
  "/usluge/snimanje-dronom-za-tv-emisije",
  "/usluge/snimanje-prirode-dronom",
  "/usluge/snimanje-svadbi-dronom",
  "/usluge/snimanje-gradilista-dronom",
  "/cena-izrade-sajta",
  "/portfolio",
  "/portfolio/beograd-video",
  "/portfolio/web-shop-pocetna",
  "/kontakt",
  "/o-nama",
  "/politika-privatnosti",
];

const match = (html: string, re: RegExp) => html.match(re)?.[1];
const jsonLd = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

for (const path of pages) {
  test(`SEO osnova: ${path}`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();

    expect(html.match(/<h1/g), "tačno jedan h1").toHaveLength(1);
    expect(match(html, /<title>(.*?)<\/title>/)?.length, "dužina naslova").toBeLessThanOrEqual(60);
    const description = match(html, /name="description" content="(.*?)"/) ?? "";
    expect(description.length, "dužina opisa").toBeGreaterThanOrEqual(100);
    expect(description.length, "dužina opisa").toBeLessThanOrEqual(160);

    const schemas = jsonLd(html);
    expect(schemas.map((s) => s["@type"])).toContain("Organization");
    expect(JSON.stringify(schemas), "bez privremenih podataka").not.toMatch(/example\.com|\+381 00/);
  });
}

const serviceHeadings: [string, string][] = [
  ["/usluge/izrada-sajtova", "Izrada sajtova u Beogradu"],
  ["/usluge/izrada-web-shopa", "Izrada web shopa"],
  ["/usluge/redizajn-sajta", "Redizajn sajta"],
  ["/usluge/mobilne-aplikacije", "Izrada mobilnih aplikacija"],
  ["/usluge/veb-aplikacije", "Izrada web aplikacija"],
  ["/usluge/snimanje-dronom", "Snimanje dronom u Beogradu"],
  ["/usluge/snimanje-nekretnina-dronom", "Snimanje nekretnina dronom"],
  ["/usluge/snimanje-dronom-za-tv-emisije", "Snimanje dronom za TV emisije"],
  ["/usluge/snimanje-prirode-dronom", "Snimanje prirode dronom"],
  ["/usluge/snimanje-svadbi-dronom", "Snimanje svadbi dronom"],
  ["/usluge/snimanje-gradilista-dronom", "Snimanje gradilišta dronom"],
];

test("snimanje dronom vodi na podstranice, a one nazad na njega", async ({ request }) => {
  const specialties = ["snimanje-nekretnina-dronom", "snimanje-dronom-za-tv-emisije", "snimanje-prirode-dronom", "snimanje-svadbi-dronom", "snimanje-gradilista-dronom"];
  const hub = await (await request.get("/usluge/snimanje-dronom")).text();
  for (const slug of specialties) expect(hub, slug).toContain(`href="/usluge/${slug}"`);
  for (const slug of specialties) {
    const html = await (await request.get(`/usluge/${slug}`)).text();
    expect(html, slug).toContain('href="/usluge/snimanje-dronom"');
    const crumbs = jsonLd(html).find((s) => s["@type"] === "BreadcrumbList");
    expect(crumbs.itemListElement.map((i: { name: string }) => i.name)).toEqual([
      "Početna",
      "Usluge",
      "Snimanje dronom",
      expect.stringContaining("dronom"),
    ]);
  }
});

test("izrada sajtova i web shop su povezani, a web shop ima svoju putanju", async ({ request }) => {
  expect(await (await request.get("/usluge/izrada-sajtova")).text()).toContain('href="/usluge/izrada-web-shopa"');
  const crumbs = jsonLd(await (await request.get("/usluge/izrada-web-shopa")).text()).find((s) => s["@type"] === "BreadcrumbList");
  expect(crumbs.itemListElement.map((i: { name: string }) => i.name)).toEqual(["Početna", "Usluge", "Izrada sajtova", "Izrada web shopa"]);
});

test("redizajn sajta: povezan sa izradom sajtova, u sitemapu, sa svojim canonical i bez cene", async ({ request }) => {
  expect(await (await request.get("/usluge/izrada-sajtova")).text()).toContain('href="/usluge/redizajn-sajta"');
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/usluge/redizajn-sajta</loc>");
  const html = await (await request.get("/usluge/redizajn-sajta")).text();
  expect(html).toMatch(/rel="canonical" href="[^"]*\/usluge\/redizajn-sajta"/);
  const schemas = jsonLd(html);
  const crumbs = schemas.find((s) => s["@type"] === "BreadcrumbList");
  expect(crumbs.itemListElement.map((i: { name: string }) => i.name)).toEqual(["Početna", "Usluge", "Izrada sajtova", "Redizajn sajta"]);
  const service = schemas.find((s) => s["@type"] === "Service");
  expect(service.name).toBe("Redizajn sajta");
  expect(service.offers).toBeUndefined();
  expect(html.match(/<main[\s\S]*<\/main>/)![0]).not.toMatch(/\d\s*€|Najčešći izbor/);
});

test("naslov „Još snimanja dronom” je samo na podstranicama za dron", async ({ request }) => {
  for (const slug of ["izrada-web-shopa", "redizajn-sajta"]) {
    expect(await (await request.get(`/usluge/${slug}`)).text(), slug).not.toContain("Još snimanja dronom");
  }
  expect(await (await request.get("/usluge/snimanje-svadbi-dronom")).text()).toContain("Još snimanja dronom");
});

test("linkovi u čestim pitanjima stoje uz svoje pitanje i vode na postojeće stranice", async ({ request }) => {
  const expected: Record<string, [question: string, href: string, label: string][]> = {
    "/": [["Koliko košta izrada sajta?", "/cena-izrade-sajta", "Pogledajte početne cene"]],
    "/usluge/izrada-sajtova": [
      ["Koliko košta izrada sajta?", "/cena-izrade-sajta", "Pogledajte početne cene"],
      ["Da li radite i redizajn postojećeg sajta?", "/usluge/redizajn-sajta", "Pogledajte redizajn sajta"],
    ],
    "/usluge/izrada-web-shopa": [["Koliko košta izrada web shopa?", "/cena-izrade-sajta", "Pogledajte početne cene"]],
    "/usluge/mobilne-aplikacije": [
      ["Da li mi treba aplikacija ili je dovoljan sajt?", "/usluge/izrada-sajtova", "Pogledajte izradu sajtova"],
    ],
    // Pitanja bez linka ostaju ista
    "/usluge/snimanje-dronom": [],
  };
  for (const [path, links] of Object.entries(expected)) {
    const main = (await (await request.get(path)).text()).match(/<main[\s\S]*<\/main>/)![0];
    const found = (main.match(/<details[\s\S]*?<\/details>/g) ?? []).flatMap((item) => {
      const link = item.match(/<a [^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/);
      return link ? [[item.match(/<summary[^>]*>([^<]*)/)![1], link[1], link[2]]] : [];
    });
    expect(found, path).toEqual(links);
    for (const [, href] of links) expect((await request.get(href)).status(), href).toBe(200);
  }
});

test("početna ima tekstualne linkove ka podstranicama i ceni", async ({ request }) => {
  const main = (await (await request.get("/")).text()).match(/<main[\s\S]*<\/main>/)![0];
  for (const [path, label] of [
    ["/usluge/izrada-web-shopa", "Izrada web shopa"],
    ["/usluge/redizajn-sajta", "Redizajn sajta"],
    ["/cena-izrade-sajta", "Cena izrade sajta"],
    ["/usluge/snimanje-nekretnina-dronom", "Snimanje nekretnina dronom"],
    ["/usluge/snimanje-svadbi-dronom", "Snimanje svadbi dronom"],
    ["/usluge/snimanje-gradilista-dronom", "Snimanje gradilišta dronom"],
  ]) {
    expect(main, path).toMatch(new RegExp(`href="${path}"[^>]*>${label}</a>`));
  }
});

test("odgovor o dozvolama za dron navodi Ministarstvo odbrane i rok od 30 dana", async ({ request }) => {
  const html = await (await request.get("/usluge/snimanje-dronom")).text();
  expect(html).toContain("potrebno je i odobrenje Ministarstva odbrane, a zahtev se podnosi 30 dana pre snimanja");
  expect(html).not.toContain("može biti potrebno");
});

test("početne cene su iste na stranici cena, uslugama i u strukturiranim podacima", async ({ request }) => {
  const priceList = await (await request.get("/cena-izrade-sajta")).text();
  for (const [slug, price] of [["izrada-sajtova", 150], ["mobilne-aplikacije", 200], ["izrada-web-shopa", 600], ["veb-aplikacije", 600]] as const) {
    expect(priceList).toContain(`href="/usluge/${slug}"`);
    expect(priceList).toContain(`od ${price}\u00a0€`);
    const html = await (await request.get(`/usluge/${slug}`)).text();
    expect(html, slug).toContain(`od ${price}\u00a0€`);
    expect(html, slug).toContain('href="/cena-izrade-sajta"');
    const service = jsonLd(html).find((s) => s["@type"] === "Service");
    expect(service.offers.priceSpecification).toMatchObject({ minPrice: price, priceCurrency: "EUR" });
  }
});

test("početna cena snimanja dronom je na stranici usluge, bez linka na cenu sajta u paketima", async ({ request }) => {
  const html = await (await request.get("/usluge/snimanje-dronom")).text();
  expect(html).toContain("od 100\u00a0€");
  expect(html).not.toContain("Od čega zavisi cena</a>");
  expect(jsonLd(html).find((s) => s["@type"] === "Service").offers.priceSpecification).toMatchObject({ minPrice: 100, priceCurrency: "EUR" });
  for (const slug of ["snimanje-svadbi-dronom", "snimanje-gradilista-dronom", "snimanje-nekretnina-dronom"]) {
    expect(await (await request.get(`/usluge/${slug}`)).text(), slug).toContain("od 100\u00a0€");
  }
});

test("paket Web shop na stranici za sajtove vodi na stranicu za web shop", async ({ request }) => {
  const html = await (await request.get("/usluge/izrada-sajtova")).text();
  expect(html).toMatch(/href="\/usluge\/izrada-web-shopa"[^>]*>Pogledajte izradu web shopa/);
});

// ChatGPT pretraga čita sajt preko OAI-SearchBot-a; pravila moraju ostati otvorena kada je sajt indeksiran
test("robots.txt nema posebne zabrane za AI pretragu", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).not.toMatch(/OAI-SearchBot|ChatGPT-User|GPTBot/);
});

test("footer i /usluge vode na sve stranice usluga iz sitemapa", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const services = [...sitemap.matchAll(/<loc>[^<]*?(\/usluge\/[a-z-]+)<\/loc>/g)].map((m) => m[1]);
  expect(services.length).toBeGreaterThanOrEqual(8);
  const footer = (await (await request.get("/kontakt")).text()).match(/<footer[\s\S]*<\/footer>/)![0];
  const hub = (await (await request.get("/usluge")).text()).match(/<main[\s\S]*<\/main>/)![0];
  for (const path of services) {
    expect(footer, path).toContain(`href="${path}"`);
    expect(hub, path).toContain(`href="${path}"`);
  }
});

for (const [path, keyword] of serviceHeadings) {
  test(`H1 kaže koja je usluga: ${path}`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(match(html, /<h1[^>]*>(.*?)<\/h1>/)).toContain(keyword);
  });
}

test("svaki URL iz sitemapa radi i sme da se indeksira", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(urls.length).toBeGreaterThan(0);
  for (const path of urls) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    // Stranice koje su trajno noindex imaju „noindex, follow”; ceo sajt pre objave ima „noindex, nofollow”
    expect(await response.text(), path).not.toMatch(/name="robots" content="noindex, follow"/);
  }
});

for (const path of ["/usluge", "/portfolio", "/usluge/izrada-sajtova", "/portfolio/beograd-video"]) {
  test(`putanja za pretraživače kreće od početne: ${path}`, async ({ request }) => {
    const schemas = jsonLd(await (await request.get(path)).text());
    const items = schemas.find((s) => s["@type"] === "BreadcrumbList").itemListElement;
    expect(items.length).toBeGreaterThanOrEqual(2);
    expect(items[0].name).toBe("Početna");
    expect(new URL(items.at(-1).item).pathname).toBe(path);
  });
}

test("logo firme iz strukturiranih podataka postoji", async ({ request }) => {
  const organization = jsonLd(await (await request.get("/")).text()).find((s) => s["@type"] === "Organization");
  expect((await request.get(new URL(organization.logo).pathname)).status()).toBe(200);
});

test("portfolio i početna linkuju ka uslugama iz teksta", async ({ request }) => {
  const portfolio = await (await request.get("/portfolio")).text();
  expect(portfolio).toMatch(/href="\/usluge\/izrada-sajtova"[^>]*>Sajtovi i web shopovi/);
  expect(portfolio).toMatch(/href="\/usluge\/snimanje-dronom"[^>]*>snimanje dronom/);
  const home = await (await request.get("/")).text();
  expect(home).toMatch(/href="\/usluge\/snimanje-dronom"[^>]*>Više o snimanju dronom/);
});

test("naslovi i opisi su jedinstveni", async ({ request }) => {
  const htmls = await Promise.all(pages.map(async (path) => (await request.get(path)).text()));
  expect(new Set(htmls.map((h) => match(h, /<title>(.*?)<\/title>/))).size).toBe(pages.length);
  expect(new Set(htmls.map((h) => match(h, /name="description" content="(.*?)"/))).size).toBe(pages.length);
});

test("podaci o firmi: kontakt i Beograd, bez izmišljenih ocena", async ({ request }) => {
  const organization = jsonLd(await (await request.get("/")).text()).find((s) => s["@type"] === "Organization");
  expect(organization.telephone).toBe("+381604224990");
  expect(organization.email).toBe("nikolakremic15@gmail.com");
  expect(organization.address.addressLocality).toBe("Beograd");
  expect(organization.aggregateRating).toBeUndefined();
});

test("naziv sa Google profila je u footeru, na /kontakt i u podacima o firmi", async ({ request }) => {
  const html = await (await request.get("/kontakt")).text();
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const inFooter = visible.match(/<footer[\s\S]*<\/footer>/)![0];
  expect(inFooter).toContain("Izradi Sajt agencija");
  expect(visible.replace(inFooter, "")).toContain("Izradi Sajt agencija");
  const organization = jsonLd(await (await request.get("/")).text()).find((s) => s["@type"] === "Organization");
  expect(organization.alternateName).toEqual(["WebDron", "Izradi Sajt agencija"]);
});

test("nepoznat projekat i stranica vraćaju 404", async ({ request }) => {
  expect((await request.get("/portfolio/nepostoji")).status()).toBe(404);
  expect((await request.get("/nepostoji")).status()).toBe(404);
});

test("projekat bez priče je noindex, sa ispravnim canonical", async ({ request }) => {
  const html = await (await request.get("/portfolio/beograd-video")).text();
  expect(html).toMatch(/name="robots" content="noindex/);
  expect(html).toMatch(/rel="canonical" href="[^"]*\/portfolio\/beograd-video"/);
});

test("sitemap sadrži /usluge i projekat sa pričom, a ne projekte bez priče", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/usluge</loc>");
  expect([...sitemap.matchAll(/\/portfolio\/([a-z-]+)<\/loc>/g)].map((m) => m[1])).toEqual(["web-shop-pocetna"]);
});

test("web-shop-pocetna se indeksira, ima priču i vodi na izradu web shopa i na sam shop", async ({ request }) => {
  const html = await (await request.get("/portfolio/web-shop-pocetna")).text();
  expect(html).not.toMatch(/name="robots" content="noindex, follow"/);
  expect(html).toMatch(/rel="canonical" href="[^"]*\/portfolio\/web-shop-pocetna"/);
  const main = html.match(/<main[\s\S]*<\/main>/)![0];
  expect(main).toContain("primer našeg rada, a ne klijentski projekat");
  expect(main).toMatch(/href="\/usluge\/izrada-web-shopa"[^>]*>Izrada web shopa<\/a>/);
  expect(main).toContain('href="https://web-shop-iota-seven.vercel.app/store"');
  expect(await (await request.get("/portfolio/web-shop-prijava")).text()).toMatch(/name="robots" content="noindex, follow"/);
});

test("sve slike imaju alt, a fotografije iz drona i opis", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const images = html.match(/<img[^>]*>/g) ?? [];
  expect(images.length).toBeGreaterThan(0);
  for (const image of images) expect(image).toMatch(/alt="/);
  expect(images.filter((image) => !image.includes('alt=""')).length).toBeGreaterThan(0);
});

test("portfolio vodi na svih sedam projekata: sajt bez priče u novom prozoru, ostale na njihove stranice", async ({
  request,
}) => {
  const html = await (await request.get("/portfolio")).text();
  const pages = new Set(html.match(/href="\/portfolio\/[a-z-]+"/g));
  const live = new Set(html.match(/<a href="https:\/\/web-shop-iota-seven\.vercel\.app\/[a-z]+" target="_blank" rel="noopener"/g));
  expect(pages.size).toBe(6);
  expect(pages).toContain('href="/portfolio/web-shop-pocetna"');
  expect(live.size).toBe(1);
});

test("putanja na stranici usluge vodi na /usluge", async ({ request }) => {
  const html = await (await request.get("/usluge/izrada-sajtova")).text();
  expect(html).toMatch(/href="\/usluge"[^>]*>Usluge/);
});

test("politika privatnosti navodi Resend", async ({ request }) => {
  expect(await (await request.get("/politika-privatnosti")).text()).toContain("Resend");
});

test("tvrdnje koje su namerno uklonjene se ne vraćaju", async ({ request }) => {
  const removed = ["Do 5 stranica", "Do 8 ekrana", "25 obrađenih", "15 obrađenih", "tri meseca", "rundi izmena", "runde izmena"];
  for (const path of pages) {
    const html = await (await request.get(path)).text();
    for (const claim of removed) expect(html, `${path}: ${claim}`).not.toContain(claim);
  }
});
