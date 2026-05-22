import React, { useEffect, useRef } from 'react';

export default function SingleCellPlot({
  data,
  compartmentLabel,
  showSidebar,
  uniqueCategories,
  categoryCounts,
  categoryColors,
  hiddenCategories,
  onToggleCategory,
  onShowAll,
  onHideAll
}) {
  const canvasRef = useRef(null);

  // Render UMAP on canvas — fills the full plot-main container (match lunginf style)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const computed = getComputedStyle(document.body);
    const canvasFill = computed.getPropertyValue('--viewer-canvas').trim() || '#0b1220';

    const width = canvas.clientWidth || 900;
    const height = canvas.clientHeight || 560;
    canvas.width = width;
    canvas.height = height;

    ctx.fillStyle = canvasFill;
    ctx.fillRect(0, 0, width, height);

    if (!data || !data.length) return;

    const minX = Math.min(...data.map((d) => d.x));
    const maxX = Math.max(...data.map((d) => d.x));
    const minY = Math.min(...data.map((d) => d.y));
    const maxY = Math.max(...data.map((d) => d.y));

    const spanX = Math.max(maxX - minX, 1e-6);
    const spanY = Math.max(maxY - minY, 1e-6);
    const pad = 16;

    // Adaptive point size — smaller, crisper points matching lunginf style
    const n = data.length;
    const ptSize = n < 3000 ? 1.8 : n < 10000 ? 1.5 : n < 30000 ? 1.3 : 1.2;

    for (const d of data) {
      const px = ((d.x - minX) / spanX) * (width - pad * 2) + pad;
      const py = height - (((d.y - minY) / spanY) * (height - pad * 2) + pad);
      const c = d.color || [120, 120, 120, 220];
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},0.82)`;
      ctx.fillRect(px, py, ptSize, ptSize);
    }
  }, [data]);

  return (
    <div className="panel plot-panel plot-panel--with-sidebar">
      <div className="plot-main">
        <h3>
          UMAP Scatterplot
          <span className="plot-count">
            {' '}&mdash; {compartmentLabel}{' '}
            ({data.length.toLocaleString()} cells)
          </span>
        </h3>
        <p className="hint source-note">
          Real {compartmentLabel} compartment coordinates from GSE178360 lung development data.
        </p>
        <canvas ref={canvasRef} className="umap-canvas" />
      </div>

        {showSidebar && uniqueCategories.length > 0 && (
          <div className="cell-type-sidebar">
            <div className="sidebar-header">
              <h4>Group</h4>
              <div className="sidebar-actions">
                <button className="sidebar-btn" onClick={onShowAll}>Show All</button>
                <button className="sidebar-btn" onClick={onHideAll}>Hide All</button>
              </div>
            </div>
            <p className="sidebar-hint">Click to toggle visibility</p>
            <div className="cell-type-list">
              {uniqueCategories.map((cat) => {
                const isHidden = hiddenCategories.has(cat);
                const color = categoryColors[cat] || [130, 130, 130, 180];
                const count = categoryCounts[cat] || 0;
                return (
                  <button
                    key={cat}
                    className={`cell-type-item ${isHidden ? 'cell-type-item--hidden' : ''}`}
                    onClick={() => onToggleCategory(cat)}
                    title={`${cat}: ${count.toLocaleString()} cells${isHidden ? ' (hidden)' : ''}`}
                  >
                    <span
                      className="cell-type-swatch"
                      style={{
                        backgroundColor: isHidden ? 'transparent' : `rgba(${color[0]},${color[1]},${color[2]},0.9)`,
                        border: isHidden ? '2px dashed #666' : 'none',
                      }}
                    />
                    <span className="cell-type-name">{cat}</span>
                    <span className="cell-type-count">{count.toLocaleString()}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
    </div>
  );
}
