export type AppView =
  | 'overview'
  | 'skills-experience'
  | 'case-study'
  | 'privacy'
  | 'terms'
  | 'cookies';

export type CaseStudyKey = 'assistive' | 'editor' | 'blog';

export type SkillFilterGroup = 'all' | 'core' | 'data' | 'domains';

export const PRIVACY_CONTACT_EMAIL = 'privacy-placeholder@example.com';

export interface ThirdPartyServiceAuditItem {
  service: string;
  purpose: string;
  dataProcessed: string;
  status: string;
}

export const THIRD_PARTY_SERVICE_AUDIT: ThirdPartyServiceAuditItem[] = [
  {
    service: 'Google Fonts (fonts.googleapis.com / fonts.gstatic.com)',
    purpose: 'Loads the Plus Jakarta Sans and Space Mono typefaces used across the site.',
    dataProcessed:
      'Standard web request metadata (IP address and browser user-agent) sent to Google when fetching font files. No form data or cookies are sent.',
    status: 'Active · Typography Only',
  },
  {
    service: 'Google User Content CDN (lh3.googleusercontent.com)',
    purpose: 'Serves the portfolio owner portrait photograph in the hero section.',
    dataProcessed:
      'Requested with referrerPolicy="no-referrer" so page referrer URLs are withheld. Falls back to a local monogram if unavailable.',
    status: 'Active · Portrait Image',
  },
  {
    service: 'GitHub & LinkedIn (Outbound Links)',
    purpose: 'External links to public code repositories and Baasim Ahmed’s LinkedIn profile.',
    dataProcessed:
      'No embedded trackers or widgets are loaded on this site. Data is processed by GitHub or LinkedIn only if you choose to click an external link.',
    status: 'Outbound Link Only',
  },
  {
    service: 'Firebase Authentication & Google Drive API (Optional)',
    purpose:
      'Optional user-initiated tool inside the Resume dialog to sign in with Google and browse/attach a resume file from Google Drive.',
    dataProcessed:
      'Inactive unless you explicitly click "Connect Drive" and sign in. OAuth access tokens are cached only in browser memory and cleared on sign-out or refresh.',
    status: 'Optional · User-Triggered Only',
  },
  {
    service: 'Analytics, Advertising & Tracking SDKs',
    purpose: 'None used.',
    dataProcessed: 'Zero analytics scripts, advertising pixels, or behavioral profiling tools are loaded.',
    status: 'Not Used',
  },
];

export interface CookieInventoryItem {
  name: string;
  type: string;
  category: 'Strictly Necessary' | 'Analytics' | 'Marketing';
  purpose: string;
  duration: string;
}

export const COOKIE_STORAGE_INVENTORY: CookieInventoryItem[] = [
  {
    name: 'In-memory UI state (React state)',
    type: 'Browser Memory (No Cookie)',
    category: 'Strictly Necessary',
    purpose:
      'Tracks the current view, active project case study tab, skill filter selection, and modal visibility while you browse.',
    duration: 'Cleared when you close or refresh the tab',
  },
  {
    name: 'baasim_privacy_prefs',
    type: 'localStorage (Optional on Save)',
    category: 'Strictly Necessary',
    purpose:
      'Created only if you explicitly save preferences in Cookie Settings so the site remembers your choice without re-prompting.',
    duration: 'Until cleared in Cookie Settings or browser settings',
  },
];

export const PORTRAIT_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrC_PVGnE6L_-Qh7XSSppGax6AVYmWLhHW5pA-U1iwUCIiQ4BIX9pGZYoCuZFjLy2_epd16nHLnbqarEoP5jKySiNX7u1qX_QmgL3BpQAHdhjbRS293wljTY5IvF-IWKRySgumdScecx8l_7Ad6B9jey6OuJGBOJhqVOrKqRZ2XuLgWidXnggOWq4lOT4Dba5DsZux3rrrtaQzXLfCINBRq0-HKznRjLo7B4i6wBtSMIpm8NBug5CsEV4GdN';

export const SOCIAL_LINKS = {
  github: 'https://github.com/mars-here-afk',
  linkedin: 'https://www.linkedin.com/in/baasim-ahmed/',
};

export interface ProjectModalItem {
  key: CaseStudyKey;
  category: string;
  title: string;
  description: string;
  contributions: string[];
  tech: string[];
  github: string | null;
}

export const PROJECTS_MODAL_DATA: Record<CaseStudyKey, ProjectModalItem> = {
  editor: {
    key: 'editor',
    category: 'GRAPHICS & CANVAS',
    title: '2D Graphic Editor',
    description:
      'A graphics editor that allows users to draw lines, rectangles, triangles, and circles. It supports displaying, modifying, and deleting objects on the canvas.',
    contributions: [
      'Implemented drawing primitives for lines, rectangles, triangles, and circles.',
      'Added interactive support for displaying, modifying, and deleting canvas objects.',
    ],
    tech: [],
    github: 'https://github.com/mars-here-afk/2D-Graphic-Editor',
  },
  assistive: {
    key: 'assistive',
    category: 'ASSISTIVE AI & VISION',
    title: 'AI-Powered Assistive Navigation System',
    description:
      'A Python-based assistive vision project exploring object and hazard detection to help visually impaired individuals navigate their surroundings. The project focuses on detecting obstacles such as stairs and potholes and providing voice-based assistance.',
    contributions: [
      'Explored object and hazard detection for stairs and potholes.',
      'Integrated voice-based assistance for real-time navigation feedback.',
    ],
    tech: ['Python', 'Computer Vision'],
    github: null,
  },
  blog: {
    key: 'blog',
    category: 'TEAM APPLICATION',
    title: 'Mini Blog Application',
    description:
      'A team-based application development project involving application design, development, and collaboration.',
    contributions: [
      'Collaborated on application design and feature development.',
      'Contributed to team-based engineering workflows.',
    ],
    tech: [],
    github: null,
  },
};

export interface CaseStudyRow {
  num: string;
  title: string;
  body: string;
}

export interface CaseStudyData {
  key: CaseStudyKey;
  tabLabel: string;
  category: string;
  title: string;
  summary: string;
  github: string | null;
  discipline: string;
  stack: string;
  context: string;
  problemHeadingLead: string;
  problemHeadingAccent: string;
  problemBody: string;
  goalQuote: string;
  goalFooter: string;
  rows: CaseStudyRow[];
}

export const CASE_STUDIES: Record<CaseStudyKey, CaseStudyData> = {
  assistive: {
    key: 'assistive',
    tabLabel: 'Assistive Navigation',
    category: 'ASSISTIVE AI & VISION · CASE STUDY',
    title: 'AI-Powered Assistive Navigation System',
    summary:
      'A Python-based assistive vision project exploring object and hazard detection to help visually impaired individuals navigate their surroundings safely with voice-based guidance.',
    github: null,
    discipline: 'Computer Vision & Assistive AI',
    stack: 'Python · Computer Vision',
    context: 'REVA University · AI & ML',
    problemHeadingLead: 'Navigating everyday obstacles',
    problemHeadingAccent: 'safely.',
    problemBody:
      'Unmarked elevation changes and surface hazards—such as stairs and potholes—present immediate safety risks for visually impaired individuals navigating unfamiliar or dynamic environments.',
    goalQuote:
      '“Combine visual obstacle detection with immediate voice-based assistance so users receive clear, actionable awareness without needing to look at a screen.”',
    goalFooter: 'ASSISTIVE NAVIGATION · PYTHON & VOICE FEEDBACK',
    rows: [
      {
        num: '01 · DETECTION',
        title: 'Obstacle & Hazard Focus',
        body: 'Focused on identifying everyday navigation hazards including stairs, potholes, and surrounding objects in real time.',
      },
      {
        num: '02 · FEEDBACK',
        title: 'Voice-Based Assistance',
        body: "Integrated spoken audio cues to communicate detected obstacles clearly while keeping the user's hands and attention free.",
      },
      {
        num: '03 · FOUNDATION',
        title: 'Python & Vision Pipeline',
        body: 'Built in Python to experiment with computer vision workflows and practical accessibility-oriented software design.',
      },
    ],
  },
  editor: {
    key: 'editor',
    tabLabel: '2D Graphic Editor',
    category: 'GRAPHICS & CANVAS · CASE STUDY',
    title: '2D Graphic Editor',
    summary:
      'A graphics editor that allows users to draw lines, rectangles, triangles, and circles while supporting displaying, modifying, and deleting objects directly on the canvas.',
    github: 'https://github.com/mars-here-afk/2D-Graphic-Editor',
    discipline: 'Interactive Graphics & Canvas',
    stack: '2D Primitives · Object Manipulation',
    context: 'Open Source · GitHub Repository',
    problemHeadingLead: 'Direct manipulation of',
    problemHeadingAccent: '2D geometry.',
    problemBody:
      'Building a responsive drawing workspace requires cleanly managing geometric primitives so users can create, inspect, update, and remove shapes without losing state.',
    goalQuote:
      '“Provide an intuitive 2D canvas where fundamental shapes—lines, rectangles, triangles, and circles—can be drawn, modified, and deleted seamlessly.”',
    goalFooter: '2D GRAPHIC EDITOR · GITHUB.COM/MARS-HERE-AFK',
    rows: [
      {
        num: '01 · PRIMITIVES',
        title: 'Shape Creation',
        body: 'Implemented drawing support for core 2D primitives including lines, rectangles, triangles, and circles.',
      },
      {
        num: '02 · INTERACTION',
        title: 'Display & Modification',
        body: 'Added interactive support for displaying active objects and modifying their properties on the canvas.',
      },
      {
        num: '03 · LIFECYCLE',
        title: 'Object Deletion',
        body: 'Supported clean removal of selected objects from the canvas state.',
      },
    ],
  },
  blog: {
    key: 'blog',
    tabLabel: 'Mini Blog App',
    category: 'TEAM APPLICATION · CASE STUDY',
    title: 'Mini Blog Application',
    summary:
      'A team-based application development project involving application design, feature development, and collaborative engineering workflows.',
    github: null,
    discipline: 'Application Design & Teamwork',
    stack: 'Full-Stack Workflow · Collaboration',
    context: 'Team Project · Application Development',
    problemHeadingLead: 'Coordinating design and',
    problemHeadingAccent: 'team delivery.',
    problemBody:
      'Delivering a cohesive publishing application as a team requires aligning on UI structure, feature scope, and shared development practices.',
    goalQuote:
      '“Design and build a clean mini blog experience through structured team collaboration and shared ownership.”',
    goalFooter: 'MINI BLOG APPLICATION · TEAM DEVELOPMENT',
    rows: [
      {
        num: '01 · DESIGN',
        title: 'Application Structure',
        body: "Collaborated on the application's layout, reading experience, and core content flows.",
      },
      {
        num: '02 · BUILD',
        title: 'Feature Development',
        body: 'Contributed to implementing application features and connecting interface components.',
      },
      {
        num: '03 · WORKFLOW',
        title: 'Team Collaboration',
        body: 'Practiced coordinated team-based engineering, task division, and iterative review.',
      },
    ],
  },
};

export interface SkillCardItem {
  id: string;
  group: Exclude<SkillFilterGroup, 'all'>;
  numberLabel: string;
  icon: 'terminal' | 'globe' | 'database' | 'brain';
  title: string;
  overviewTitle?: string;
  description: string;
  tags: string[];
  wideOnDetailed?: boolean;
}

export const SKILLS_DATA: SkillCardItem[] = [
  {
    id: 'programming',
    group: 'core',
    numberLabel: '01 · PROGRAMMING',
    icon: 'terminal',
    title: 'Core Languages',
    description:
      'Foundation in procedural and object-oriented problem solving, scripting, and building assistive vision prototypes.',
    tags: ['Python', 'C'],
  },
  {
    id: 'web',
    group: 'core',
    numberLabel: '02 · WEB',
    icon: 'globe',
    title: 'Web Development',
    description:
      'Structuring responsive interfaces, interactive client-side behavior, and clean editorial layouts.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'database',
    group: 'data',
    numberLabel: '03 · DATABASE',
    icon: 'database',
    title: 'Relational Data',
    overviewTitle: 'Database',
    description:
      'Designing structured schemas and querying relational datasets to support application workflows.',
    tags: ['MySQL'],
  },
  {
    id: 'domains',
    group: 'domains',
    numberLabel: '04 · DOMAINS',
    icon: 'brain',
    title: 'Areas of Interest',
    description:
      'Specializing in Artificial Intelligence & Machine Learning with an emphasis on computer vision, data analysis, UI/UX design, marketing, and digital marketing.',
    tags: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Analysis',
      'Computer Vision',
      'UI/UX Design',
      'Marketing',
      'Digital Marketing',
    ],
    wideOnDetailed: true,
  },
];

export interface ExperienceItem {
  org: string;
  subOrg: string;
  isCurrent?: boolean;
  icon: 'megaphone' | 'calendar' | 'message' | 'clapperboard';
  role: string;
  overviewSummary: string;
  detailedSummary: string;
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    org: 'AIFI · CURRENT',
    subOrg: 'AI/ML CLUB',
    isCurrent: true,
    icon: 'megaphone',
    role: 'Marketing Coordinator',
    overviewSummary:
      "Currently contributing to marketing activities for the university's AI/ML club.",
    detailedSummary:
      "Currently contributing to marketing activities for the university's AI/ML club, helping communicate technical events and student initiatives.",
  },
  {
    org: 'IEEE TEMS REVA · CURRENT',
    subOrg: 'STUDENT BRANCH',
    isCurrent: true,
    icon: 'calendar',
    role: 'Head of Marketing & Event Management',
    overviewSummary:
      'Currently contributing to marketing and event planning and helping organize a student ideathon.',
    detailedSummary:
      'Currently contributing to marketing and event planning and helping organize a student ideathon from outreach through execution.',
  },
  {
    org: 'C-DEN · CURRENT',
    subOrg: 'PRODUCTION & FINANCE',
    isCurrent: true,
    icon: 'clapperboard',
    role: 'Treasurer & Assistant Production Head',
    overviewSummary:
      'Currently involved in financial responsibilities and short-film production activities.',
    detailedSummary:
      'Currently involved in financial responsibilities and short-film production activities, balancing budgeting with creative execution.',
  },
  {
    org: 'REVA STUDENT COUNCIL',
    subOrg: 'UNIVERSITY',
    icon: 'message',
    role: 'Volunteer',
    overviewSummary: 'Contributed to event management, marketing, and public relations.',
    detailedSummary:
      'Contributed to event management, marketing, and public relations across campus-wide student activities.',
  },
];
