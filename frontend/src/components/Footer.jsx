/**
 * ==============================================================================
 * Website Footer Component (Footer.jsx)
 * ==============================================================================
 *
 * Renders the bottom section of the portfolio with brand mark, tagline,
 * social links, back-to-top button, copyright, tech stack, and location.
 */
import React from 'react';
import { ExternalLink, Linkedin, Github, Mail } from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function Footer() {
  const profile = portfolioData?.profile || {};
  const footer = portfolioData?.footer || {};
  const socialLinks = portfolioData?.socialLinks || [];
  const contactEmail = portfolioData?.contact?.email || '';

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

  return (
    <footer className="footer-wrap">
      <div className="footer section-wrap">
        <div className="footer-top">
          <a className="brand" href="#home">
            <span className="brand-mark">
              {profile.brandMarkInitial || 'H'}
              <span>{profile.brandMarkAccent || '.'}</span>
            </span>
            <span className="brand-name">
              {(profile.name || 'HIL PATEL').toUpperCase()}{' '}
              <small>{(profile.role || 'DATA ANALYST').toUpperCase()} / 2026</small>
            </span>
          </a>

          <p style={{ whiteSpace: 'pre-line' }}>
            {footer.tagline || 'Turning questions into insights,\none dataset at a time.'}
          </p>

          <a className="back-top" href="#home">
            BACK TO TOP <ExternalLink size={14} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>{footer.copyright || '© 2026 Hil Patel. Built with intention.'}</span>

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
              {contactEmail && (
                <a href={`mailto:${contactEmail}`}>
                  <Mail size={14} aria-hidden="true" /> Email
                </a>
              )}
            </div>
          )}

          <span>{footer.techStack || 'REACT · VITE'}</span>
          <span>{footer.location || 'GUJARAT, INDIA'}</span>
        </div>
      </div>
    </footer>
  );
}
