const { test } = require('node:test');
const assert = require('node:assert/strict');
const { health } = require('../app/health.cjs');

test('public health returns HTTP 200 with its JSON liveness payload', () => {
  const { status, headers, body } = health();

  assert.equal(status, 200);
  assert.equal(new Headers(headers).get('content-type'), 'application/json');
  assert.deepEqual(JSON.parse(body), { status: 'ok' });
});

test('public health responses must not be cached', () => {
  const { headers } = health();

  assert.equal(new Headers(headers).get('cache-control'), 'no-store');
});
