/**
 * ==============================================================================
 * Hero Landing Section (HeroSection.jsx)
 * ==============================================================================
 */
import React from 'react';
import {
  ArrowRight,
  Download,
  Code2,
  GraduationCap,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function HeroSection() {
  const profile = portfolioData?.profile || {};
  const hero = profile.hero || {};
  const showResume = portfolioData?.settings?.showResume !== false;
  const resumeUrl = profile.resume || '/resume.pdf';
  const heroMetrics = hero.metrics || [];
  const visual = hero.visual || {};
  const footSteps = visual.footSteps || ['EXPLORATION', 'MODELLING', 'STORYTELLING'];

  const renderIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'graduationcap':
        return <GraduationCap size={16} />;
      case 'code2':
      default:
        return <Code2 size={15} />;
    }
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero section-wrap">
        <div className="hero-copy reveal">
          <div className="eyebrow">
            <span className="status-dot" /> {hero.eyebrow || 'OPEN TO ENTRY-LEVEL OPPORTUNITIES'}
          </div>

          <p className="hero-kicker">
            {hero.kicker || 'DATA ANALYTICS · BUSINESS INTELLIGENCE · PYTHON'}
          </p>

          <h1>
            {hero.greeting || "Hi, I'm Hil."}
            <br />
            <span>{hero.headlineLine1 || 'I make data'}</span>
            <br />
            {hero.headlineLine2 || 'make sense'}
            <span className="accent-dot">.</span>
          </h1>

          <p className="hero-description">
            {profile.intro ||
              'Computer Engineering graduate with hands-on experience in data analysis, dashboard development, and business reporting.'}
          </p>

          <div className="hero-buttons">
            <a
              className="button button-primary"
              href={hero.primaryButtonUrl || '#projects'}
            >
              {hero.primaryButtonText || 'Explore my work'} <ArrowRight size={17} />
            </a>
            {showResume && (
              <a
                className="button button-secondary"
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {hero.secondaryButtonText || 'Download resume'} <Download size={16} />
              </a>
            )}
          </div>

          <div className="hero-meta">
            {heroMetrics.length > 0 ? (
              heroMetrics.map((metric, idx) => (
                <span key={idx}>
                  <span className="meta-icon">{renderIcon(metric.iconName)}</span>{' '}
                  {metric.text}
                </span>
              ))
            ) : (
              <>
                <span>
                  <span className="meta-icon"><Code2 size={15} /></span> Python · SQL · Power BI
                </span>
                <span>
                  <span className="meta-icon"><GraduationCap size={16} /></span> Computer Engineering · 2026
                </span>
              </>
            )}
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="visual-top">
            <span>{visual.topTag || 'INSIGHT / 001'}</span>
            <span className="live-pill">
              <i /> {visual.modeLabel || 'ANALYTICS MODE'}
            </span>
          </div>
          <div className="visual-grid">
            <div className="visual-label">{visual.chartLabel || 'DATA → INSIGHT'}</div>
            <div className="chart-area">
              <div className="chart-y">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
              </div>
              <div className="chart-lines">
                <i />
                <i />
                <i />
                <i />
                <i />
                <div className="chart-bars">
                  <b style={{ height: '31%' }} />
                  <b style={{ height: '47%' }} />
                  <b style={{ height: '38%' }} />
                  <b style={{ height: '65%' }} />
                  <b style={{ height: '55%' }} />
                  <b style={{ height: '76%' }} />
                  <b style={{ height: '61%' }} />
                  <b style={{ height: '91%' }} />
                  <b style={{ height: '73%' }} />
                </div>
                <svg
                  viewBox="0 0 400 140"
                  preserveAspectRatio="none"
                  aria-label="Illustrative rising trend line"
                >
                  <path
                    d="M0 112 C28 103, 30 77, 60 88 S94 105, 120 70 S153 86, 181 58 S216 70, 245 39 S285 66, 313 31 S355 42, 400 8"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                  />
                  <circle cx="400" cy="8" r="4" fill="var(--accent)" />
                </svg>
              </div>
            </div>
            <div className="chart-foot">
              {footSteps.map((step) => (
                <span key={step}>{step}</span>
              ))}
            </div>
            <div className="visual-bottom">
              <div>
                <small>{visual.approachLabel || 'CORE APPROACH'}</small>
                <strong>{visual.approachTitle || 'Curiosity → Clarity'}</strong>
              </div>
              <div className="visual-stamp">
                <Sparkles size={20} />
              </div>
            </div>
          </div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </div>

        <a className="scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <ChevronDown size={15} />
        </a>
      </div>
    </section>
  );
}
