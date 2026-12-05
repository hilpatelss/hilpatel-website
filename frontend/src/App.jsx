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

  return (
    <div className="site-shell">
      <Navbar />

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

        {settings.showContact !== false && <ContactSection />}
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
