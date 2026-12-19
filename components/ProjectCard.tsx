import React from 'react';
import { ArrowUpRight, BookOpen, Database, Play, TrendingUp } from 'lucide-react';
import { Project } from '../types';
import { useLanguage } from './LanguageContext';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  onOpenDemo?: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, onOpenDemo }) => {
  const { t } = useLanguage();
  const Icon = project.icon;

  if (project.featured) {
    return (
      <article
        onClick={() => (project.hasDemo && onOpenDemo ? onOpenDemo() : onSelect(project))}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (project.hasDemo && onOpenDemo) onOpenDemo();
            else onSelect(project);
          }
        }}
        className="group relative flex flex-col h-full media-frame hover:border-line-strong transition-all duration-300 cursor-pointer overflow-hidden"
      >
        {/* Custom Dark-Mode Cover Image */}
        {project.coverImage && (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink border-b border-line">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-transparent to-ink/35" />

            <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-signal text-ink">
                {t.work.featuredBadge}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-3 py-1 rounded-full bg-ink/85 backdrop-blur-md border border-line text-bone">
                {project.metricBadge}
              </span>
            </div>
          </div>
        )}

        <div className="p-6 md:p-7 flex flex-col flex-grow">
          <div className="flex items-center gap-2 label-mono text-smoke mb-2.5">
            <Icon className="w-3.5 h-3.5 text-signal" />
            <span>
              {project.category} / {project.year}
            </span>
          </div>

          <h3 className="font-display text-2xl md:text-[1.75rem] uppercase tracking-[0.01em] text-bone leading-tight mb-2 group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-ice mb-3">{project.subtitle}</p>
          <p className="text-sm text-bone/75 leading-[1.68] mb-5">
            {project.description}
          </p>

          <div className="space-y-2.5 p-4 rounded-[0.75rem] bg-ink/90 border border-line mb-5 flex-grow">
            <div className="flex items-start gap-2.5">
              <Database className="w-3.5 h-3.5 text-ice shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ice mr-1.5">
                  {t.work.cardDataLabel}:
                </span>
                <span className="text-bone-dim">{project.dataScope}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 pt-2 border-t border-line/70">
              <TrendingUp className="w-3.5 h-3.5 text-signal shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal mr-1.5">
                  {t.work.cardResultLabel}:
                </span>
                <span className="text-bone/90">{project.keyResult}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-[0.08em] text-bone-dim px-2.5 py-1 rounded-full bg-ink border border-line"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-auto pt-5 border-t border-line">
            {project.hasDemo && onOpenDemo && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDemo();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-signal border border-signal text-ink font-mono text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-bone hover:border-bone transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {t.work.btnLiveDemo}
              </button>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(project);
              }}
              className={`${
                project.hasDemo
                  ? 'px-4 bg-ink border border-line-strong text-bone hover:border-bone'
                  : 'flex-1 px-5 bg-bone text-ink hover:bg-signal hover:border-signal border border-bone'
              } inline-flex items-center justify-center gap-2 py-2.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              {t.work.btnCaseStudy}
            </button>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} GitHub`}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-ink border border-line-strong text-bone font-mono text-[11px] uppercase tracking-[0.12em] hover:border-bone transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={() => (project.hasDemo && onOpenDemo ? onOpenDemo() : onSelect(project))}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (project.hasDemo && onOpenDemo) onOpenDemo();
          else onSelect(project);
        }
      }}
      className="group relative flex flex-col h-full p-7 media-frame hover:border-line-strong hover:bg-ink-raised/70 transition-all duration-300 overflow-hidden cursor-pointer"
    >
      <header className="flex justify-between items-start gap-3 mb-5">
        <div className="p-2.5 rounded-full bg-ink border border-line text-bone-dim group-hover:text-signal group-hover:border-signal/50 transition-all duration-300">
          <Icon className="w-4 h-4" strokeWidth={2} />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full bg-ink border border-line text-ice">
            {project.metricBadge}
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`${project.title} GitHub`}
            className="p-1.5 rounded-full text-bone-dim hover:text-ink hover:bg-bone border border-line transition-colors"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <h3 className="font-display text-xl md:text-2xl uppercase tracking-[0.01em] mb-1.5 text-bone leading-tight">
        {project.title}
      </h3>
      <p className="text-xs font-medium text-ice/90 mb-3">{project.subtitle}</p>
      <p className="text-sm text-bone/75 mb-4 leading-[1.65]">
        {project.description}
      </p>

      <div className="space-y-2 p-3.5 rounded-[0.75rem] bg-ink/90 border border-line mb-5 flex-grow">
        <div className="flex items-start gap-2">
          <Database className="w-3.5 h-3.5 text-ice shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ice mr-1.5">
              {t.work.cardDataLabel}:
            </span>
            <span className="text-bone-dim">{project.dataScope}</span>
          </div>
        </div>
        <div className="flex items-start gap-2 pt-2 border-t border-line/70">
          <TrendingUp className="w-3.5 h-3.5 text-signal shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal mr-1.5">
              {t.work.cardResultLabel}:
            </span>
            <span className="text-bone/90">{project.keyResult}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] uppercase tracking-[0.08em] text-bone-dim px-2.5 py-0.5 rounded-full bg-ink border border-line"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-2.5 mt-auto">
        {project.hasDemo && onOpenDemo ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDemo();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-signal border border-signal text-ink font-mono text-[10px] font-semibold uppercase tracking-[0.12em] hover:bg-bone hover:border-bone transition-colors cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              {t.work.btnLiveDemo}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(project);
              }}
              className="inline-flex items-center gap-1.5 label-mono text-bone-dim hover:text-bone transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {t.work.btnCaseStudy}
            </button>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-1.5 label-mono text-bone-dim group-hover:text-signal transition-colors">
              <BookOpen className="w-3.5 h-3.5" />
              {t.work.btnCaseStudy}
            </span>
            <span className="label-mono text-smoke">{project.year}</span>
          </>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
