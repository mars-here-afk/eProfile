import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto rounded-sm bg-surface-container border border-outline-variant text-on-surface p-0 max-w-lg w-[calc(100%-2rem)]"
    >
      <header className="flex items-start justify-between gap-4 p-6 border-b border-outline-variant">
        <div>
          <span className="font-mono text-mono-sm uppercase text-primary">RESUME</span>
          <h2 id="resume-modal-title" className="font-headline text-headline-md text-on-surface mt-1">
            Baasim Ahmed — Resume
          </h2>
        </div>
        <button
          type="button"
          aria-label="Close resume dialog"
          onClick={onClose}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors shrink-0"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>
      <div className="p-6 flex flex-col gap-3">
        <p className="font-body text-body-md text-on-surface-variant">
          B.Tech Computer Science &amp; Engineering (AI &amp; ML) at REVA University, Bengaluru.
        </p>
        <p className="font-body text-body-sm text-on-surface-variant">
          Reach out via LinkedIn to request the latest PDF copy of my resume, or explore my
          projects and leadership roles directly on this portfolio.
        </p>
      </div>
      <footer className="p-6 border-t border-outline-variant flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
        >
          Close
        </button>
        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
        >
          <span>Request on LinkedIn</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </footer>
    </dialog>
  );
}
