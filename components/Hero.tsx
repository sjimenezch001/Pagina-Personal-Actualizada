import React from 'react';
import { ArrowRight, MapPin, MessageSquare } from 'lucide-react';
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

  return (
    <section
      id="top"
      className="min-h-[92vh] flex flex-col justify-center pt-28 pb-16 relative overflow-hidden bg-grid-subtle"
    >
      {/* Subtle architectural warm glows */}
      <div className="absolute top-[-12%] right-[-6%] w-[520px] h-[520px] bg-accent/12 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[420px] h-[420px] bg-orange-900/12 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-page to-transparent pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-[940px]">
          <SectionFade delay={60}>
            <div className="flex flex-wrap items-center gap-2.5 mb-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/90 border border-accent/35 text-accent-light text-xs font-medium shadow-[0_0_20px_rgba(255,109,0,0.08)]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>{t.hero.status}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/80 border border-border text-text-muted text-xs font-medium">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>{t.hero.locationBadge}</span>
              </div>
            </div>
          </SectionFade>

          <SectionFade delay={140}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold font-heading leading-[1.06] mb-6 tracking-tight text-white">
              {t.hero.titleStart}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-200 to-accent">
                {t.hero.titleAccent}
              </span>
              {t.hero.titleEnd}
            </h1>
          </SectionFade>

          <SectionFade delay={220}>
            <p className="text-base sm:text-lg md:text-xl text-text-muted max-w-[700px] mb-9 leading-relaxed font-light">
              {t.hero.description}
            </p>
          </SectionFade>

          <SectionFade delay={300}>
            <div className="flex flex-col sm:flex-row gap-3.5 mb-14">
              <a
                href="#work"
                onClick={handleScrollTo('work')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-page rounded-xl font-semibold hover:bg-orange-50 transition-all duration-200 shadow-[0_0_25px_rgba(255,255,255,0.12)]"
              >
                {t.hero.btnProject}
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={handleScrollTo('contact')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-card border border-border text-text-main rounded-xl font-medium hover:border-accent/60 hover:text-accent-light transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.hero.btnContact}</span>
              </a>
            </div>
          </SectionFade>

          {/* Real Quantified KPI Strip */}
          <SectionFade delay={380}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-t border-border/80 pt-8">
              {t.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card/55 border border-border/70 rounded-xl px-4 py-3.5 backdrop-blur-sm"
                >
                  <div className="text-2xl sm:text-3xl font-bold font-heading text-white mb-0.5">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-accent-light">
                    {stat.label}
                  </div>
                  <div className="text-xs text-text-muted mt-0.5">{stat.sub}</div>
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
