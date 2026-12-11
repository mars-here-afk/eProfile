import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, CaseStudyKey } from '../data/portfolioData';
import { CaseStudyVisual } from './ProjectSchematics';

interface CaseStudyPageProps {
  activeStudy: CaseStudyKey;
  onSelectStudy: (key: CaseStudyKey) => void;
  onBackToProjects: () => void;
  onDiscussProject: () => void;
}

const STUDY_KEYS: CaseStudyKey[] = ['assistive', 'editor', 'blog'];

export function CaseStudyPage({
  activeStudy,
  onSelectStudy,
  onBackToProjects,
  onDiscussProject,
}: CaseStudyPageProps) {
  const data = CASE_STUDIES[activeStudy];

  return (
    <>
      {/* CONTEXTUAL HEADER & CASE STUDY SWITCHER */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-14 md:pt-16 md:pb-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToProjects}
              className="inline-flex items-center gap-2 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>BACK TO PROJECTS</span>
            </button>

            {/* Switcher between verified case studies */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select project case study">
              {STUDY_KEYS.map((key) => {
                const item = CASE_STUDIES[key];
                const isActive = key === activeStudy;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectStudy(key)}
                    className={`px-4 py-2 rounded-full font-mono text-mono-sm uppercase transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant text-on-surface-variant hover:border-on-surface hover:text-on-surface'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="font-mono text-mono-sm uppercase text-primary">{data.category}</span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {data.title}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                {data.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {data.github && (
                  <a
                    href={data.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                  >
                    <span>View Repository on GitHub</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onDiscussProject}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
                >
                  <span>Discuss This Project</span>
                  <ArrowUpRight size={16} className="text-primary" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Schematic Visual Preview */}
            <div className="lg:col-span-5 rounded-sm bg-surface-container border border-outline-variant p-8 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  SYSTEM SCHEMATIC
                </span>
                <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
              </div>
              <div className="h-44 bg-surface-container-low border border-outline-variant flex items-center justify-center p-6">
                <CaseStudyVisual studyKey={activeStudy} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METADATA STRIP */}
      <section className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              DISCIPLINE
            </span>
            <span className="font-headline text-headline-sm text-on-surface">
              {data.discipline}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              TECHNOLOGIES
            </span>
            <span className="font-headline text-headline-sm text-on-surface">{data.stack}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              CONTEXT
            </span>
            <span className="font-headline text-headline-sm text-on-surface">{data.context}</span>
          </div>
        </div>
      </section>

      {/* PROBLEM & OBJECTIVE (EDITORIAL SPLIT + BONE PANEL) */}
      <section className="border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-mono text-mono-sm uppercase text-primary">
              01 · THE CHALLENGE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              {data.problemHeadingLead}{' '}
              <span className="text-on-surface-variant">{data.problemHeadingAccent}</span>
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {data.problemBody}
            </p>
          </div>

          <div className="lg:col-span-6 bg-bone text-on-bone p-8 md:p-10 flex flex-col justify-between gap-8 rounded-sm">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-mono-sm uppercase text-on-bone-muted">
                02 · DESIGN &amp; ENGINEERING GOAL
              </span>
              <p className="font-headline text-headline-md text-on-bone text-pretty">
                {data.goalQuote}
              </p>
            </div>
            <span className="font-mono text-mono-sm uppercase text-on-bone-muted">
              {data.goalFooter}
            </span>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE & KEY CONTRIBUTIONS */}
      <section className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm uppercase text-primary">
              03 · IMPLEMENTATION
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Key <span className="text-on-surface-variant">Capabilities.</span>
            </h2>
          </div>

          <div className="flex flex-col border-t border-outline-variant">
            {data.rows.map((row, idx) => (
              <article
                key={row.num}
                className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span
                  className={`md:col-span-3 font-mono text-mono-sm uppercase ${
                    idx === 0 ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {row.num}
                </span>
                <h3 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
                  {row.title}
                </h3>
                <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
                  {row.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
