import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAY_MS, isSupportedNode, packageTask } from './freshness.js';

const now = 10 * DAY_MS;
const fresh = { isInstalled: true, state: { packageHash: 'a', checkedAt: now - 1000 }, packageHash: 'a', now };

test('packages are installed when they are missing, unknown or changed in package.json', () => {
  assert.equal(packageTask({ ...fresh, isInstalled: false }), 'install');
  assert.equal(packageTask({ ...fresh, state: null }), 'install');
  assert.equal(packageTask({ ...fresh, packageHash: 'b' }), 'install');
});

test('packages are updated once a day', () => {
  assert.equal(packageTask(fresh), null);
  assert.equal(packageTask({ ...fresh, state: { packageHash: 'a', checkedAt: now - DAY_MS } }), 'update');
});

test('old Node.js is refused', () => {
  assert.equal(isSupportedNode('22.11.0', '22.12.0'), false);
  assert.equal(isSupportedNode('22.12.0', '22.12.0'), true);
  assert.equal(isSupportedNode('24.0.0', '22.12.0'), true);
});
