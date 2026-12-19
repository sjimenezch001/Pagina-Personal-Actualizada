import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  Check,
  Linkedin,
  Mail,
  ShieldCheck,
  Layers,
  Factory,
  Database,
} from 'lucide-react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import PlantOpsDemoModal from './components/PlantOpsDemoModal';
import SectionFade from './components/SectionFade';
import Experience from './components/Experience';
import EducationSection from './components/EducationSection';
import {
  SKILL_PILLARS,
  PROJECTS,
  SOCIAL_LINKS,
  EMAIL_ADDRESS,
  LINKEDIN_URL,
  GITHUB_URL,
} from './constants';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { Project } from './types';

type ProjectFilter = 'ALL' | 'BI & Analytics' | 'Machine Learning';

function MainContent() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<ProjectFilter>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const pillars = SKILL_PILLARS[language];
  const currentProjects = PROJECTS[language];
  const featuredProjects = currentProjects
    .filter((p) => p.featured)
    .filter((p) => (filter === 'ALL' ? true : p.category === filter));
  const gridProjects = currentProjects
    .filter((p) => !p.featured)
    .filter((p) => (filter === 'ALL' ? true : p.category === filter));

  useEffect(() => {
    document.title = t.metaTitle;
  }, [t.metaTitle]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  return (
    <div className="font-body text-text-main bg-page min-h-screen selection:bg-accent/25 selection:text-white">
      <NavBar />

      <main>
        <Hero />

        {/* Dual-Pillar Technical Stack Section */}
        <section className="container py-16 md:py-20">
          <SectionFade>
            <div className="mb-10">
              <span className="text-xs font-mono font-semibold tracking-wider uppercase text-accent mb-3 flex items-center gap-2">
                <span className="w-7 h-[1px] bg-accent" />
                {t.skills.eyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-3">
                {t.skills.title}
              </h2>
              <p className="text-text-muted max-w-2xl text-base">{t.skills.subtitle}</p>
            </div>
          </SectionFade>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <SectionFade key={pillar.title} delay={idx * 100}>
                  <div className="bg-card border border-border rounded-2xl p-7 md:p-8 h-full hover:border-accent/35 transition-colors">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="p-3 rounded-xl bg-page border border-accent/30 text-accent shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold font-heading text-white">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-text-muted mt-1">{pillar.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {pillar.items.map((item) => (
                        <span
                          key={item}
                          className="text-xs sm:text-[13px] font-medium text-zinc-200 px-3 py-1.5 rounded-lg bg-page border border-border/80 hover:border-accent/40 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </SectionFade>
              );
            })}
          </div>
        </section>

        {/* Experience Section */}
        <Experience />

        {/* Work / Projects Section */}
        <section id="work" className="container py-20 md:py-24 border-t border-border/70">
          <SectionFade>
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-xs font-mono font-semibold tracking-wider uppercase text-accent mb-3 flex items-center gap-2">
                  <span className="w-7 h-[1px] bg-accent" />
                  {t.work.eyebrow}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold font-heading mb-3 text-white">
                  {t.work.title}
                </h2>
                <p className="text-text-muted max-w-xl text-base">{t.work.subtitle}</p>
              </div>

              {/* Category Filter Pills */}
              <div className="inline-flex flex-wrap gap-2">
                {(
                  [
                    { key: 'ALL', label: t.work.filterAll },
                    { key: 'BI & Analytics', label: t.work.filterBI },
                    { key: 'Machine Learning', label: t.work.filterML },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setFilter(tab.key)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-all ${
                        active
                          ? 'bg-accent text-page border-accent'
                          : 'bg-card border-border text-text-muted hover:text-white hover:border-accent/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </SectionFade>

          {/* Dual Featured Spotlights (PlantOps AI + RetailPulse AI 2026) */}
          {featuredProjects.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {featuredProjects.map((proj, idx) => (
                <SectionFade key={proj.id} delay={idx * 90}>
                  <ProjectCard
                    project={proj}
                    onSelect={setSelectedProject}
                    onOpenDemo={proj.hasDemo ? () => setDemoOpen(true) : undefined}
                  />
                </SectionFade>
              ))}
            </div>
          )}

          {/* Curated Senior Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gridProjects.map((project, index) => (
              <SectionFade key={project.id} delay={index * 90}>
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </SectionFade>
            ))}
          </div>

          <SectionFade delay={200}>
            <div className="mt-10 flex justify-center">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-accent-light px-5 py-2.5 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors"
              >
                {t.work.moreOnGitHub}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </SectionFade>
        </section>

        {/* Education, Certifications & Languages */}
        <EducationSection />

        {/* About Section (No generic stock photo — custom Dual-Pillar visual card) */}
        <section id="about" className="container py-20 md:py-24 border-t border-border/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <SectionFade className="lg:col-span-6">
              <span className="text-xs font-mono font-semibold tracking-wider uppercase text-accent mb-3 flex items-center gap-2">
                <span className="w-7 h-[1px] bg-accent" />
                {t.about.eyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-white">
                {t.about.title}
              </h2>
              <div className="space-y-5 text-text-muted text-base md:text-lg leading-relaxed font-light">
                <p>{t.about.p1}</p>
                <p className="border-l-2 border-accent pl-5 italic text-zinc-200/90">
                  {t.about.p2Start}{' '}
                  <strong className="text-white font-semibold not-italic">
                    {t.about.p2Bold}
                  </strong>
                  {t.about.p2End}
                </p>
              </div>
            </SectionFade>

            <SectionFade delay={140} className="lg:col-span-6">
              <div className="rounded-2xl bg-card border border-border p-6 md:p-7 relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-light mb-5">
                  <Layers className="w-4 h-4" />
                  {t.about.pillarCardTitle}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div className="p-4 rounded-xl bg-page/85 border border-border/80">
                    <div className="flex items-center gap-2 text-sm font-bold text-white mb-3">
                      <Factory className="w-4 h-4 text-accent" />
                      {t.about.pillarLeftTitle}
                    </div>
                    <ul className="space-y-1.5 text-xs text-text-muted">
                      {t.about.pillarLeftItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-page/85 border border-border/80">
                    <div className="flex items-center gap-2 text-sm font-bold text-white mb-3">
                      <Database className="w-4 h-4 text-accent" />
                      {t.about.pillarRightTitle}
                    </div>
                    <ul className="space-y-1.5 text-xs text-text-muted">
                      {t.about.pillarRightItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-accent/10 border border-accent/25">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-accent-light mb-1">
                    {t.about.pillarResultLabel}
                  </div>
                  <p className="text-sm text-zinc-100 leading-relaxed">
                    {t.about.pillarResultText}
                  </p>
                </div>
              </div>
            </SectionFade>
          </div>
        </section>

        {/* Clean, Privacy-Safe Contact Section */}
        <section id="contact" className="container py-20 md:py-24">
          <SectionFade>
            <div className="max-w-3xl mx-auto bg-card border border-border rounded-2xl p-7 md:p-12 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />

              <div className="text-center mb-8">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full mb-5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t.contactSection.availabilityBadge}
                </span>

                <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-white">
                  {t.contactSection.title}
                </h2>
                <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                  {t.contactSection.text}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3.5 mb-8">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-page font-semibold text-sm hover:bg-orange-50 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  {t.contactSection.btnLinkedIn}
                </a>

                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-page border border-border text-white font-medium text-sm hover:border-accent/50 hover:text-accent-light transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {t.contactSection.btnEmail}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-page border border-border text-text-muted font-mono text-xs hover:text-white hover:border-accent/40 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-300">{t.contactSection.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{t.contactSection.btnCopyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-6 border-t border-border/70 text-center">
                <p className="text-xs text-text-muted max-w-lg mx-auto leading-relaxed">
                  {t.contactSection.cvNote}
                </p>
              </div>
            </div>
          </SectionFade>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30">
        <div className="container py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="font-heading font-bold text-lg mb-1 text-white">
                SANTIAGO A. JIMÉNEZ
              </div>
              <p className="text-text-muted text-sm">{t.footer.rights}</p>
              <p className="text-xs font-mono text-zinc-500 mt-1">{t.footer.location}</p>
            </div>

            <div className="flex gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target={link.platform === 'Email' ? undefined : '_blank'}
                  rel={link.platform === 'Email' ? undefined : 'noopener noreferrer'}
                  className="text-text-muted hover:text-accent hover:scale-105 transition-all p-2.5 rounded-full border border-border/70 bg-card hover:border-accent/40"
                  aria-label={link.platform}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenDemo={() => setDemoOpen(true)}
      />
      <PlantOpsDemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}
