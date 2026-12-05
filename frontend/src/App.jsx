/**
 * ==============================================================================
 * Main Application Orchestrator Component (App.jsx)
 * ==============================================================================
 *
 * 100% frontend-only React + Vite portfolio orchestrator powered by
 * `src/data/portfolioData.js`. Renders immediately with no API requests,
 * no backend checks, and no loading screen delays.
 */
import React, { useEffect } from 'react';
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
import './styles/styles.css';

function PortfolioApp() {
  const { theme } = useTheme();
  const settings = portfolioData?.settings || {};
  const sectionFlags = settings.sections || {};

  useScrollReveal(settings.enableAnimations !== false);

  useEffect(() => {
    if (settings.design) {
      applyDesignTokens(settings.design, theme);
    }
  }, [theme, settings.design]);

  useEffect(() => {
    if (portfolioData?.seo?.title) {
      document.title = portfolioData.seo.title;
    }
  }, []);

  const isSectionVisible = (key) => sectionFlags[key] !== false;

  return (
    <div className="site-shell">
      <Navbar />

      <main>
        <HeroSection />

        {settings.showTicker && portfolioData?.ticker?.length > 0 && <TickerSection />}

        {isSectionVisible('about') && <AboutSection />}

        {isSectionVisible('projects') && <ProjectsSection />}

        {isSectionVisible('skills') && <SkillsSection />}

        {isSectionVisible('education') && <EducationSection />}

        {isSectionVisible('experience') && <ExperienceSection />}

        {isSectionVisible('certifications') && <CertificationsSection />}

        {isSectionVisible('achievements') && <AchievementsSection />}

        {isSectionVisible('contact') && <ContactSection />}
      </main>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

export default App;
