import { PROFILE } from '../data/portfolio';

interface FooterProps {
  compactPadding?: boolean;
  onOpenContact: (initialFocus?: 'email' | 'github' | 'linkedin') => void;
}

export function Footer({ compactPadding = false, onOpenContact }: FooterProps) {
  return (
    <footer
      className={`relative z-10 border-t border-light-outline-variant bg-light-surface-container-low/75 ${
        compactPadding ? 'flex-1' : ''
      }`}
    >
      <div
        className={`max-w-7xl mx-auto w-full px-page-margin-mobile lg:px-page-margin ${
          compactPadding ? 'py-gutter-lg' : 'py-gutter-xl'
        } flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg`}
      >
        <span className="font-label text-label-md text-light-on-surface-variant uppercase">
          {PROFILE.footerTagline}
        </span>

        <div className="flex flex-wrap items-center gap-gutter-xl">
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenContact('email');
            }}
            className="font-label text-label-md text-light-on-surface uppercase hover:text-light-on-surface-variant transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
          >
            Email
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-light-on-surface uppercase hover:text-light-on-surface-variant transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-light-on-surface uppercase hover:text-light-on-surface-variant transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
