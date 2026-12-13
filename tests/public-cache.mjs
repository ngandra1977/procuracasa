import assert from 'node:assert/strict';
import { publicPage } from '../public-cache.mjs';

const entries = new Map();
const cache = {
  async match(key) { return entries.get(key.url)?.clone(); },
  async put(key, value) { entries.set(key.url, value); }
};
const context = { waitUntil: promise => promise };
const request = (path, headers = {}, method = 'GET') =>
  new Request('https://example.org' + path, { method, headers: { accept: 'text/html', ...headers } });
const visit = req => publicPage(req, cache, context, async clean => {
  assert.equal(clean.headers.has('x-forwarded-host'), false);
  return new Response(clean.url, { headers: { 'Content-Type': 'text/html' } });
});
for (const path of ['/', '/fr', '/de/ferramentas/seguros', '/imoveis/190188ed-9931-407d-bbf3-41a84b322a26']) {
  assert.equal((await visit(request(path, {'x-forwarded-host':'invalid'}))).headers.get('x-pc-cache'), 'MISS');
  const hit = await visit(request(path));
  assert.equal(hit.headers.get('x-pc-cache'), 'HIT');
  assert.equal(await hit.text(), request(path).url);
}
for (const req of [request('/gestao'), request('/api/admin/properties'), request('/?a=b'),
  request('/', {cookie:'pc_session=example'}), request('/', {rsc:'1'}), request('/', {}, 'POST'),
  request('/', {authorization:'example'}), request('/', {accept:'text/x-component'})]) {
  assert.equal((await visit(req)).headers.has('x-pc-cache'), false);
}
const result = await publicPage(request('/termos'), cache, context, async () =>
  new Response('', {headers:{'set-cookie':'session=test','content-type':'text/html'}}));
assert.equal(result.headers.has('x-pc-cache'), false);
assert.equal(entries.size, 4);
console.log('OK: cache público por página e idioma, sem sessões ou gestão.');
