/**
 * ==============================================================================
 * Scroll Reveal & Design Token Utilities (useScrollReveal.js)
 * ==============================================================================
 */
import { useEffect } from 'react';

/**
 * Observes `.reveal` elements (including dynamically added ones) and adds
 * `.is-visible` when they enter the viewport.
 */
export function useScrollReveal(enableAnimations = true) {
  useEffect(() => {
    const revealImmediately = () => {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    };

    if (!enableAnimations || typeof IntersectionObserver === 'undefined') {
      revealImmediately();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
    };

    observeAll();

    let mutationObserver;
    if (typeof MutationObserver !== 'undefined' && document.body) {
      mutationObserver = new MutationObserver(() => {
        observeAll();
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      if (mutationObserver) mutationObserver.disconnect();
    };
  }, [enableAnimations]);
}

/**
 * Applies theme CSS variables from `portfolioData.settings.design`.
 */
export function applyDesignTokens(design, themeMode = 'dark') {
  if (!design || typeof document === 'undefined') return;
  const root = document.documentElement;

  const isLight = themeMode === 'light';
  const bg = isLight ? (design.lightBg || '#FFFFFF') : (design.darkBg || '#000000');
  const sec = isLight ? (design.lightSecondary || '#F5F5F7') : (design.darkSecondary || '#161617');
  const tert = isLight ? (design.lightTertiary || '#FBFBFD') : (design.darkTertiary || '#1C1C1E');
  const text = isLight ? (design.lightText || '#1D1D1F') : (design.darkText || '#F5F5F7');
  const muted = isLight ? (design.lightMuted || '#6E6E73') : (design.darkMuted || '#A1A1A6');
  const line = isLight ? (design.lightLine || '#D2D2D7') : (design.darkLine || '#38383A');
  const accent = isLight ? (design.lightAccent || '#0071E3') : (design.accentColor || '#2997FF');
  const accentHover = isLight ? (design.lightAccentHover || '#0077ED') : (design.accent2Color || '#40A9FF');
  const card = isLight ? (design.lightCard || '#FFFFFF') : (design.darkCard || '#161617');
  const input = isLight ? (design.lightInput || '#F5F5F7') : (design.darkInput || '#1C1C1E');

  root.style.setProperty('--bg-primary', bg);
  root.style.setProperty('--bg-secondary', sec);
  root.style.setProperty('--bg-tertiary', tert);
  root.style.setProperty('--text-primary', text);
  root.style.setProperty('--text-secondary', muted);
  root.style.setProperty('--border', line);
  root.style.setProperty('--card-bg', card);
  root.style.setProperty('--input-bg', input);
  root.style.setProperty('--accent', accent);
  root.style.setProperty('--accent-hover', accentHover);

  root.style.setProperty('--bg', bg);
  root.style.setProperty('--surface', card);
  root.style.setProperty('--surface2', sec);
  root.style.setProperty('--text', text);
  root.style.setProperty('--muted', muted);
  root.style.setProperty('--line', line);
  root.style.setProperty('--accent2', accentHover);

  if (design.fontFamilyMain) {
    root.style.setProperty('font-family', design.fontFamilyMain);
  }
}
