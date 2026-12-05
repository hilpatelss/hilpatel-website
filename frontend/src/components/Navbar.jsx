import React, { useState, useEffect, useRef } from 'react';
import { Download, Menu, X, ArrowDownRight } from 'lucide-react';
import portfolioData from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const profile = portfolioData?.profile || {};
  const settings = portfolioData?.settings || {};
  const rawNavItems = portfolioData?.navigation || [];
  const navItems = rawNavItems.filter(
    (item) => !item.sectionKey || settings[item.sectionKey] !== false
  );
  const showResume = settings.showResume !== false && Boolean(profile.resume);
  const ownerName = profile.name || '';

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleOutsideClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [menuOpen]);

  return (
    <header className="topbar" ref={headerRef}>
      <a className="brand" href="#home" aria-label={ownerName ? `${ownerName} home` : 'Home'}>
        <span className="brand-mark">
          {profile.brandMarkInitial || ''}
          <span>{profile.brandMarkAccent || ''}</span>
        </span>
        <span className="brand-name">
          {ownerName.toUpperCase()} <small>{profile.portfolioLabel || ''}</small>
        </span>
      </a>

      <nav
        id="primary-navigation"
        className={`nav-links ${menuOpen ? 'nav-open' : ''}`}
        aria-label="Primary navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.url}
            target={item.isExternal ? '_blank' : undefined}
            rel={item.isExternal ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              setMenuOpen(false);
              if (
                !item.isExternal &&
                item.url?.startsWith('/') &&
                onNavigate &&
                !e.metaKey &&
                !e.ctrlKey &&
                !e.shiftKey &&
                !e.altKey &&
                e.button === 0
              ) {
                e.preventDefault();
                onNavigate(item.url);
              }
            }}
          >
            {item.label}
          </a>
        ))}
        {settings.showContact !== false && (
          <a
            className="nav-contact"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            {portfolioData?.contactNavLabel || "Let's talk"} <ArrowDownRight size={15} />
          </a>
        )}
      </nav>

      <div className="top-actions">
        <ThemeToggle className="theme-toggle" />

        {showResume && (
          <a
            className="resume-small"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume <Download size={14} />
          </a>
        )}

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
