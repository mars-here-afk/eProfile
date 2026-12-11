/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AppView, CaseStudyKey } from './data/portfolioData';
import { Header, NavTarget } from './components/Header';
import { Footer } from './components/Footer';
import { OverviewPage } from './components/OverviewPage';
import { CaseStudyPage } from './components/CaseStudyPage';
import { SkillsExperiencePage } from './components/SkillsExperiencePage';
import {
  CookiePolicyPage,
  PrivacyPolicyPage,
  TermsOfServicePage,
} from './components/LegalPages';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { CookieSettingsModal } from './components/CookieSettingsModal';
import { CustomCursor } from './components/CustomCursor';
import { FallingPetals } from './components/FallingPetals';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
}

const VIEW_TITLES: Record<AppView, string> = {
  overview: 'Baasim Ahmed — Editorial Portfolio',
  'skills-experience': 'Baasim Ahmed — Skills & Experience',
  'case-study': 'Baasim Ahmed — Project Case Study',
  privacy: 'Baasim Ahmed — Privacy Policy',
  terms: 'Baasim Ahmed — Terms of Service',
  cookies: 'Baasim Ahmed — Cookie Policy',
};

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('overview');
  const [activeSection, setActiveSection] = useState<NavTarget>('home');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyKey>('assistive');
  const [modalProjectKey, setModalProjectKey] = useState<CaseStudyKey | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const scrollToElement = useCallback((id: string) => {
    window.requestAnimationFrame(() => {
      const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior });
      }
    });
  }, []);

  const handleNavigate = useCallback(
    (target: NavTarget) => {
      // On secondary views, Skills/Experience jump to the dedicated Skills & Experience screen;
      // on Overview, they scroll smoothly to the corresponding overview section.
      if (currentView !== 'overview' && (target === 'skills' || target === 'experience')) {
        setCurrentView('skills-experience');
        const sectionId = target === 'skills' ? 'skills-section' : 'experience-section';
        setTimeout(() => scrollToElement(sectionId), 40);
        return;
      }

      if (currentView !== 'overview') {
        setCurrentView('overview');
        setActiveSection(target);
        setTimeout(() => scrollToElement(target), 40);
        return;
      }

      setActiveSection(target);
      scrollToElement(target);
    },
    [currentView, scrollToElement]
  );

  const handleOpenCaseStudy = useCallback(
    (key: CaseStudyKey) => {
      setActiveCaseStudy(key);
      setCurrentView('case-study');
      scrollToTop();
    },
    [scrollToTop]
  );

  const handleOpenSkillsExperience = useCallback(
    (section?: 'skills-section' | 'experience-section') => {
      setCurrentView('skills-experience');
      if (section) {
        setTimeout(() => scrollToElement(section), 40);
      } else {
        scrollToTop();
      }
    },
    [scrollToElement, scrollToTop]
  );

  const handleOpenLegal = useCallback(
    (view: 'privacy' | 'terms' | 'cookies') => {
      setCurrentView(view);
      scrollToTop();
    },
    [scrollToTop]
  );

  // Sync document title for accessibility and browser navigation clarity
  useEffect(() => {
    document.title = VIEW_TITLES[currentView];
  }, [currentView]);

  // Track active section in Overview via IntersectionObserver
  useEffect(() => {
    if (currentView !== 'overview' || !('IntersectionObserver' in window)) return;

    const sectionIds: NavTarget[] = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id') as NavTarget | null;
            if (id) {
              setActiveSection(id);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [currentView]);

  return (
    <div className="relative min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-on-primary focus:font-body focus:text-label-md focus:font-semibold"
      >
        Skip to main content
      </a>

      <FallingPetals />

      <CustomCursor />

      <Header
        currentView={currentView}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        {currentView === 'overview' && (
          <OverviewPage
            onOpenResume={() => setResumeOpen(true)}
            onOpenProjectModal={(key) => setModalProjectKey(key)}
            onOpenCaseStudy={handleOpenCaseStudy}
            onOpenSkillsExperience={handleOpenSkillsExperience}
            onOpenPrivacy={() => handleOpenLegal('privacy')}
          />
        )}

        {currentView === 'case-study' && (
          <CaseStudyPage
            activeStudy={activeCaseStudy}
            onSelectStudy={setActiveCaseStudy}
            onBackToProjects={() => handleNavigate('projects')}
            onDiscussProject={() => handleNavigate('contact')}
          />
        )}

        {currentView === 'skills-experience' && (
          <SkillsExperiencePage
            onBackToOverview={() => handleNavigate('home')}
            onGoToProjects={() => handleNavigate('projects')}
            onGoToContact={() => handleNavigate('contact')}
          />
        )}

        {currentView === 'privacy' && (
          <PrivacyPolicyPage
            onBackToHome={() => handleNavigate('home')}
            onGoToContact={() => handleNavigate('contact')}
            onOpenCookiePolicy={() => handleOpenLegal('cookies')}
            onOpenCookieSettings={() => setCookieSettingsOpen(true)}
          />
        )}

        {currentView === 'terms' && (
          <TermsOfServicePage
            onBackToHome={() => handleNavigate('home')}
            onGoToContact={() => handleNavigate('contact')}
          />
        )}

        {currentView === 'cookies' && (
          <CookiePolicyPage
            onBackToHome={() => handleNavigate('home')}
            onGoToContact={() => handleNavigate('contact')}
            onOpenCookieSettings={() => setCookieSettingsOpen(true)}
          />
        )}
      </main>

      <Footer
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenLegal={handleOpenLegal}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
      />

      <ProjectModal
        projectKey={modalProjectKey}
        onClose={() => setModalProjectKey(null)}
        onOpenCaseStudy={handleOpenCaseStudy}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <CookieSettingsModal
        open={cookieSettingsOpen}
        onClose={() => setCookieSettingsOpen(false)}
        onOpenCookiePolicy={() => handleOpenLegal('cookies')}
      />
    </div>
  );
}
