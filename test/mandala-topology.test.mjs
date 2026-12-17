import test from 'node:test';
import assert from 'node:assert/strict';
import { NAVARASA_NODES, CONTROL_RINGS, computeLatticeCoordinates } from '../src/mandala-core.js';

test('verifies 9 unique orthogonal axes (AXIS_0 through AXIS_8) with zero duplicates', () => {
  assert.equal(NAVARASA_NODES.length, 9);
  const axes = new Set(NAVARASA_NODES.map((n) => n.axis));
  const ids = new Set(NAVARASA_NODES.map((n) => n.id));
  assert.equal(axes.size, 9);
  assert.equal(ids.size, 9);
});

test('places Śānta equilibrium anchor strictly at origin (0, 0)', () => {
  const coords = computeLatticeCoordinates(104);
  const center = coords.find((n) => n.id === 'SANTA');
  assert.equal(center.axis, 0);
  assert.equal(center.xQ16, 0);
  assert.equal(center.yQ16, 0);
});

test('enforces strictly increasing radii across Λ, Φ, and Δ control rings', () => {
  assert.equal(CONTROL_RINGS.length, 3);
  assert.ok(CONTROL_RINGS[0].radiusPx < CONTROL_RINGS[1].radiusPx);
  assert.ok(CONTROL_RINGS[1].radiusPx < CONTROL_RINGS[2].radiusPx);
});
