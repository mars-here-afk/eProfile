import { ReactNode, useEffect, useState } from 'react';

export const RESUME_FILE_PATH = '/resume.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Baasim_Ahmed_Resume.pdf';

type ResumeStatus = 'checking' | 'available' | 'missing';

let cachedResumeCheck: Promise<boolean> | null = null;

async function verifyResumeExists(): Promise<boolean> {
  if (!cachedResumeCheck) {
    cachedResumeCheck = (async () => {
      try {
        let res = await fetch(RESUME_FILE_PATH, { method: 'HEAD', cache: 'no-store' });
        if (res.status === 405) {
          res = await fetch(RESUME_FILE_PATH, { method: 'GET', cache: 'no-store' });
        }
        if (!res.ok) return false;
        const contentType = res.headers.get('content-type') || '';
        // Guard against SPA HTML fallback returning 200 OK for missing paths
        if (contentType.includes('text/html')) return false;
        return true;
      } catch {
        return false;
      }
    })();
  }
  return cachedResumeCheck;
}

export function useResumeAvailability() {
  const [status, setStatus] = useState<ResumeStatus>('checking');

  useEffect(() => {
    let active = true;
    verifyResumeExists().then((exists) => {
      if (active) {
        setStatus(exists ? 'available' : 'missing');
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return status;
}

interface ResumeDownloadLinkProps {
  className: string;
  children: ReactNode;
  onBeforeDownload?: () => void;
  onUnavailable?: () => void;
}

export function ResumeDownloadLink({
  className,
  children,
  onBeforeDownload,
  onUnavailable,
}: ResumeDownloadLinkProps) {
  const status = useResumeAvailability();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onBeforeDownload) {
      onBeforeDownload();
    }
    if (status === 'missing') {
      e.preventDefault();
      setErrorMsg('Resume PDF is currently unavailable.');
      if (onUnavailable) onUnavailable();
      return;
    }
    setErrorMsg(null);
  };

  if (status === 'missing') {
    return (
      <span className="inline-flex flex-col items-start gap-1">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={`${className} opacity-50 cursor-not-allowed`}
        >
          {children}
        </button>
        <span role="alert" className="font-mono text-mono-sm text-primary">
          Resume PDF unavailable
        </span>
      </span>
    );
  }

  return (
    <>
      <a
        href={RESUME_FILE_PATH}
        download={RESUME_DOWNLOAD_FILENAME}
        onClick={handleClick}
        className={className}
      >
        {children}
      </a>
      {errorMsg && (
        <span role="alert" className="font-mono text-mono-sm text-primary">
          {errorMsg}
        </span>
      )}
    </>
  );
}
