import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CaseStudyKey, PROJECTS_MODAL_DATA } from '../data/portfolioData';

interface ProjectModalProps {
  projectKey: CaseStudyKey | null;
  onClose: () => void;
  onOpenCaseStudy: (key: CaseStudyKey) => void;
}

export function ProjectModal({ projectKey, onClose, onOpenCaseStudy }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!projectKey) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [projectKey, onClose]);

  const data = projectKey ? PROJECTS_MODAL_DATA[projectKey] : null;
  if (!data) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface/85 backdrop-blur-sm"
    >
      <div className="rounded-sm bg-surface-container border border-outline-variant text-on-surface max-w-xl w-full shadow-2xl">
        <header className="flex items-start justify-between gap-4 p-6 border-b border-outline-variant">
          <div>
            <span className="font-mono text-mono-sm uppercase text-primary">{data.category}</span>
            <h2
              id="project-modal-title"
              className="font-headline text-headline-md text-on-surface mt-1"
            >
              {data.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors shrink-0"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="p-6 flex flex-col gap-4">
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {data.description}
          </p>
          <div>
            <h3 className="font-mono text-mono-sm uppercase text-on-surface mb-2">HIGHLIGHTS</h3>
            <ul className="font-body text-body-sm text-on-surface-variant flex flex-col gap-1.5 list-disc list-inside">
              {data.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {data.tech.length > 0 && (
            <div>
              <h3 className="font-mono text-mono-sm uppercase text-on-surface mb-2">
                TECHNOLOGIES
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-sm bg-surface border border-outline-variant font-mono text-mono-sm text-on-surface"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <footer className="p-6 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                const key = data.key;
                onClose();
                onOpenCaseStudy(key);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary text-primary font-body text-label-md hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
            >
              <span>Read Case Study</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            {data.github && (
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
              >
                <span>View on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto px-5 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
