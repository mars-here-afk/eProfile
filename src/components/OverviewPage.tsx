import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Brain,
  Calendar,
  Check,
  Clapperboard,
  Code2,
  Copy,
  Database,
  Download,
  Globe,
  Mail,
  Megaphone,
  MessageSquare,
  Send,
  Terminal,
  Briefcase,
} from 'lucide-react';
import {
  CaseStudyKey,
  EXPERIENCE_DATA,
  PORTRAIT_IMAGE_URL,
  SKILLS_DATA,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import {
  AssistiveSchematic,
  EcoSortSchematic,
  EditorSchematic,
  EProfileSchematic,
} from './ProjectSchematics';
import { ResumeDownloadLink } from './ResumeDownloadLink';

interface OverviewPageProps {
  onOpenResume: () => void;
  onOpenProjectModal: (key: CaseStudyKey) => void;
  onOpenCaseStudy: (key: CaseStudyKey) => void;
  onOpenSkillsExperience: (section?: 'skills-section' | 'experience-section') => void;
  onOpenPrivacy: () => void;
}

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

export function OverviewPage({
  onOpenResume,
  onOpenProjectModal,
  onOpenCaseStudy,
  onOpenSkillsExperience,
  onOpenPrivacy,
}: OverviewPageProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactErrors, setContactErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const nameInputRef = useRef<HTMLInputElement>(null);

  const scrollToProjects = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('projects')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const focusContactForm = () => {
    nameInputRef.current?.focus();
  };

  const validateContact = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!contactForm.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailTrimmed = contactForm.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address (for example, name@domain.com).';
    }
    if (!contactForm.message.trim()) {
      nextErrors.message = 'Please enter a brief message.';
    }
    return nextErrors;
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateContact();
    setContactErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setContactSubmitted(false);
      return;
    }
    setCopiedDraft(false);
    setContactSubmitted(true);
  };

  const handleCopyDraft = async () => {
    const text = `From: ${contactForm.name.trim()} (${contactForm.email.trim()})\n\n${contactForm.message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleResetContact = () => {
    setContactForm({ name: '', email: '', message: '' });
    setContactErrors({});
    setCopiedDraft(false);
    setContactSubmitted(false);
  };

  return (
    <>
      {/* SCREEN 1: HERO SECTION (Asymmetric Editorial Composition) */}
      <section id="home" className="max-w-6xl mx-auto px-6 pt-12 pb-20 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Status, Oversized Headline, Bio, CTAs */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-outline-variant self-start">
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                OPEN TO INTERNSHIPS · BENGALURU
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Building Ideas.
              <br />
              Exploring Intelligence.
              <br />
              Creating <span className="text-primary">Impact.</span>
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Computer Science and Engineering student specializing in AI &amp; ML, interested in
              building meaningful digital experiences through software development, artificial
              intelligence, and creative problem-solving.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowDown size={17} aria-hidden="true" />
              </button>

              <ResumeDownloadLink className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-on-surface transition-colors whitespace-nowrap">
                <Download size={17} className="text-primary" aria-hidden="true" />
                <span>Download Resume</span>
              </ResumeDownloadLink>

              <div className="flex items-center gap-2 ml-1">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors"
                >
                  <Code2 size={18} aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors"
                >
                  <Briefcase size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Name Above Larger 1:1 Portrait */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
            <div className="w-64 sm:w-72 lg:w-80 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-display text-headline-md text-on-surface tracking-tight">
                  BAASIM AHMED
                </span>
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  B.TECH CSE (AI &amp; ML) · REVA UNIVERSITY
                </span>
              </div>

              <div className="w-full aspect-square rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
                {!portraitFailed ? (
                  <img
                    src={PORTRAIT_IMAGE_URL}
                    alt="Baasim Ahmed"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-surface-container-high p-6 text-center">
                    <span className="font-display text-4xl font-bold tracking-tight text-primary">
                      BA
                    </span>
                    <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                      BAASIM AHMED
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-mono-sm uppercase text-primary">
                  AI &amp; ML PORTFOLIO
                </span>
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  SCROLL TO CONTINUE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 2: ABOUT ME (Editorial Split + Warm Bone Card Reference) */}
      <section id="about" className="border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Eyebrow, Two-Tone Heading, Hairline Rows */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-mono-sm uppercase text-primary">ABOUT ME</span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  A little <span className="text-on-surface-variant">about me.</span>
                </h2>
              </div>

              <div className="flex flex-col border-t border-outline-variant">
                <div className="py-6 border-b border-outline-variant grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline">
                  <span className="sm:col-span-4 font-mono text-mono-sm uppercase text-on-surface-variant">
                    01 · FOCUS
                  </span>
                  <div className="sm:col-span-8 flex flex-col gap-1">
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      AI &amp; Technology
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Exploring machine learning, computer vision, and practical software
                      applications.
                    </p>
                  </div>
                </div>

                <div className="py-6 border-b border-outline-variant grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline">
                  <span className="sm:col-span-4 font-mono text-mono-sm uppercase text-on-surface-variant">
                    02 · TEAMS
                  </span>
                  <div className="sm:col-span-8 flex flex-col gap-1">
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      Leadership &amp; Collaboration
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Active in university clubs, event management, marketing, and student
                      initiatives.
                    </p>
                  </div>
                </div>

                <div className="py-6 border-b border-outline-variant grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline">
                  <span className="sm:col-span-4 font-mono text-mono-sm uppercase text-on-surface-variant">
                    03 · CRAFT
                  </span>
                  <div className="sm:col-span-8 flex flex-col gap-1">
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      Creativity &amp; Innovation
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Inspired by FPS games, films, and series that shape strategy and storytelling.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Warm Bone Editorial Statement Panel */}
            <div className="lg:col-span-6 bg-bone text-on-bone p-8 md:p-12 flex flex-col justify-between gap-8 min-h-[380px]">
              <div className="flex flex-col gap-5">
                <p className="font-headline text-headline-md text-on-bone text-pretty">
                  “I&apos;m a Computer Science and Engineering student specializing in Artificial
                  Intelligence and Machine Learning. I enjoy exploring technology, developing
                  applications, and turning ideas into practical solutions.”
                </p>
                <p className="font-body text-body-md text-on-bone-muted text-pretty">
                  Beyond coding, I actively participate in university clubs, event management,
                  marketing, and creative production. I enjoy FPS games, movies, and series, which
                  influence my interest in strategy, storytelling, and creative thinking.
                </p>
              </div>
              <span className="font-mono text-mono-sm uppercase text-on-bone-muted">
                BAASIM AHMED — REVA UNIVERSITY, BENGALURU
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 3: TECHNICAL SKILLS */}
      <section id="skills" className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-mono-sm uppercase text-primary">CAPABILITIES</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Tools &amp; <span className="text-on-surface-variant">Technologies.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenSkillsExperience('skills-section')}
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>EXPLORE FULL TOOLKIT</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SKILLS_DATA.map((skill) => {
              const isDomains = skill.id === 'domains';
              return (
                <article
                  key={skill.id}
                  className={`${
                    isDomains ? 'md:col-span-2 lg:col-span-3' : 'h-full'
                  } rounded-sm bg-surface-container border border-outline-variant p-6 flex flex-col gap-4`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-sm uppercase text-primary">
                      {skill.numberLabel}
                    </span>
                    {renderSkillIcon(skill.icon)}
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {skill.overviewTitle ?? skill.title}
                  </h3>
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
              );
            })}
          </div>
        </div>
      </section>

      {/* SCREEN 4: FEATURED PROJECTS */}
      <section id="projects" className="border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-mono-sm uppercase text-primary">SELECTED WORK</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Things I&apos;ve <span className="text-on-surface-variant">Built.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenCaseStudy('assistive')}
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>READ CASE STUDIES</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Project 1: 2D Graphic Editor */}
            <article
              data-cursor="view"
              className="project-card rounded-sm bg-surface-container border border-outline-variant overflow-hidden flex flex-col justify-between h-full hover:border-primary transition-colors"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('editor')}
                  aria-label="Open 2D Graphic Editor case study"
                  className="w-full h-44 bg-surface-container-low border-b border-outline-variant flex items-center justify-center p-6 text-left"
                >
                  <EditorSchematic />
                </button>
                <div className="p-6 flex flex-col gap-3">
                  <span className="font-mono text-mono-sm uppercase text-primary">
                    GRAPHICS &amp; CANVAS
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    2D Graphic Editor
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    A graphics editor that allows users to draw lines, rectangles, triangles, and
                    circles. It supports displaying, modifying, and deleting objects on the canvas.
                  </p>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-outline-variant flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenProjectModal('editor')}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                >
                  View Project
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('editor')}
                  className="px-4 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
                >
                  Case Study
                </button>
                <a
                  href="https://github.com/mars-here-afk/2D-Graphic-Editor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </footer>
            </article>

            {/* Project 2: EcoSort */}
            <article
              data-cursor="view"
              className="project-card rounded-sm bg-surface-container border border-outline-variant overflow-hidden flex flex-col justify-between h-full hover:border-primary transition-colors"
            >
              <div>
                <div className="h-44 bg-surface-container-low border-b border-outline-variant flex items-center justify-center p-6">
                  <EcoSortSchematic />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                    FEATURED REPOSITORY
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">EcoSort</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Hosted on GitHub. Open the repository directly to inspect its verified
                    description and source files.
                  </p>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-outline-variant flex items-center gap-3">
                <a
                  href="https://github.com/mars-here-afk/Eco_sort"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </footer>
            </article>

            {/* Project 3: eProfile */}
            <article
              data-cursor="view"
              className="project-card rounded-sm bg-surface-container border border-outline-variant overflow-hidden flex flex-col justify-between h-full hover:border-primary transition-colors"
            >
              <div>
                <div className="h-40 bg-surface-container-low border-b border-outline-variant flex items-center justify-center p-6">
                  <EProfileSchematic />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                    REPOSITORY
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">eProfile</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Hosted on GitHub. View the repository contents directly to explore its purpose
                    and implementation.
                  </p>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-outline-variant flex items-center gap-3">
                <a
                  href="https://github.com/mars-here-afk/eProfile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </footer>
            </article>

            {/* Project 4: AI-Powered Assistive Navigation System */}
            <article
              data-cursor="view"
              className="project-card rounded-sm bg-surface-container border border-outline-variant overflow-hidden flex flex-col justify-between h-full hover:border-primary transition-colors"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('assistive')}
                  aria-label="Open AI-Powered Assistive Navigation System case study"
                  className="w-full h-40 bg-surface-container-low border-b border-outline-variant flex items-center justify-center p-6 text-left"
                >
                  <AssistiveSchematic variant="card" />
                </button>
                <div className="p-6 flex flex-col gap-3">
                  <span className="font-mono text-mono-sm uppercase text-primary">
                    ASSISTIVE AI &amp; VISION
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    AI-Powered Assistive Navigation System
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    A Python-based assistive vision project exploring object and hazard detection
                    (stairs, potholes) with voice-based assistance for visually impaired
                    navigation.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-sm bg-surface border border-outline-variant font-mono text-mono-sm text-on-surface">
                      Python
                    </span>
                    <span className="px-2.5 py-1 rounded-sm bg-surface border border-outline-variant font-mono text-mono-sm text-on-surface">
                      Computer Vision
                    </span>
                  </div>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-outline-variant flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenProjectModal('assistive')}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                >
                  View Project
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('assistive')}
                  className="px-4 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
                >
                  Case Study
                </button>
              </footer>
            </article>

            {/* Project 5: Mini Blog Application */}
            <article
              data-cursor="view"
              className="md:col-span-2 project-card rounded-sm bg-surface-container border border-outline-variant p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-primary transition-colors"
            >
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  TEAM APPLICATION
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Mini Blog Application
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  A team-based application development project involving application design,
                  development, and collaboration.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenProjectModal('blog')}
                  className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                >
                  View Project
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('blog')}
                  className="px-5 py-2.5 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
                >
                  Case Study
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SCREEN 5: EXPERIENCE & LEADERSHIP (Hairline Editorial Rows) */}
      <section id="experience" className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-mono-sm uppercase text-primary">
                LEADERSHIP &amp; CLUBS
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Beyond <span className="text-on-surface-variant">the Code.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenSkillsExperience('experience-section')}
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>FULL LEADERSHIP &amp; EDUCATION</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col border-t border-outline-variant">
            {EXPERIENCE_DATA.map((item) => (
              <article
                key={item.org}
                className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span
                  className={`md:col-span-3 font-mono text-mono-sm uppercase ${
                    item.isCurrent ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {item.org}
                </span>
                <div className="md:col-span-4 flex items-center gap-2">
                  {renderExperienceIcon(item.icon)}
                  <h3 className="font-headline text-headline-sm text-on-surface">{item.role}</h3>
                </div>
                <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant">
                  {item.overviewSummary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 6: CONTACT */}
      <section id="contact" className="border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-mono text-mono-sm uppercase text-primary">CONTACT</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Let&apos;s <span className="text-on-surface-variant">Connect.</span>
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Have an idea, project, or opportunity in mind? Let&apos;s connect and create
                something meaningful.
              </p>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={focusContactForm}
                  className="text-left rounded-sm bg-surface-container border border-dashed border-outline-variant p-4 flex items-center gap-3 hover:border-primary transition-colors"
                >
                  <Mail size={19} className="text-primary shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block font-headline text-headline-sm text-on-surface">
                      Direct Message
                    </span>
                    <span className="block font-mono text-mono-sm text-on-surface-variant">
                      SEND VIA FORM OR REACH OUT ON LINKEDIN
                    </span>
                  </div>
                </button>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm bg-surface-container border border-outline-variant p-4 flex items-center justify-between hover:border-primary transition-colors"
                >
                  <div>
                    <span className="block font-headline text-headline-sm text-on-surface">
                      LinkedIn
                    </span>
                    <span className="block font-body text-body-sm text-on-surface-variant">
                      linkedin.com/in/baasim-ahmed
                    </span>
                  </div>
                  <ArrowUpRight size={18} className="text-primary shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm bg-surface-container border border-outline-variant p-4 flex items-center justify-between hover:border-primary transition-colors"
                >
                  <div>
                    <span className="block font-headline text-headline-sm text-on-surface">
                      GitHub
                    </span>
                    <span className="block font-body text-body-sm text-on-surface-variant">
                      github.com/mars-here-afk
                    </span>
                  </div>
                  <ArrowUpRight size={18} className="text-primary shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="text-left rounded-sm bg-surface-container border border-outline-variant p-4 flex items-center justify-between hover:border-primary transition-colors"
                >
                  <div>
                    <span className="block font-headline text-headline-sm text-on-surface">
                      Resume &amp; Drive Tools
                    </span>
                    <span className="block font-body text-body-sm text-on-surface-variant">
                      Download PDF or attach from Google Drive
                    </span>
                  </div>
                  <Download size={18} className="text-primary shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-sm bg-surface-container border border-outline-variant p-6 md:p-10 flex flex-col gap-6">
              <form onSubmit={handleContactSubmit} noValidate className="flex flex-col gap-5">
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Only your Name, Email, and Message are requested to compose an inquiry. This static
                  portfolio has no backend database—your text stays in temporary browser memory and
                  is not stored or transmitted automatically.{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-on-surface underline underline-offset-4 hover:text-primary transition-colors"
                  >
                    Privacy &amp; Data Rights
                  </button>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-mono-sm uppercase text-on-surface-variant"
                    >
                      NAME <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(contactErrors.name)}
                      aria-describedby={contactErrors.name ? 'contact-name-error' : undefined}
                      value={contactForm.name}
                      onChange={(e) => {
                        setContactForm((prev) => ({ ...prev, name: e.target.value }));
                        if (contactErrors.name) {
                          setContactErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Your name"
                      className={`w-full rounded-sm bg-surface border px-4 py-3 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary ${
                        contactErrors.name ? 'border-primary' : 'border-outline-variant'
                      }`}
                    />
                    {contactErrors.name && (
                      <span
                        id="contact-name-error"
                        role="alert"
                        className="font-mono text-mono-sm text-primary"
                      >
                        {contactErrors.name}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-mono-sm uppercase text-on-surface-variant"
                    >
                      EMAIL <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(contactErrors.email)}
                      aria-describedby={contactErrors.email ? 'contact-email-error' : undefined}
                      value={contactForm.email}
                      onChange={(e) => {
                        setContactForm((prev) => ({ ...prev, email: e.target.value }));
                        if (contactErrors.email) {
                          setContactErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="you@domain.com"
                      className={`w-full rounded-sm bg-surface border px-4 py-3 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary ${
                        contactErrors.email ? 'border-primary' : 'border-outline-variant'
                      }`}
                    />
                    {contactErrors.email && (
                      <span
                        id="contact-email-error"
                        role="alert"
                        className="font-mono text-mono-sm text-primary"
                      >
                        {contactErrors.email}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-mono-sm uppercase text-on-surface-variant"
                  >
                    MESSAGE <span className="text-primary" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(contactErrors.message)}
                    aria-describedby={contactErrors.message ? 'contact-message-error' : undefined}
                    value={contactForm.message}
                    onChange={(e) => {
                      setContactForm((prev) => ({ ...prev, message: e.target.value }));
                      if (contactErrors.message) {
                        setContactErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Share details about an internship, project, or collaboration..."
                    className={`w-full rounded-sm bg-surface border px-4 py-3 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary ${
                      contactErrors.message ? 'border-primary' : 'border-outline-variant'
                    }`}
                  />
                  {contactErrors.message && (
                    <span
                      id="contact-message-error"
                      role="alert"
                      className="font-mono text-mono-sm text-primary"
                    >
                      {contactErrors.message}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                  >
                    <span>Prepare Message</span>
                    <Send size={16} aria-hidden="true" />
                  </button>
                </div>

                {contactSubmitted && (
                  <div
                    role="status"
                    className="rounded-sm bg-surface border border-outline-variant p-4 flex flex-col gap-3"
                  >
                    <p className="font-mono text-mono-sm text-success">
                      DRAFT READY IN BROWSER — NOT SENT TO A SERVER.
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      No backend submission service is configured on this portfolio. Copy your
                      prepared inquiry below and send it directly via LinkedIn.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
                      >
                        {copiedDraft ? (
                          <Check size={15} className="text-success" aria-hidden="true" />
                        ) : (
                          <Copy size={15} aria-hidden="true" />
                        )}
                        <span>{copiedDraft ? 'Copied Draft' : 'Copy Draft'}</span>
                      </button>
                      <a
                        href={SOCIAL_LINKS.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
                      >
                        <span>Open LinkedIn</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleResetContact}
                        className="px-3 py-2 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary underline underline-offset-4 whitespace-nowrap"
                      >
                        Clear Draft
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
