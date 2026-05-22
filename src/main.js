import { cssVarsFor } from './theme.js';
import {
  renderAboutPage,
  renderDatasetsPage,
  renderDatasetDetailPage,
  renderHomePage,
  renderOrthologsPage,
  renderProgramsPage,
  renderSpeciesPage,
  initOrthologSearch
} from './modules.js';
import { databasePortfolio, navigationItems, siteMeta, speciesBackbone } from './data.js';
import { normalizeRoute, routeFromHash, parseDatasetDetailRoute } from './router.js';
import { lungevoDownloadRows, lungevoColumnConfig } from './lungevo_download_data.js';

let route = routeFromHash(window.location.hash);
let datasetDetailId = null;
// Check for dataset detail route on initial load
(function initRoute() {
  const detail = parseDatasetDetailRoute(window.location.hash);
  if (detail) {
    datasetDetailId = detail.datasetId;
    route = 'datasets';
  }
})();
let mode = 'light';
let viewerSpecies = speciesBackbone[0].id;
let mobileNavOpen = false;

const institutionalLinks = [
  {
    label: 'Home',
    href: 'http://www.gznl.org/',
    icon: './src/assets/header/home.svg'
  },
  {
    label: 'Database',
    href: 'https://www.gznl.org/database/',
    icon: './src/assets/header/database.svg'
  },
  {
    label: 'Research',
    href: 'https://www.gznl.org/research/',
    icon: './src/assets/header/research.svg'
  },
  {
    label: 'About us',
    href: 'https://www.gznl.org/aboutus/',
    icon: './src/assets/header/aboutus.svg'
  },
  {
    label: 'GZNL-RDC',
    href: 'https://gzlab.ac.cn/',
    icon: './src/assets/header/gznl2.svg'
  }
];

function setTheme(modeKey) {
  const styleTag = document.getElementById('theme-vars') ?? document.createElement('style');
  styleTag.id = 'theme-vars';
  styleTag.textContent = `:root { ${cssVarsFor(siteMeta.defaultTheme, modeKey)} }`;
  document.head.appendChild(styleTag);
  document.body.setAttribute('data-mode', modeKey);
}

function currentRouteLabel() {
  return navigationItems.find((item) => item.id === route)?.label ?? 'Home';
}

function bundleHomeHref(site) {
  return `${site.url}#home`;
}

function renderBundleSwitcher() {
  return `<div class="bundle-switcher">
    <div class="bundle-switcher-head">
      <span class="bundle-switcher-title">Lung Database Bundle</span>
      <span class="bundle-domain">${siteMeta.customDomain}</span>
    </div>
    <div class="bundle-links" aria-label="Four lung database bundle switcher">
      ${databasePortfolio
        .map(
          (site) => `<a
            class="bundle-pill ${site.id === siteMeta.siteId ? 'active' : ''}"
            href="${bundleHomeHref(site)}"
            ${site.id === siteMeta.siteId ? 'aria-current="page"' : ''}
          >
            <span class="bundle-pill-label">${site.label}</span>
            <small>${site.axis}</small>
          </a>`
        )
        .join('')}
    </div>
  </div>`;
}

function renderHeader() {
  return `<header class="app-header">
    <div class="institutional-nav">
      ${institutionalLinks
        .map(
          (item) => `<a class="institutional-link" href="${item.href}" target="_blank" rel="noopener noreferrer">
            <img src="${item.icon}" alt="" />
            <span>${item.label}</span>
          </a>`
        )
        .join('')}
    </div>
    <div class="top-nav">
      <div class="brand-block">
        <div class="brand-mark">LE</div>
        <div>
          <p class="eyebrow">Evolution axis</p>
          <div class="brand-title">${siteMeta.label}</div>
          <p class="brand-copy">${siteMeta.strapline}</p>
        </div>
      </div>
      <div class="nav-cluster">
        <div class="nav-utility-row">
          ${renderBundleSwitcher()}
          <div class="nav-actions">
            <button type="button" class="ghost mode-toggle" id="mode-switcher">
              ${mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            </button>
            <button
              type="button"
              class="ghost nav-toggle"
              id="nav-menu-toggle"
              aria-expanded="${mobileNavOpen ? 'true' : 'false'}"
              aria-controls="site-navigation"
            >
              ${mobileNavOpen ? 'Close menu' : 'Open menu'}
            </button>
          </div>
        </div>
        <nav class="nav-list ${mobileNavOpen ? 'open' : ''}" id="site-navigation" aria-label="lungevo navigation">
          ${navigationItems
            .map(
              (item) => `<button
                type="button"
                class="nav-btn ${item.id === route ? 'active' : ''}"
                data-route="${item.id}"
                title="${item.kicker}"
                aria-current="${item.id === route ? 'page' : 'false'}"
              >
                <span class="nav-label">${item.label}</span>
                <span class="nav-tooltip" role="tooltip">${item.kicker}</span>
              </button>`
            )
            .join('')}
        </nav>
      </div>
    </div>
  </header>`;
}

function renderFooter() {
  return `<footer class="black-footer">
    <div class="black-footer-inner">
      <div class="footer-stack">
        <div class="footer-row">
          <span>© RNAcentre</span>
          <span class="sep">|</span>
          <a href="https://www.rnacentre.org/" target="_blank" rel="noopener noreferrer">www.rnacentre.org</a>
        </div>
        <div class="footer-row footer-address">
          <span class="footer-heading">Address</span>
          <span class="footer-address-text">Building F, Guangzhou National Laboratory 9 Xingdao North Road, Guangzhou International Bio Island, Haizhu District, Guangzhou, Guangdong, China.</span>
        </div>
        <div class="footer-row footer-bundle">
          <span class="footer-heading">Bundle</span>
          ${databasePortfolio
            .map(
              (site) => `<a href="${bundleHomeHref(site)}" ${site.id === siteMeta.siteId ? 'aria-current="page"' : ''}>${site.label}</a>`
            )
            .join('')}
        </div>
        <div class="footer-row footer-domain">
          <span class="footer-heading">GitHub Pages</span>
          <a href="${siteMeta.githubPagesUrl}" target="_blank" rel="noopener noreferrer">${siteMeta.githubPagesUrl}</a>
          <span class="sep">|</span>
          <span class="footer-heading">Custom domain</span>
          <strong>${siteMeta.customDomain}</strong>
        </div>
      </div>
    </div>
  </footer>`;
}

function pageFor(name) {
  if (datasetDetailId) return renderDatasetDetailPage(datasetDetailId);
  const safeRoute = normalizeRoute(name);
  if (safeRoute === 'species') return renderSpeciesPage(viewerSpecies, mode);
  if (safeRoute === 'programs') return renderProgramsPage();
  if (safeRoute === 'orthologs') return renderOrthologsPage();
  if (safeRoute === 'datasets') return renderDatasetsPage();
  if (safeRoute === 'about') return renderAboutPage();
  return renderHomePage();
}

function bindNavigation() {
  document.querySelectorAll('[data-route]').forEach((element) => {
    element.addEventListener('click', () => {
      const nextRoute = normalizeRoute(element.getAttribute('data-route'));
      mobileNavOpen = false;

      if (route === nextRoute && window.location.hash === `#${nextRoute}`) {
        render({ preserveScroll: true });
        return;
      }

      route = nextRoute;
      window.location.hash = route;
    });
  });
}

function bindDatasetRows() {
  document.querySelectorAll('[data-href]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const href = el.getAttribute('data-href');
      window.location.hash = href.replace('./#', '');
    });
  });
}

function bindViewerMessages() {
  if (window.__lungevoViewerListenerBound) return;

  window.addEventListener('message', (event) => {
    const payload = event.data;
    if (!payload || payload.type !== 'lungevo-species-change') return;
    if (!speciesBackbone.some((species) => species.id === payload.species)) return;
    viewerSpecies = payload.species;
  });

  window.__lungevoViewerListenerBound = true;
}

function bindModeToggle() {
  document.getElementById('mode-switcher')?.addEventListener('click', () => {
    mode = mode === 'light' ? 'dark' : 'light';
    render({ preserveScroll: true });
  });
}

function bindMenuToggle() {
  document.getElementById('nav-menu-toggle')?.addEventListener('click', () => {
    mobileNavOpen = !mobileNavOpen;
    render({ preserveScroll: true });
  });
}

function bindExpandDrawers() {
  document.querySelectorAll('.stage-inline-expand').forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');
      const target = document.getElementById(targetId);
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        button.setAttribute('aria-expanded', 'false');
        target?.classList.remove('show');
      } else {
        button.setAttribute('aria-expanded', 'true');
        target?.classList.add('show');
      }
    });
  });
}

function bindDownloadTableFilters() {
  const searchInput = document.querySelector('[data-download-search]');
  const resetBtn = document.querySelector('[data-download-reset]');
  const filterInputs = document.querySelectorAll('[data-col-filter]');
  const tbody = document.querySelector('[data-download-tbody]');
  const table = document.querySelector('[data-download-table]');

  if (!searchInput || !tbody || !table) return;

  function renderCell(row, col) {
    const val = row[col.key] != null ? String(row[col.key]) : '';
    if (col.type === 'link') {
      return val ? `<a href="${val}" target="_blank" rel="noopener noreferrer">link</a>` : '—';
    }
    if (col.type === 'doi') {
      return val ? `<a href="https://doi.org/${val}" target="_blank" rel="noopener noreferrer">${val}</a>` : '—';
    }
    if (col.type === 'download') {
      return val ? `<a href="${val}" target="_blank" rel="noopener noreferrer" class="download-link-btn">Download</a>` : '—';
    }
    return val;
  }

  tbody.innerHTML = lungevoDownloadRows
    .map((r) => `<tr>${lungevoColumnConfig.map((col) => `<td>${renderCell(r, col)}</td>`).join('')}</tr>`)
    .join('');

  function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const colFilters = Array.from(filterInputs).map((input) => input.value.toLowerCase());
    const tableRows = tbody.querySelectorAll('tr');

    tableRows.forEach((row) => {
      const cells = row.querySelectorAll('td');
      if (cells.length === 0) return;

      let matchesSearch = true;
      if (searchTerm) {
        matchesSearch = Array.from(cells).some((cell) => cell.textContent.toLowerCase().includes(searchTerm));
      }

      let matchesColFilters = true;
      if (colFilters.some((f) => f)) {
        matchesColFilters = colFilters.every((filter, i) => {
          if (!filter) return true;
          const cellIndex = i < cells.length ? i : -1;
          if (cellIndex === -1) return true;
          return cells[cellIndex].textContent.toLowerCase().includes(filter);
        });
      }

      row.style.display = matchesSearch && matchesColFilters ? '' : 'none';
    });
  }

  searchInput.addEventListener('input', applyFilters);
  filterInputs.forEach((input) => { input.addEventListener('input', applyFilters); });
  resetBtn?.addEventListener('click', () => {
    searchInput.value = '';
    filterInputs.forEach((input) => { input.value = ''; });
    applyFilters();
  });
}

function render(options = {}) {
  const { preserveScroll = false } = options;
  const previousScrollX = window.scrollX;
  const previousScrollY = window.scrollY;

  setTheme(mode);
  document.title = datasetDetailId
    ? `${siteMeta.label} | ${datasetDetailId}`
    : `${siteMeta.label} | ${currentRouteLabel()}`;
  document.getElementById('app').innerHTML = `${renderHeader()}${pageFor(route)}${renderFooter()}`;

  bindNavigation();
  bindViewerMessages();
  bindModeToggle();
  bindMenuToggle();
  bindExpandDrawers();
  bindDatasetRows();
  initOrthologSearch();
  bindDownloadTableFilters();

  if (preserveScroll) {
    requestAnimationFrame(() => window.scrollTo(previousScrollX, previousScrollY));
  }
}

window.addEventListener('hashchange', () => {
  const detail = parseDatasetDetailRoute(window.location.hash);
  if (detail) {
    datasetDetailId = detail.datasetId;
    route = 'datasets';
  } else {
    datasetDetailId = null;
    route = routeFromHash(window.location.hash);
  }
  mobileNavOpen = false;
  render();
});

render();
