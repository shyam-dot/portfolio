const assert = require('node:assert/strict');
const { test } = require('node:test');
const contact = require('./contact');

const baseRequest = overrides => ({
  method: 'POST',
  headers: { host: 'portfolio.test', origin: 'https://portfolio.test', 'content-type': 'application/json' },
  body: { name: 'Shyam', email: 'person@example.com', message: 'Hello' },
  ...overrides,
});

async function call(req, fetchImpl, apiKey = 'test-sending-key') {
  const previousFetch = global.fetch;
  const previousKey = process.env.RESEND_API_KEY;
  if (apiKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = apiKey;
  global.fetch = fetchImpl;
  const res = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.code = code; return this; },
    send(body) { this.body = body; return this; },
  };
  try { await contact(req, res); return res; }
  finally {
    global.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = previousKey;
  }
}

test('rejects cross-origin requests before sending', async () => {
  let called = false;
  const req = baseRequest({ headers: { ...baseRequest().headers, origin: 'https://attacker.test' } });
  const res = await call(req, async () => { called = true; });
  assert.equal(res.code, 403);
  assert.equal(called, false);
});

test('rejects malformed JSON and oversized bodies', async () => {
  const fetch = async () => { throw new Error('must not send'); };
  assert.equal((await call(baseRequest({ body: '{' }), fetch)).code, 400);
  assert.equal((await call(baseRequest({ body: 'x'.repeat(12001) }), fetch)).code, 413);
});

test('validates fields before calling Resend', async () => {
  let called = false;
  const req = baseRequest({ body: { name: 'Shyam', email: 'not-an-email', message: 'Hello' } });
  const res = await call(req, async () => { called = true; });
  assert.equal(res.code, 400);
  assert.equal(called, false);
});

test('sends escaped content using the server-side key', async () => {
  let sent;
  const req = baseRequest({ body: { name: '<Shyam>', email: 'person@example.com', message: '<script>no</script>' } });
  const res = await call(req, async (url, options) => { sent = { url, options }; return { ok: true }; });
  assert.equal(res.code, 200);
  assert.equal(sent.url, 'https://api.resend.com/emails');
  assert.equal(sent.options.headers.Authorization, 'Bearer test-sending-key');
  assert.match(JSON.parse(sent.options.body).html, /&lt;script&gt;no&lt;\/script&gt;/);
});

test('keeps provider errors generic', async () => {
  const res = await call(baseRequest(), async () => ({ ok: false, text: async () => 'private provider detail' }));
  assert.equal(res.code, 502);
  assert.equal(res.body, 'Mail service error');
});
