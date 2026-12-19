import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import SectionFade from './SectionFade';
import { useLanguage } from './LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  const handleScrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 84;
      const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Strip trailing period so we can render a crisp surgical signal period
  const cleanTitleEnd = t.hero.titleEnd.replace(/\.$/, '');

  return (
    <section
      id="top"
      className="min-h-[92vh] flex flex-col justify-center pt-28 pb-16 relative overflow-hidden surface-grid"
    >
      {/* Subtle architectural hairline bisecting upper hero + cool ice-slate ambient glow */}
      <div className="absolute top-[22%] inset-x-0 h-px bg-gradient-to-r from-transparent via-line to-transparent pointer-events-none" />
      <div className="absolute top-[10%] right-[-8%] w-[560px] h-[560px] rounded-full hero-glow-ice pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink to-transparent pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-[980px]">
          <SectionFade delay={60}>
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-ink-soft/85 border border-line text-bone-dim label-mono">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-70" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
                </span>
                <span>{t.hero.status}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink-soft/65 border border-line text-ice label-mono">
                <MapPin className="w-3 h-3 text-signal shrink-0" />
                <span>{t.hero.locationBadge}</span>
              </div>
            </div>
          </SectionFade>

          <SectionFade delay={140}>
            <h1 className="display-heading text-[2.9rem] sm:text-[4.2rem] md:text-[5.2rem] lg:text-[6.1rem] text-bone mb-7">
              {t.hero.titleStart}{' '}
              <span className="text-outline">{t.hero.titleAccent}</span>
              {cleanTitleEnd}
              <span className="text-signal">.</span>
            </h1>
          </SectionFade>

          <SectionFade delay={220}>
            <p className="text-base sm:text-lg text-bone/75 max-w-[660px] mb-10 leading-[1.7] font-normal">
              {t.hero.description}
            </p>
          </SectionFade>

          {/* Editorial CTA Pair: Signature Signal Pill + Circular Arrow Link */}
          <SectionFade delay={300}>
            <div className="flex flex-wrap items-center gap-6 mb-16">
              <a
                href="#work"
                onClick={handleScrollTo('work')}
                className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-signal border border-signal text-ink hover:bg-bone hover:border-bone transition-all duration-300"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
                  {t.hero.btnProject}
                </span>
                <span className="w-9 h-9 rounded-full bg-ink text-bone inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="#contact"
                onClick={handleScrollTo('contact')}
                className="group inline-flex items-center gap-3.5 text-sm font-medium text-bone hover:text-bone transition-colors"
              >
                <span className="link-line">{t.hero.btnContact}</span>
                <span className="w-9 h-9 rounded-full border border-signal/60 text-signal inline-flex items-center justify-center transition-all duration-300 group-hover:bg-signal group-hover:border-signal group-hover:text-ink group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </SectionFade>

          {/* Hairline-Divided Quantified KPI Strip */}
          <SectionFade delay={380}>
            <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-line divide-y lg:divide-y-0 lg:divide-x divide-line bg-ink-soft/35 backdrop-blur-sm rounded-[0.9rem] overflow-hidden">
              {t.hero.stats.map((stat, idx) => (
                <div key={stat.label} className="px-5 py-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="label-mono text-smoke">0{idx + 1}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-signal/80" />
                  </div>
                  <div className="font-display text-3xl sm:text-4xl text-bone tracking-tight leading-none mb-1.5">
                    {stat.value}
                  </div>
                  <div className="label-mono text-ice">{stat.label}</div>
                  <div className="text-xs text-bone-dim mt-1">{stat.sub}</div>
                </div>
              ))}
            </div>
          </SectionFade>
        </div>
      </div>
    </section>
  );
};

export default Hero;
