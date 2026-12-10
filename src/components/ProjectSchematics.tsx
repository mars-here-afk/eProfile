import { CaseStudyKey } from '../data/portfolioData';

export function EditorSchematic({ className = 'w-full max-w-xs h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 120"
      className={className}
      role="img"
      aria-label="2D Graphic Editor geometric primitives"
    >
      <rect x="28" y="24" width="66" height="66" fill="none" stroke="#F5F4F0" strokeWidth="1.75" />
      <circle
        cx="160"
        cy="57"
        r="32"
        fill="#FF4D2E"
        fillOpacity="0.14"
        stroke="#FF4D2E"
        strokeWidth="1.75"
      />
      <polygon points="248,24 290,90 206,90" fill="none" stroke="#8F8E89" strokeWidth="1.75" />
    </svg>
  );
}

export function EcoSortSchematic({ className = 'w-full max-w-[200px] h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 120"
      className={className}
      role="img"
      aria-label="EcoSort repository emblem"
    >
      <circle
        cx="120"
        cy="60"
        r="36"
        fill="none"
        stroke="#4ADE80"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />
      <circle cx="120" cy="60" r="18" fill="none" stroke="#F5F4F0" strokeWidth="1.5" />
      <circle cx="120" cy="60" r="4" fill="#FF4D2E" />
    </svg>
  );
}

export function EProfileSchematic({ className = 'w-full max-w-[200px] h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 120"
      className={className}
      role="img"
      aria-label="eProfile repository emblem"
    >
      <rect
        x="64"
        y="24"
        width="112"
        height="72"
        rx="4"
        fill="none"
        stroke="#8F8E89"
        strokeWidth="1.5"
      />
      <circle cx="96" cy="54" r="11" fill="none" stroke="#FF4D2E" strokeWidth="1.5" />
      <line x1="118" y1="48" x2="156" y2="48" stroke="#F5F4F0" strokeWidth="2" />
      <line x1="118" y1="60" x2="144" y2="60" stroke="#8F8E89" strokeWidth="1.5" />
    </svg>
  );
}

export function AssistiveSchematic({
  variant = 'card',
  className,
}: {
  variant?: 'card' | 'case-study';
  className?: string;
}) {
  if (variant === 'case-study') {
    return (
      <svg
        viewBox="0 0 240 120"
        className={className ?? 'w-full max-w-[220px] h-full'}
        role="img"
        aria-label="Assistive vision schematic"
      >
        <rect x="36" y="18" width="168" height="84" fill="none" stroke="#2A2A27" strokeWidth="1.5" />
        <rect
          x="56"
          y="34"
          width="48"
          height="48"
          fill="none"
          stroke="#FF4D2E"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <circle cx="154" cy="58" r="20" fill="none" stroke="#F5F4F0" strokeWidth="1.5" />
        <circle cx="154" cy="58" r="4" fill="#FF4D2E" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 240 120"
      className={className ?? 'w-full max-w-[200px] h-full'}
      role="img"
      aria-label="Assistive vision schematic"
    >
      <rect x="48" y="22" width="144" height="76" fill="none" stroke="#2A2A27" strokeWidth="1.5" />
      <rect
        x="66"
        y="38"
        width="42"
        height="42"
        fill="none"
        stroke="#FF4D2E"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <circle cx="152" cy="59" r="16" fill="none" stroke="#F5F4F0" strokeWidth="1.5" />
      <circle cx="152" cy="59" r="3.5" fill="#FF4D2E" />
    </svg>
  );
}

export function BlogSchematic({ className = 'w-full max-w-[220px] h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 120"
      className={className}
      role="img"
      aria-label="Mini Blog Application layout"
    >
      <rect
        x="44"
        y="20"
        width="152"
        height="80"
        rx="4"
        fill="none"
        stroke="#8F8E89"
        strokeWidth="1.5"
      />
      <line x1="64" y1="42" x2="148" y2="42" stroke="#F5F4F0" strokeWidth="2" />
      <line x1="64" y1="58" x2="176" y2="58" stroke="#8F8E89" strokeWidth="1.5" />
      <line x1="64" y1="74" x2="128" y2="74" stroke="#FF4D2E" strokeWidth="1.5" />
    </svg>
  );
}

export function CaseStudyVisual({ studyKey }: { studyKey: CaseStudyKey }) {
  if (studyKey === 'assistive') {
    return <AssistiveSchematic variant="case-study" />;
  }
  if (studyKey === 'editor') {
    return <EditorSchematic />;
  }
  return <BlogSchematic />;
}
