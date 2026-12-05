import React from 'react';
import { GraduationCap } from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function EducationSection() {
  const section = portfolioData?.educationSection || {};
  const education = portfolioData?.education || [];

  return (
    <section className="section-block education-section" id="education">
      <div className="section-wrap">
        <div className="section-heading reveal">
          <span className="section-index">{section.indexLabel || ''}</span>
          <h2>
            {section.titleLine1 || ''}
            <br />
            <span>{section.titleLine2 || ''}</span>
          </h2>
        </div>

        <div className="timeline">
          {education.length > 0 ? (
            education.map((e, i) => (
              <article className="timeline-item reveal" key={e.id || e.degree || i}>
                <div className="timeline-marker">
                  <GraduationCap size={18} aria-hidden="true" />
                </div>
                <div className="timeline-year">{e.year}</div>
                <div className="timeline-content">
                  <span className="timeline-count">EDUCATION / 0{i + 1}</span>
                  <h3>{e.degree}</h3>
                  {e.fieldOfStudy && <h4>{e.fieldOfStudy}</h4>}
                  {e.institution && <p>{e.institution}</p>}
                  {e.detail && <small>{e.detail}</small>}
                </div>
                {e.badge && <span className="timeline-badge">{e.badge}</span>}
              </article>
            ))
          ) : (
            <div className="empty-state reveal" style={{ padding: '2rem 0', opacity: 0.7 }}>
              <p>{section.emptyMessage || 'No education history listed at this time.'}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
