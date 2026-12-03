import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import * as campaign from '../src/app/blacknovember/superaulas/_lib/campaign.ts';

// Render the real TSX component using the already installed compiler and React.
// No new dependency, generated file, browser mock or network request is needed.
const require = createRequire(import.meta.url);
const file = new URL('../src/app/blacknovember/superaulas/_components/lesson-card.tsx', import.meta.url);
const compiled = ts.transpileModule(readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2017, esModuleInterop: true },
}).outputText;
const componentModule = { exports: {} };
const componentRequire = (name) => name === '@/src/app/blacknovember/superaulas/_lib/campaign' ? campaign : require(name);
new Function('require', 'module', 'exports', compiled)(componentRequire, componentModule, componentModule.exports);
const { LessonCard } = componentModule.exports;
const render = (lesson) => renderToStaticMarkup(createElement(LessonCard, { lesson }));

test('IDs definitivos preservam Aula 01, ausência da Aula 02 e gravações 03/04', () => {
  assert.deepEqual(campaign.lessons.map(({ id, youtubeId }) => [id, youtubeId]), [
    [1, 'HG7y8aPbSrM'], [2, null], [3, 'qbGG8bF1D44'], [4, 'sIpWbY6U9Gc'],
  ]);
});

test('Aula 02 renderiza gravação indisponível e mantém seu PDF original', () => {
  const lesson = campaign.lessons[1];
  const html = render(lesson);
  assert.match(html, /Gravação indisponível/);
  assert.match(html, /<button[^>]*class="play-button"[^>]*disabled=""/);
  assert.match(html, /<a[^>]*href="\/blacknovember\/superaulas\/materials\/aula-2\.pdf"[^>]*download=""/);
  assert.equal(lesson.pdf, '/materials/aula-2.pdf');
  assert.doesNotMatch(html, /<iframe|Vídeo em breve/);
});

test('três botões de reprodução ativos e quatro PDFs, sem iframe antes da interação', () => {
  for (const lesson of campaign.lessons) {
    const html = render(lesson);
    const playButton = html.match(/<button[^>]*class="play-button"[^>]*>/)?.[0];
    assert.ok(playButton);
    assert.equal(playButton.includes('disabled='), lesson.id === 2);
    assert.match(html, new RegExp(`href="/blacknovember/superaulas/materials/aula-${lesson.id}\\.pdf"`));
    assert.doesNotMatch(html, /<iframe|youtube-nocookie\.com/);
  }
});

test('página descreve disponibilidade definitiva e não contém mensagens de revisão', () => {
  const source = readFileSync(new URL('../src/app/blacknovember/superaulas/page.tsx', import.meta.url), 'utf8');
  assert.match(source, /Três gravações e quatro materiais didáticos disponíveis/);
  assert.doesNotMatch(source, /review-banner|PRÉVIA PARA REVISÃO|Página ainda não publicada|novos vídeos em breve|Vídeos das aulas 02 a 04 em breve/);
});
