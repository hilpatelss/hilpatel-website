import React, { useState, useMemo } from 'react';
import { Award, Search, ArrowDownRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function CertificationsSection() {
  const [certFilter, setCertFilter] = useState('All');
  const [certSearch, setCertSearch] = useState('');

  const section = portfolioData?.certificationsSection || {};
  const certifications = portfolioData?.certifications || [];

  const categories = useMemo(() => {
    const seen = new Set();
    const unique = [];
    for (const cert of certifications) {
      const cat = cert.category?.trim();
      if (cat && !seen.has(cat.toLowerCase())) {
        seen.add(cat.toLowerCase());
        unique.push(cat);
      }
    }
    return ['All', ...unique];
  }, [certifications]);

  const visibleCerts = useMemo(() => {
    const query = certSearch.trim().toLowerCase();
    return certifications.filter((c) => {
      const cat = c.category?.trim() || '';
      const matchesCategory =
        certFilter === 'All' || cat.toLowerCase() === certFilter.toLowerCase();
      const searchTarget = `${c.title || ''} ${c.issuer || ''} ${cat}`.toLowerCase();
      const matchesSearch = !query || searchTarget.includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [certifications, certFilter, certSearch]);

  const hasActiveFilters = certFilter !== 'All' || certSearch.trim() !== '';

  return (
    <section className="section-block cert-section" id="certifications">
      <div className="section-wrap">
        <div className="section-heading reveal">
          <span className="section-index">{section.indexLabel || ''}</span>
          <h2>
            {section.titleLine1 || ''}
            <br />
            <span>{section.titleLine2 || ''}</span>
          </h2>
          {section.headingNote && <p className="heading-note">{section.headingNote}</p>}
        </div>

        <div className="cert-controls reveal">
          <div className="filter-pills">
            {categories.map((c) => (
              <button
                type="button"
                key={c}
                className={certFilter === c ? 'active' : ''}
                onClick={() => setCertFilter(c)}
                aria-pressed={certFilter === c}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="cert-search">
            <Search size={16} aria-hidden="true" />
            <input
              value={certSearch}
              onChange={(e) => setCertSearch(e.target.value)}
              placeholder={section.searchPlaceholder || 'Search certifications'}
              aria-label={section.searchPlaceholder || 'Search certifications'}
            />
          </label>
        </div>

        <div className="cert-grid reveal">
          {visibleCerts.map((c) => {
            const linkUrl = (c.credentialUrl || c.url || c.certificateFile || '').trim();

            return (
              <article
                className={`cert-card ${linkUrl ? 'cert-card-clickable' : ''}`}
                key={c.id || c.title}
              >
                <div className="cert-card-top">
                  <span className="cert-icon">
                    <Award size={21} aria-hidden="true" />
                  </span>
                  {c.status && (
                    <span className="cert-status">
                      <i /> {c.status}
                    </span>
                  )}
                </div>

                {c.category && <span className="cert-category">{c.category}</span>}
                <h3>{c.title}</h3>
                {c.issuer && <p>{c.issuer}</p>}

                <div className="cert-card-bottom">
                  {linkUrl ? (
                    <a
                      href={linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-verify-link card-stretched-link"
                    >
                      {section.verifyLabel || 'Verify credential'} <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span>{section.unverifiedLabel || ''}</span>
                  )}

                  <span className="cert-arrow" aria-hidden="true">
                    {linkUrl ? <ArrowUpRight size={17} /> : <ArrowDownRight size={17} />}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {visibleCerts.length === 0 && (
          <div className="empty-state">
            <p>{section.emptyMessage || 'No certifications found.'}</p>
            {hasActiveFilters && (
              <button
                type="button"
                className="reset-filter-btn"
                onClick={() => {
                  setCertFilter('All');
                  setCertSearch('');
                }}
              >
                Reset filters
              </button>
            )}
          </div>
        )}

        {section.footnote && <p className="section-footnote">{section.footnote}</p>}
      </div>
    </section>
  );
}
