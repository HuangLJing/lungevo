import React, { useEffect, useMemo, useState } from 'react';
import { json } from 'd3-fetch';
import SingleCellPlot from './SingleCellPlot.jsx';

const COMPARTMENTS = [
  { id: 'mesenchymal', label: 'Mesenchymal', tone: '#f97316' },
  { id: 'epithelial',  label: 'Epithelial',  tone: '#3b82f6' },
  { id: 'endothelial', label: 'Endothelial', tone: '#ef4444' },
  { id: 'immune',      label: 'Immune',      tone: '#22c55e' }
];

function getInitialCompartment() {
  const fallback = COMPARTMENTS[0].id;
  if (typeof window === 'undefined') return fallback;
  const compartment = new URLSearchParams(window.location.search).get('compartment');
  return COMPARTMENTS.some((item) => item.id === compartment) ? compartment : fallback;
}

function getInitialMode() {
  if (typeof window === 'undefined') return 'light';
  const mode = new URLSearchParams(window.location.search).get('mode');
  return mode === 'dark' ? 'dark' : 'light';
}

function hslToRgba(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h * 12) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [f(0), f(8), f(4), 220];
}

function viridisColor(tRaw) {
  const t = Math.max(0, Math.min(1, tRaw));
  const stops = [
    [0.0, [68, 1, 84]],
    [0.25, [59, 82, 139]],
    [0.5, [33, 145, 140]],
    [0.75, [94, 201, 98]],
    [1.0, [253, 231, 37]]
  ];

  for (let i = 1; i < stops.length; i += 1) {
    const [t1, c1] = stops[i - 1];
    const [t2, c2] = stops[i];
    if (t <= t2) {
      const p = (t - t1) / (t2 - t1 || 1);
      return [
        Math.round(c1[0] + (c2[0] - c1[0]) * p),
        Math.round(c1[1] + (c2[1] - c1[1]) * p),
        Math.round(c1[2] + (c2[2] - c1[2]) * p),
        225
      ];
    }
  }
  return [253, 231, 37, 225];
}

function categoryColor(category) {
  let hash = 0;
  for (let i = 0; i < category.length; i += 1) hash = (hash * 31 + category.charCodeAt(i)) >>> 0;
  return hslToRgba((hash % 360) / 360, 0.65, 0.52);
}

export default function App() {
  const [selectedCompartment, setSelectedCompartment] = useState(getInitialCompartment);
  const [viewerMode] = useState(getInitialMode);
  const [baseData, setBaseData] = useState([]);
  const [obsColumns, setObsColumns] = useState({});
  const [obsFields, setObsFields] = useState([]);
  const [colorField, setColorField] = useState('');
  const [loading, setLoading] = useState(false);
  const [dataMeta, setDataMeta] = useState(null);
  const [showCellTypeSidebar, setShowCellTypeSidebar] = useState(true);
  const [hiddenCategories, setHiddenCategories] = useState(new Set());

  // Load compartment data dynamically
  useEffect(() => {
    let cancelled = false;

    async function loadCompartmentData() {
      setLoading(true);
      const base = import.meta.env.BASE_URL || './';

      try {
        const [umapColumns, metadata] = await Promise.all([
          json(`${base}data/${selectedCompartment}/umap_columns.json`),
          json(`${base}data/${selectedCompartment}/metadata.json`)
        ]);

        if (cancelled) return;

        const x = umapColumns?.x || [];
        const y = umapColumns?.y || [];
        const cellType = umapColumns?.cell_type || [];
        const n = Math.min(x.length, y.length);

        const points = new Array(n);
        for (let i = 0; i < n; i += 1) {
          points[i] = {
            id: i,
            x: Number(x[i]),
            y: Number(y[i]),
            cell_type: String(cellType[i] ?? 'unknown')
          };
        }

        setBaseData(points);
        setObsColumns(umapColumns?.obs || {});
        setDataMeta(metadata);

        const fields = metadata?.obs_fields || [
          { name: 'cell_type', kind: 'categorical' }
        ];
        setObsFields(fields);
        setColorField(metadata?.default_color_field || 'cell_type');
      } catch (err) {
        console.error(`Failed to load data for ${selectedCompartment}:`, err);
        if (!cancelled) {
          setBaseData([]);
          setObsColumns({});
          setObsFields([]);
          setColorField('');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadCompartmentData();
    return () => { cancelled = true; };
  }, [selectedCompartment]);

  useEffect(() => {
    document.body.setAttribute('data-mode', viewerMode);
  }, [viewerMode]);

  // Reset hidden categories when color field or compartment changes
  useEffect(() => {
    setHiddenCategories(new Set());
  }, [colorField, selectedCompartment]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('compartment', selectedCompartment);
    url.searchParams.set('mode', viewerMode);
    window.history.replaceState({}, '', url);
    window.parent?.postMessage(
      { type: 'lungevo-compartment-change', compartment: selectedCompartment },
      '*'
    );
  }, [selectedCompartment, viewerMode]);

  const obsColor = useMemo(() => {
    if (!colorField) return [];
    if (colorField === 'cell_type') return baseData.map((d) => d.cell_type);
    return obsColumns[colorField] || [];
  }, [colorField, baseData, obsColumns]);

  const coloredData = useMemo(() => {
    const obsNumeric = obsColor.map((x) => Number(x)).filter((x) => Number.isFinite(x));
    const obsMin = obsNumeric.length ? Math.min(...obsNumeric) : 0;
    const obsMax = obsNumeric.length ? Math.max(...obsNumeric) : 1;

    return baseData.map((d, i) => {
      if (obsColor.length) {
        const label = obsColor[i];
        if (label === null || label === undefined || label === '') {
          return { ...d, color: [130, 130, 130, 180] };
        }
        if (!Number.isNaN(Number(label)) && String(label).trim() !== '') {
          const num = Number(label);
          const t = obsMax > obsMin ? (num - obsMin) / (obsMax - obsMin) : 0.5;
          return { ...d, color: viridisColor(t) };
        }
        return { ...d, color: categoryColor(String(label)) };
      }
      return { ...d, color: [140, 140, 140, 160] };
    });
  }, [baseData, obsColor]);

  // Group panel: unique categories for current color field
  const uniqueCategories = useMemo(() => {
    if (!colorField) return [];
    const cats = new Set(obsColor);
    cats.delete(null);
    cats.delete(undefined);
    cats.delete('');
    const numeric = Array.from(cats).every((c) => !Number.isNaN(Number(c)));
    return Array.from(cats).sort((a, b) => {
      if (numeric) return Number(a) - Number(b);
      return String(a).localeCompare(String(b));
    });
  }, [obsColor, colorField]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const label of obsColor) {
      if (label !== null && label !== undefined && label !== '') {
        counts[label] = (counts[label] || 0) + 1;
      }
    }
    return counts;
  }, [obsColor]);

  const categoryColors = useMemo(() => {
    const map = {};
    for (const cat of uniqueCategories) {
      map[cat] = categoryColor(cat);
    }
    return map;
  }, [uniqueCategories]);

  // Filter out hidden categories from the rendered data
  const sidebarFilteredData = useMemo(() => {
    if (!showCellTypeSidebar || hiddenCategories.size === 0) return coloredData;
    return coloredData.filter((d) => {
      const label = obsColor[d.id];
      return !hiddenCategories.has(label);
    });
  }, [coloredData, hiddenCategories, showCellTypeSidebar, obsColor]);

  function toggleCategory(cat) {
    setHiddenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }

  function showAll() { setHiddenCategories(new Set()); }
  function hideAll() { setHiddenCategories(new Set(uniqueCategories)); }

  const activeCompartmentLabel =
    COMPARTMENTS.find((item) => item.id === selectedCompartment)?.label ?? 'Mesenchymal';
  const activeCompartmentTone =
    COMPARTMENTS.find((item) => item.id === selectedCompartment)?.tone ?? '#888';

  return (
    <div className="app-wrap" data-mode={viewerMode}>
      <header>
        <h2>Single-Cell Data Viewer</h2>
        <p>
          {viewerMode === 'dark' ? 'Dark' : 'Light'} mode &middot;
          Real UMAP coordinates from GSE178360 lung development dataset (cell-type compartments).
        </p>
      </header>
      <div className="dashboard-layout">
        <div>
          <div className="panel">
            <h3>Cell Compartments</h3>
            <p className="hint">
              Switch between four major lung cell compartments with real UMAP coordinates
              and louvain cluster annotations extracted from the GSE178360 dataset.
            </p>
            <div className="species-button-grid">
              {COMPARTMENTS.map((comp) => (
                <button
                  key={comp.id}
                  className={`species-button ${selectedCompartment === comp.id ? 'active' : ''}`}
                  style={{ '--speciesTone': comp.tone }}
                  onClick={() => setSelectedCompartment(comp.id)}
                >
                  {comp.label}
                </button>
              ))}
            </div>
            <div className="stage-badge">
              Compartment:{' '}
              <span style={{ color: activeCompartmentTone, fontWeight: 600 }}>
                {activeCompartmentLabel}
              </span>
              {dataMeta && <span style={{ marginLeft: 8, opacity: 0.7 }}>({dataMeta.n_cells?.toLocaleString() ?? baseData.length.toLocaleString()} cells)</span>}
            </div>
          </div>
          <div className="panel" style={{ marginTop: 12 }}>
            <h3>Color Controls</h3>
            <label>Obs metadata field</label>
            <select
              value={colorField}
              onChange={(e) => setColorField(e.target.value)}
            >
              <option value="">(coordinates only)</option>
              {obsFields.map((f) => (
                <option key={f.name} value={f.name}>
                  {f.name} ({f.kind})
                </option>
              ))}
            </select>
            <p className="hint" style={{ marginTop: 8 }}>
              {colorField
                ? `Colored by ${colorField} — real louvain cluster annotations`
                : 'Coordinate-only rendering (no coloring)'}
            </p>
            <p className="hint" style={{ fontSize: '0.75rem', color: 'var(--text-dim, #888)' }}>
              Dataset: GSE178360 &middot; {activeCompartmentLabel} compartment &middot;
              {dataMeta?.n_cells?.toLocaleString() ?? '?'} cells
            </p>
            {colorField && uniqueCategories.length > 0 && (
              <button className="sidebar-toggle-btn"
                onClick={() => setShowCellTypeSidebar((v) => !v)}>
                {showCellTypeSidebar ? 'Hide' : 'Show'} group panel ({uniqueCategories.length})
              </button>
            )}
          </div>
        </div>
        {loading ? (
          <div className="panel plot-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p>Loading {activeCompartmentLabel} data&hellip;</p>
          </div>
        ) : (
          <SingleCellPlot
            data={sidebarFilteredData}
            compartmentLabel={activeCompartmentLabel}
            showSidebar={showCellTypeSidebar}
            uniqueCategories={uniqueCategories}
            categoryCounts={categoryCounts}
            categoryColors={categoryColors}
            hiddenCategories={hiddenCategories}
            onToggleCategory={toggleCategory}
            onShowAll={showAll}
            onHideAll={hideAll}
          />
        )}
      </div>
    </div>
  );
}
