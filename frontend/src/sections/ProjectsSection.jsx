import React from 'react';
import {
  Check,
  ExternalLink,
  BarChart3,
  ChartNoAxesCombined,
  Database,
  Code2,
} from 'lucide-react';
import portfolioData from '../data/portfolioData';
import { DynamicArtGraphic } from '../components/DynamicArtGraphic';

export function ProjectsSection() {
  const section = portfolioData?.projectsSection || {};
  const projects = portfolioData?.projects || [];
  const githubProfile =
    portfolioData?.socialLinks?.find((s) => s.id === 'github' || s.name?.toLowerCase() === 'github')
      ?.url || '';

  const renderProjectIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'chartnoaxescombined':
        return <ChartNoAxesCombined size={18} aria-hidden="true" />;
      case 'database':
        return <Database size={18} aria-hidden="true" />;
      case 'code2':
        return <Code2 size={18} aria-hidden="true" />;
      case 'barchart3':
      default:
        return <BarChart3 size={18} aria-hidden="true" />;
    }
  };

  return (
    <section className="section-block projects-section" id="projects">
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

        <div className="projects-list">
          {projects.length > 0 ? (
            projects.map((p, i) => {
              const repoUrl = p.githubUrl || githubProfile;
              const repoLabel = p.githubUrl
                ? (section.repoButtonLabel || 'View repository')
                : (section.profileButtonLabel || 'View GitHub profile');

              return (
                <article
                  className={`project-card reveal ${repoUrl ? 'project-card-clickable' : ''}`}
                  key={p.id || p.number || i}
                >
                  <div className="project-number">{p.number || `0${i + 1}`}</div>

                  <div className="project-content">
                    <div className="project-topline">
                      {p.category && <span className="project-type">{p.category}</span>}
                      <div className="tag-list">
                        {p.tags?.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>

                    <h3>{p.title}</h3>
                    {p.description && <p>{p.description}</p>}

                    {p.highlights?.length > 0 && (
                      <ul>
                        {p.highlights.map((h, hIdx) => (
                          <li key={hIdx}>
                            <Check size={14} aria-hidden="true" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="project-links-row">
                      {repoUrl && (
                        <a
                          className="text-link card-stretched-link"
                          href={repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {repoLabel} <ExternalLink size={14} />
                        </a>
                      )}

                      {p.liveUrl && (
                        <a
                          className="text-link card-secondary-link"
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {section.liveButtonLabel || 'Live demo'} <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-art">
                    <div className="art-top">
                      <span>PROJECT / {p.number || `0${i + 1}`}</span>
                      {renderProjectIcon(p.iconName)}
                    </div>

                    <div className={`art-graphic art-${(i % 3) + 1}`}>
                      <DynamicArtGraphic project={p} index={i} />
                    </div>

                    <div className="art-footer">
                      <span>{p.artFooterLabel || section.artFooterLabel || 'ANALYTICS / BUILD'}</span>
                      <span>↗</span>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="empty-state reveal" style={{ padding: '3rem 1rem', textAlign: 'center', opacity: 0.8 }}>
              <p>{section.emptyMessage || 'No published projects found at the moment.'}</p>
            </div>
          )}
        </div>

        {projects.some((p) => !p.githubUrl) && section.privateRepoNote && (
          <div className="project-disclaimer reveal">
            <span className="note-mark">i</span>
            <p>{section.privateRepoNote}</p>
          </div>
        )}
      </div>
    </section>
  );
}
