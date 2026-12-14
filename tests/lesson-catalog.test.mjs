import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { lessonCatalog } from "../lib/lesson-catalog.mjs";
import { lessons as primary } from "../lib/campaign.ts";
import { lessons as legacy } from "../src/app/blacknovember/superaulas/_lib/campaign.ts";
import config from "../next.config.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("each lesson keeps its audited title, video and PDF", () => {
  assert.deepEqual(lessonCatalog.map(({ id, title, youtubeId, pdf }) => [id, title, youtubeId, pdf]), [
    [1, "Destrave sua fala", "HG7y8aPbSrM", "/materials/aula-1.pdf"],
    [2, "Fale sobre o que você ama", null, "/materials/aula-2.pdf"],
    [3, "Fale sobre seu mundo", "qbGG8bF1D44", "/materials/aula-3.pdf"],
    [4, "Inglês para sua carreira", "sIpWbY6U9Gc", "/materials/aula-4.pdf"],
  ]);
  const videos = lessonCatalog.map((lesson) => lesson.youtubeId).filter(Boolean);
  assert.equal(new Set(videos).size, 3);
  assert.strictEqual(primary, lessonCatalog);
  assert.strictEqual(legacy, lessonCatalog);
  const live = read("app/aulasaovivo/page.tsx");
  assert.match(live, /lessonCatalog\.map/);
  assert.match(live, /lesson\.youtubeId/);
  assert.match(live, /\/aulas-ao-vivo\$\{lesson\.pdf\}/);
  assert.doesNotMatch(live, /HG7y8aPbSrM|qbGG8bF1D44|sIpWbY6U9Gc/);
});

test("redirects are exact, permanent, query-free and non-circular", async () => {
  const redirects = await config.redirects();
  assert.deepEqual(redirects, [
    { source: "/", destination: "/aulasaovivo", permanent: true },
    { source: "/blacknovember/superaulas", destination: "/superaulas", permanent: true },
  ]);
  for (const path of ["/api/leads", "/blacknovember/api/leads", "/blacknovember/superaulas/api/leads", "/blacknovember/superaulas/privacidade", "/blacknovember/superaulas/materials/aula-1.pdf", "/blacknovember/superaulas/images/ocean.webp"]) {
    assert.ok(!redirects.some((rule) => rule.source === path));
  }
  assert.match(read("app/superaulas/page.tsx"), /canonical: "https:\/\/www\.woatalk\.com\.br\/superaulas"/);
});

test("Superaulas copy no longer promises missing recordings or claims to be a preview", () => {
  for (const path of ["app/superaulas/page.tsx", "src/app/blacknovember/superaulas/page.tsx"]) {
    const source = read(path);
    assert.doesNotMatch(source, /PRÉVIA PARA REVISÃO|Página ainda não publicada|novos vídeos em breve|Vídeos das aulas 02 a 04/);
    assert.match(source, /Aula 02 disponível somente em PDF/);
  }
});
