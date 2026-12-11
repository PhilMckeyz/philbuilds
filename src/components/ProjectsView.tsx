import {
  FILTER_OPTIONS,
  PROJECTS,
  ProjectDomain,
  ProjectItem,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectsViewProps {
  activeFilter: ProjectDomain;
  onChangeFilter: (filter: ProjectDomain) => void;
  onInspectProject: (project: ProjectItem) => void;
}

export function ProjectsView({
  activeFilter,
  onChangeFilter,
  onInspectProject,
}: ProjectsViewProps) {
  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.domain === activeFilter);

  return (
    <main className="flex-1 relative z-10">
      {/* Projects Header & Filter Bar */}
      <section className="border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto w-full px-page-margin-mobile lg:px-page-margin py-section-sm flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant uppercase">
              SELECTED WORK — 04 PROJECTS
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Projects
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              AI agents, workflow automations, and browser-based applications built with n8n, conversational AI, and web technologies.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter projects by domain"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onChangeFilter(option.id)}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-sm border font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alternating 2-Column Project Index Rows */}
      <section className="divide-y divide-light-outline-variant">
        {visibleProjects.map((project) => {
          const mediaColumn = (
            <div className={`lg:col-span-6 ${project.reverseColumns ? 'lg:order-2' : ''}`}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live project`}
                className="group block overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <ResilientImage
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fallbackLabel={project.title}
                  className="w-full h-auto block grayscale contrast-110 transition-transform duration-state-change ease-state-change group-hover:scale-[1.01]"
                />
              </a>
            </div>
          );

          const textColumn = (
            <div
              className={`lg:col-span-6 ${
                project.reverseColumns ? 'lg:order-1' : ''
              } flex flex-col items-start gap-gutter-md`}
            >
              <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                {project.eyebrow}
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                  {project.title}
                </h2>
                <p className="font-body text-title-lg text-light-on-surface-variant">
                  {project.subtitle}
                </p>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                {project.description}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-md uppercase text-light-on-surface ${
                      project.tagVariant === 'highest'
                        ? 'bg-light-surface-container-highest'
                        : 'bg-light-surface-container'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onInspectProject(project)}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                  <span>Inspect Details</span>
                </button>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                >
                  <span>Visit Project</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    north_east
                  </span>
                </a>
              </div>
            </div>
          );

          if (project.alternateRow) {
            return (
              <article key={project.id} className="bg-light-surface-container-low/75">
                <div className="max-w-7xl mx-auto w-full px-page-margin-mobile lg:px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                  {mediaColumn}
                  {textColumn}
                </div>
              </article>
            );
          }

          return (
            <article
              key={project.id}
              className="max-w-7xl mx-auto w-full px-page-margin-mobile lg:px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
            >
              {mediaColumn}
              {textColumn}
            </article>
          );
        })}
      </section>
    </main>
  );
}
