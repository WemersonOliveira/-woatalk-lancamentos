import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { getPrivacyUrl } from '../src/app/blacknovember/_content/privacy.mjs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('somente a árvore /blacknovember expõe a campanha', () => {
  assert.deepEqual(readdirSync(new URL('../src/app/', import.meta.url)).sort(),
    ['api', 'blacknovember', 'layout.tsx', 'page.tsx', 'privacidade']);
  for (const legacy of ['app', 'components', 'lib']) {
    assert.equal(existsSync(new URL(`../${legacy}`, import.meta.url)), false);
  }
  assert.ok(read('src/app/page.tsx').includes('redirect("/blacknovember")'));
  assert.match(read('src/app/blacknovember/superaulas/page.tsx'), /As 4/);
  assert.doesNotMatch(read('src/app/layout.tsx'), /metadata|canonical|globals\.css/);
  const form = read('src/app/blacknovember/_components/LeadCaptureForm.tsx');
  assert.match(form, /fetch\("\/blacknovember\/api\/leads"/);
  assert.match(form, /location\.assign\("\/blacknovember\/confirmacao"/);
  assert.equal(getPrivacyUrl(), '/blacknovember/politica-de-privacidade');
});

test('URLs antigas possuem adaptadores e Superaulas preserva salto acessível', () => {
  assert.match(read('src/app/privacidade/page.tsx'), /redirect\("\/blacknovember\/superaulas\/privacidade"\)/);
  assert.match(read('src/app/api/leads/route.ts'), /handleLeadRequest\(request, readLeadConfig\(process.env\)\)/);
  assert.match(read('src/app/blacknovember/superaulas/layout.tsx'), /className="skip-link" href="#conteudo"/);
  assert.match(read('src/app/blacknovember/superaulas/page.tsx'), /<main id="conteudo">/);
  assert.match(read('src/app/blacknovember/superaulas/privacidade/page.tsx'), /<main id="conteudo"/);
});

test('canonical da campanha usa o domínio oficial', () => {
  assert.match(read('src/app/blacknovember/page.tsx'),
    /canonical:\s*["']https:\/\/woatalk\.com\.br\/blacknovember["']/);
});

test('estilos da campanha não atingem html, body ou seletores fora do contêiner', () => {
  const css = read('src/app/blacknovember/campaign.module.css');
  assert.doesNotMatch(css, /:global\((?:html|body|:root)\)/);
  assert.doesNotMatch(css, /url\(["']?\/(?:images|fonts)\//);
  assert.match(css, /\.campaign :global\(button\)/);
  assert.match(read('src/app/blacknovember/layout.tsx'), /className=\{styles\.campaign\}/);
});
