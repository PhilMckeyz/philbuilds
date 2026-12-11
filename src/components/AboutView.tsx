import { CORE_PILLARS, PROFILE, ProjectDomain } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface AboutViewProps {
  onExploreProjects: (initialFilter?: ProjectDomain) => void;
  onOpenContact: () => void;
}

export function AboutView({ onExploreProjects, onOpenContact }: AboutViewProps) {
  return (
    <main className="relative z-10">
      <div className="max-w-7xl mx-auto w-full px-page-margin-mobile lg:px-page-margin pt-gutter-xl pb-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Blown-Up Black & White Portrait */}
        <div className="lg:col-span-6 flex justify-center lg:justify-start">
          <div className="relative w-full max-w-xl overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
            <ResilientImage
              src={PROFILE.portraitUrl}
              alt={PROFILE.portraitAlt}
              fallbackLabel="Philip Owolana"
              className="w-full aspect-[4/5] object-cover object-top grayscale contrast-125"
            />
          </div>
        </div>

        {/* Right: Bio Section Beside Portrait */}
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg relative">
          <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance">
            {PROFILE.displayHeading}
          </h1>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            {PROFILE.bioParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Compact Core Pillars Strip */}
          <div className="w-full border-y border-light-outline-variant py-gutter-md grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-center">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col gap-gutter-xs text-left"
              >
                <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                  {pillar.eyebrow}
                </span>
                <span className="font-headline text-title-lg text-light-on-surface">
                  {pillar.title}
                </span>
              </div>
            ))}
          </div>

          <div className="w-full flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => onExploreProjects('all')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Projects</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Contact Me</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
