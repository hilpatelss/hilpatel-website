/**
 * ==============================================================================
 * Centralized Theme Management Context (ThemeContext.jsx)
 * ==============================================================================
 *
 * Provides Dark Mode / Light Mode support across the entire website:
 * 1. Checks saved cookie ('site-theme' / 'hil_theme') and localStorage first.
 * 2. Falls back to device/OS theme ('prefers-color-scheme') for first-time visitors
 *    (or explicit default from portfolioData.settings.theme).
 * 3. Synchronizes `data-theme="dark" | "light"` on `<html>` without page-reload flicker.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import portfolioData from '../data/portfolioData';

const ThemeContext = createContext();

export const THEME_COOKIE_NAME = 'site-theme';
const LEGACY_COOKIE_NAME = 'hil_theme';
const THEME_STORAGE_KEY = 'site-theme';
const LEGACY_STORAGE_KEY = 'hil-theme';

/**
 * Checks the visitor's OS theme preference, respecting configured default when not 'system'.
 * @returns {'dark'|'light'}
 */
export function getSystemTheme() {
  const configuredTheme = portfolioData?.settings?.theme;
  if (configuredTheme === 'dark' || configuredTheme === 'light') {
    return configuredTheme;
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
  }
  return 'light';
}

function readCookieValue(name) {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  if (match) {
    const val = decodeURIComponent(match[1]).trim().toLowerCase();
    if (val === 'light' || val === 'dark') {
      return val;
    }
  }
  return null;
}

export function hasExplicitThemePreference() {
  try {
    if (readCookieValue(THEME_COOKIE_NAME) || readCookieValue(LEGACY_COOKIE_NAME)) {
      return true;
    }
    if (typeof localStorage !== 'undefined') {
      const local = (localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY))?.trim().toLowerCase();
      if (local === 'dark' || local === 'light') {
        return true;
      }
    }
  } catch (e) {
    // Ignore browser privacy/sandbox restrictions
  }
  return false;
}

export function getPersistedTheme() {
  try {
    const cookieVal = readCookieValue(THEME_COOKIE_NAME) || readCookieValue(LEGACY_COOKIE_NAME);
    if (cookieVal) {
      return cookieVal;
    }

    if (typeof localStorage !== 'undefined') {
      const local = (localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY))?.trim().toLowerCase();
      if (local === 'light' || local === 'dark') {
        return local;
      }
    }
  } catch (e) {
    // Browser storage restriction fallback
  }

  return getSystemTheme();
}

export function persistTheme(theme) {
  const validTheme = theme === 'light' ? 'light' : 'dark';
  try {
    const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
    const secureFlag = isHttps ? '; Secure' : '';
    document.cookie = `${THEME_COOKIE_NAME}=${validTheme}; path=/; max-age=31536000; SameSite=Lax${secureFlag}`;
    document.cookie = `${LEGACY_COOKIE_NAME}=${validTheme}; path=/; max-age=31536000; SameSite=Lax${secureFlag}`;

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, validTheme);
      localStorage.setItem(LEGACY_STORAGE_KEY, validTheme);
    }
  } catch (e) {
    // Silent fail if browser blocks storage
  }

  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = validTheme;
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => getPersistedTheme());
  const [hasExplicit, setHasExplicit] = useState(() => hasExplicitThemePreference());

  useEffect(() => {
    if (hasExplicit || typeof window === 'undefined' || !window.matchMedia) return;
    if (portfolioData?.settings?.theme === 'dark' || portfolioData?.settings?.theme === 'light') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (e) => {
      const newSysTheme = e.matches ? 'dark' : 'light';
      setThemeState(newSysTheme);
      document.documentElement.dataset.theme = newSysTheme;
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemChange);
      return () => mediaQuery.removeEventListener('change', handleSystemChange);
    }
  }, [hasExplicit]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = theme;
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      setHasExplicit(true);
      persistTheme(next);
      return next;
    });
  }, []);

  const setTheme = useCallback((newTheme) => {
    const valid = newTheme === 'light' ? 'light' : 'dark';
    setThemeState(valid);
    setHasExplicit(true);
    persistTheme(valid);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, hasExplicit }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
