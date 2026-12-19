import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { Language } from '../types';

const LANGS: { code: Language; label: string }[] = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

const NavBar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 84;
      const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 w-full z-[60] pointer-events-auto transition-all duration-300 ${
          isScrolled
            ? 'bg-page/85 backdrop-blur-xl border-b border-border/80 py-2'
            : 'bg-transparent py-3.5'
        }`}
      >
        <div className="container flex justify-between items-center h-14 gap-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-heading font-bold text-base sm:text-lg tracking-tight text-text-main flex items-center gap-2 uppercase shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="sm:hidden">S.A.J</span>
            <span className="hidden sm:inline">SANTIAGO A. JIMÉNEZ</span>
          </a>

          <div className="flex items-center gap-5 lg:gap-8">
            <div className="hidden md:flex gap-6 lg:gap-7 items-center">
              <a
                href="#work"
                onClick={scrollToSection('work')}
                className="text-sm font-medium text-text-muted hover:text-text-main transition-colors"
              >
                {t.nav.work}
              </a>
              <a
                href="#experience"
                onClick={scrollToSection('experience')}
                className="text-sm font-medium text-text-muted hover:text-text-main transition-colors"
              >
                {t.nav.experience}
              </a>
              <a
                href="#education"
                onClick={scrollToSection('education')}
                className="text-sm font-medium text-text-muted hover:text-text-main transition-colors"
              >
                {t.nav.education}
              </a>
              <a
                href="#about"
                onClick={scrollToSection('about')}
                className="text-sm font-medium text-text-muted hover:text-text-main transition-colors"
              >
                {t.nav.about}
              </a>
              <a
                href="#contact"
                onClick={scrollToSection('contact')}
                className="text-sm font-medium text-text-muted hover:text-text-main transition-colors"
              >
                {t.nav.contact}
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              {/* 3-way Segmented Language Switcher */}
              <div
                className="inline-flex items-center p-0.5 rounded-lg border border-border bg-card/80"
                role="group"
                aria-label="Language selector"
              >
                {LANGS.map((item) => {
                  const active = language === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLanguage(item.code)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold cursor-pointer select-none transition-all ${
                        active
                          ? 'bg-accent text-page shadow-sm'
                          : 'text-text-muted hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="md:hidden p-1.5 rounded-lg border border-border bg-card/60 text-text-main hover:border-accent/50 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-page/98 backdrop-blur-xl pt-24 px-6 md:hidden">
          <div className="flex flex-col gap-5 text-lg font-heading font-semibold">
            <a href="#work" onClick={scrollToSection('work')} className="text-text-muted hover:text-accent py-1 border-b border-border/50">
              {t.nav.work}
            </a>
            <a href="#experience" onClick={scrollToSection('experience')} className="text-text-muted hover:text-accent py-1 border-b border-border/50">
              {t.nav.experience}
            </a>
            <a href="#education" onClick={scrollToSection('education')} className="text-text-muted hover:text-accent py-1 border-b border-border/50">
              {t.nav.education}
            </a>
            <a href="#about" onClick={scrollToSection('about')} className="text-text-muted hover:text-accent py-1 border-b border-border/50">
              {t.nav.about}
            </a>
            <a href="#contact" onClick={scrollToSection('contact')} className="text-text-muted hover:text-accent py-1">
              {t.nav.contact}
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;
