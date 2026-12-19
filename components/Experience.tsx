import React from 'react';
import { EXPERIENCE } from '../constants';
import { useLanguage } from './LanguageContext';
import SectionFade from './SectionFade';
import { Briefcase, MapPin, TrendingUp } from 'lucide-react';

const Experience: React.FC = () => {
  const { language, t } = useLanguage();
  const experiences = EXPERIENCE[language];

  return (
    <section id="experience" className="container py-20 md:py-24">
      <SectionFade>
        <div className="mb-12">
          <span className="text-xs font-mono font-semibold tracking-wider uppercase text-accent mb-3 flex items-center gap-2">
            <span className="w-7 h-[1px] bg-accent" />
            {t.experience.eyebrow}
          </span>
          <div className="flex items-center gap-3 mb-3">
            <Briefcase className="w-6 h-6 text-accent shrink-0" />
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white">
              {t.experience.title}
            </h2>
          </div>
          <p className="text-text-muted max-w-2xl text-base">{t.experience.subtitle}</p>
        </div>
      </SectionFade>

      <div className="relative border-l border-border ml-3 md:ml-5 space-y-8">
        {experiences.map((exp, index) => (
          <SectionFade key={`${exp.company}-${exp.period}`} delay={index * 80}>
            <div className="relative pl-7 md:pl-10">
              {/* Timeline dot */}
              <div className="absolute -left-[6px] top-6 w-3 h-3 rounded-full bg-page border-2 border-accent shadow-[0_0_10px_rgba(255,109,0,0.45)]" />

              <div className="bg-card border border-border rounded-2xl p-6 md:p-7 hover:border-accent/35 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold font-heading text-white">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted mt-1">
                      <span className="font-semibold text-zinc-200">{exp.company}</span>
                      <span className="text-border">•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-text-muted" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {exp.highlight}
                    </span>
                    <span className="text-xs font-mono text-accent-light bg-accent/10 border border-accent/25 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 mt-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-sm md:text-[15px] text-text-muted leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/80 mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SectionFade>
        ))}
      </div>
    </section>
  );
};

export default Experience;
