import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';

// Resolve extensionless TypeScript imports without a new runtime dependency.
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    try { return nextResolve(specifier, context); }
    catch (error) {
      if (error.code === 'ERR_MODULE_NOT_FOUND' && specifier.startsWith('.'))
        return nextResolve(`${specifier}.ts`, context);
      throw error;
    }
  },
});
const { handleLeadRequest } = await import('../src/lib/legacy-leads/handler.ts');
const { readLeadConfig } = await import('../src/lib/legacy-leads/config.ts');
hooks.deregister();
const config = { url: 'https://test-project.supabase.co', key: 'sb_publishable_test-only' };
const lead = { name: 'Pessoa Teste', email: 'TESTE@example.com', phone: '+55 (61) 99999-0000', campaign_consent: true, website: '' };
const request = (data = lead, headers = {}) => new Request('https://example.org/api/leads', {
  method: 'POST', headers: { origin: 'https://example.org', 'content-type': 'application/json', ...headers },
  body: JSON.stringify(data),
});

test('legacy adapter retains configuration, pause and public-key restrictions', () => {
  const env = { NEXT_PUBLIC_SUPABASE_URL: config.url, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: config.key };
  assert.deepEqual(readLeadConfig(env), config);
  assert.equal(readLeadConfig({ ...env, LEAD_CAPTURE_ENABLED: 'false' }), null);
  assert.equal(readLeadConfig({ ...env, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_test-only' }), null);
  assert.equal(readLeadConfig({ ...env, NEXT_PUBLIC_SUPABASE_URL: 'http://localhost' }), null);
  const route = readFileSync(new URL('../src/app/api/leads/route.ts', import.meta.url), 'utf8');
  assert.match(route, /handleLeadRequest\(request, readLeadConfig\(process.env\)\)/);
});

test('legacy contract keeps four-field insert, normalization and 201 response', async () => {
  let calls = 0;
  const response = await handleLeadRequest(request(), config, async (url, init) => {
    calls++;
    assert.equal(url, `${config.url}/rest/v1/black_november_leads`);
    assert.equal(init.method, 'POST');
    assert.deepEqual(JSON.parse(init.body), { name: lead.name, email: 'teste@example.com', phone: '5561999990000', campaign_consent: true });
    assert.equal(init.headers.Prefer, 'return=minimal');
    assert.equal(init.headers.Authorization, undefined);
    assert.equal(init.redirect, 'error');
    return new Response(null, { status: 201 });
  });
  assert.equal(calls, 1);
  assert.equal(response.status, 201);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.match((await response.json()).message, /Cadastro recebido/);
});

test('legacy validation, origin and streamed byte limit never call storage', async () => {
  const forbiddenFetch = async () => { throw new Error('Unexpected storage call'); };
  const cases = [
    [request(), null, 503],
    [request(lead, { origin: 'https://external.example' }), config, 403],
    [request(lead, { 'content-type': 'text/plain' }), config, 415],
    [request({ ...lead, campaign_consent: false }), config, 400],
    [request({ ...lead, website: 'spam' }), config, 400],
    [request({ ...lead, email: 'invalid' }), config, 400],
    [request({ ...lead, name: 'a'.repeat(9000) }), config, 413],
    [request({ ...lead, name: '\u00e9'.repeat(4500) }), config, 413],
  ];
  for (const [req, settings, status] of cases)
    assert.equal((await handleLeadRequest(req, settings, forbiddenFetch)).status, status);
});

test('legacy provider errors remain generic and do not report false success', async () => {
  for (const fetcher of [async () => new Response('private-detail', { status: 403 }), async () => { throw Error('private-detail'); }]) {
    const response = await handleLeadRequest(request(), config, fetcher);
    assert.equal(response.status, 503);
    assert.doesNotMatch(await response.text(), /private-detail/);
  }
});
