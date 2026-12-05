/**
 * ==============================================================================
 * Technical Skills & Toolkit Section (SkillsSection.jsx)
 * ==============================================================================
 */
import React from 'react';
import portfolioData from '../data/portfolioData';

export function SkillsSection() {
  const section = portfolioData?.skillsSection || {};
  const skills = portfolioData?.skills || [];

  const indexLabel = section.indexLabel || '03 / TOOLKIT';
  const titleLine1 = section.titleLine1 || 'Tools I use to';
  const titleLine2 = section.titleLine2 || 'find the story.';
  const terminalItems = section.terminalItems || [
    'analysis & cleaning',
    'business intelligence',
    'databases & APIs',
    'data storytelling',
  ];

  return (
    <section className="section-block skills-section" id="skills">
      <div className="section-wrap">
        <div className="section-heading reveal">
          <span className="section-index">{indexLabel}</span>
          <h2>
            {titleLine1}
            <br />
            <span>{titleLine2}</span>
          </h2>
        </div>

        <div className="skills-layout">
          <div className="skills-intro reveal">
            <div className="terminal-card">
              <div className="terminal-bar">
                <span />
                <span />
                <span />
                <small>{section.terminalHost || 'hil@portfolio:~'}</small>
              </div>
              <div className="terminal-body">
                <p>
                  <b>$</b> whoami
                </p>
                <strong>{section.terminalUser || 'data_analyst'}</strong>
                <p>
                  <b>$</b> toolkit --list
                </p>
                <div className="terminal-list">
                  {terminalItems.map((item, idx) => (
                    <React.Fragment key={item}>
                      <span>{String(idx + 1).padStart(2, '0')}</span> {item}
                      {idx < terminalItems.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
                <p className="terminal-ready">
                  <b>✓</b> {section.terminalStatus || 'ready to explore'}
                </p>
                <span className="cursor">_</span>
              </div>
            </div>
            <p className="body-copy">
              {section.summaryNote ||
                'A practical toolkit for preparing data, analysing patterns, and presenting findings clearly.'}
            </p>
          </div>

          <div className="skill-groups reveal">
            {skills.length > 0 ? (
              skills.map((s, i) => (
                <div className="skill-group" key={s.id || s.name || i}>
                  <div className="skill-group-head">
                    <span>0{i + 1}</span>
                    <h3>{s.name}</h3>
                    <span className="skill-count">
                      {String(s.items?.length || 0).padStart(2, '0')} TOOLS
                    </span>
                  </div>
                  <div className="skill-pills">
                    {s.items?.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state" style={{ padding: '2rem 0', opacity: 0.7 }}>
                <p>No skills configured at this time.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
