import React from 'react';
import { ArrowUpRight, Sparkles, BookOpen, Play } from 'lucide-react';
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
        className="group relative flex flex-col h-full rounded-2xl bg-gradient-to-b from-[#16161b] to-[#111115] border border-accent/35 hover:border-accent/70 transition-all duration-300 cursor-pointer overflow-hidden shadow-[0_0_50px_rgba(255,109,0,0.06)]"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-orange-300 to-white z-20" />

        {/* Custom Dark-Mode Cover Image */}
        {project.coverImage && (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-page border-b border-border/70">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16161b] via-transparent to-black/30" />

            <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent text-page shadow-lg">
                <Sparkles className="w-3 h-3" />
                {t.work.featuredBadge}
              </span>
              <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-page/90 backdrop-blur-md border border-border text-accent-light">
                {project.metricBadge}
              </span>
            </div>
          </div>
        )}

        <div className="p-6 md:p-7 flex flex-col flex-grow">
          <div className="flex items-center gap-2 text-[11px] font-mono text-text-muted uppercase mb-2">
            <Icon className="w-3.5 h-3.5 text-accent" />
            <span>
              {project.category} • {project.year}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold font-heading text-white mb-1.5 group-hover:text-orange-100 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-accent-light/90 mb-3">
            {project.subtitle}
          </p>
          <p className="text-sm text-text-muted leading-relaxed mb-5 flex-grow">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono font-medium text-zinc-300 px-2.5 py-0.5 rounded-md bg-page/90 border border-border"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 mt-auto pt-4 border-t border-border/60">
            {project.hasDemo && onOpenDemo && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDemo();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-page font-semibold text-xs sm:text-sm hover:bg-accent-light transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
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
                project.hasDemo ? 'px-4' : 'flex-1 px-4'
              } inline-flex items-center justify-center gap-2 py-2.5 rounded-xl ${
                project.hasDemo
                  ? 'bg-page border border-border text-white hover:border-accent/50'
                  : 'bg-white text-page font-semibold hover:bg-orange-50'
              } font-medium text-xs sm:text-sm transition-colors cursor-pointer`}
            >
              <BookOpen className="w-4 h-4" />
              {t.work.btnCaseStudy}
            </button>

            {!project.hasDemo && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-page border border-border text-text-main text-xs sm:text-sm font-medium hover:border-accent/50 hover:text-accent-light transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative flex flex-col h-full p-7 bg-card border border-border rounded-2xl transition-all duration-300 hover:border-accent/45 hover:bg-card-hover overflow-hidden cursor-pointer"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-orange-300 to-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      <header className="flex justify-between items-start gap-3 mb-5">
        <div className="p-2.5 rounded-xl bg-page border border-border text-text-muted group-hover:text-accent group-hover:border-accent/35 transition-all duration-300">
          <Icon className="w-5 h-5" strokeWidth={2} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-page border border-border text-accent-light">
            {project.metricBadge}
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`${project.title} GitHub`}
            className="p-1.5 rounded-lg text-text-muted hover:text-white hover:bg-page border border-transparent hover:border-border transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      <h3 className="text-lg md:text-xl font-bold font-heading mb-1.5 text-white group-hover:text-orange-100 transition-colors">
        {project.title}
      </h3>
      <p className="text-xs font-medium text-accent-light/85 mb-3">{project.subtitle}</p>
      <p className="text-sm text-text-muted mb-6 leading-relaxed flex-grow">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-mono font-medium text-text-muted px-2.5 py-0.5 rounded-md bg-page border border-border/60"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-zinc-300 group-hover:text-accent-light transition-colors mt-auto">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" />
          {t.work.btnCaseStudy}
        </span>
        <span className="font-mono text-text-muted">{project.year}</span>
      </div>
    </article>
  );
};

export default ProjectCard;
