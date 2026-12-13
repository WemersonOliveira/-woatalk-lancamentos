
import assert from "node:assert/strict";
import { test } from "node:test";

const base =
  process.env.SMOKE_BASE_URL ??
  "http://127.0.0.1:3000";

const get = (path) =>
  fetch(new URL(path, base), {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });

// Validação da página principal e Aulas ao Vivo

for (const path of ["/", "/aulasaovivo"]) {
  test(`Rota principal: ${path}`, async () => {
    const response = await get(path);

    assert.equal(response.status, 200);

    const html = await response.text();

    assert.match(html, /aulas-ao-vivo-page/);

    assert.match(
      html,
      /https:\/\/www\.woatalk\.com\.br\/aulasaovivo/
    );
  });
}

// Preservação das campanhas existentes

const campaignRoutes = [
  "/superaulas",
  "/blacknovember",
  "/blacknovember/superaulas",
];

for (const path of campaignRoutes) {
  test(`Preservação da rota: ${path}`, async () => {
    const response = await get(path);

    assert.equal(response.status, 200);

    assert.match(
      response.headers.get("content-type") ?? "",
      /text\/html/
    );

    assert.doesNotMatch(
      await response.text(),
      /class="aulas-ao-vivo-page"/
    );
  });
}

// Validação dos quatro materiais em PDF

for (let i = 1; i <= 4; i++) {
  test(`PDF da aula ${i}`, async () => {
    const response = await get(
      `/aulas-ao-vivo/materials/aula-${i}.pdf`
    );

    assert.equal(response.status, 200);

    assert.match(
      response.headers.get("content-type") ?? "",
      /application\/pdf/
    );

    const bytes = Buffer.from(
      await response.arrayBuffer()
    );

    assert.equal(
      bytes.subarray(0, 5).toString("ascii"),
      "%PDF-"
    );
  });
}

// Validação das imagens

const images = [
  "woa-logo-header.webp",
  "oliver-hero.webp",
  "ocean.webp",
  "eagle-sunset.webp",
  "galaxy.webp",
  "eagle.webp",
  "Alunos seção1.png",
  "foto_paris_melhorada.png",
  "Chef à Beira da Fonte Iluminada.png",
  "testimonials/lutgart.webp",
  "testimonials/mariana.webp",
  "testimonials/michelle.webp",
  "testimonials/vitor.webp",
];

for (const name of images) {
  test(`Imagem: ${name}`, async () => {
    const path =
      "/aulas-ao-vivo/images/" +
      name.split("/").map(encodeURIComponent).join("/");

    const response = await get(path);

    assert.equal(response.status, 200, path);

    assert.match(
      response.headers.get("content-type") ?? "",
      /^image\//
    );

    await response.body?.cancel();
  });
}
