import React from 'react';
import { GraduationCap, Award, Languages } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { CERTIFICATIONS } from '../constants';
import SectionFade from './SectionFade';

const EducationSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="education" className="container py-20 border-t border-border/70">
      <SectionFade>
        <div className="mb-12">
          <span className="text-xs font-mono font-semibold tracking-wider uppercase text-accent mb-3 flex items-center gap-2">
            <span className="w-7 h-[1px] bg-accent" />
            {t.education.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-white">
            {t.education.title}
          </h2>
        </div>
      </SectionFade>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Degree & Languages */}
        <SectionFade delay={80} className="lg:col-span-1 flex flex-col gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 flex-1">
            <div className="inline-flex p-2.5 rounded-xl bg-page border border-accent/30 text-accent mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-heading text-white mb-2">
              {t.education.degreeTitle}
            </h3>
            <p className="text-sm text-text-muted">{t.education.degreeMeta}</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Languages className="w-5 h-5 text-accent" />
              <h3 className="text-base font-bold font-heading text-white">
                {t.education.langTitle}
              </h3>
            </div>
            <div className="space-y-2.5">
              {t.education.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex flex-col gap-0.5 text-sm border-b border-border/50 pb-2.5 last:border-none last:pb-0"
                >
                  <span className="font-semibold text-zinc-200">{lang.name}</span>
                  <span className="text-xs font-mono text-text-muted leading-snug">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </SectionFade>

        {/* Certifications */}
        <SectionFade delay={160} className="lg:col-span-2">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 h-full">
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="w-5 h-5 text-accent" />
              <h3 className="text-lg font-bold font-heading text-white">
                {t.education.certTitle}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="p-4 rounded-xl bg-page/80 border border-border hover:border-accent/35 transition-colors flex flex-col justify-between"
                >
                  <div className="text-sm font-semibold text-white leading-snug mb-2">
                    {cert.name}
                  </div>
                  <div className="text-xs font-mono text-accent-light">{cert.issuer}</div>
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
