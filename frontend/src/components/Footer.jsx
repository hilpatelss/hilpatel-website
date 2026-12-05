import React from 'react';
import { ExternalLink, Linkedin, Github, Mail, Share2 } from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function Footer({ onNavigate }) {
  const profile = portfolioData?.profile || {};
  const footer = portfolioData?.footer || {};
  const socialLinks = portfolioData?.socialLinks || [];
  const contactEmail = portfolioData?.contact?.email || '';
  const socialPageLabel = portfolioData?.socialPageLinkLabel || 'Social Profile';

  const renderSocialIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'linkedin':
        return <Linkedin size={14} aria-hidden="true" />;
      case 'github':
        return <Github size={14} aria-hidden="true" />;
      default:
        return <ExternalLink size={14} aria-hidden="true" />;
    }
  };

  const handleSocialPageClick = (e) => {
    if (
      onNavigate &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey &&
      e.button === 0
    ) {
      e.preventDefault();
      onNavigate('/social/');
    }
  };

  return (
    <footer className="footer-wrap">
      <div className="footer section-wrap">
        <div className="footer-top">
          <a className="brand" href="#home">
            <span className="brand-mark">
              {profile.brandMarkInitial || ''}
              <span>{profile.brandMarkAccent || ''}</span>
            </span>
            <span className="brand-name">
              {(profile.name || '').toUpperCase()}{' '}
              <small>{(profile.role || '').toUpperCase()} / 2026</small>
            </span>
          </a>

          {footer.tagline && <p style={{ whiteSpace: 'pre-line' }}>{footer.tagline}</p>}

          <a className="back-top" href="#home">
            {footer.backToTopLabel || 'BACK TO TOP'} <ExternalLink size={14} />
          </a>
        </div>

        <div className="footer-bottom">
          {footer.copyright && <span>{footer.copyright}</span>}

          {(socialLinks.length > 0 || contactEmail) && (
            <div className="footer-socials" aria-label="Social links">
              {socialLinks.map((social) => (
                <a
                  key={social.id || social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {renderSocialIcon(social.icon)} {social.name}
                </a>
              ))}
              <a href="/social/" onClick={handleSocialPageClick}>
                <Share2 size={14} aria-hidden="true" /> {socialPageLabel}
              </a>
              {contactEmail && (
                <a href={`mailto:${contactEmail}`}>
                  <Mail size={14} aria-hidden="true" /> Email
                </a>
              )}
            </div>
          )}

          {footer.techStack && <span>{footer.techStack}</span>}
          {footer.location && <span>{footer.location}</span>}
        </div>
      </div>
    </footer>
  );
}
