/*
 * Početne cene u evrima — jedino mesto za cene na sajtu.
 * Usluga bez cene se ovde ne navodi i na sajtu ide bez cene.
 */

export const startingPrices: Record<string, number> = {
  "izrada-sajtova": 150,
  "mobilne-aplikacije": 200,
  "izrada-web-shopa": 600,
  "veb-aplikacije": 600,
  "snimanje-dronom": 100,
};

export const priceHref = "/cena-izrade-sajta";

/** „od 150 €”; razmak ispred evra ne sme da se prelomi */
export const fromPrice = (slug: string) => `od ${startingPrices[slug]}\u00a0€`;
