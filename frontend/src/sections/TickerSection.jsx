/**
 * ==============================================================================
 * Marquee Ticker Section (TickerSection.jsx)
 * ==============================================================================
 */
import React from 'react';
import portfolioData from '../data/portfolioData';

export function TickerSection() {
  const tickerList =
    portfolioData?.ticker?.length > 0
      ? portfolioData.ticker
      : [
          'PYTHON',
          'SQL',
          'POWER BI',
          'EXCEL',
          'PANDAS',
          'DAX',
          'POSTGRESQL',
          'DATA STORYTELLING',
          'DATA CLEANING',
        ];

  const trackItems = [...tickerList, ...tickerList];

  return (
    <section className="ticker-section" aria-label="Core tools">
      <div className="ticker">
        <div className="ticker-track">
          {trackItems.map((item, idx) => (
            <span key={idx} aria-hidden={idx >= tickerList.length ? 'true' : undefined}>
              <i /> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
