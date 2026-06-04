import test from 'node:test';
import assert from 'node:assert/strict';
import { describePilot } from '../src/index.js';

test('pilot project is wired', () => {
  assert.equal(describePilot(), 'james-phone-real-pilot');
});
