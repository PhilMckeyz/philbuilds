import { useEffect } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      id="arch-modal"
      className="fixed inset-0 z-50 bg-light-scrim/60 flex items-center justify-center p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-none max-w-2xl w-full p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span
              id="modal-eyebrow"
              className="font-label text-label-md text-light-on-surface-variant uppercase"
            >
              {project.architecture.eyebrow}
            </span>
            <h3
              id="modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {project.architecture.title}
            </h3>
          </div>
          <button
            id="modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close project details modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p
          id="modal-summary"
          className="font-body text-body-md text-light-on-surface-variant text-pretty"
        >
          {project.architecture.summary}
        </p>

        <div className="bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface uppercase">
            KEY CAPABILITIES
          </span>
          <ul
            id="modal-points"
            className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-gutter-lg"
          >
            {project.architecture.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
              TECHNOLOGY
            </span>
            <span className="font-body text-body-md text-light-on-surface">
              {project.architecture.technology}
            </span>
          </div>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span>Open Live Project</span>
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              north_east
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
