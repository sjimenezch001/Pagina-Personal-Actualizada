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
import RetailPulseDemoModal from './components/RetailPulseDemoModal';
import ChurnGuardDemoModal from './components/ChurnGuardDemoModal';
import ClinicalRiskDemoModal from './components/ClinicalRiskDemoModal';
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
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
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
    <div className="font-body text-bone bg-ink min-h-screen selection:bg-signal/30 selection:text-bone">
      <NavBar />

      <main>
        <Hero />

        {/* 01 — Dual-Pillar Technical Stack */}
        <section className="container py-20 md:py-24 border-t border-line">
          <SectionFade>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-3">
                <span className="label-mono text-signal">01</span>
                <span className="w-8 h-px bg-line-strong" />
                <span className="label-mono text-bone-dim">{t.skills.eyebrow}</span>
              </div>
              <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl text-bone mb-4">
                {t.skills.title}
                <span className="text-signal">.</span>
              </h2>
              <p className="text-bone-dim max-w-2xl text-base leading-relaxed">
                {t.skills.subtitle}
              </p>
            </div>
          </SectionFade>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <SectionFade key={pillar.title} delay={idx * 90}>
                  <div className="media-frame p-7 md:p-8 h-full hover:border-line-strong transition-colors">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="p-2.5 rounded-full bg-ink border border-line-strong text-signal shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl uppercase tracking-[0.01em] text-bone">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-bone-dim mt-1">{pillar.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-line">
                      {pillar.items.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] text-bone px-3 py-1.5 rounded-full bg-ink border border-line hover:border-ice/50 transition-colors"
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

        {/* 02 — Real Experience Timeline */}
        <Experience />

        {/* 03 — Selected Work / Projects */}
        <section id="work" className="container py-20 md:py-24 border-t border-line">
          <SectionFade>
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="label-mono text-signal">03</span>
                  <span className="w-8 h-px bg-line-strong" />
                  <span className="label-mono text-bone-dim">{t.work.eyebrow}</span>
                </div>
                <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl text-bone mb-4">
                  {t.work.title}
                  <span className="text-signal">.</span>
                </h2>
                <p className="text-bone-dim max-w-xl text-base leading-relaxed">
                  {t.work.subtitle}
                </p>
              </div>

              {/* Pill Filter Controls */}
              <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full border border-line bg-ink-soft/70 w-fit">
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
                      className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] transition-all cursor-pointer ${
                        active
                          ? 'bg-bone text-ink font-semibold'
                          : 'text-bone-dim hover:text-bone'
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
                    onOpenDemo={proj.hasDemo ? () => setActiveDemoId(proj.id) : undefined}
                  />
                </SectionFade>
              ))}
            </div>
          )}

          {/* Curated Senior Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gridProjects.map((project, index) => (
              <SectionFade key={project.id} delay={index * 80}>
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                  onOpenDemo={project.hasDemo ? () => setActiveDemoId(project.id) : undefined}
                />
              </SectionFade>
            ))}
          </div>

          <SectionFade delay={180}>
            <div className="mt-12 flex justify-center">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm font-medium text-bone hover:text-bone transition-colors"
              >
                <span className="link-line">{t.work.moreOnGitHub}</span>
                <span className="w-8 h-8 rounded-full border border-line-strong text-bone inline-flex items-center justify-center transition-all duration-300 group-hover:bg-bone group-hover:text-ink group-hover:rotate-45">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </SectionFade>
        </section>

        {/* 04 — Education, Certifications & Languages */}
        <EducationSection />

        {/* 05 — About / Philosophy & Hybrid Blueprint */}
        <section id="about" className="container py-20 md:py-24 border-t border-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <SectionFade className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="label-mono text-signal">05</span>
                <span className="w-8 h-px bg-line-strong" />
                <span className="label-mono text-bone-dim">{t.about.eyebrow}</span>
              </div>
              <h2 className="display-heading text-4xl sm:text-5xl text-bone mb-6">
                {t.about.title}
                <span className="text-signal">.</span>
              </h2>
              <div className="space-y-5 text-bone/75 text-base md:text-lg leading-[1.72] font-normal">
                <p>{t.about.p1}</p>
                <p className="border-l-2 border-signal pl-5 italic text-bone/90">
                  {t.about.p2Start}{' '}
                  <strong className="text-bone font-semibold not-italic">
                    {t.about.p2Bold}
                  </strong>
                  {t.about.p2End}
                </p>
              </div>
            </SectionFade>

            <SectionFade delay={140} className="lg:col-span-6">
              <div className="media-frame p-6 md:p-7 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full hero-glow-ice pointer-events-none" />
                <div className="flex items-center gap-2 label-mono text-ice mb-5">
                  <Layers className="w-3.5 h-3.5 text-signal" />
                  {t.about.pillarCardTitle}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div className="p-4 rounded-[0.75rem] bg-ink border border-line">
                    <div className="flex items-center gap-2 font-display text-lg uppercase text-bone mb-3">
                      <Factory className="w-4 h-4 text-signal" />
                      {t.about.pillarLeftTitle}
                    </div>
                    <ul className="space-y-2 text-xs text-bone-dim">
                      {t.about.pillarLeftItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-signal mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-[0.75rem] bg-ink border border-line">
                    <div className="flex items-center gap-2 font-display text-lg uppercase text-bone mb-3">
                      <Database className="w-4 h-4 text-ice" />
                      {t.about.pillarRightTitle}
                    </div>
                    <ul className="space-y-2 text-xs text-bone-dim">
                      {t.about.pillarRightItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-ice mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-[0.75rem] bg-signal/10 border border-signal/30">
                  <div className="label-mono text-signal mb-1.5">
                    {t.about.pillarResultLabel}
                  </div>
                  <p className="text-sm text-bone leading-relaxed">
                    {t.about.pillarResultText}
                  </p>
                </div>
              </div>
            </SectionFade>
          </div>
        </section>

        {/* 06 — Privacy-First Contact Section */}
        <section id="contact" className="container py-20 md:py-24 border-t border-line">
          <SectionFade>
            <div className="max-w-3xl mx-auto media-frame p-7 md:p-12 relative overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full hero-glow-ice pointer-events-none" />

              <div className="text-center mb-9 relative z-10">
                <div className="inline-flex items-center gap-2 label-mono text-ice bg-ink border border-line px-3.5 py-1.5 rounded-full mb-6">
                  <ShieldCheck className="w-3.5 h-3.5 text-signal" />
                  {t.contactSection.availabilityBadge}
                </div>

                <h2 className="display-heading text-4xl sm:text-5xl text-bone mb-4">
                  {t.contactSection.title.replace(/\?$/, '')}
                  <span className="text-signal">?</span>
                </h2>
                <p className="text-bone-dim text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                  {t.contactSection.text}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3.5 mb-8 relative z-10">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 pl-6 pr-2.5 py-2 rounded-full bg-signal border border-signal text-ink hover:bg-bone hover:border-bone transition-all duration-300"
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                    {t.contactSection.btnLinkedIn}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-ink text-bone inline-flex items-center justify-center">
                    <Linkedin className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-ink border border-line-strong text-bone font-mono text-xs uppercase tracking-[0.12em] hover:bg-bone hover:text-ink hover:border-bone transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {t.contactSection.btnEmail}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-ink border border-line text-bone-dim font-mono text-xs uppercase tracking-[0.12em] hover:text-bone hover:border-line-strong transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-signal" />
                      <span className="text-bone">{t.contactSection.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.contactSection.btnCopyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-6 border-t border-line text-center relative z-10">
                <p className="text-xs text-smoke max-w-lg mx-auto leading-relaxed">
                  {t.contactSection.cvNote}
                </p>
              </div>
            </div>
          </SectionFade>
        </section>
      </main>

      {/* Editorial Footer with Signature Display Watermark */}
      <footer className="border-t border-line bg-ink-soft/40">
        <div className="container py-14">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
            <div className="text-center md:text-left">
              <p className="text-bone-dim text-sm">{t.footer.rights}</p>
              <p className="label-mono text-smoke mt-1.5">{t.footer.location}</p>
            </div>

            <div className="flex gap-3">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target={link.platform === 'Email' ? undefined : '_blank'}
                  rel={link.platform === 'Email' ? undefined : 'noopener noreferrer'}
                  className="text-bone-dim hover:text-ink hover:bg-bone transition-all p-2.5 rounded-full border border-line-strong bg-ink"
                  aria-label={link.platform}
                >
                  <link.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-line pt-8 text-center md:text-left overflow-hidden">
            <div className="display-heading text-4xl sm:text-6xl md:text-7xl text-bone/90 select-none">
              SANTIAGO A. JIMÉNEZ<span className="text-signal">.</span>
            </div>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenDemo={
          selectedProject?.hasDemo
            ? () => setActiveDemoId(selectedProject.id)
            : undefined
        }
      />
      <PlantOpsDemoModal
        isOpen={activeDemoId === 'plantops-ai'}
        onClose={() => setActiveDemoId(null)}
      />
      <RetailPulseDemoModal
        isOpen={activeDemoId === 'retailpulse-ai'}
        onClose={() => setActiveDemoId(null)}
      />
      <ChurnGuardDemoModal
        isOpen={activeDemoId === 'churnguard-analytics'}
        onClose={() => setActiveDemoId(null)}
      />
      <ClinicalRiskDemoModal
        isOpen={activeDemoId === 'clinical-risk-ml'}
        onClose={() => setActiveDemoId(null)}
      />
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
