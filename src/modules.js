import {
  bundleCrossLinks,
  coreQuestions,
  databasePortfolio,
  datasetReleases,
  evidenceHighlights,
  heroMetrics,
  homologyGroups,
  homologyLegend,
  launchChecklist,
  metadataPriorities,
  methodsResources,
  orthologMarkerCatalog,
  orthologSearchSuggestions,
  programCatalog,
  provenanceHistory,
  routeCopy,
  scopeBoundaries,
  siteMeta,
  speciesBackbone,
  targetUsers
} from './data.js';

function renderChipList(items) {
  return `<div class="chip-row">${items.map((item) => `<span class="chip">${item}</span>`).join('')}</div>`;
}

function renderSectionHead(kicker, title, description) {
  return `<div class="section-head">
    <p class="eyebrow">${kicker}</p>
    <h2>${title}</h2>
    <p>${description}</p>
  </div>`;
}

function bundleSiteById(siteId) {
  return databasePortfolio.find((site) => site.id === siteId);
}

function bundleHref(siteId, route = 'home') {
  const site = bundleSiteById(siteId);
  if (!site) return '#';
  return route ? `${site.url}#${route}` : site.url;
}

function statusLabel(status) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function getSingleCellViewerUrl() {
  if (typeof window === 'undefined') return './singlecell-viewer/';
  const pathname = window.location.pathname || '';
  if (pathname.includes('/dist/') || pathname.endsWith('/dist') || pathname.endsWith('/dist/index.html')) {
    return './singlecell-viewer/';
  }
  return './singlecell-viewer/dist/';
}

function viewerUrlForConfig(speciesId, mode = 'light') {
  const baseUrl = getSingleCellViewerUrl();
  const url = new URL(baseUrl, typeof window === 'undefined' ? 'http://localhost' : window.location.href);
  if (speciesId) url.searchParams.set('species', speciesId);
  url.searchParams.set('mode', mode === 'dark' ? 'dark' : 'light');
  if (typeof window === 'undefined') {
    return `${url.pathname}${url.search}`;
  }
  return `${url.pathname}${url.search}`;
}

function renderOrthologResults(items, options = {}) {
  const limit = Number(options.limit || 0);
  const visible = limit > 0 ? items.slice(0, limit) : items;

  if (!visible.length) {
    return `<div class="empty-state">No ortholog markers match the current search.</div>`;
  }

  return visible
    .map(
      (marker) => `<article class="ortholog-card">
        <div class="marker-head">
          <strong>${marker.gene}</strong>
          <span>${marker.speciesFocus}</span>
        </div>
        <p class="lineage-label">${marker.homologGroup}</p>
        <p>${marker.interpretation}</p>
        <div class="marker-meta">${marker.program}</div>
        <p class="marker-summary">${marker.summary}</p>
      </article>`
    )
    .join('');
}

export function renderHeroSection() {
  return `<section class="hero-shell card" id="LE-HERO-001">
    <div class="hero-copy">
      <p class="eyebrow">Four Lung Database Bundle</p>
      <h1>${siteMeta.title}</h1>
      <p class="hero-strap">${siteMeta.strapline}</p>
      <p>${siteMeta.heroIntro}</p>
      <div class="action-row">
        <button type="button" data-route="orthologs">Open homology map</button>
        <button type="button" class="ghost" data-route="species">Browse species backbone</button>
      </div>
    </div>
    <div class="hero-side">
      <div class="release-panel">
        <span>Current build</span>
        <strong>${siteMeta.release}</strong>
        <p>${siteMeta.coverage}</p>
      </div>
      <div class="metric-grid">
        ${heroMetrics
          .map(
            (metric) => `<article class="metric-card">
              <span>${metric.label}</span>
              <strong>${metric.value}</strong>
              <p>${metric.detail}</p>
            </article>`
          )
          .join('')}
      </div>
    </div>
    <div class="timeline-ribbon">
      ${speciesBackbone
        .map(
          (species) => `<article class="timeline-stop">
            <span>${String(species.rank).padStart(2, '0')}</span>
            <strong>${species.label}</strong>
            <p>${species.clade}</p>
          </article>`
        )
        .join('')}
    </div>
  </section>`;
}

export function renderSpeciesSection(options = {}) {
  const compact = Boolean(options.compact);
  const visibleSpecies = compact ? speciesBackbone.slice(0, 5) : speciesBackbone;

  return `<section class="section-block" id="LE-SPECIES-001">
    ${renderSectionHead(
      'Species backbone',
      'A six-species comparative scaffold from lungfish to human',
      'Each stage card anchors a distinct developmental question, dominant compartments, and biological emphasis.'
    )}
    <div class="species-grid">
      ${visibleSpecies
        .map(
          (species) => `<article class="species-card card">
            <div class="stage-meta">
              <span>${String(species.rank).padStart(2, '0')}</span>
              <p>${species.clade}</p>
            </div>
            <h3>${species.label}</h3>
            <p class="stage-headline">${species.structure}</p>

            <p class="stage-section-header">Biological Emphasis</p>
            <p class="bio-emphasis">${species.summary}</p>

            <button class="stage-inline-expand" data-target="other-events-${species.id}" aria-expanded="false">
              Other Events <span class="expand-arrow">&#9654;</span>
            </button>
            <div class="stage-expand-content" id="other-events-${species.id}">${species.otherEvents || ''}</div>

            <p class="stage-section-header">Dominant Compartments</p>
            ${renderChipList(species.traits)}

            <button class="stage-inline-expand" data-target="cell-interactions-${species.id}" aria-expanded="false">
              Cell-Cell Interactions <span class="expand-arrow">&#9654;</span>
            </button>
            <div class="stage-expand-content" id="cell-interactions-${species.id}">${species.cellInteractions || ''}</div>

            <p class="stage-section-header">RESEARCH Question</p>
            <p class="bio-emphasis">${species.question}</p>

            <button class="stage-inline-expand" data-target="more-questions-${species.id}" aria-expanded="false">
              More Questions <span class="expand-arrow">&#9654;</span>
            </button>
            <div class="stage-expand-content" id="more-questions-${species.id}">${species.moreQuestions || ''}</div>
          </article>`
        )
        .join('')}
    </div>
    ${
      compact
        ? `<div class="section-action"><button type="button" class="ghost" data-route="species">Inspect full species explorer</button></div>`
        : ''
    }
  </section>`;
}

export function renderSpeciesViewerSection(selectedSpecies = 'human', mode = 'light') {
  const viewerUrl = viewerUrlForConfig(selectedSpecies, mode);

  return `<section class="section-block" id="LE-UMAP-001">
    ${renderSectionHead(
      'Single-cell viewer',
      'Species-centered UMAP exploration',
      'The Species page is centered on the embedded single-cell viewer. Species buttons live inside the viewer so the embedding can stay wide and visually primary.'
    )}
    <article class="card atlas-viewer-card atlas-viewer-wide">
      <div class="atlas-viewer-head">
        <div>
          <p class="eyebrow">Single-cell Data Viewer</p>
          <h2>UMAP-first comparative species exploration</h2>
          <p>This viewer uses simulated species subsets derived from the existing lungdev bundle so the lungevo Species page can use the same real viewer interface without showing static UMAP images.</p>
        </div>
        <a class="atlas-link" href="${viewerUrl}" target="_blank" rel="noopener noreferrer">Open viewer in new tab</a>
      </div>
      <iframe
        title="lungevo single-cell species viewer"
        src="${viewerUrl}"
        class="atlas-viewer-frame"
        loading="lazy"
      ></iframe>
      <p class="atlas-note">If the panel is blank, build the viewer in <code>singlecell-viewer/</code> and then rerun the top-level build.</p>
    </article>
  </section>`;
}

export function renderHomologySection(options = {}) {
  const compact = Boolean(options.compact);

  return `<section class="section-block" id="LE-HOMOLOGY-001">
    ${renderSectionHead(
      'Homology map',
      'Cell-state homology is the primary scientific entry point',
      'The MVP centers on homolog groups, not on a generic species browser, so users can compare conserved and divergent respiratory programs directly.'
    )}
    <article class="card data-table-card homology-map-card">
      <div class="table-card-head">
        <div>
          <h3>Cross-species cell-state homology map</h3>
          <p>Five backbone species are compared across the current homolog groups.</p>
        </div>
        <div class="homology-legend">
          ${homologyLegend
            .map(
              (item) => `<span class="legend-chip status-${item.id}">${item.label}</span>`
            )
            .join('')}
        </div>
      </div>
      <div class="table-container">
        <table class="data-table homology-table">
          <thead>
            <tr>
              <th>Homolog group</th>
              ${speciesBackbone.map((species) => `<th>${species.label}</th>`).join('')}
              <th>Interpretation</th>
            </tr>
          </thead>
          <tbody>
            ${homologyGroups
              .map(
                (group) => `<tr>
                  <td>
                    <strong>${group.label}</strong>
                    <div class="table-note">${group.anchor}</div>
                  </td>
                  ${speciesBackbone
                    .map((species) => {
                      const status = group.map[species.id];
                      return `<td><span class="table-status status-${status}">${statusLabel(status)}</span></td>`;
                    })
                    .join('')}
                  <td>${group.inference}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </article>
    ${
      compact
        ? `<div class="section-action"><button type="button" class="ghost" data-route="orthologs">Open full homology workspace</button></div>`
        : ''
    }
  </section>`;
}

export function renderProgramSection(options = {}) {
  const compact = Boolean(options.compact);
  const visiblePrograms = compact ? programCatalog.slice(0, 3) : programCatalog;

  return `<section class="section-block" id="LE-PROGRAM-001">
    ${renderSectionHead(
      'Conserved and divergent programs',
      'Read evolution through retained, rewired, and lineage-specific signals',
      'Programs should be interpreted as comparative hypotheses that stay tied to anatomy, orthology, and explicit homolog assumptions.'
    )}
    <div class="program-grid ${compact ? 'compact' : ''}">
      ${visiblePrograms
        .map(
          (program) => `<article class="program-card card">
            <p class="lineage-label">${program.category}</p>
            <h3>${program.name}</h3>
            <p class="species-comparison">${program.comparison}</p>
            <p>${program.summary}</p>
            ${renderChipList(program.anchors)}
            <p class="lineage-insight">${program.evidence}</p>
          </article>`
        )
        .join('')}
    </div>
    ${
      compact
        ? `<div class="section-action"><button type="button" class="ghost" data-route="programs">Inspect full program explorer</button></div>`
        : ''
    }
  </section>`;
}

export function renderOrthologSection(options = {}) {
  const compact = Boolean(options.compact);
  const limit = compact ? 4 : orthologMarkerCatalog.length;

  return `<section class="section-block" id="LE-ORTHO-001">
    ${renderSectionHead(
      'Ortholog marker spotlight',
      'Search ortholog markers by species, homolog group, and interpretation',
      'The MVP gene panel is meant to anchor comparative interpretation, not to imply final resolved homology for every lineage.'
    )}
    <div class="card marker-search-panel" data-ortholog-search-root data-limit="${limit}">
      <div class="search-controls">
        <input
          type="text"
          class="search-input"
          data-ortholog-search
          placeholder="Search genes, homolog groups, species, or interpretations"
          aria-label="Search ortholog markers"
        />
        <button type="button" class="ghost" data-ortholog-reset>Reset</button>
      </div>
      <div class="chip-row">
        ${orthologSearchSuggestions
          .map(
            (gene) => `<button type="button" class="chip chip-button" data-ortholog-suggestion="${gene}">${gene}</button>`
          )
          .join('')}
      </div>
      <div class="marker-results ortholog-results" data-ortholog-results>${renderOrthologResults(orthologMarkerCatalog, { limit })}</div>
    </div>
    ${
      compact
        ? `<div class="section-action"><button type="button" class="ghost" data-route="orthologs">Open full ortholog catalog</button></div>`
        : ''
    }
  </section>`;
}

export function renderDatasetSection(options = {}) {
  const compact = Boolean(options.compact);
  const visibleDatasets = compact ? datasetReleases.slice(0, 3) : datasetReleases;

  return `<section class="section-block" id="LE-DATASET-001">
    ${renderSectionHead(
      'Datasets and releases',
      'Comparative releases anchored to explicit species and structure scope',
      'Cross-species single-cell atlas tracking evolutionary conservation and divergence in lung cell fates.'
    )}
    <article class="card data-table-card">
      <div class="table-card-head">
        <div>
          <h3>Comparative dataset release table</h3>
          <p>${compact ? `Showing ${visibleDatasets.length} of ${datasetReleases.length} current releases.` : `Showing all ${datasetReleases.length} current releases.`}</p>
        </div>
      </div>
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Species</th>
              <th>Assays</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            ${visibleDatasets
              .map(
                (dataset) => `<tr${dataset.url ? ` class="dataset-row" data-href="${dataset.url}"` : ''}>
                  <td>${dataset.url ? `<a href="${dataset.url}">${dataset.id}</a>` : dataset.id}</td>
                  <td>${dataset.speciesScope}</td>
                  <td>${dataset.assays}</td>
                  <td><span class="table-status">${dataset.status}</span></td>
                  <td>${dataset.note}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </article>
    ${
      compact
        ? `<div class="section-action"><button type="button" class="ghost" data-route="datasets">Open full dataset table</button></div>`
        : ''
    }
  </section>`;
}

export function renderEvidenceSection() {
  return `<section class="section-block" id="LE-EVIDENCE-001">
    ${renderSectionHead(
      'Evidence and provenance',
      'Make comparative assumptions explicit before broader phylogenetic expansion',
      'The current approach favors transparent homolog reasoning, route logic, and species coverage over synthetic completeness.'
    )}
    <div class="evidence-grid">
      <article class="card">
        <h3>Current evidence rails</h3>
        <div class="metric-grid">
          ${evidenceHighlights
            .map(
              (item) => `<article class="metric-card">
                <span>${item.label}</span>
                <strong>${item.value}</strong>
                <p>${item.detail}</p>
              </article>`
            )
            .join('')}
        </div>
      </article>
      <article class="card">
        <h3>Provenance timeline</h3>
        <ol class="timeline-list">
          ${provenanceHistory.map((item) => `<li>${item}</li>`).join('')}
        </ol>
      </article>
      <article class="card">
        <h3>Methods and resources</h3>
        <ul class="key-list">
          ${methodsResources.map((item) => `<li><strong>${item.title}:</strong> ${item.detail}</li>`).join('')}
        </ul>
      </article>
    </div>
  </section>`;
}

export function renderPortfolioSection() {
  const relatedSites = databasePortfolio.filter((site) => site.id !== siteMeta.siteId);

  return `<section class="section-block" id="LE-PORTFOLIO-001">
    ${renderSectionHead(
      'Portfolio context',
      'lungevo is one axis of a four-database system',
      'The technical base can be shared, but the scientific mission, filters, and question framing must remain distinct.'
    )}
    <div class="portfolio-grid">
      ${relatedSites
        .map(
          (site) => `<a class="portfolio-card card" href="${bundleHref(site.id)}">
            <span>${site.axis}</span>
            <h3>${site.label}</h3>
            <p>${site.summary}</p>
            <strong>${site.status}</strong>
            <small>${site.customDomain}</small>
          </a>`
        )
        .join('')}
    </div>
  </section>`;
}

export function renderBundleBridgeSection(routeId, moduleId = 'LE-BRIDGE-001') {
  const links = bundleCrossLinks[routeId] ?? [];

  if (!links.length) return '';

  return `<section class="section-block" id="${moduleId}">
    ${renderSectionHead(
      'Bundle links',
      'Follow complementary routes across the four lung databases',
      'This page is cross-linked to the other portals so evolutionary questions can stay connected to development, infection, and cancer views.'
    )}
    <div class="bundle-bridge-grid">
      ${links
        .map((link) => {
          const site = bundleSiteById(link.siteId);
          if (!site) return '';
          return `<a class="bundle-bridge-card card" href="${bundleHref(link.siteId, link.route)}">
            <span>${site.axis} · ${site.label}</span>
            <h3>${link.title}</h3>
            <p>${link.summary}</p>
            <strong>${site.customDomain}</strong>
          </a>`;
        })
        .join('')}
    </div>
  </section>`;
}

export function renderPageBanner(routeId) {
  const copy = routeCopy[routeId];

  return `<section class="page-banner card">
    <p class="eyebrow">${copy.eyebrow}</p>
    <h1>${copy.title}</h1>
    <p>${copy.description}</p>
  </section>`;
}

export function renderHomePage() {
  return `<main class="page-shell page-home">
    ${renderHeroSection()}
    ${renderSpeciesSection({ compact: true })}
    ${renderHomologySection({ compact: true })}
    ${renderProgramSection({ compact: true })}
    ${renderOrthologSection({ compact: true })}
    ${renderDatasetSection({ compact: true })}
    ${renderBundleBridgeSection('home')}
    ${renderPortfolioSection()}
  </main>`;
}

export function renderSpeciesPage(selectedSpecies = 'human', mode = 'light') {
  return `<main class="page-shell">
    ${renderPageBanner('species')}
    ${renderSpeciesViewerSection(selectedSpecies, mode)}
    ${renderSpeciesSection()}
    <section class="section-block card" id="LE-QUESTION-001">
      ${renderSectionHead(
        'Core evolutionary questions',
        'Species pages should answer concrete comparative questions',
        'The species route exists to connect anatomy, clade position, and respiratory cell-state interpretation.'
      )}
      <ul class="key-list">
        ${coreQuestions.map((question) => `<li>${question}</li>`).join('')}
      </ul>
    </section>
    ${renderBundleBridgeSection('species')}
  </main>`;
}

export function renderProgramsPage() {
  return `<main class="page-shell">
    ${renderPageBanner('programs')}
    ${renderProgramSection()}
    <section class="section-block card" id="LE-RULES-001">
      ${renderSectionHead(
        'Comparative reading rules',
        'Conserved does not mean identical and divergent does not mean unrelated',
        'Programs should be interpreted through the joint lens of ortholog evidence, respiratory structure, and species-specific innovation.'
      )}
      <ul class="key-list">
        <li>Use conserved labels for shared respiratory logic supported across multiple species anchors.</li>
        <li>Use rewired or specialized labels when function persists but anatomy or terminal state execution changes.</li>
        <li>Use analogous labels when functional comparison is useful but homology is weaker.</li>
      </ul>
    </section>
    ${renderBundleBridgeSection('programs')}
  </main>`;
}

export function renderOrthologsPage() {
  return `<main class="page-shell">
    ${renderPageBanner('orthologs')}
    ${renderHomologySection()}
    ${renderOrthologSection()}
    <section class="section-block card" id="LE-META-001">
      ${renderSectionHead(
        'Metadata priorities',
        'Ortholog interpretation depends on explicit comparative metadata',
        'These fields drive the MVP homology map, search behavior, and future cross-species filters.'
      )}
      ${renderChipList(metadataPriorities)}
    </section>
    ${renderBundleBridgeSection('orthologs')}
  </main>`;
}

export function renderDatasetsPage() {
  return `<main class="page-shell">
    ${renderPageBanner('datasets')}
    ${renderDatasetSection()}
    ${renderEvidenceSection()}
    ${renderBundleBridgeSection('datasets')}
  </main>`;
}

export function renderDatasetDetailPage(datasetId) {
  const dataset = datasetReleases.find((d) => d.id === datasetId);

  if (!dataset) {
    return `<main class="page-shell">
      <section class="page-banner card">
        <p class="eyebrow">Dataset not found</p>
        <h1>Unknown Dataset</h1>
        <p>The requested dataset ID "${datasetId}" could not be found.</p>
      </section>
    </main>`;
  }

  return `<main class="page-shell dataset-detail-shell" style="width:min(1600px,calc(100% - 16px));margin:0 auto;padding:28px 8px 48px;">
    <section class="page-banner card dataset-detail-banner">
      <p class="eyebrow">CROSS-SPECIES · ${datasetId}</p>
      <h1>Comparative Lung Evolution Dataset</h1>
      <p>${dataset.note}</p>
    </section>

    <section class="section-block">
      <article class="card data-download-card">
        <div class="download-card-wrapper">
          <div class="download-table-controls">
            <input
              type="text"
              class="download-search-input"
              data-download-search
              placeholder="Search across all columns..."
              aria-label="Search dataset table"
            />
            <button type="button" class="ghost download-reset-btn" data-download-reset>Reset all filters</button>
          </div>
          <div class="table-container">
            <table class="data-table download-table" data-download-table>
              <thead>
                <tr>
                  <th>NUMBER <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="0"></th>
                  <th>SPECIES <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="1"></th>
                  <th>ATLAS <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="2"></th>
                  <th>TISSUE <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="3"></th>
                  <th>STATUS <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="4"></th>
                  <th>PLATFORM <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="5"></th>
                  <th>SEQ-TYPE <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="6"></th>
                  <th>YEAR <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="7"></th>
                  <th>ACCESSION <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="8"></th>
                  <th>LINK <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="9"></th>
                  <th>DATASETS <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="10"></th>
                  <th>DOI <input type="text" class="col-filter-input" placeholder="Filter..." data-col-filter="11"></th>
                  <th>SHARE</th>
                </tr>
              </thead>
              <tbody data-download-tbody>
                <!-- Data populated by bindDownloadTableFilters -->
              </tbody>
            </table>
          </div>
        </div>
      </article>
    </section>
  </main>`;
}

export function renderAboutPage() {
  return `<main class="page-shell">
    ${renderPageBanner('about')}
    <section class="split-grid">
      <article class="card">
        <h2>Scientific mission</h2>
        <p>${siteMeta.mission}</p>
        <p>${siteMeta.focus}</p>
      </article>
      <article class="card">
        <h2>Target users</h2>
        <ul class="key-list">
          ${targetUsers.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </article>
      <article class="card">
        <h2>Scope boundaries</h2>
        <ul class="key-list">
          ${scopeBoundaries.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </article>
      <article class="card">
        <h2>Launch checklist</h2>
        <ul class="key-list">
          ${launchChecklist.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </article>
    </section>
    ${renderBundleBridgeSection('about')}
    ${renderPortfolioSection()}
  </main>`;
}

function orthologMatches(marker, query) {
  const haystack = [
    marker.gene,
    marker.homologGroup,
    marker.speciesFocus,
    marker.interpretation,
    marker.program,
    marker.summary
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query.toLowerCase());
}

export function initOrthologSearch() {
  const roots = document.querySelectorAll('[data-ortholog-search-root]');

  roots.forEach((root) => {
    if (root.dataset.bound === 'true') return;

    const input = root.querySelector('[data-ortholog-search]');
    const results = root.querySelector('[data-ortholog-results]');
    const reset = root.querySelector('[data-ortholog-reset]');
    const suggestionButtons = root.querySelectorAll('[data-ortholog-suggestion]');
    const limit = Number(root.dataset.limit || '0');

    if (!input || !results) return;

    function update(query = input.value.trim()) {
      const matches = query
        ? orthologMarkerCatalog.filter((marker) => orthologMatches(marker, query))
        : orthologMarkerCatalog;
      results.innerHTML = renderOrthologResults(matches, { limit });
    }

    input.addEventListener('input', () => update());
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        update();
      }
    });

    reset?.addEventListener('click', () => {
      input.value = '';
      update('');
    });

    suggestionButtons.forEach((button) => {
      button.addEventListener('click', () => {
        input.value = button.dataset.orthologSuggestion || '';
        update(input.value);
      });
    });

    update();
    root.dataset.bound = 'true';
  });
}
