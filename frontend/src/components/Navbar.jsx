/**
 * ==============================================================================
 * Website Header & Navigation Bar (Navbar.jsx)
 * ==============================================================================
 *
 * Fixed top bar with brand logo, dynamic navigation links from portfolioData.js,
 * mobile drawer toggle, Dark/Light theme switcher, and Resume button.
 */
import React, { useState } from 'react';
import { Download, Sun, Moon, Menu, X, ArrowDownRight } from 'lucide-react';
import portfolioData from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const profile = portfolioData?.profile || {};
  const navItems = portfolioData?.navigation || [];
  const showResume = portfolioData?.settings?.showResume !== false;
  const resumeUrl = profile.resume || '/resume.pdf';
  const ownerName = profile.name || 'Hil Patel';

  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label={`${ownerName} home`}>
        <span className="brand-mark">
          {profile.brandMarkInitial || 'H'}
          <span>{profile.brandMarkAccent || '.'}</span>
        </span>
        <span className="brand-name">
          {ownerName.toUpperCase()} <small>PORTFOLIO / 2026</small>
        </span>
      </a>

      <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.url}
            target={item.isExternal ? '_blank' : undefined}
            rel={item.isExternal ? 'noreferrer' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          className="nav-contact"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          Let&apos;s talk <ArrowDownRight size={15} />
        </a>
      </nav>

      <div className="top-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {showResume && (
          <a
            className="resume-small"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume <Download size={14} />
          </a>
        )}

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
