import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Brain,
  Calendar,
  Clapperboard,
  Database,
  Globe,
  Megaphone,
  MessageSquare,
  Terminal,
} from 'lucide-react';
import { EXPERIENCE_DATA, SkillFilterGroup, SKILLS_DATA } from '../data/portfolioData';

interface SkillsExperiencePageProps {
  onBackToOverview: () => void;
  onGoToProjects: () => void;
  onGoToContact: () => void;
}

const FILTER_TABS: { id: SkillFilterGroup; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'core', label: 'Languages & Web' },
  { id: 'data', label: 'Database' },
  { id: 'domains', label: 'AI & Design' },
];

function renderSkillIcon(icon: 'terminal' | 'globe' | 'database' | 'brain') {
  const props = { size: 19, className: 'text-on-surface-variant shrink-0', 'aria-hidden': true as const };
  switch (icon) {
    case 'terminal':
      return <Terminal {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'brain':
      return <Brain {...props} />;
  }
}

function renderExperienceIcon(icon: 'megaphone' | 'calendar' | 'message' | 'clapperboard') {
  const props = { size: 18, className: 'text-primary shrink-0', 'aria-hidden': true as const };
  switch (icon) {
    case 'megaphone':
      return <Megaphone {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'message':
      return <MessageSquare {...props} />;
    case 'clapperboard':
      return <Clapperboard {...props} />;
  }
}

export function SkillsExperiencePage({
  onBackToOverview,
  onGoToProjects,
  onGoToContact,
}: SkillsExperiencePageProps) {
  const [filterGroup, setFilterGroup] = useState<SkillFilterGroup>('all');

  const visibleSkills =
    filterGroup === 'all' ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.group === filterGroup);

  return (
    <>
      {/* PAGE HEADER */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="flex flex-col gap-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToOverview}
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>OVERVIEW</span>
            </button>
            <span className="font-mono text-mono-sm text-outline-variant">/</span>
            <span className="font-mono text-mono-sm uppercase text-primary">
              CAPABILITIES &amp; LEADERSHIP
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Skills &amp; <span className="text-primary">Experience.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            A focused breakdown of my programming foundation, AI &amp; ML areas of interest, and
            leadership roles across university organizations at REVA University.
          </p>
        </div>
      </section>

      {/* SECTION 1: TECHNICAL SKILLS & FOCUS AREAS */}
      <section id="skills-section" className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="font-mono text-mono-sm uppercase text-primary">
                01 · TECHNICAL TOOLKIT
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Tools &amp; <span className="text-on-surface-variant">Technologies.</span>
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter skill categories">
              {FILTER_TABS.map((tab) => {
                const isActive = filterGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilterGroup(tab.id)}
                    className={`px-4 py-2 rounded-full font-mono text-mono-sm uppercase transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant text-on-surface-variant hover:border-on-surface hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleSkills.map((skill) => (
              <article
                key={skill.id}
                className={`${
                  skill.wideOnDetailed ? 'md:col-span-2' : ''
                } rounded-sm bg-surface-container border border-outline-variant p-6 flex flex-col justify-between gap-6 h-full`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-sm uppercase text-primary">
                      {skill.numberLabel}
                    </span>
                    {renderSkillIcon(skill.icon)}
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface">{skill.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {skill.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-sm bg-surface border border-outline-variant font-mono text-mono-sm text-on-surface"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            {/* Editorial Bone Statement Card */}
            <aside className="rounded-sm bg-bone text-on-bone p-6 flex flex-col justify-between gap-6 h-full">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-mono-sm uppercase text-on-bone-muted">
                  IN PRACTICE
                </span>
                <p className="font-headline text-headline-sm text-on-bone text-pretty">
                  Applied across interactive graphics tools, assistive computer vision, and
                  collaborative web applications.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoToProjects}
                className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-bone hover:text-primary transition-colors self-start whitespace-nowrap"
              >
                <span>SEE PROJECTS</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 2: LEADERSHIP & ORGANIZATIONAL EXPERIENCE */}
      <section id="experience-section" className="border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm uppercase text-primary">
              02 · LEADERSHIP &amp; CLUBS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Organizational <span className="text-on-surface-variant">Experience.</span>
            </h2>
          </div>

          <div className="flex flex-col border-t border-outline-variant">
            {EXPERIENCE_DATA.map((item) => (
              <article
                key={item.org}
                className="py-8 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-3 flex flex-col gap-1">
                  <span
                    className={`font-mono text-mono-sm uppercase ${
                      item.isCurrent ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {item.org}
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                    {item.subOrg}
                  </span>
                </div>
                <div className="md:col-span-4 flex items-center gap-2.5">
                  {renderExperienceIcon(item.icon)}
                  <h3 className="font-headline text-headline-sm text-on-surface">{item.role}</h3>
                </div>
                <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
                  {item.detailedSummary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: EDUCATION & NEXT STEP CTA */}
      <section className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-sm bg-surface-container border border-outline-variant p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-mono-sm uppercase text-primary">03 · EDUCATION</span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  REVA University, Bengaluru
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  B.Tech in Computer Science and Engineering, specializing in Artificial
                  Intelligence and Machine Learning.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant">
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  FOCUS: AI &amp; ML
                </span>
                <span className="font-mono text-mono-sm text-outline-variant">·</span>
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  BENGALURU, INDIA
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-sm bg-surface-container border border-outline-variant p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-mono-sm uppercase text-primary">NEXT STEP</span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Open to internships &amp; collaborations.
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Reach out to discuss software engineering, AI/ML projects, or student team
                  collaborations.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onGoToContact}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onGoToProjects}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
                >
                  <span>View Projects</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
