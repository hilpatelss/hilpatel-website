import React from 'react';

/**
 * Minimal footer for the /social/ page.
 */
export function SocialFooter({ footer }) {
  const heading = footer?.heading || "Let's Connect";
  const description =
    footer?.description || 'Find me on your favorite platform or reach out directly.';

  return (
    <footer className="social-footer">
      <div className="social-footer-divider" aria-hidden="true" />
      <h2 className="social-footer-heading">{heading}</h2>
      <p className="social-footer-desc">{description}</p>
    </footer>
  );
}
