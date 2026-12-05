/**
 * ==============================================================================
 * Dynamic Project Artwork Graphic Component (DynamicArtGraphic.jsx)
 * ==============================================================================
 *
 * Fully driven by `portfolioData.js`:
 * - If `project.image` is set (and loads cleanly), renders that image.
 * - Otherwise renders the coded chart (`kpi_bars`, `donut_chart`, `billing_chart`)
 *   using values from `project.artData`.
 */
import React, { useState, useEffect } from 'react';

export function DynamicArtGraphic({ project, index = 0 }) {
  const imageSrc = project?.image || project?.thumbnail_url || '';
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageSrc]);

  if (imageSrc && !imgFailed) {
    return (
      <img
        src={imageSrc}
        alt={project?.title || 'Project preview'}
        className="uploaded-thumbnail"
        loading="lazy"
        onError={() => setImgFailed(true)}
      />
    );
  }

  const artType =
    project?.customArtType ||
    project?.custom_art_type ||
    (index % 3 === 0 ? 'kpi_bars' : index % 3 === 1 ? 'donut_chart' : 'billing_chart');
  const art = project?.artData || {};

  if (artType === 'kpi_bars') {
    const kpis = art.kpis || [];
    const bars = art.bars || [];
    const legends = art.legends || [];

    return (
      <>
        {kpis.length > 0 && (
          <div className="mini-kpis">
            {kpis.map((kpi, idx) => (
              <span key={kpi.label || idx}>
                <small>{kpi.label}</small>
                <b>{kpi.value}</b>
                {kpi.trend && <i>{kpi.trend}</i>}
              </span>
            ))}
          </div>
        )}
        {bars.length > 0 && (
          <div className="mini-bars">
            {bars.map((h, j) => (
              <i key={j} style={{ height: `${h}%` }} />
            ))}
          </div>
        )}
        {legends.length > 0 && (
          <div className="mini-legend">
            {legends.map((item) => (
              <React.Fragment key={item}>
                <i /> {item}{' '}
              </React.Fragment>
            ))}
          </div>
        )}
      </>
    );
  }

  if (artType === 'donut_chart') {
    const labels = art.labels || [];

    return (
      <>
        <div className="donut-row">
          <div className="donut">
            <span>
              {art.centerValue || ''}
              {art.centerLabel && <small>{art.centerLabel}</small>}
            </span>
          </div>
          {labels.length > 0 && (
            <div className="donut-labels">
              {labels.map((label) => (
                <span key={label}>
                  <i /> {label}
                </span>
              ))}
            </div>
          )}
        </div>
        {art.linePath && (
          <div className="mini-line">
            <svg viewBox="0 0 280 70" preserveAspectRatio="none">
              <path
                d={art.linePath}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
              />
            </svg>
          </div>
        )}
      </>
    );
  }

  const billingBars = art.bars || [];
  const footerLabels = art.footerLabels || [];

  return (
    <>
      <div className="billing-head">
        <span>{art.heading || ''}</span>
        <b>{art.badge || ''}</b>
      </div>
      {billingBars.length > 0 && (
        <div className="billing-chart">
          {billingBars.map((h, j) => (
            <i key={j} style={{ height: `${h}%` }} />
          ))}
        </div>
      )}
      {footerLabels.length > 0 && (
        <div className="billing-foot">
          {footerLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      )}
    </>
  );
}
