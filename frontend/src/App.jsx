import React, { useState, useEffect, useCallback } from 'react';
import portfolioData from './data/portfolioData';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { useScrollReveal, applyDesignTokens } from './hooks/useScrollReveal';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { TickerSection } from './sections/TickerSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';
import { SocialPage } from './pages/SocialPage';
import './styles/styles.css';

function isSocialRoute(pathname = '') {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/social';
}

function PortfolioHome({ onNavigate }) {
  const settings = portfolioData?.settings || {};

  useScrollReveal(settings.enableAnimations !== false);

  useEffect(() => {
    if (portfolioData?.seo?.title) {
      document.title = portfolioData.seo.title;
    }
  }, []);

  return (
    <div className="site-shell">
      <Navbar onNavigate={onNavigate} />

      <main>
        <HeroSection />

        {settings.showTicker && portfolioData?.ticker?.length > 0 && <TickerSection />}

        {settings.showAbout !== false && <AboutSection />}

        {settings.showProjects !== false && <ProjectsSection />}

        {settings.showSkills !== false && <SkillsSection />}

        {settings.showEducation !== false && <EducationSection />}

        {settings.showExperience !== false && <ExperienceSection />}

        {settings.showCertifications !== false && <CertificationsSection />}

        {settings.showAchievements !== false && <AchievementsSection />}

        {settings.showContact !== false && <ContactSection onNavigate={onNavigate} />}
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function PortfolioApp({ initialPath }) {
  const { theme } = useTheme();
  const settings = portfolioData?.settings || {};

  const [pathname, setPathname] = useState(() => {
    if (initialPath) return initialPath;
    return typeof window !== 'undefined' ? window.location.pathname : '/';
  });

  useEffect(() => {
    if (settings.design) {
      applyDesignTokens(settings.design, theme);
    }
  }, [theme, settings.design]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  if (isSocialRoute(pathname)) {
    return <SocialPage onNavigate={navigate} />;
  }

  return <PortfolioHome onNavigate={navigate} />;
}

export function App({ initialPath } = {}) {
  return (
    <ThemeProvider>
      <PortfolioApp initialPath={initialPath} />
    </ThemeProvider>
  );
}

export default App;
