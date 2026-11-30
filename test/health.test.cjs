const { test } = require('node:test');
const assert = require('node:assert/strict');
const { health } = require('../app/health.cjs');

test('health returns a successful JSON response', () => {
  assert.equal(health().status, 200);
  assert.deepEqual(JSON.parse(health().body), { status: 'ok' });
});
