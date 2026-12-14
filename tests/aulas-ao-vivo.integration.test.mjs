import { lessonCatalog } from "../lib/lesson-catalog.mjs";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");

test("Aulas ao Vivo is a server-rendered route with its own canonical URL", () => {
  const page = read("app/aulasaovivo/page.tsx");
  assert.equal(existsSync(join(root, "app/aulas-ao-vivo/page.tsx")), false);
  assert.doesNotMatch(page, /"use client"/);
  assert.match(page, /canonical:\s*"https:\/\/www\.woatalk\.com\.br\/aulasaovivo"/);
  assert.match(page, /robots:\s*\{\s*index:\s*true,\s*follow:\s*true\s*\}/);
  assert.match(page, /<main id="conteudo">/);
  assert.doesNotMatch(page, /raw\.githubusercontent\.com/);
});

test("Aulas ao Vivo references local assets already included in the project", () => {
  const page = read("app/aulasaovivo/page.tsx");
  for (const path of [
    "/aulas-ao-vivo/images/ocean.webp",
    "/aulas-ao-vivo/images/eagle-sunset.webp",
    "/aulas-ao-vivo/images/galaxy.webp",
    "/aulas-ao-vivo/images/eagle.webp",
    "/aulas-ao-vivo/materials/aula-1.pdf",
    "/aulas-ao-vivo/materials/aula-2.pdf",
    "/aulas-ao-vivo/materials/aula-3.pdf",
    "/aulas-ao-vivo/materials/aula-4.pdf",
  ]) assert.ok(lessonCatalog.some((lesson) => `/aulas-ao-vivo${lesson.pdf}` === path || `/aulas-ao-vivo${lesson.image}` === path), `Referência local ausente: ${path}`);

  for (const path of [
    "public/aulas-ao-vivo/images/Alunos seção1.png",
    "public/aulas-ao-vivo/images/Chef à Beira da Fonte Iluminada.png",
    "public/aulas-ao-vivo/images/foto_paris_melhorada.png",
    "public/aulas-ao-vivo/images/oliver-hero.webp",
    "public/aulas-ao-vivo/images/woa-logo-header.webp",
    "public/aulas-ao-vivo/images/testimonials/lutgart.webp",
    "public/aulas-ao-vivo/images/testimonials/mariana.webp",
    "public/aulas-ao-vivo/images/testimonials/michelle.webp",
    "public/aulas-ao-vivo/images/testimonials/vitor.webp",
    "public/aulas-ao-vivo/images/ocean.webp",
    "public/aulas-ao-vivo/images/eagle-sunset.webp",
    "public/aulas-ao-vivo/images/galaxy.webp",
    "public/aulas-ao-vivo/images/eagle.webp",
    "public/aulas-ao-vivo/materials/aula-1.pdf",
    "public/aulas-ao-vivo/materials/aula-2.pdf",
    "public/aulas-ao-vivo/materials/aula-3.pdf",
    "public/aulas-ao-vivo/materials/aula-4.pdf",
  ]) assert.ok(existsSync(join(root, path)), `Arquivo ausente: ${path}`);
});

test("All Aulas ao Vivo CSS selectors remain inside the page namespace", () => {
  const css = read("app/aulasaovivo/aulas-ao-vivo.css").replace(/\/\*[\s\S]*?\*\//g, "");
  const blocks = [...css.matchAll(/([^{}]+)\{/g)].map((match) => match[1].trim());
  const selectors = blocks
    .filter((block) => block && !block.startsWith("@"))
    .flatMap((block) => block.split(",").map((selector) => selector.trim()));
  const unscoped = selectors.filter((selector) => !selector.startsWith(".aulas-ao-vivo-page"));
  assert.deepEqual(unscoped, []);
});

test("The Superaulas marketing consent UI and Pixel are suppressed only on Aulas ao Vivo", () => {
  const consent = read("components/privacy-consent.tsx");
  assert.match(consent, /usePathname/);
  assert.match(consent, /const isAulasAoVivo/);
  assert.match(consent, /if \(isAulasAoVivo\) return null/);
});

test("tsconfig.json remains valid JSON", () => {
  assert.doesNotThrow(() => JSON.parse(read("tsconfig.json")));
});
