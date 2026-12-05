import { useState, useEffect, useRef } from 'react';
import {
  Search,
  Palette,
  Globe,
  Menu,
  X,
  FileDown,
} from 'lucide-react';
import { type Language, translations } from '../data/translations';

export type ThemeMode = 'liquid' | 'slate' | 'frost';
export type AccentMode = 'cyan' | 'purple' | 'orange' | 'emerald' | 'white';

interface TopNavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenCommand: () => void;
  theme: ThemeMode;
  onChangeTheme: (t: ThemeMode) => void;
  accent: AccentMode;
  onChangeAccent: (a: AccentMode) => void;
  cvUrl: string;
  cvFileName: string;
  onDownloadCv: () => void;
}

export function TopNavbar({
  lang,
  onToggleLang,
  onOpenCommand,
  theme,
  onChangeTheme,
  accent,
  onChangeAccent,
  cvUrl,
  cvFileName,
  onDownloadCv,
}: TopNavbarProps) {
  const t = translations[lang];
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const paletteRef = useRef<HTMLDivElement | null>(null);

  const navItems = [
    { id: 'inicio', label: t.dockTop, keyHint: '0' },
    { id: 'proyectos', label: t.dockProjects, keyHint: '1' },
    { id: 'experiencia', label: t.dockExperience, keyHint: '2' },
    { id: 'stack', label: t.dockStack, keyHint: '3' },
    { id: 'certificaciones', label: t.dockCertifications, keyHint: '4' },
    { id: 'sobre-mi', label: t.dockAbout, keyHint: '5' },
    { id: 'contacto', label: t.dockContact, keyHint: '6' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (y / total) * 100)));
      }

      const orderedIds = ['contacto', 'sobre-mi', 'certificaciones', 'stack', 'experiencia', 'proyectos'];
      let matched = false;
      for (const id of orderedIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            setActiveSection(id);
            matched = true;
            break;
          }
        }
      }
      if (!matched && y < 280) {
        setActiveSection('inicio');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close appearance popover on outside click or Escape
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        setPaletteOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPaletteOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const scrollToId = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Numeric quick jump 0–6 when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const active = document.activeElement;
      if (
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          (active as HTMLElement).isContentEditable)
      ) {
        return;
      }
      const match = navItems.find((item) => item.keyHint === e.key);
      if (match) {
        scrollToId(match.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <header className={`top-glass-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="top-navbar-inner">
        {/* Left: Brand Mark + Search Trigger (Niladri / Vercel style) */}
        <div className="navbar-left-cluster">
          <button
            type="button"
            onClick={() => scrollToId('inicio')}
            className="navbar-brand-btn"
            aria-label="Ir al inicio"
          >
            <span className="brand-monogram">AH</span>
            <span className="brand-name-text">Alejandro</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            className="navbar-search-pill"
            aria-label={t.commands}
          >
            <Search size={13} className="navbar-search-icon" />
            <span className="navbar-search-placeholder">
              {lang === 'en' ? 'Search...' : 'Buscar...'}
            </span>
            <kbd className="navbar-search-kbd">⌘K</kbd>
          </button>
        </div>

        {/* Center-Right: Section Links */}
        <nav className="navbar-links-desktop" aria-label="Navegación principal">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className={`navbar-link-item ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Appearance Popover + Language + Mobile Burger */}
        <div className="navbar-utilities">
          <div className="navbar-palette-wrap" ref={paletteRef}>
            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              className={`navbar-icon-btn ${paletteOpen ? 'active' : ''}`}
              title={t.settingsTitle}
              aria-label={t.settingsTitle}
              aria-expanded={paletteOpen}
            >
              <Palette size={15} />
              <span className={`navbar-accent-pip ${accent}`} />
            </button>

            {paletteOpen && (
              <div className="navbar-appearance-popover" role="dialog" aria-label={t.settingsTitle}>
                <div className="popover-header-row">
                  <span className="popover-title">{t.settingsTitle}</span>
                  <button
                    type="button"
                    onClick={() => setPaletteOpen(false)}
                    className="popover-close-mini"
                    aria-label={t.settingsClose}
                  >
                    <X size={13} />
                  </button>
                </div>

                <div className="popover-section">
                  <span className="popover-label">{t.theme}</span>
                  <div className="popover-segmented">
                    {(['liquid', 'slate', 'frost'] as ThemeMode[]).map((thm) => (
                      <button
                        key={thm}
                        type="button"
                        onClick={() => onChangeTheme(thm)}
                        className={`popover-seg-btn ${theme === thm ? 'active' : ''}`}
                      >
                        {thm === 'liquid'
                          ? lang === 'en'
                            ? 'Black'
                            : 'Negro'
                          : thm === 'slate'
                          ? lang === 'en'
                            ? 'Carbon'
                            : 'Carbón'
                          : lang === 'en'
                          ? 'Light'
                          : 'Claro'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="popover-section">
                  <span className="popover-label">{t.accent}</span>
                  <div className="popover-swatches">
                    {(['white', 'cyan', 'purple', 'orange', 'emerald'] as AccentMode[]).map((acc) => {
                      const label =
                        acc === 'white'
                          ? lang === 'en'
                            ? 'Neutral'
                            : 'Neutro'
                          : acc;
                      return (
                        <button
                          key={acc}
                          type="button"
                          onClick={() => onChangeAccent(acc)}
                          className={`popover-swatch-btn ${accent === acc ? 'active' : ''}`}
                          title={label.toUpperCase()}
                        >
                          <span className={`accent-btn-indicator ${acc}`} />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            className="navbar-lang-btn"
            title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
            aria-label="Cambiar idioma"
          >
            <Globe size={13} />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="navbar-burger-btn"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Hairline Reading Progress Bar */}
      <div className="navbar-progress-track" aria-hidden="true">
        <div className="navbar-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="navbar-mobile-drawer">
          <div className="navbar-mobile-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className={`navbar-mobile-link ${activeSection === item.id ? 'active' : ''}`}
              >
                <span>{item.label}</span>
                <span className="mono-tag">[ 0{item.keyHint} ]</span>
              </button>
            ))}
          </div>
          <div className="navbar-mobile-footer">
            <a
              href={cvUrl}
              download={cvFileName}
              onClick={() => {
                onDownloadCv();
                setMobileMenuOpen(false);
              }}
              className="navbar-mobile-cv-btn"
            >
              <FileDown size={15} />
              <span>{t.downloadCv}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
