import test from 'node:test';
import assert from 'node:assert/strict';
import {
  renderDatasetsPage,
  renderHomePage,
  renderOrthologsPage,
  renderProgramsPage,
  renderSpeciesPage
} from '../src/modules.js';

test('home page includes the core lungevo MVP modules', () => {
  const html = renderHomePage();
  const requiredIds = [
    'LE-HERO-001',
    'LE-SPECIES-001',
    'LE-HOMOLOGY-001',
    'LE-PROGRAM-001',
    'LE-ORTHO-001',
    'LE-DATASET-001',
    'LE-BRIDGE-001',
    'LE-PORTFOLIO-001'
  ];

  for (const id of requiredIds) {
    assert.ok(html.includes(id), `missing module: ${id}`);
  }

  assert.match(html, /Lung Evolution Atlas/);
  assert.match(html, /fish to amphibians, tortoise, chicken, and human/i);
  assert.match(html, /Four Lung Database Bundle/);
  assert.match(html, /Open homology map/);
  assert.match(html, /https:\/\/chichaumiao-openclaw\.github\.io\/lungdev\/#atlas/);
});

test('orthologs page exposes searchable ortholog marker UI', () => {
  const html = renderOrthologsPage();

  assert.match(html, /Search ortholog markers by species, homolog group, and interpretation/);
  assert.match(html, /data-ortholog-search-root/);
  assert.match(html, /NKX2-1/);
  assert.match(html, /C1QA/);
});

test('datasets page includes evidence and provenance rails', () => {
  const html = renderDatasetsPage();

  assert.match(html, /LE-EVIDENCE-001/);
  assert.match(html, /LE-BRIDGE-001/);
  assert.match(html, /Comparative dataset release table/);
  assert.match(html, /Teleost swim bladder epithelial reference/);
  assert.match(html, /<table class="data-table">/);
  assert.match(html, /Provenance timeline/);
});

test('species page centers on the five-species comparative backbone', () => {
  const html = renderSpeciesPage();

  assert.match(html, /LE-UMAP-001/);
  assert.match(html, /LE-SPECIES-001/);
  assert.match(html, /singlecell-viewer/);
  assert.match(html, /<iframe/);
  assert.match(html, /species=fish/);
  assert.match(html, /Fish/);
  assert.match(html, /Tortoise/);
  assert.match(html, /Chicken/);
  assert.match(html, /Human/);
  assert.match(html, /Follow complementary routes across the four lung databases/);
});

test('programs page presents conserved and divergent comparison logic', () => {
  const html = renderProgramsPage();

  assert.match(html, /LE-PROGRAM-001/);
  assert.match(html, /Conserved and divergent respiratory programs/);
  assert.match(html, /Flow-through avian remodeling/);
});
