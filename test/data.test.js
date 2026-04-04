import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DATA_VERSION,
  DETERMINISTIC_SEED,
  databasePortfolio,
  datasetReleases,
  homologyGroups,
  navigationItems,
  provenanceHistory,
  siteMeta,
  speciesBackbone
} from '../src/data.js';

test('portfolio exposes the four orthogonal lung database axes', () => {
  assert.equal(databasePortfolio.length, 4);
  assert.deepEqual(
    databasePortfolio.map((site) => site.id),
    ['lungdev', 'lunginf', 'lungcancer', 'lungevo']
  );
});

test('lungevo navigation uses the planned MVP routes', () => {
  assert.deepEqual(
    navigationItems.map((item) => item.id),
    ['home', 'species', 'programs', 'orthologs', 'datasets', 'about']
  );
});

test('species backbone is ordered from fish to human', () => {
  assert.equal(speciesBackbone.length, 5);
  assert.deepEqual(speciesBackbone.map((species) => species.rank), [1, 2, 3, 4, 5]);
  assert.deepEqual(speciesBackbone.map((species) => species.label), [
    'Fish',
    'Amphibian',
    'Tortoise',
    'Chicken',
    'Human'
  ]);
});

test('homology groups expose a full comparative map', () => {
  assert.ok(homologyGroups.length >= 5);
  assert.ok(
    homologyGroups.every(
      (group) =>
        group.label &&
        group.anchor &&
        group.inference &&
        group.map?.fish &&
        group.map?.amphibian &&
        group.map?.tortoise &&
        group.map?.chicken &&
        group.map?.human
    )
  );
});

test('dataset releases describe species scope, assay, and scale', () => {
  assert.ok(
    datasetReleases.every(
      (dataset) => dataset.id && dataset.speciesScope && dataset.assays && dataset.cells && dataset.structure
    )
  );
});

test('site metadata identifies the lungevo workspace', () => {
  assert.equal(siteMeta.siteId, 'lungevo');
  assert.equal(siteMeta.defaultTheme, 'lungevo');
});

test('provenance history is chronological', () => {
  const dates = provenanceHistory.map((event) => event.slice(0, 10));
  const sorted = [...dates].sort();
  assert.deepEqual(dates, sorted);
});

test('data versioning metadata is present for reproducibility', () => {
  assert.match(DATA_VERSION, /^\d{4}-\d{2}-\d{2}\./);
  assert.equal(DETERMINISTIC_SEED, 20260403);
});
