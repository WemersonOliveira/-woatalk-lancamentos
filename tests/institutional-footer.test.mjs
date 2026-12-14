import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("commercial pages use one shared footer and retain campaign privacy destinations", () => {
  for (const path of ["app/aulasaovivo/page.tsx", "app/superaulas/page.tsx", "src/app/blacknovember/_components/CampaignFooter.tsx"]) {
    const source = read(path);
    assert.equal((source.match(/<InstitutionalFooter\b/g) ?? []).length, 1);
    assert.doesNotMatch(source, /<footer\b/);
  }
  assert.match(read("app/aulasaovivo/page.tsx"), /privacyHref="\/privacidade"/);
  assert.match(read("app/superaulas/page.tsx"), /privacyHref=\{assetPath\("\/privacidade"\)\}/);
  const campaign = read("src/app/blacknovember/_components/CampaignFooter.tsx");
  assert.match(campaign, /privacyHref=\{getPrivacyUrl\(\)\}/);
  assert.match(campaign, /termsHref=\{process.env.NEXT_PUBLIC_TERMS_URL\}/);
  assert.match(campaign, /rulesHref=\{process.env.NEXT_PUBLIC_RULES_URL\}/);
});

test("institutional identity, existing contacts and canonical navigation are preserved", () => {
  const source = read("components/institutional-footer.tsx");
  for (const text of ["SQN 409, Bloco J, Sala 305", "70857-100", "54.717.782/0001-03", "/aulas-ao-vivo/images/woa-logo-header.webp", "mailto:contato@woaeducacional.com.br", "https://wa.me/556181176884", "https://www.instagram.com/mroliverwoa/"]) assert.ok(source.includes(text), text);
  for (const route of ["/aulasaovivo", "/superaulas", "/blacknovember"]) assert.ok(source.includes(`href="${route}"`));
  assert.doesNotMatch(source, /https:\/\/(?:www\.)?(?:facebook|youtube)\.com/);
  for (const brand of ["Mr. Oliver", "Black November", "WOA Educacional", "WOA Talk"]) {
    assert.ok(source.includes(`className="notranslate">${brand}`), brand);
  }
});

test("footer styling stays local and defines responsive columns and uniform icons", () => {
  const css = read("components/institutional-footer.module.css");
  assert.doesNotMatch(css, /:global|!important/);
  assert.match(css, /grid-template-columns: repeat\(4, minmax\(0, 1fr\)\)/);
  assert.match(css, /grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(css, /max-width: 640px/);
  assert.match(css, /padding: 32px 20px calc\(72px \+ env\(safe-area-inset-bottom, 0px\)\)/);
  assert.match(css, /\.companyDetails \{ display: contents; \}/);
  assert.match(css, /\.logo \{ grid-row: 1; margin: 0 auto; \}/);
  assert.match(css, /\.column:first-child > h2 \{ grid-row: 2; \}/);
  assert.match(css, /\.address \{ grid-row: 3;/);
  assert.match(css, /max-width: 359px/);
  assert.match(css, /grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css, /\.row svg \{ width: 18px; height: 18px; flex: 0 0 18px;/);
  assert.match(read("app/superaulas/superaulas.module.css"), /background-size: cover/);
  assert.match(read("app/superaulas/page.tsx"), /ocean-floor\.webp/);
});

test("original logo sits beside the four address lines without replacing the company heading", () => {
  const source = read("components/institutional-footer.tsx");
  const css = read("components/institutional-footer.module.css");
  assert.match(source, /<h2>[\s\S]*?WOA TALK<\/a><\/h2>\s*<div className=\{styles.companyDetails\}>\s*<img[^>]+width="80"[^>]*\/>\s*<div className=\{styles.address\}>/);
  const address = source.match(/<div className=\{styles.address\}>([\s\S]*?)<\/div>/)[1];
  assert.deepEqual([...address.matchAll(/<p>(.*?)<\/p>/g)].map((match) => match[1]), [
    "SQN 409, Bloco J, Sala 305", "Asa Norte, Brasília – DF", "CEP 70857-100", "CNPJ 54.717.782/0001-03",
  ]);
  assert.match(css, /grid-template-columns: 80px minmax\(0, 1fr\)/);
  assert.match(css, /\.address p \{ white-space: nowrap; \}/);
  assert.match(css, /max-width: 1004px;\s*padding-left: 108px;\s*column-gap: 20px;/);
  assert.match(css, /\.companyDetails \{\s*display: block;\s*position: relative;/);
  assert.match(css, /left: -108px;\s*top: 50%;\s*transform: translateY\(-50%\);/);
});
