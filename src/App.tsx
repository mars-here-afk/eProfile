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
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('overview');
  const [activeSection, setActiveSection] = useState<NavTarget>('home');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyKey>('assistive');
  const [modalProjectKey, setModalProjectKey] = useState<CaseStudyKey | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollToElement = useCallback((id: string) => {
    window.requestAnimationFrame(() => {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, []);

  const handleNavigate = useCallback(
    (target: NavTarget) => {
      // On secondary screens, Skills/Experience jump to the dedicated Skills & Experience screen;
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

  const handleOpenCaseStudy = useCallback((key: CaseStudyKey) => {
    setActiveCaseStudy(key);
    setCurrentView('case-study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSkillsExperience = useCallback(
    (section?: 'skills-section' | 'experience-section') => {
      setCurrentView('skills-experience');
      if (section) {
        setTimeout(() => scrollToElement(section), 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [scrollToElement]
  );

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
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <CustomCursor />

      <Header
        currentView={currentView}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="flex-1">
        {currentView === 'overview' && (
          <OverviewPage
            onOpenResume={() => setResumeOpen(true)}
            onOpenProjectModal={(key) => setModalProjectKey(key)}
            onOpenCaseStudy={handleOpenCaseStudy}
            onOpenSkillsExperience={handleOpenSkillsExperience}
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
      </main>

      <Footer currentView={currentView} onNavigate={handleNavigate} />

      <ProjectModal
        projectKey={modalProjectKey}
        onClose={() => setModalProjectKey(null)}
        onOpenCaseStudy={handleOpenCaseStudy}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
