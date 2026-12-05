/**
 * ==============================================================================
 * Contact & Inquiry Section (ContactSection.jsx)
 * ==============================================================================
 *
 * 100% frontend-only contact section:
 * - Direct mailto link and social media links from portfolioData.js
 * - Email draft composer form that opens the visitor's default email client
 *   via `mailto:` (never silently discards submissions).
 */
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

  const email = contact.email || 'hilpatelss@gmail.com';
  const indexLabel = contact.indexLabel || '07 / CONTACT';
  const titleLine1 = contact.titleLine1 || 'Have a role or';
  const titleLine2 = contact.titleLine2 || 'project in mind';

  const linkedin = socialLinks.find((s) => s.id === 'linkedin' || s.name?.toLowerCase() === 'linkedin');
  const github = socialLinks.find((s) => s.id === 'github' || s.name?.toLowerCase() === 'github');

  function handleSubmit(e) {
    e.preventDefault();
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
          <span className="section-index">{indexLabel}</span>
          <h2>
            {titleLine1}
            <br />
            {titleLine2}
            <span className="accent-dot">?</span>
          </h2>

          <p>
            {contact.pitch ||
              "I'm interested in entry-level Data Analyst opportunities and conversations about analytics, dashboards, and data-driven problem solving."}
          </p>

          {email && (
            <a className="contact-email" href={`mailto:${email}`}>
              {email} <ExternalLink size={14} />
            </a>
          )}

          <div className="contact-socials">
            {linkedin?.url && (
              <a href={linkedin.url} target="_blank" rel="noreferrer">
                <Linkedin size={18} /> {linkedin.name || 'LinkedIn'}
              </a>
            )}
            {github?.url && (
              <a href={github.url} target="_blank" rel="noreferrer">
                <Github size={18} /> {github.name || 'GitHub'}
              </a>
            )}
            <span>
              <BriefcaseBusiness size={18} /> {contact.availabilityStatus || 'Open to entry-level roles'}
            </span>
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-title">
            <span>LET&apos;S START A CONVERSATION</span>
            <Send size={18} />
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
            Send via email app <ArrowRight size={16} />
          </button>

          <p className="form-feedback form-note">
            Submitting opens your default email app addressed to{' '}
            <a href={`mailto:${email}`}>{email}</a> — no backend server required.
          </p>

          {mailtoOpened && (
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
