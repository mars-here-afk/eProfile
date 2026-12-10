import { Code2, Briefcase } from 'lucide-react';
import { AppView, SOCIAL_LINKS } from '../data/portfolioData';
import { NavTarget } from './Header';

interface FooterProps {
  currentView: AppView;
  onNavigate: (target: NavTarget) => void;
}

const FOOTER_LINKS: { id: NavTarget; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ currentView, onNavigate }: FooterProps) {
  const isHighlighted = (id: NavTarget) => {
    if (currentView === 'case-study' && id === 'projects') return true;
    if (currentView === 'skills-experience' && (id === 'skills' || id === 'experience')) return true;
    return false;
  };

  return (
    <footer className="border-t border-outline-variant bg-surface-container-low">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-display text-headline-sm text-on-surface">Baasim Ahmed.</span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Designed with curiosity. Built with purpose.
            </span>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`font-body text-label-md transition-colors whitespace-nowrap ${
                  isHighlighted(link.id)
                    ? 'text-on-surface hover:text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors"
            >
              <Code2 size={17} aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors"
            >
              <Briefcase size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="border-t border-outline-variant pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-body text-body-sm text-on-surface-variant">
            © 2026 Baasim Ahmed. All rights reserved.
          </span>
          <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
            REVA UNIVERSITY · BENGALURU, INDIA
          </span>
        </div>
      </div>
    </footer>
  );
}
