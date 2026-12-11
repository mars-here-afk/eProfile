import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView } from '../data/portfolioData';
import { ResumeDownloadLink } from './ResumeDownloadLink';

export type NavTarget = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'contact';

interface HeaderProps {
  currentView: AppView;
  activeSection: NavTarget;
  onNavigate: (target: NavTarget) => void;
}

const NAV_ITEMS: { id: NavTarget; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ currentView, activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavItemActive = (id: NavTarget) => {
    if (currentView === 'privacy' || currentView === 'terms' || currentView === 'cookies') {
      return false;
    }
    if (currentView === 'case-study') {
      return id === 'projects';
    }
    if (currentView === 'skills-experience') {
      return id === 'skills' || id === 'experience';
    }
    return activeSection === id;
  };

  const handleNavClick = (id: NavTarget) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        {/* Diamond Logo + Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="inline-flex items-center gap-2.5 text-on-surface hover:text-primary transition-colors whitespace-nowrap shrink-0"
        >
          <span className="inline-block w-2.5 h-2.5 bg-primary rotate-45 shrink-0" aria-hidden="true" />
          <span className="font-display text-headline-sm font-semibold tracking-tight">
            Baasim Ahmed
          </span>
        </button>

        {/* Center Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`font-body text-label-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Pill Outline CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <ResumeDownloadLink className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-on-surface/40 text-on-surface font-body text-label-md hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0">
            <span>Download Resume</span>
          </ResumeDownloadLink>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-on-surface hover:border-primary transition-colors"
          >
            {mobileMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface-container">
          <nav aria-label="Mobile Navigation" className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 text-left text-body-md transition-colors ${
                    active
                      ? 'text-on-surface hover:text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <ResumeDownloadLink
              onBeforeDownload={() => setMobileMenuOpen(false)}
              className="mt-2 w-full inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-on-surface/40 text-on-surface font-body text-label-md hover:border-primary hover:text-primary transition-colors"
            >
              <span>Download Resume</span>
            </ResumeDownloadLink>
          </nav>
        </div>
      )}
    </header>
  );
}
