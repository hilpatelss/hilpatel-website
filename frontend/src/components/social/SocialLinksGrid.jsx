import React, { useMemo } from 'react';
import { SocialLinkCard } from './SocialLinkCard';

/**
 * Validates and normalizes social/email URLs while blocking unsafe protocols.
 */
function normalizeSocialUrl(rawUrl, icon) {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Support bare email addresses if user omits mailto:
  if (
    (icon === 'mail' || icon === 'email') &&
    !trimmed.includes(':') &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  ) {
    return `mailto:${trimmed}`;
  }

  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('https://') ||
    lower.startsWith('http://') ||
    lower.startsWith('mailto:') ||
    lower.startsWith('whatsapp://')
  ) {
    return trimmed;
  }

  return '';
}

/**
 * Responsive 2-column (desktop/tablet) / 1-column (mobile) grid of visible social links.
 */
export function SocialLinksGrid({ links = [] }) {
  const visibleLinks = useMemo(() => {
    return links
      .filter((item) => item && item.visible === true)
      .map((item) => ({
        ...item,
        url: normalizeSocialUrl(item.url, item.icon),
      }))
      .filter((item) => Boolean(item.url))
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  }, [links]);

  if (visibleLinks.length === 0) {
    return null;
  }

  return (
    <section className="social-links-section" aria-label="Social media and contact links">
      <div className="social-links-grid">
        {visibleLinks.map((link) => (
          <SocialLinkCard key={link.id || link.name} link={link} />
        ))}
      </div>
    </section>
  );
}
