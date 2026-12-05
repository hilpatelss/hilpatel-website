import React from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function ExperienceSection() {
  const section = portfolioData?.experienceSection || {};
  const experience = portfolioData?.experience || [];

  if (experience.length === 0) {
    return null;
  }

  return (
    <section className="section-block education-section" id="experience">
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
          {experience.map((item, i) => (
            <article className="timeline-item reveal" key={item.id || item.role || i}>
              <div className="timeline-marker">
                <BriefcaseBusiness size={18} aria-hidden="true" />
              </div>
              <div className="timeline-year">{item.period}</div>
              <div className="timeline-content">
                <span className="timeline-count">EXPERIENCE / 0{i + 1}</span>
                <h3>{item.role}</h3>
                {item.company && <h4>{item.company}</h4>}
                {item.location && <p>{item.location}</p>}
                {item.detail && <small>{item.detail}</small>}
              </div>
              {item.badge && <span className="timeline-badge">{item.badge}</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
