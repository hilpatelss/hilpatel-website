/**
 * ==============================================================================
 * Dynamic Project Artwork Graphic Component (DynamicArtGraphic.jsx)
 * ==============================================================================
 *
 * Renders either an explicit project screenshot image (when `project.image` is set)
 * or a clean CSS/SVG mini analytics visualization matching the project theme.
 */
import React from 'react';

export function DynamicArtGraphic({ project, index = 0 }) {
  const imageSrc = project?.image || project?.thumbnail_url;
  const artTypeRaw = project?.customArtType || project?.custom_art_type;

  if (imageSrc && (artTypeRaw === 'custom_image' || !artTypeRaw)) {
    return (
      <img
        src={imageSrc}
        alt={project?.title || 'Project preview'}
        className="uploaded-thumbnail"
        loading="lazy"
      />
    );
  }

  const artType =
    artTypeRaw || (index % 3 === 0 ? 'kpi_bars' : index % 3 === 1 ? 'donut_chart' : 'billing_chart');

  if (artType === 'kpi_bars') {
    return (
      <>
        <div className="mini-kpis">
          <span>
            <small>FOCUS SCORE</small>
            <b>78.4</b>
            <i>↗</i>
          </span>
          <span>
            <small>SCREEN TIME</small>
            <b>5.2h</b>
            <i>↘</i>
          </span>
        </div>
        <div className="mini-bars">
          {[34, 54, 42, 70, 48, 82, 64, 91, 73, 60, 86, 75].map((h, j) => (
            <i key={j} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mini-legend">
          <i /> Usage trends <i /> Focus metrics
        </div>
      </>
    );
  }

  if (artType === 'donut_chart') {
    return (
      <>
        <div className="donut-row">
          <div className="donut">
            <span>
              24.6<small>AVG BMI</small>
            </span>
          </div>
          <div className="donut-labels">
            <span><i /> Low risk</span>
            <span><i /> Moderate</span>
            <span><i /> Elevated</span>
          </div>
        </div>
        <div className="mini-line">
          <svg viewBox="0 0 280 70" preserveAspectRatio="none">
            <path
              d="M0 55 C28 42 37 52 62 34 S94 43 118 28 S153 45 179 19 S213 28 238 15 S260 20 280 5"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
            />
          </svg>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="billing-head">
        <span>MONTHLY REVENUE</span>
        <b>₹ Dashboard</b>
      </div>
      <div className="billing-chart">
        {[35, 52, 46, 66, 58, 78, 70, 91].map((h, j) => (
          <i key={j} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="billing-foot">
        <span>Customer insights</span>
        <span>Billing performance</span>
      </div>
    </>
  );
}
