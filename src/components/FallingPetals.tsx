import { CSSProperties, memo } from 'react';

type PetalTone = 'primary' | 'bone' | 'muted';
type PetalDepth = 'far' | 'mid' | 'near';

interface PetalConfig {
  id: number;
  leftPercent: number;
  width: number;
  height: number;
  tone: PetalTone;
  depth: PetalDepth;
  opacity: number;
  fallDuration: number;
  fallDelay: number;
  swayDuration: number;
  swayDelay: number;
  swayDistance: number;
  rotStart: number;
  rotEnd: number;
  staticY: number;
  shapeVariant: 0 | 1;
  desktopOnly?: boolean;
  keepInReducedMotion?: boolean;
}

// Static, memoized configuration using strictly the portfolio reference palette (#FF4D2E, #EEEDE8, #8F8E89)
const PETALS: PetalConfig[] = [
  {
    id: 1,
    leftPercent: 6,
    width: 14,
    height: 19,
    tone: 'primary',
    depth: 'mid',
    opacity: 0.24,
    fallDuration: 21,
    fallDelay: -4,
    swayDuration: 7.5,
    swayDelay: -1.5,
    swayDistance: 28,
    rotStart: -18,
    rotEnd: 24,
    staticY: 16,
    shapeVariant: 0,
    keepInReducedMotion: true,
  },
  {
    id: 2,
    leftPercent: 14,
    width: 10,
    height: 14,
    tone: 'bone',
    depth: 'far',
    opacity: 0.14,
    fallDuration: 28,
    fallDelay: -17,
    swayDuration: 9.2,
    swayDelay: -3.1,
    swayDistance: 18,
    rotStart: 12,
    rotEnd: -22,
    staticY: 42,
    shapeVariant: 1,
    desktopOnly: true,
  },
  {
    id: 3,
    leftPercent: 22,
    width: 17,
    height: 23,
    tone: 'bone',
    depth: 'near',
    opacity: 0.22,
    fallDuration: 16.5,
    fallDelay: -9,
    swayDuration: 6.4,
    swayDelay: -2.2,
    swayDistance: 34,
    rotStart: -26,
    rotEnd: 16,
    staticY: 68,
    shapeVariant: 0,
    keepInReducedMotion: true,
  },
  {
    id: 4,
    leftPercent: 31,
    width: 11,
    height: 15,
    tone: 'muted',
    depth: 'far',
    opacity: 0.17,
    fallDuration: 26,
    fallDelay: -21,
    swayDuration: 8.5,
    swayDelay: -4.4,
    swayDistance: 22,
    rotStart: 20,
    rotEnd: -15,
    staticY: 28,
    shapeVariant: 1,
    desktopOnly: true,
  },
  {
    id: 5,
    leftPercent: 39,
    width: 13,
    height: 18,
    tone: 'primary',
    depth: 'mid',
    opacity: 0.21,
    fallDuration: 22.5,
    fallDelay: -12,
    swayDuration: 7.8,
    swayDelay: -0.9,
    swayDistance: 26,
    rotStart: -14,
    rotEnd: 28,
    staticY: 82,
    shapeVariant: 1,
  },
  {
    id: 6,
    leftPercent: 47,
    width: 9,
    height: 13,
    tone: 'bone',
    depth: 'far',
    opacity: 0.13,
    fallDuration: 30,
    fallDelay: -6,
    swayDuration: 9.8,
    swayDelay: -5.2,
    swayDistance: 16,
    rotStart: 8,
    rotEnd: -24,
    staticY: 54,
    shapeVariant: 0,
    desktopOnly: true,
  },
  {
    id: 7,
    leftPercent: 54,
    width: 16,
    height: 22,
    tone: 'primary',
    depth: 'near',
    opacity: 0.26,
    fallDuration: 15.5,
    fallDelay: -13,
    swayDuration: 6.2,
    swayDelay: -2.8,
    swayDistance: 36,
    rotStart: -22,
    rotEnd: 20,
    staticY: 22,
    shapeVariant: 0,
    keepInReducedMotion: true,
  },
  {
    id: 8,
    leftPercent: 61,
    width: 12,
    height: 16,
    tone: 'muted',
    depth: 'mid',
    opacity: 0.19,
    fallDuration: 23,
    fallDelay: -19,
    swayDuration: 8.1,
    swayDelay: -1.1,
    swayDistance: 24,
    rotStart: 16,
    rotEnd: -20,
    staticY: 74,
    shapeVariant: 1,
    desktopOnly: true,
  },
  {
    id: 9,
    leftPercent: 68,
    width: 15,
    height: 20,
    tone: 'bone',
    depth: 'mid',
    opacity: 0.2,
    fallDuration: 19.5,
    fallDelay: -3,
    swayDuration: 7.2,
    swayDelay: -3.7,
    swayDistance: 30,
    rotStart: -16,
    rotEnd: 25,
    staticY: 36,
    shapeVariant: 0,
    keepInReducedMotion: true,
  },
  {
    id: 10,
    leftPercent: 75,
    width: 10,
    height: 14,
    tone: 'primary',
    depth: 'far',
    opacity: 0.15,
    fallDuration: 27.5,
    fallDelay: -23,
    swayDuration: 9.0,
    swayDelay: -2.4,
    swayDistance: 20,
    rotStart: 22,
    rotEnd: -14,
    staticY: 60,
    shapeVariant: 1,
    desktopOnly: true,
  },
  {
    id: 11,
    leftPercent: 82,
    width: 18,
    height: 24,
    tone: 'bone',
    depth: 'near',
    opacity: 0.21,
    fallDuration: 17,
    fallDelay: -10,
    swayDuration: 6.8,
    swayDelay: -4.1,
    swayDistance: 32,
    rotStart: -24,
    rotEnd: 18,
    staticY: 18,
    shapeVariant: 1,
  },
  {
    id: 12,
    leftPercent: 89,
    width: 12,
    height: 16,
    tone: 'primary',
    depth: 'mid',
    opacity: 0.22,
    fallDuration: 20.5,
    fallDelay: -15,
    swayDuration: 7.6,
    swayDelay: -0.6,
    swayDistance: 25,
    rotStart: 14,
    rotEnd: -22,
    staticY: 78,
    shapeVariant: 0,
    keepInReducedMotion: true,
  },
  {
    id: 13,
    leftPercent: 95,
    width: 11,
    height: 15,
    tone: 'muted',
    depth: 'far',
    opacity: 0.16,
    fallDuration: 29,
    fallDelay: -8,
    swayDuration: 8.8,
    swayDelay: -2.9,
    swayDistance: 18,
    rotStart: -12,
    rotEnd: 20,
    staticY: 46,
    shapeVariant: 0,
    desktopOnly: true,
  },
  {
    id: 14,
    leftPercent: 27,
    width: 14,
    height: 19,
    tone: 'primary',
    depth: 'mid',
    opacity: 0.19,
    fallDuration: 24,
    fallDelay: -20,
    swayDuration: 7.9,
    swayDelay: -3.5,
    swayDistance: 27,
    rotStart: 18,
    rotEnd: -16,
    staticY: 64,
    shapeVariant: 0,
    desktopOnly: true,
  },
  {
    id: 15,
    leftPercent: 72,
    width: 13,
    height: 18,
    tone: 'muted',
    depth: 'mid',
    opacity: 0.18,
    fallDuration: 21.5,
    fallDelay: -16,
    swayDuration: 7.1,
    swayDelay: -1.8,
    swayDistance: 24,
    rotStart: -20,
    rotEnd: 18,
    staticY: 30,
    shapeVariant: 1,
    desktopOnly: true,
  },
  {
    id: 16,
    leftPercent: 44,
    width: 15,
    height: 20,
    tone: 'bone',
    depth: 'near',
    opacity: 0.19,
    fallDuration: 18,
    fallDelay: -2,
    swayDuration: 6.5,
    swayDelay: -2.0,
    swayDistance: 30,
    rotStart: 12,
    rotEnd: -24,
    staticY: 50,
    shapeVariant: 0,
  },
];

const GRADIENT_IDS: Record<PetalTone, string> = {
  primary: 'petal-grad-primary',
  bone: 'petal-grad-bone',
  muted: 'petal-grad-muted',
};

export const FallingPetals = memo(function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden select-none"
    >
      {/* Shared SVG gradient definitions for soft, refined petal edges */}
      <svg width="0" height="0" className="absolute" focusable="false">
        <defs>
          <radialGradient id="petal-grad-primary" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FF4D2E" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#FF4D2E" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF4D2E" stopOpacity="0.08" />
          </radialGradient>
          <radialGradient id="petal-grad-bone" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#EEEDE8" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#EEEDE8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#EEEDE8" stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="petal-grad-muted" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#8F8E89" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#8F8E89" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#8F8E89" stopOpacity="0.06" />
          </radialGradient>
        </defs>
      </svg>

      {PETALS.map((petal) => {
        const fallStyle = {
          left: `${petal.leftPercent}%`,
          '--fall-duration': `${petal.fallDuration}s`,
          '--fall-delay': `${petal.fallDelay}s`,
          '--petal-opacity': petal.opacity,
          '--static-y': `${petal.staticY}vh`,
          filter: petal.depth === 'far' ? 'blur(0.6px)' : undefined,
        } as CSSProperties;

        const swayStyle = {
          '--sway-duration': `${petal.swayDuration}s`,
          '--sway-delay': `${petal.swayDelay}s`,
          '--petal-sway': `${petal.swayDistance}px`,
          '--petal-rot-a': `${petal.rotStart}deg`,
          '--petal-rot-b': `${petal.rotEnd}deg`,
        } as CSSProperties;

        const visibilityClasses = [
          'petal-fall',
          petal.desktopOnly ? 'petal-desktop-only' : '',
          petal.keepInReducedMotion ? '' : 'petal-static-hide',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div key={petal.id} className={visibilityClasses} style={fallStyle}>
            <div className="petal-sway" style={swayStyle}>
              <svg
                width={petal.width}
                height={petal.height}
                viewBox="0 0 24 32"
                fill="none"
                className="block"
              >
                {petal.shapeVariant === 0 ? (
                  <path
                    d="M12 1.5C17.8 6.8 22 13.4 20.8 20.6C19.8 26.5 15.8 30.2 12 30.5C8.2 30.2 4.2 26.5 3.2 20.6C2 13.4 6.2 6.8 12 1.5Z"
                    fill={`url(#${GRADIENT_IDS[petal.tone]})`}
                  />
                ) : (
                  <path
                    d="M13.5 1.5C19.2 6.2 22.2 14 19.6 21.5C17.8 26.8 13.6 30 9.8 30.2C6 29.8 3.1 25.4 3.4 19.2C3.7 12.6 8.2 5.9 13.5 1.5Z"
                    fill={`url(#${GRADIENT_IDS[petal.tone]})`}
                  />
                )}
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
});
