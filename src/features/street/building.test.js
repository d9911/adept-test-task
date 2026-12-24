import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MAX_COLUMNS, MAX_FLOORS, SLOT, planBuilding } from './building.js';

test('every employee has a lit window until the house is full', () => {
  for (let count = 0; count <= 60; count += 1) {
    for (const id of ['c0', 'c1', 'c2', 'c3', 'new1']) {
      const plan = planBuilding({ id, count });
      assert.equal(plan.lit, Math.min(count, MAX_COLUMNS * MAX_FLOORS));
      assert.ok(plan.width < SLOT);
    }
  }
});

test('the same company always gets the same house', () => {
  assert.deepEqual(planBuilding({ id: 'c42', count: 12 }), planBuilding({ id: 'c42', count: 12 }));
});
