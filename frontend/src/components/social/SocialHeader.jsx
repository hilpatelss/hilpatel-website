import React from 'react';
import { ThemeToggle } from '../ThemeToggle';

/**
 * Minimal header for the /social/ page with monogram + name on left and ThemeToggle on right.
 */
export function SocialHeader({ name, initials, onNavigateHome }) {
  const handleHomeClick = (e) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome('/');
    }
  };

  return (
    <header className="social-header">
      <div className="social-header-inner">
        <a
          href="/"
          className="social-brand"
          onClick={handleHomeClick}
          aria-label={`${name || 'Hil Patel'} portfolio home`}
        >
          <span className="social-monogram" aria-hidden="true">
            {initials || 'HP'}
          </span>
          <span className="social-brand-name">{name || 'Hil Patel'}</span>
        </a>

        <ThemeToggle className="social-theme-toggle" />
      </div>
    </header>
  );
}
