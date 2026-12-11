import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  COOKIE_STORAGE_INVENTORY,
  PRIVACY_CONTACT_EMAIL,
  SOCIAL_LINKS,
  THIRD_PARTY_SERVICE_AUDIT,
} from '../data/portfolioData';
import {
  clearSavedPrivacyPreferences,
  readSavedPrivacyPreferences,
} from './CookieSettingsModal';

interface LegalPageCommonProps {
  onBackToHome: () => void;
  onGoToContact: () => void;
}

interface PrivacyPolicyPageProps extends LegalPageCommonProps {
  onOpenCookiePolicy: () => void;
  onOpenCookieSettings: () => void;
}

export function PrivacyPolicyPage({
  onBackToHome,
  onGoToContact,
  onOpenCookiePolicy,
  onOpenCookieSettings,
}: PrivacyPolicyPageProps) {
  const [prefsClearedMsg, setPrefsClearedMsg] = useState<string | null>(null);
  const hasSavedPref = readSavedPrivacyPreferences() !== null;

  const handleClearStorage = () => {
    clearSavedPrivacyPreferences();
    setPrefsClearedMsg('Local privacy preference cleared from your browser.');
  };

  return (
    <>
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="flex flex-col gap-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>OVERVIEW</span>
            </button>
            <span className="font-mono text-mono-sm text-outline-variant">/</span>
            <span className="font-mono text-mono-sm uppercase text-primary">
              LEGAL &amp; TRANSPARENCY
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Privacy <span className="text-primary">Policy.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            This portfolio is a public professional showcase built with a privacy-first approach.
            It avoids accounts, visitor tracking, and unnecessary data collection.
          </p>

          <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
            LAST REVIEWED: DECEMBER 2026
          </span>
        </div>
      </section>

      {/* Core Privacy Disclosures */}
      <section className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm uppercase text-primary">
              01 · DATA COLLECTION &amp; HANDLING
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              What Happens When You <span className="text-on-surface-variant">Visit.</span>
            </h2>
          </div>

          <div className="flex flex-col border-t border-outline-variant">
            <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
              <span className="md:col-span-3 font-mono text-mono-sm uppercase text-primary">
                01 · INFORMATION COLLECTED
              </span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
                Minimal Scope
              </h3>
              <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
                You can browse every page without creating an account or signing in. The contact
                form requests only your Name, Email, and Message—no phone numbers, addresses, or
                sensitive personal details.
              </p>
            </article>

            <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
              <span className="md:col-span-3 font-mono text-mono-sm uppercase text-on-surface-variant">
                02 · PURPOSE
              </span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
                Why It Is Requested
              </h3>
              <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
                Contact form fields exist solely to help you compose an inquiry about internships,
                software projects, or student collaborations.
              </p>
            </article>

            <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
              <span className="md:col-span-3 font-mono text-mono-sm uppercase text-on-surface-variant">
                03 · CONTACT FORM &amp; RETENTION
              </span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
                Browser-Only Preparation
              </h3>
              <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
                This website is a client-side showcase without a connected backend database or email
                relay server. Contact form entries stay in temporary browser memory so you can copy
                your draft or reach out via LinkedIn, and are cleared when you reset or close the
                tab.
              </p>
            </article>

            <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
              <span className="md:col-span-3 font-mono text-mono-sm uppercase text-on-surface-variant">
                04 · COOKIES &amp; ANALYTICS
              </span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
                Zero Tracking
              </h3>
              <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
                This website does not use analytics tools, advertising pixels, behavioral profiling,
                or tracking cookies. See the{' '}
                <button
                  type="button"
                  onClick={onOpenCookiePolicy}
                  className="text-on-surface underline underline-offset-4 hover:text-primary transition-colors"
                >
                  Cookie Policy
                </button>{' '}
                for full storage details.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Third-Party SDK & Service Audit */}
      <section className="border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm uppercase text-primary">
              02 · THIRD-PARTY SERVICE AUDIT
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              External Services <span className="text-on-surface-variant">Disclosed.</span>
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Based on an inspection of the live application code, here is every external resource
              loaded or linked by this website and what information it may receive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {THIRD_PARTY_SERVICE_AUDIT.map((item) => (
              <article
                key={item.service}
                className="rounded-sm bg-surface-container border border-outline-variant p-6 flex flex-col justify-between gap-4 h-full"
              >
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-mono-sm uppercase text-primary">
                    {item.status}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">{item.service}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.purpose}
                  </p>
                </div>
                <div className="pt-4 border-t border-outline-variant">
                  <span className="block font-mono text-mono-sm uppercase text-on-surface-variant mb-1">
                    DATA TRANSMITTED
                  </span>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.dataProcessed}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy & Your Data Rights */}
      <section id="privacy-rights" className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-mono text-mono-sm uppercase text-primary">
              03 · PRIVACY &amp; YOUR DATA RIGHTS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Access, Correction <span className="text-on-surface-variant">&amp; Deletion.</span>
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Because this portfolio does not store contact submissions on a server, there is no
              central visitor database to query. If you have contacted Baasim directly via LinkedIn
              or email and want your messages corrected or deleted, you can submit a direct request
              at any time.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap"
              >
                Manage Cookie Settings
              </button>
              <button
                type="button"
                onClick={handleClearStorage}
                disabled={!hasSavedPref}
                className="px-5 py-2.5 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary disabled:opacity-50 disabled:hover:border-outline-variant transition-colors whitespace-nowrap"
              >
                {hasSavedPref ? 'Clear Saved Browser Preference' : 'No Browser Preference Stored'}
              </button>
            </div>

            {prefsClearedMsg && (
              <p role="status" className="font-mono text-mono-sm text-success">
                {prefsClearedMsg}
              </p>
            )}
          </div>

          <aside className="lg:col-span-6 bg-bone text-on-bone p-8 md:p-10 flex flex-col justify-between gap-6 rounded-sm">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-mono-sm uppercase text-on-bone-muted">
                PRIVACY CONTACT &amp; DELETION REQUESTS
              </span>
              <p className="font-headline text-headline-md text-on-bone text-pretty">
                To request access, correction, or deletion of any prior correspondence, reach out
                directly via LinkedIn or the privacy contact address below.
              </p>
              <div className="pt-2 border-t border-on-bone/20 flex flex-col gap-2">
                <span className="font-mono text-mono-sm uppercase text-on-bone-muted">
                  PRIVACY CONTACT PLACEHOLDER
                </span>
                <span className="font-mono text-body-sm text-on-bone">{PRIVACY_CONTACT_EMAIL}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-bone hover:text-primary transition-colors"
              >
                <span>MESSAGE ON LINKEDIN</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-bone-muted hover:text-on-bone transition-colors"
              >
                <span>GO TO CONTACT</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export function TermsOfServicePage({ onBackToHome, onGoToContact }: LegalPageCommonProps) {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="flex flex-col gap-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>OVERVIEW</span>
            </button>
            <span className="font-mono text-mono-sm text-outline-variant">/</span>
            <span className="font-mono text-mono-sm uppercase text-primary">
              LEGAL &amp; TRANSPARENCY
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Terms of <span className="text-primary">Service.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Plain-language terms explaining how you may use this personal portfolio website, its
            project showcases, and links to external platforms.
          </p>

          <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
            LAST REVIEWED: DECEMBER 2026
          </span>
        </div>
      </section>

      <section className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col border-t border-outline-variant">
          <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
            <span className="md:col-span-3 font-mono text-mono-sm uppercase text-primary">
              01 · ACCEPTABLE USE
            </span>
            <h2 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
              Informational Browsing
            </h2>
            <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
              You are welcome to view, read, and share links to this portfolio for recruiting,
              academic, or collaboration purposes. Please do not attempt to disrupt the site,
              scrape it abusively, or misrepresent its contents.
            </p>
          </article>

          <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
            <span className="md:col-span-3 font-mono text-mono-sm uppercase text-on-surface-variant">
              02 · INTELLECTUAL PROPERTY
            </span>
            <h2 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
              Portfolio Ownership
            </h2>
            <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
              Original written copy, project case study descriptions, portrait photography, and
              custom visual schematics on this site belong to Baasim Ahmed. Public software
              repositories linked on GitHub remain governed by the license terms published inside
              each repository.
            </p>
          </article>

          <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
            <span className="md:col-span-3 font-mono text-mono-sm uppercase text-on-surface-variant">
              03 · PROJECT DEMOS &amp; LINKS
            </span>
            <h2 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
              External Repositories
            </h2>
            <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
              Project case studies summarize academic, club, and personal work. External links to
              GitHub and LinkedIn leave this site and are subject to those platforms’ own terms and
              availability.
            </p>
          </article>

          <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
            <span className="md:col-span-3 font-mono text-mono-sm uppercase text-on-surface-variant">
              04 · LIMITATION OF LIABILITY
            </span>
            <h2 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
              Provided “As Is”
            </h2>
            <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
              This portfolio is provided on an “as is” informational basis without warranties of
              uninterrupted availability or fitness for a particular commercial purpose. Baasim Ahmed
              is not liable for damages arising from the use of this showcase or linked external
              repositories.
            </p>
          </article>

          <article className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
            <span className="md:col-span-3 font-mono text-mono-sm uppercase text-on-surface-variant">
              05 · UPDATES &amp; QUESTIONS
            </span>
            <h2 className="md:col-span-4 font-headline text-headline-sm text-on-surface">
              Revisions &amp; Contact
            </h2>
            <div className="md:col-span-5 flex flex-col gap-3">
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                These terms may be updated as new projects or features are added. Questions about
                these terms can be directed via LinkedIn, the Contact section, or{' '}
                <span className="font-mono text-on-surface">{PRIVACY_CONTACT_EMAIL}</span>.
              </p>
              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-primary hover:text-on-surface transition-colors self-start"
              >
                <span>GO TO CONTACT</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

interface CookiePolicyPageProps extends LegalPageCommonProps {
  onOpenCookieSettings: () => void;
}

export function CookiePolicyPage({
  onBackToHome,
  onOpenCookieSettings,
}: CookiePolicyPageProps) {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="flex flex-col gap-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>OVERVIEW</span>
            </button>
            <span className="font-mono text-mono-sm text-outline-variant">/</span>
            <span className="font-mono text-mono-sm uppercase text-primary">
              LEGAL &amp; TRANSPARENCY
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Cookie <span className="text-primary">Policy.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            An honest explanation of browser storage and cookies on this website. No analytics,
            advertising, or tracking cookies are set.
          </p>
        </div>
      </section>

      <section className="border-t border-outline-variant bg-surface-container-low/75">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-mono text-mono-sm uppercase text-primary">
                01 · WHAT COOKIES ARE
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Small browser files vs. zero-tracking design.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Cookies are small text files stored in your browser by websites to remember state or
                track activity across visits. Because this portfolio does not require accounts or
                run analytics, it does not set HTTP cookies.
              </p>
            </div>

            <aside className="lg:col-span-5 rounded-sm bg-bone text-on-bone p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm uppercase text-on-bone-muted">
                  PREFERENCE CONTROLS
                </span>
                <p className="font-headline text-headline-sm text-on-bone text-pretty">
                  Review or update your storage preferences at any time.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="self-start px-5 py-2.5 rounded-full bg-on-bone text-bone font-body text-label-md font-semibold hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
              >
                Open Cookie Settings
              </button>
            </aside>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm uppercase text-primary">
                02 · STORAGE ACTUALLY USED
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Active Storage Inventory
              </h2>
            </div>

            <div className="flex flex-col border-t border-outline-variant">
              {COOKIE_STORAGE_INVENTORY.map((item) => (
                <article
                  key={item.name}
                  className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="md:col-span-3 flex flex-col gap-1">
                    <span className="font-mono text-mono-sm uppercase text-primary">
                      {item.category}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      {item.type}
                    </span>
                  </div>
                  <div className="md:col-span-4 flex flex-col gap-1">
                    <h3 className="font-headline text-headline-sm text-on-surface">{item.name}</h3>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Retention: {item.duration}
                    </span>
                  </div>
                  <p className="md:col-span-5 font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.purpose}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-sm bg-surface-container border border-outline-variant p-6 flex flex-col gap-3">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                03 · THIRD-PARTY COOKIES
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                None Embedded Here
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                This website embeds no advertising networks, social media widgets, or third-party
                analytics scripts. Clicking outbound links to GitHub or LinkedIn takes you to
                external websites governed by their own cookie policies.
              </p>
            </article>

            <article className="rounded-sm bg-surface-container border border-outline-variant p-6 flex flex-col gap-3">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                04 · MANAGING PREFERENCES
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Withdraw or Clear Anytime
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                You can adjust or clear any saved preference via the Cookie Settings dialog in the
                footer, or block/clear browser storage directly through your browser’s privacy
                settings.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
