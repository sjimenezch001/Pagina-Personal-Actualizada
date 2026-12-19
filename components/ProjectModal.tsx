import React, { useEffect } from 'react';
import { X, ArrowUpRight, Target, Cpu, CheckCircle2, Play, FileCode2 } from 'lucide-react';
import { Project } from '../types';
import { useLanguage } from './LanguageContext';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenDemo?: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenDemo }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const Icon = project.icon;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-ink/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto media-frame shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {project.coverImage && (
          <div className="relative h-44 sm:h-52 w-full overflow-hidden border-b border-line">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-transparent to-ink/40" />
            <button
              type="button"
              onClick={onClose}
              aria-label={t.work.modalClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-ink/85 backdrop-blur-md border border-line-strong text-bone hover:bg-bone hover:text-ink transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-full bg-ink border border-line-strong text-signal shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone-dim bg-ink border border-line px-2.5 py-0.5 rounded-full">
                    {project.category} / {project.year}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ice bg-ice/10 border border-ice/25 px-2.5 py-0.5 rounded-full">
                    {project.metricBadge}
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="font-display text-2xl sm:text-3xl uppercase tracking-[0.01em] text-bone leading-tight"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-bone-dim mt-1">{project.subtitle}</p>
              </div>
            </div>

            {!project.coverImage && (
              <button
                type="button"
                onClick={onClose}
                aria-label={t.work.modalClose}
                className="p-2 rounded-full bg-ink border border-line-strong text-bone hover:bg-bone hover:text-ink transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="space-y-4 mb-6">
            <div className="p-4 rounded-[0.75rem] bg-ink border border-line">
              <div className="flex items-center gap-2 label-mono text-signal mb-2">
                <Target className="w-3.5 h-3.5" />
                {t.work.modalProblem}
              </div>
              <p className="text-sm text-bone/80 leading-[1.68]">{project.problem}</p>
            </div>

            <div className="p-4 rounded-[0.75rem] bg-ink border border-line">
              <div className="flex items-center gap-2 label-mono text-ice mb-2">
                <Cpu className="w-3.5 h-3.5" />
                {t.work.modalApproach}
              </div>
              <p className="text-sm text-bone/80 leading-[1.68]">{project.approach}</p>
            </div>

            <div className="p-4 rounded-[0.75rem] bg-ice/[0.06] border border-ice/25">
              <div className="flex items-center gap-2 label-mono text-bone mb-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-signal" />
                {t.work.modalImpact}
              </div>
              <p className="text-sm text-bone leading-[1.68]">{project.impact}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-7">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-[0.08em] text-bone-dim px-2.5 py-1 rounded-full bg-ink border border-line"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-end gap-3 pt-5 border-t border-line">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-ink border border-line-strong text-bone-dim font-mono text-[11px] uppercase tracking-[0.12em] hover:text-bone hover:border-bone transition-colors cursor-pointer"
            >
              {t.work.modalClose}
            </button>

            {project.hasDemo && onOpenDemo && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDemo();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-signal border border-signal text-ink font-mono text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-bone hover:border-bone transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {t.work.btnLiveDemo}
              </button>
            )}

            {project.notebookLink && (
              <a
                href={project.notebookLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-ink border border-ice/40 text-ice font-mono text-[11px] font-semibold uppercase tracking-[0.12em] hover:border-bone hover:text-bone transition-colors"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                {t.work.modalOpenNotebook}
              </a>
            )}

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-bone text-ink font-mono text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-signal transition-colors"
            >
              {t.work.modalOpenRepo}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
