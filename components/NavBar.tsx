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
            ? 'bg-ink/80 backdrop-blur-xl border-b border-line py-2.5'
            : 'bg-transparent border-b border-transparent py-4'
        }`}
      >
        <div className="container flex justify-between items-center h-14 gap-4">
          {/* Editorial Brand Wordmark with Signal Period */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl sm:text-2xl tracking-[0.02em] text-bone uppercase flex items-baseline shrink-0"
          >
            <span className="sm:hidden">S.A.J</span>
            <span className="hidden sm:inline">SANTIAGO A. JIMÉNEZ</span>
            <span className="text-signal ml-0.5">.</span>
          </a>

          <div className="flex items-center gap-6 lg:gap-9">
            <div className="hidden md:flex gap-7 items-center">
              <a
                href="#work"
                onClick={scrollToSection('work')}
                className="link-line label-mono text-bone-dim hover:text-bone transition-colors"
              >
                {t.nav.work}
              </a>
              <a
                href="#experience"
                onClick={scrollToSection('experience')}
                className="link-line label-mono text-bone-dim hover:text-bone transition-colors"
              >
                {t.nav.experience}
              </a>
              <a
                href="#education"
                onClick={scrollToSection('education')}
                className="link-line label-mono text-bone-dim hover:text-bone transition-colors"
              >
                {t.nav.education}
              </a>
              <a
                href="#about"
                onClick={scrollToSection('about')}
                className="link-line label-mono text-bone-dim hover:text-bone transition-colors"
              >
                {t.nav.about}
              </a>
              <a
                href="#contact"
                onClick={scrollToSection('contact')}
                className="link-line label-mono text-bone-dim hover:text-bone transition-colors"
              >
                {t.nav.contact}
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Pill Language Switcher: Active = Bone/Ink (exact editorial treatment) */}
              <div
                className="inline-flex items-center p-0.5 rounded-full border border-line bg-ink/40"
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
                      className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer select-none transition-all ${
                        active
                          ? 'bg-bone text-ink font-semibold'
                          : 'text-bone-dim hover:text-bone'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="md:hidden p-2 rounded-full border border-line-strong bg-ink-soft/70 text-bone hover:border-bone transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-ink/98 backdrop-blur-xl pt-28 px-6 md:hidden">
          <div className="flex flex-col gap-6">
            <a
              href="#work"
              onClick={scrollToSection('work')}
              className="font-display text-3xl uppercase text-bone hover:text-signal border-b border-line pb-3 transition-colors"
            >
              {t.nav.work}
            </a>
            <a
              href="#experience"
              onClick={scrollToSection('experience')}
              className="font-display text-3xl uppercase text-bone hover:text-signal border-b border-line pb-3 transition-colors"
            >
              {t.nav.experience}
            </a>
            <a
              href="#education"
              onClick={scrollToSection('education')}
              className="font-display text-3xl uppercase text-bone hover:text-signal border-b border-line pb-3 transition-colors"
            >
              {t.nav.education}
            </a>
            <a
              href="#about"
              onClick={scrollToSection('about')}
              className="font-display text-3xl uppercase text-bone hover:text-signal border-b border-line pb-3 transition-colors"
            >
              {t.nav.about}
            </a>
            <a
              href="#contact"
              onClick={scrollToSection('contact')}
              className="font-display text-3xl uppercase text-bone hover:text-signal pb-3 transition-colors"
            >
              {t.nav.contact}
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;
