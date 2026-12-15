import assert from 'node:assert/strict';
import test from 'node:test';
import { claimInstance } from '../internal/instance-registry.mjs';

test('Cordis child contexts share one vision instance per host root', () => {
  const root = {};
  const child = () => new Proxy({ [Symbol.for('cordis.root')]: root }, {
    get(target, key) {
      assert.notEqual(key, 'root', 'legacy root property is unavailable');
      return target[key];
    },
  });
  const claim = () => claimInstance({ ctx: child(), packageName: 'vision' });
  assert.equal(claim().ok, true);
  assert.equal(claim().ok, false);
});
