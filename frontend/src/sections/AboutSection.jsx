/**
 * ==============================================================================
 * About Section Component (AboutSection.jsx)
 * ==============================================================================
 */
import React from 'react';
import {
  Linkedin,
  Github,
  Mail,
  ExternalLink,
  ArrowRight,
  ChartNoAxesCombined,
  Target,
  Sparkles,
  BarChart3,
  TrendingUp,
  Database,
  Award,
  Zap,
  PieChart,
  Brain,
  Code2,
  Briefcase,
} from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function AboutSection() {
  const about = portfolioData?.about || {};
  const profile = portfolioData?.profile || {};
  const socialLinks = portfolioData?.socialLinks || [];
  const email = portfolioData?.contact?.email || '';
  const stats = about.stats || [];

  const indexLabel = about.indexLabel || '01 / ABOUT';
  const titleLine1 = about.titleLine1 || 'Curious by nature.';
  const titleLine2 = about.titleLine2 || 'Analytical by design.';

  const linkedin = socialLinks.find((s) => s.id === 'linkedin' || s.name?.toLowerCase() === 'linkedin');
  const github = socialLinks.find((s) => s.id === 'github' || s.name?.toLowerCase() === 'github');

  const renderStatIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'target':
        return <Target size={28} />;
      case 'sparkles':
        return <Sparkles size={28} />;
      case 'barchart3':
      case 'barchart':
        return <BarChart3 size={28} />;
      case 'trendingup':
        return <TrendingUp size={28} />;
      case 'database':
        return <Database size={28} />;
      case 'award':
        return <Award size={28} />;
      case 'zap':
        return <Zap size={28} />;
      case 'piechart':
        return <PieChart size={28} />;
      case 'brain':
        return <Brain size={28} />;
      case 'code2':
      case 'code':
        return <Code2 size={28} />;
      case 'briefcase':
        return <Briefcase size={28} />;
      case 'chartnoaxescombined':
      default:
        return <ChartNoAxesCombined size={28} />;
    }
  };

  return (
    <section className="section-block about-section" id="about">
      <div className="section-wrap">
        <div className="section-heading reveal">
          <span className="section-index">{indexLabel}</span>
          <h2>
            {titleLine1}
            <br />
            <span>{titleLine2}</span>
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-main reveal">
            {profile.image && (
              <div className="about-profile-photo">
                <img
                  src={profile.image}
                  alt={profile.name || 'Profile photo'}
                  loading="lazy"
                />
              </div>
            )}

            <p className="large-copy">
              {about.largeCopy ||
                'I enjoy finding the signal in the noise — cleaning data, asking better questions, and turning analysis into something people can act on.'}
            </p>
            <p className="body-copy">
              {about.description ||
                'My work spans exploratory data analysis, interactive Power BI dashboards, and a Django-based billing system.'}
            </p>

            <div className="about-links">
              {linkedin?.url && (
                <a href={linkedin.url} target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> {linkedin.name || 'LinkedIn'} <ExternalLink size={13} />
                </a>
              )}
              {github?.url && (
                <a href={github.url} target="_blank" rel="noreferrer">
                  <Github size={17} /> {github.name || 'GitHub'} <ExternalLink size={13} />
                </a>
              )}
              {email && (
                <a href={`mailto:${email}`}>
                  <Mail size={17} /> Email <ArrowRight size={14} />
                </a>
              )}
            </div>
          </div>

          <div className="stats-grid reveal">
            {stats.map((stat, idx) => {
              const isAccent = stat.isAccent;
              const numStr = String(stat.number || '');
              const hasValidNumber = Boolean(numStr && numStr !== '0' && numStr.trim() !== '');

              return (
                <div
                  key={stat.id || idx}
                  className={`stat-card ${isAccent ? 'stat-card-accent' : ''}`}
                >
                  {hasValidNumber ? (
                    <span className="stat-number">
                      {numStr.replace('+', '')}
                      {numStr.includes('+') && <span className="stat-plus">+</span>}
                    </span>
                  ) : (
                    <span className="stat-symbol">
                      {renderStatIcon(stat.iconName)}
                    </span>
                  )}
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-detail">{stat.detail}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
