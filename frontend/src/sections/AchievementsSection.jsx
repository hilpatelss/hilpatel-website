import React from 'react';
import { BarChart3, Search, Database, Award } from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function AchievementsSection() {
  const section = portfolioData?.achievementsSection || {};
  const achievements = portfolioData?.achievements || [];

  const renderIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'search':
        return <Search size={20} aria-hidden="true" />;
      case 'database':
        return <Database size={20} aria-hidden="true" />;
      case 'award':
        return <Award size={20} aria-hidden="true" />;
      case 'barchart3':
      default:
        return <BarChart3 size={20} aria-hidden="true" />;
    }
  };

  return (
    <section className="section-block achievements-section" id="achievements">
      <div className="section-wrap">
        <div className="section-heading reveal">
          <span className="section-index">{section.indexLabel || ''}</span>
          <h2>
            {section.titleLine1 || ''}
            <br />
            <span>{section.titleLine2 || ''}</span>
          </h2>
        </div>

        <div className="achievement-grid reveal">
          {achievements.length > 0 ? (
            achievements.map((item, idx) => (
              <article key={item.id || idx}>
                <span className="achievement-no">{item.number || `0${idx + 1}`}</span>
                <div className="achievement-icon">
                  {renderIcon(item.iconName)}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))
          ) : (
            <div className="empty-state" style={{ padding: '2rem 0', opacity: 0.7, gridColumn: '1 / -1' }}>
              <p>{section.emptyMessage || 'No achievements listed at this time.'}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
