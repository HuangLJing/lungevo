import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeRoute, routeFromHash } from '../src/router.js';

test('normalizeRoute accepts supported lungevo routes only', () => {
  assert.equal(normalizeRoute('HOME'), 'home');
  assert.equal(normalizeRoute('species'), 'species');
  assert.equal(normalizeRoute('PROGRAMS'), 'programs');
  assert.equal(normalizeRoute('orthologs'), 'orthologs');
  assert.equal(normalizeRoute('datasets'), 'datasets');
  assert.equal(normalizeRoute('about'), 'about');
  assert.equal(normalizeRoute('unknown'), 'home');
});

test('routeFromHash parses lungevo hash routes safely', () => {
  assert.equal(routeFromHash('#species'), 'species');
  assert.equal(routeFromHash('#PROGRAMS'), 'programs');
  assert.equal(routeFromHash('#datasets'), 'datasets');
  assert.equal(routeFromHash(''), 'home');
  assert.equal(routeFromHash('#not-a-route'), 'home');
});
