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

  const renderSocialIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'linkedin':
        return <Linkedin size={17} aria-hidden="true" />;
      case 'github':
        return <Github size={17} aria-hidden="true" />;
      default:
        return <ExternalLink size={17} aria-hidden="true" />;
    }
  };

  const renderStatIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'target':
        return <Target size={28} aria-hidden="true" />;
      case 'sparkles':
        return <Sparkles size={28} aria-hidden="true" />;
      case 'barchart3':
      case 'barchart':
        return <BarChart3 size={28} aria-hidden="true" />;
      case 'trendingup':
        return <TrendingUp size={28} aria-hidden="true" />;
      case 'database':
        return <Database size={28} aria-hidden="true" />;
      case 'award':
        return <Award size={28} aria-hidden="true" />;
      case 'zap':
        return <Zap size={28} aria-hidden="true" />;
      case 'piechart':
        return <PieChart size={28} aria-hidden="true" />;
      case 'brain':
        return <Brain size={28} aria-hidden="true" />;
      case 'code2':
      case 'code':
        return <Code2 size={28} aria-hidden="true" />;
      case 'briefcase':
        return <Briefcase size={28} aria-hidden="true" />;
      case 'chartnoaxescombined':
      default:
        return <ChartNoAxesCombined size={28} aria-hidden="true" />;
    }
  };

  return (
    <section className="section-block about-section" id="about">
      <div className="section-wrap">
        <div className="section-heading reveal">
          <span className="section-index">{about.indexLabel || ''}</span>
          <h2>
            {about.titleLine1 || ''}
            <br />
            <span>{about.titleLine2 || ''}</span>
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

            {about.largeCopy && <p className="large-copy">{about.largeCopy}</p>}
            {about.description && <p className="body-copy">{about.description}</p>}

            <div className="about-links">
              {socialLinks.map((social) => (
                <a
                  key={social.id || social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {renderSocialIcon(social.icon)} {social.name} <ExternalLink size={13} />
                </a>
              ))}
              {email && (
                <a href={`mailto:${email}`}>
                  <Mail size={17} aria-hidden="true" /> Email <ArrowRight size={14} />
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
