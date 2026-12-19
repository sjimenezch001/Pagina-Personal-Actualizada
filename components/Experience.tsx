import React from 'react';
import { EXPERIENCE } from '../constants';
import { useLanguage } from './LanguageContext';
import SectionFade from './SectionFade';
import { MapPin, TrendingUp } from 'lucide-react';

const Experience: React.FC = () => {
  const { language, t } = useLanguage();
  const experiences = EXPERIENCE[language];

  return (
    <section id="experience" className="container py-20 md:py-24 border-t border-line">
      <SectionFade>
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="label-mono text-signal">02</span>
            <span className="w-8 h-px bg-line-strong" />
            <span className="label-mono text-bone-dim">{t.experience.eyebrow}</span>
          </div>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl text-bone mb-4">
            {t.experience.title}
            <span className="text-signal">.</span>
          </h2>
          <p className="text-bone-dim max-w-2xl text-base leading-relaxed">{t.experience.subtitle}</p>
        </div>
      </SectionFade>

      <div className="relative border-l border-line ml-2 md:ml-4 space-y-7">
        {experiences.map((exp, index) => (
          <SectionFade key={`${exp.company}-${exp.period}`} delay={index * 70}>
            <div className="relative pl-7 md:pl-10">
              {/* Hairline editorial node */}
              <div className="absolute -left-[5px] top-7 w-[9px] h-[9px] rounded-full bg-signal ring-4 ring-ink" />

              <div className="media-frame p-6 md:p-7 hover:border-line-strong transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-display text-2xl md:text-[1.65rem] uppercase tracking-[0.01em] text-bone leading-tight">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-bone-dim mt-1.5">
                      <span className="font-semibold text-bone">{exp.company}</span>
                      <span className="text-smoke">/</span>
                      <span className="inline-flex items-center gap-1 text-smoke">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ice bg-ice/10 border border-ice/25 px-3 py-1 rounded-full">
                      <TrendingUp className="w-3.5 h-3.5 text-signal" />
                      {exp.highlight}
                    </span>
                    <span className="font-mono text-[11px] text-bone-dim bg-ink border border-line px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 mt-4 border-t border-line/70 pt-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-sm md:text-[15px] text-bone/75 leading-[1.68] flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-signal mt-2.5 shrink-0" />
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
