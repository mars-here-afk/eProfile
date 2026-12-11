import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export interface PrivacyPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export const PRIVACY_PREFS_STORAGE_KEY = 'baasim_privacy_prefs';

export function readSavedPrivacyPreferences(): PrivacyPreferences | null {
  try {
    const raw = window.localStorage.getItem(PRIVACY_PREFS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PrivacyPreferences>;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    };
  } catch {
    return null;
  }
}

export function clearSavedPrivacyPreferences(): void {
  try {
    window.localStorage.removeItem(PRIVACY_PREFS_STORAGE_KEY);
  } catch {
    // Ignore storage access errors in restricted browser modes
  }
}

interface CookieSettingsModalProps {
  open: boolean;
  onClose: () => void;
  onOpenCookiePolicy: () => void;
}

export function CookieSettingsModal({
  open,
  onClose,
  onOpenCookiePolicy,
}: CookieSettingsModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  const [hasSavedPreference, setHasSavedPreference] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const saved = readSavedPrivacyPreferences();
    setAnalyticsEnabled(saved ? saved.analytics : false);
    setMarketingEnabled(saved ? saved.marketing : false);
    setHasSavedPreference(saved !== null);
    setFeedbackMessage(null);
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const persistPreferences = (analytics: boolean, marketing: boolean, message: string) => {
    const payload: PrivacyPreferences = {
      necessary: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(PRIVACY_PREFS_STORAGE_KEY, JSON.stringify(payload));
      setHasSavedPreference(true);
      setAnalyticsEnabled(analytics);
      setMarketingEnabled(marketing);
      setFeedbackMessage(message);
    } catch {
      setFeedbackMessage('Unable to write preference to browser storage in this mode.');
    }
  };

  const handleClearSaved = () => {
    clearSavedPrivacyPreferences();
    setHasSavedPreference(false);
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    setFeedbackMessage('Saved browser storage preference removed.');
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
      aria-describedby="cookie-modal-desc"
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
            <span className="font-mono text-mono-sm uppercase text-primary">
              PRIVACY &amp; STORAGE
            </span>
            <h2
              id="cookie-modal-title"
              className="font-headline text-headline-md text-on-surface mt-1"
            >
              Cookie &amp; Storage Preferences
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close cookie preferences dialog"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors shrink-0"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="p-6 flex flex-col gap-5 max-h-[70vh] overflow-y-auto">
          <p
            id="cookie-modal-desc"
            className="font-body text-body-sm text-on-surface-variant text-pretty"
          >
            This portfolio operates on a privacy-first basis and does not load analytics,
            advertising, or tracking cookies. You can review each category below or read the{' '}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCookiePolicy();
              }}
              className="text-on-surface underline underline-offset-4 hover:text-primary transition-colors"
            >
              Cookie Policy
            </button>
            .
          </p>

          <div className="flex flex-col border-t border-outline-variant">
            <div className="py-4 border-b border-outline-variant flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm text-on-surface">
                  Necessary Cookies &amp; Storage
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Supports essential navigation and remembers your saved preference if you choose
                  to store one. Always enabled.
                </p>
              </div>
              <span className="font-mono text-mono-sm uppercase text-primary shrink-0 pt-1">
                ALWAYS ON
              </span>
            </div>

            <div className="py-4 border-b border-outline-variant flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="pref-analytics"
                  className="font-headline text-headline-sm text-on-surface cursor-pointer"
                >
                  Analytics Cookies (Optional)
                </label>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Not used on this portfolio. No analytics scripts are installed or loaded even if
                  enabled.
                </p>
              </div>
              <input
                id="pref-analytics"
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="mt-1 w-5 h-5 accent-primary bg-surface border border-outline-variant rounded-sm shrink-0"
              />
            </div>

            <div className="py-4 border-b border-outline-variant flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="pref-marketing"
                  className="font-headline text-headline-sm text-on-surface cursor-pointer"
                >
                  Marketing &amp; Tracking Cookies (Optional)
                </label>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Not used on this portfolio. No advertising pixels or cross-site trackers exist.
                </p>
              </div>
              <input
                id="pref-marketing"
                type="checkbox"
                checked={marketingEnabled}
                onChange={(e) => setMarketingEnabled(e.target.checked)}
                className="mt-1 w-5 h-5 accent-primary bg-surface border border-outline-variant rounded-sm shrink-0"
              />
            </div>
          </div>

          {feedbackMessage && (
            <p role="status" className="font-mono text-mono-sm text-success">
              {feedbackMessage}
            </p>
          )}
        </div>

        <footer className="p-6 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                persistPreferences(false, false, 'Optional categories rejected and saved.')
              }
              className="px-4 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
            >
              Reject Optional
            </button>
            <button
              type="button"
              onClick={() =>
                persistPreferences(
                  true,
                  true,
                  'Preference saved (no optional trackers are present).'
                )
              }
              className="px-4 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
            >
              Accept All
            </button>
            {hasSavedPreference && (
              <button
                type="button"
                onClick={handleClearSaved}
                className="px-3 py-2 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
              >
                Clear Saved
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              persistPreferences(
                analyticsEnabled,
                marketingEnabled,
                'Your preferences have been saved.'
              )
            }
            className="px-5 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
          >
            Save Preferences
          </button>
        </footer>
      </div>
    </div>
  );
}
