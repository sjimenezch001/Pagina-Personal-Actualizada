import React, { useEffect } from 'react';
import { X, ArrowUpRight, Target, Cpu, CheckCircle2, Play } from 'lucide-react';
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
      className="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#131317] border border-border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-orange-300 to-white rounded-t-2xl z-10" />

        {project.coverImage && (
          <div className="relative h-44 sm:h-52 w-full overflow-hidden border-b border-border/70">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131317] via-transparent to-black/30" />
            <button
              type="button"
              onClick={onClose}
              aria-label={t.work.modalClose}
              className="absolute top-4 right-4 p-2 rounded-lg bg-page/85 backdrop-blur-md border border-border text-text-muted hover:text-white hover:border-accent/40 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-page border border-accent/30 text-accent shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-accent-light bg-accent/10 border border-accent/25 px-2.5 py-0.5 rounded-full">
                    {project.category} • {project.year}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                    {project.metricBadge}
                  </span>
                </div>
                <h3 id="modal-project-title" className="text-xl sm:text-2xl font-bold font-heading text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-text-muted mt-0.5">{project.subtitle}</p>
              </div>
            </div>

            {!project.coverImage && (
              <button
                type="button"
                onClick={onClose}
                aria-label={t.work.modalClose}
                className="p-2 rounded-lg bg-page border border-border text-text-muted hover:text-white hover:border-accent/40 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="space-y-4 mb-6">
            <div className="p-4 rounded-xl bg-page/75 border border-border/80">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-light mb-2">
                <Target className="w-4 h-4" />
                {t.work.modalProblem}
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{project.problem}</p>
            </div>

            <div className="p-4 rounded-xl bg-page/75 border border-border/80">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-light mb-2">
                <Cpu className="w-4 h-4" />
                {t.work.modalApproach}
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{project.approach}</p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/25">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 mb-2">
                <CheckCircle2 className="w-4 h-4" />
                {t.work.modalImpact}
              </div>
              <p className="text-sm text-zinc-200 leading-relaxed">{project.impact}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-7">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono text-zinc-300 px-2.5 py-1 rounded-md bg-page border border-border"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-border/70">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-page border border-border text-text-muted text-sm font-medium hover:text-white transition-colors cursor-pointer"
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
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-accent text-page font-semibold text-sm hover:bg-accent-light transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                {t.work.btnLiveDemo}
              </button>
            )}

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-white text-page font-semibold text-sm hover:bg-orange-50 transition-colors"
            >
              {t.work.modalOpenRepo}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
