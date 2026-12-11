import { PageView } from '../data/portfolio';

interface HeaderProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  onOpenContact: () => void;
}

export function Header({ activePage, onNavigate, onOpenContact }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface/90 backdrop-blur-xs">
      <div className="max-w-7xl mx-auto w-full px-page-margin-mobile lg:px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="flex items-baseline gap-gutter-md text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
        >
          <span className="font-headline text-title-lg text-light-on-surface tracking-tight">
            PHILIP OWOLANA
          </span>
        </button>

        <nav aria-label="Primary navigation" className="flex items-center gap-gutter-xl shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-current={activePage === 'about' ? 'page' : undefined}
            className={`font-body text-label-lg pb-gutter-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
              activePage === 'about'
                ? 'text-light-on-surface border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface border-b-2 border-transparent'
            }`}
          >
            About Me
          </button>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            aria-current={activePage === 'projects' ? 'page' : undefined}
            className={`font-body text-label-lg pb-gutter-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
              activePage === 'projects'
                ? 'text-light-on-surface border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface border-b-2 border-transparent'
            }`}
          >
            Projects
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get in Touch</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
