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
  const settings = portfolioData?.settings || {};
  const showResume = settings.showResume !== false && Boolean(profile.resume);
  const heroMetrics = hero.metrics || [];
  const visual = hero.visual || {};
  const footSteps = visual.footSteps || [];
  const scrollTarget =
    settings.showAbout !== false
      ? '#about'
      : settings.showProjects !== false
      ? '#projects'
      : settings.showSkills !== false
      ? '#skills'
      : settings.showContact !== false
      ? '#contact'
      : '#home';

  const renderIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'graduationcap':
        return <GraduationCap size={16} aria-hidden="true" />;
      case 'code2':
      default:
        return <Code2 size={15} aria-hidden="true" />;
    }
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero section-wrap">
        <div className="hero-copy reveal">
          {hero.eyebrow && (
            <div className="eyebrow">
              <span className="status-dot" /> {hero.eyebrow}
            </div>
          )}

          {hero.kicker && <p className="hero-kicker">{hero.kicker}</p>}

          <h1>
            {hero.greeting || ''}
            <br />
            <span>{hero.headlineLine1 || ''}</span>
            <br />
            {hero.headlineLine2 || ''}
            <span className="accent-dot">.</span>
          </h1>

          {profile.intro && <p className="hero-description">{profile.intro}</p>}

          <div className="hero-buttons">
            {hero.primaryButtonText && (
              <a
                className="button button-primary"
                href={hero.primaryButtonUrl || '#projects'}
              >
                {hero.primaryButtonText} <ArrowRight size={17} />
              </a>
            )}
            {showResume && (
              <a
                className="button button-secondary"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                {hero.secondaryButtonText || 'Download resume'} <Download size={16} />
              </a>
            )}
          </div>

          {heroMetrics.length > 0 && (
            <div className="hero-meta">
              {heroMetrics.map((metric, idx) => (
                <span key={idx}>
                  <span className="meta-icon">{renderIcon(metric.iconName)}</span>{' '}
                  {metric.text}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="hero-visual reveal">
          <div className="visual-top">
            <span>{visual.topTag || ''}</span>
            <span className="live-pill">
              <i /> {visual.modeLabel || ''}
            </span>
          </div>
          <div className="visual-grid">
            <div className="visual-label">{visual.chartLabel || ''}</div>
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
            {footSteps.length > 0 && (
              <div className="chart-foot">
                {footSteps.map((step) => (
                  <span key={step}>{step}</span>
                ))}
              </div>
            )}
            <div className="visual-bottom">
              <div>
                <small>{visual.approachLabel || ''}</small>
                <strong>{visual.approachTitle || ''}</strong>
              </div>
              <div className="visual-stamp">
                <Sparkles size={20} aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </div>

        <a className="scroll-cue" href={scrollTarget}>
          <span>{hero.scrollCueText || 'SCROLL TO EXPLORE'}</span>
          <ChevronDown size={15} />
        </a>
      </div>
    </section>
  );
}
