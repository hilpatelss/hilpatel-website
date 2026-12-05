import React, { useState } from 'react';
import {
  Linkedin,
  Github,
  BriefcaseBusiness,
  Send,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import portfolioData from '../data/portfolioData';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [mailtoOpened, setMailtoOpened] = useState(false);

  const contact = portfolioData?.contact || {};
  const socialLinks = portfolioData?.socialLinks || [];
  const email = contact.email || '';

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

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;

    const subject = `${contact.mailtoSubjectPrefix || 'Portfolio Inquiry from'} ${form.name.trim()}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setMailtoOpened(true);
  }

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
            {contact.availabilityStatus && (
              <span>
                <BriefcaseBusiness size={18} aria-hidden="true" /> {contact.availabilityStatus}
              </span>
            )}
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-title">
            <span>{contact.formTitle || "LET'S START A CONVERSATION"}</span>
            <Send size={18} aria-hidden="true" />
          </div>

          <label>
            Your name
            <input
              required
              minLength={2}
              maxLength={120}
              value={form.name}
              onChange={(e) => {
                setMailtoOpened(false);
                setForm({ ...form, name: e.target.value });
              }}
              placeholder="Name"
            />
          </label>

          <label>
            Email address
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => {
                setMailtoOpened(false);
                setForm({ ...form, email: e.target.value });
              }}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Message
            <textarea
              required
              minLength={10}
              maxLength={4000}
              rows={4}
              value={form.message}
              onChange={(e) => {
                setMailtoOpened(false);
                setForm({ ...form, message: e.target.value });
              }}
              placeholder="What would you like to discuss?"
            />
          </label>

          <button className="button button-primary form-submit" type="submit">
            {contact.submitButtonText || 'Send via email app'} <ArrowRight size={16} />
          </button>

          {email && (
            <p className="form-feedback form-note">
              Submitting opens your default email app addressed to{' '}
              <a href={`mailto:${email}`}>{email}</a> — no backend server required.
            </p>
          )}

          {mailtoOpened && email && (
            <p className="form-feedback success" role="status">
              Your email client should open with a pre-filled draft. If it did not open, please email{' '}
              <a href={`mailto:${email}`}>{email}</a> directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
