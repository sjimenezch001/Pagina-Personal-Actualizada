import React from 'react';
import { GraduationCap, Award, Languages } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { CERTIFICATIONS } from '../constants';
import SectionFade from './SectionFade';

const EducationSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="education" className="container py-20 md:py-24 border-t border-line">
      <SectionFade>
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="label-mono text-signal">04</span>
            <span className="w-8 h-px bg-line-strong" />
            <span className="label-mono text-bone-dim">{t.education.eyebrow}</span>
          </div>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl text-bone">
            {t.education.title}
            <span className="text-signal">.</span>
          </h2>
        </div>
      </SectionFade>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Degree & Languages */}
        <SectionFade delay={80} className="lg:col-span-1 flex flex-col gap-6">
          <div className="media-frame p-6 flex-1">
            <div className="inline-flex p-2.5 rounded-full bg-ink border border-line-strong text-signal mb-4">
              <GraduationCap className="w-4 h-4" />
            </div>
            <h3 className="font-display text-xl uppercase tracking-[0.01em] text-bone leading-snug mb-2">
              {t.education.degreeTitle}
            </h3>
            <p className="text-sm text-bone-dim">{t.education.degreeMeta}</p>

            <div className="mt-4 pt-4 border-t border-line">
              <div className="text-sm font-semibold text-bone leading-snug mb-1">
                {t.education.techDegreeTitle}
              </div>
              <p className="text-xs text-bone-dim">{t.education.techDegreeMeta}</p>
            </div>
          </div>

          <div className="media-frame p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Languages className="w-4 h-4 text-signal" />
              <h3 className="label-mono text-bone">{t.education.langTitle}</h3>
            </div>
            <div className="space-y-3">
              {t.education.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex flex-col gap-0.5 text-sm border-b border-line pb-2.5 last:border-none last:pb-0"
                >
                  <span className="font-semibold text-bone">{lang.name}</span>
                  <span className="font-mono text-[11px] text-bone-dim leading-snug">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SectionFade>

        {/* Certifications */}
        <SectionFade delay={150} className="lg:col-span-2">
          <div className="media-frame p-6 md:p-8 h-full">
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="w-4 h-4 text-signal" />
              <h3 className="label-mono text-bone">{t.education.certTitle}</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={cert.name}
                  className="p-5 rounded-[0.75rem] bg-ink border border-line hover:border-line-strong transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="label-mono text-smoke mb-2">0{idx + 1}</div>
                    <div className="text-sm font-semibold text-bone leading-snug mb-3">
                      {cert.name}
                    </div>
                  </div>
                  <div className="font-mono text-[11px] text-ice">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        </SectionFade>
      </div>
    </section>
  );
};

export default EducationSection;
