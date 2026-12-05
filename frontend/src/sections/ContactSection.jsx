import React from 'react';
import {
  Linkedin,
  Github,
  BriefcaseBusiness,
  ExternalLink,
  Share2,
} from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function ContactSection({ onNavigate }) {
  const contact = portfolioData?.contact || {};
  const socialLinks = portfolioData?.socialLinks || [];
  const email = contact.email || '';
  const socialPageLabel = portfolioData?.socialPageLinkLabel || 'Social Profile';

  const renderSocialIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'linkedin':
        return <Linkedin size={18} aria-hidden="true" />;
      case 'github':
        return <Github size={18} aria-hidden="true" />;
      default:
        return <ExternalLink size={18} aria-hidden="true" />;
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
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-layout">
        <div className="contact-copy reveal">
          <span className="section-index">{contact.indexLabel || ''}</span>
          <h2>
            {contact.titleLine1 || ''}
            <br />
            {contact.titleLine2 || ''}
            <span className="accent-dot">?</span>
          </h2>

          {contact.pitch && <p>{contact.pitch}</p>}

          {email && (
            <a className="contact-email" href={`mailto:${email}`}>
              {email} <ExternalLink size={14} />
            </a>
          )}

          <div className="contact-socials">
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
              <Share2 size={18} aria-hidden="true" /> {socialPageLabel}
            </a>
            {contact.availabilityStatus && (
              <span>
                <BriefcaseBusiness size={18} aria-hidden="true" /> {contact.availabilityStatus}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
