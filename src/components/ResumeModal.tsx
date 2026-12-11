import { useCallback, useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import { ArrowUpRight, Download, FileText, LogOut, RefreshCw, Search, X } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import {
  DriveFileItem,
  getAccessToken,
  googleSignIn,
  initAuth,
  listDriveFiles,
  logout,
} from '../services/googleDrive';
import { GoogleSignInButton } from './GoogleSignInButton';
import { ResumeDownloadLink } from './ResumeDownloadLink';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function formatMimeLabel(mimeType: string): string {
  if (mimeType === 'application/pdf') return 'PDF';
  if (mimeType === 'application/vnd.google-apps.document') return 'Google Doc';
  if (mimeType === 'application/vnd.google-apps.folder') return 'Folder';
  if (mimeType === 'application/vnd.google-apps.spreadsheet') return 'Sheet';
  if (mimeType === 'application/vnd.google-apps.presentation') return 'Slides';
  const part = mimeType.split('/').pop() ?? 'File';
  return part.toUpperCase().slice(0, 12);
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [driveExpanded, setDriveExpanded] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [driveError, setDriveError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [selectedResume, setSelectedResume] = useState<DriveFileItem | null>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const loadFiles = useCallback(async (query = '') => {
    const token = await getAccessToken();
    if (!token) {
      setUser(null);
      return;
    }
    setIsLoadingFiles(true);
    setDriveError(null);
    try {
      const items = await listDriveFiles(token, query);
      setFiles(items);
    } catch (err) {
      setDriveError(err instanceof Error ? err.message : 'Unable to fetch Google Drive files.');
    } finally {
      setIsLoadingFiles(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser) => {
        setUser(authedUser);
      },
      () => {
        setUser(null);
        setFiles([]);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setIsLoggingIn(true);
    setDriveError(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      await loadFiles(searchTerm);
    } catch (err) {
      setDriveError(err instanceof Error ? err.message : 'Google sign-in was cancelled or failed.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setFiles([]);
    setSelectedResume(null);
    setDriveError(null);
  };

  const handleSearchSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await loadFiles(searchTerm);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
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
            <span className="font-mono text-mono-sm uppercase text-primary">RESUME</span>
            <h2
              id="resume-modal-title"
              className="font-headline text-headline-md text-on-surface mt-1"
            >
              Baasim Ahmed — Resume
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close resume dialog"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors shrink-0"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="p-6 flex flex-col gap-5 max-h-[70vh] overflow-y-auto">
          <div className="flex flex-col gap-3">
            <p className="font-body text-body-md text-on-surface-variant">
              B.Tech Computer Science &amp; Engineering (AI &amp; ML) at REVA University, Bengaluru.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <ResumeDownloadLink className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap">
                <Download size={16} aria-hidden="true" />
                <span>Download PDF (Baasim_Ahmed_Resume.pdf)</span>
              </ResumeDownloadLink>
            </div>
          </div>

          {selectedResume && (
            <div className="rounded-sm bg-surface border border-primary p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <FileText size={18} className="text-primary shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-mono text-mono-sm uppercase text-primary">
                    ATTACHED FROM GOOGLE DRIVE
                  </span>
                  <span className="block font-body text-body-sm text-on-surface truncate">
                    {selectedResume.name}
                  </span>
                </div>
              </div>
              {selectedResume.webViewLink && (
                <a
                  href={selectedResume.webViewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-body text-label-md font-semibold hover:bg-on-surface transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Resume</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          <div className="border-t border-outline-variant pt-4 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  OPTIONAL · GOOGLE DRIVE
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Browse Drive files in memory without storing tokens on disk.
                </p>
              </div>
              <button
                type="button"
                aria-expanded={driveExpanded}
                onClick={() => setDriveExpanded((prev) => !prev)}
                className="px-4 py-1.5 rounded-full border border-outline-variant text-on-surface font-mono text-mono-sm uppercase hover:border-primary transition-colors whitespace-nowrap"
              >
                {driveExpanded ? 'Hide Drive' : 'Connect Drive'}
              </button>
            </div>

            {driveExpanded && (
              <div className="rounded-sm bg-surface border border-outline-variant p-4 flex flex-col gap-4">
                {!user ? (
                  <div className="flex flex-col items-start gap-3">
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Sign in with Google to view your Google Drive files and select a resume
                      document.
                    </p>
                    <GoogleSignInButton
                      onClick={handleGoogleSignIn}
                      disabled={isLoggingIn}
                      label={isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-outline-variant">
                      <div className="min-w-0">
                        <span className="block font-mono text-mono-sm uppercase text-success">
                          CONNECTED
                        </span>
                        <span className="block font-body text-body-sm text-on-surface truncate">
                          {user.displayName || user.email || 'Google Account'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => loadFiles(searchTerm)}
                          disabled={isLoadingFiles}
                          aria-label="Refresh Drive files"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface font-mono text-mono-sm uppercase transition-colors whitespace-nowrap"
                        >
                          <RefreshCw size={13} aria-hidden="true" />
                          <span>Refresh</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleSignOut}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface font-mono text-mono-sm uppercase transition-colors whitespace-nowrap"
                        >
                          <LogOut size={13} aria-hidden="true" />
                          <span>Sign out</span>
                        </button>
                      </div>
                    </div>

                    <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                      <label htmlFor="drive-search-input" className="sr-only">
                        Search Google Drive files
                      </label>
                      <input
                        id="drive-search-input"
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Filter files by name (e.g. Resume)..."
                        className="flex-1 min-w-0 rounded-sm bg-surface-container border border-outline-variant px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary"
                      />
                      <button
                        type="submit"
                        disabled={isLoadingFiles}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap shrink-0"
                      >
                        <Search size={14} aria-hidden="true" />
                        <span>Search</span>
                      </button>
                    </form>

                    {isLoadingFiles && (
                      <p role="status" className="font-mono text-mono-sm text-on-surface-variant">
                        LOADING DRIVE FILES...
                      </p>
                    )}

                    {!isLoadingFiles && files.length === 0 && !driveError && (
                      <p className="font-body text-body-sm text-on-surface-variant">
                        No matching files found in Google Drive.
                      </p>
                    )}

                    {!isLoadingFiles && files.length > 0 && (
                      <ul className="flex flex-col divide-y divide-outline-variant border-t border-b border-outline-variant">
                        {files.map((file) => {
                          const isSelected = selectedResume?.id === file.id;
                          return (
                            <li
                              key={file.id}
                              className="py-2.5 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <span className="block font-body text-body-sm text-on-surface truncate">
                                  {file.name}
                                </span>
                                <span className="block font-mono text-mono-sm text-on-surface-variant">
                                  {formatMimeLabel(file.mimeType)}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setSelectedResume(file)}
                                className={`px-3 py-1 rounded-full font-mono text-mono-sm uppercase transition-colors whitespace-nowrap shrink-0 ${
                                  isSelected
                                    ? 'bg-primary text-on-primary'
                                    : 'border border-outline-variant text-on-surface hover:border-primary'
                                }`}
                              >
                                {isSelected ? 'Selected' : 'Select'}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                )}

                {driveError && (
                  <p role="alert" className="font-mono text-mono-sm text-primary">
                    {driveError}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <footer className="p-6 border-t border-outline-variant flex flex-wrap items-center justify-end gap-3">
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
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-outline-variant text-on-surface font-body text-label-md hover:border-primary transition-colors whitespace-nowrap"
          >
            <span>LinkedIn Profile</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  );
}
