import React from 'react';
import portfolioData from '../data/portfolioData';

export function TickerSection() {
  const tickerList = portfolioData?.ticker || [];
  if (tickerList.length === 0) return null;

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
