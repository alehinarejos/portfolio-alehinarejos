import { useState, useEffect, useMemo, useRef } from 'react';
import {
  Mail,
  Copy,
  Check,
  ExternalLink,
  Share2,
  Terminal,
  Layers,
  Send,
  FileDown,
  FileText,
  Eye,
  Search,
  X,
  Code2,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  User,
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle2,
  Sun,
  Moon,
  Laptop,
  ChevronDown,
  ChevronUp,
  Smartphone,
  Server,
  Cloud,
  Globe,
} from 'lucide-react';
import { portfolioData } from './data/portfolioData';
import { type Language, translations } from './data/translations';
import { TopNavbar, type ThemeMode, type AccentMode } from './components/TopNavbar';
import { LightRaysBackground } from './components/LightRaysBackground';
import {
  SpotlightCard,
  ScrollReveal,
  MagneticWrap,
  TextScrambleRole,
  AnimatedCounter,
} from './components/MotionPrimitives';
import { DeveloperTelemetryCard } from './components/DeveloperTelemetryCard';
import { GitHubActivity } from './components/GitHubActivity';

type CategoryFilter = 'ALL' | 'FRONT_END' | 'FULL_STACK' | 'MÓVIL_IOS';

interface CommandActionItem {
  group: string;
  label: string;
  tag?: string;
  icon: React.ReactNode;
  action: () => void;
}

function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('portfolio-theme-v2');
    if (saved === 'slate') return 'slate';
    if (saved === 'frost') return 'frost';
    return 'liquid';
  });

  const [accent, setAccent] = useState<AccentMode>(() => {
    const saved = localStorage.getItem('portfolio-accent-v2') as AccentMode;
    if (['white', 'cyan', 'purple', 'orange', 'emerald'].includes(saved)) return saved;
    return 'white';
  });

  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio-lang');
    if (saved === 'en' || saved === 'es') return saved;
    return 'es';
  });

  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));

  useEffect(() => {
    localStorage.setItem('portfolio-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang];

  const [expandedChallenge, setExpandedChallenge] = useState<Record<string, boolean>>({});
  const toggleChallenge = (title: string) => {
    setExpandedChallenge((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadedCV, setDownloadedCV] = useState(false);
  const [emailForm, setEmailForm] = useState({ name: '', email: '', message: '', honey: '' });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('ALL');

  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');
  const [activeCommandIdx, setActiveCommandIdx] = useState(0);
  const commandListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.body.classList.remove('theme-liquid', 'theme-slate', 'theme-frost', 'theme-light', 'theme-dark');
    document.body.classList.add(`theme-${theme}`);
    localStorage.setItem('portfolio-theme-v2', theme);
  }, [theme]);

  useEffect(() => {
    document.body.classList.remove(
      'accent-cyan',
      'accent-purple',
      'accent-orange',
      'accent-emerald',
      'accent-white'
    );
    document.body.classList.add(`accent-${accent}`);
    localStorage.setItem('portfolio-accent-v2', accent);
  }, [accent]);

  // Global ⌘K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandMenuOpen((prev) => {
          const next = !prev;
          if (next) {
            setCommandQuery('');
            setActiveCommandIdx(0);
          }
          return next;
        });
      }
      if (e.key === 'Escape') {
        setIsCommandMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(portfolioData.main.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const copyPortfolioLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleDownloadCV = () => {
    setDownloadedCV(true);
    setTimeout(() => setDownloadedCV(false), 2500);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailForm.name || !emailForm.email || !emailForm.message || isSending) return;
    // Anti-spam honeypot check
    if (emailForm.honey) return;

    setIsSending(true);
    const subjectLine =
      lang === 'en'
        ? `Portfolio Contact — ${emailForm.name}`
        : `Contacto desde Portfolio — ${emailForm.name}`;

    try {
      const customEndpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
      const endpoint =
        customEndpoint || `https://formsubmit.co/ajax/${portfolioData.main.email}`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: emailForm.name,
          email: emailForm.email,
          message: emailForm.message,
          _subject: subjectLine,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (!res.ok) {
        throw new Error('Direct endpoint returned non-2xx');
      }

      setSubmitted(true);
      setEmailForm({ name: '', email: '', message: '', honey: '' });
    } catch {
      // Graceful fallback to Gmail Web Compose in new tab if offline or blocked by strict adblocker
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        portfolioData.main.email
      )}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(
        `${emailForm.name} (${emailForm.email}):\n\n${emailForm.message}`
      )}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      setEmailForm({ name: '', email: '', message: '', honey: '' });
    } finally {
      setIsSending(false);
    }
  };

  const scrollToSection = (id: string) => {
    setIsCommandMenuOpen(false);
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

  const filteredProjects = useMemo(() => {
    return portfolioData.projects.filter((project) => {
      if (selectedCategory === 'ALL') return true;
      return project.category === selectedCategory;
    });
  }, [selectedCategory]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((p) => p.featured),
    [filteredProjects]
  );

  const secondaryProjects = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects]
  );

  const categoryCounts = useMemo(
    () => ({
      ALL: portfolioData.projects.length,
      FRONT_END: portfolioData.projects.filter((p) => p.category === 'FRONT_END').length,
      FULL_STACK: portfolioData.projects.filter((p) => p.category === 'FULL_STACK').length,
      MÓVIL_IOS: portfolioData.projects.filter((p) => p.category === 'MÓVIL_IOS').length,
    }),
    []
  );

  // Bilingual Command Palette Items
  const allCommands: CommandActionItem[] = useMemo(() => {
    const navGroup = lang === 'en' ? 'Navigation' : 'Navegación';
    const actGroup = lang === 'en' ? 'Quick Actions' : 'Acciones Rápidas';
    const themeGroup = lang === 'en' ? 'Appearance & Language' : 'Apariencia e Idioma';

    return [
      {
        group: navGroup,
        label: t.projectsTitle,
        icon: <Layers size={14} />,
        action: () => scrollToSection('proyectos'),
        tag: '01',
      },
      {
        group: navGroup,
        label: t.experienceTitle,
        icon: <Briefcase size={14} />,
        action: () => scrollToSection('experiencia'),
        tag: '02',
      },
      {
        group: navGroup,
        label: t.stackTitle,
        icon: <Terminal size={14} />,
        action: () => scrollToSection('stack'),
        tag: '03',
      },
      {
        group: navGroup,
        label: t.certificationsTitle,
        icon: <Award size={14} />,
        action: () => scrollToSection('certificaciones'),
        tag: '04',
      },
      {
        group: navGroup,
        label: t.aboutTitle,
        icon: <User size={14} />,
        action: () => scrollToSection('sobre-mi'),
        tag: '05',
      },
      {
        group: navGroup,
        label: t.contactTitle,
        icon: <Mail size={14} />,
        action: () => scrollToSection('contacto'),
        tag: '06',
      },
      {
        group: actGroup,
        label: `${t.cvDownloadBtn} (${portfolioData.cv.fileSize})`,
        icon: <FileDown size={14} />,
        action: () => {
          const link = document.createElement('a');
          link.href = portfolioData.cv.fileUrl;
          link.download = portfolioData.cv.fileName;
          link.click();
          handleDownloadCV();
          setIsCommandMenuOpen(false);
        },
        tag: 'PDF',
      },
      {
        group: actGroup,
        label: `${t.contactCopyEmail} (${portfolioData.main.email})`,
        icon: <Copy size={14} />,
        action: () => {
          copyEmailToClipboard();
          setIsCommandMenuOpen(false);
        },
        tag: 'COPY',
      },
      {
        group: actGroup,
        label: `WhatsApp (${portfolioData.main.phone})`,
        icon: <MessageCircle size={14} style={{ color: '#25D366' }} />,
        action: () => {
          window.open(
            'https://wa.me/34633344337?text=Hola%20Alejandro,%20he%20visto%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20contactar%20contigo.',
            '_blank'
          );
          setIsCommandMenuOpen(false);
        },
        tag: 'CHAT',
      },
      {
        group: actGroup,
        label: lang === 'en' ? 'Copy portfolio URL' : 'Copiar enlace del portfolio',
        icon: <Share2 size={14} />,
        action: () => {
          copyPortfolioLink();
          setIsCommandMenuOpen(false);
        },
        tag: 'URL',
      },
      {
        group: themeGroup,
        label: lang === 'en' ? 'Switch Language (Español / English)' : 'Cambiar idioma (ES / EN)',
        icon: <Globe size={14} />,
        action: () => {
          toggleLang();
          setIsCommandMenuOpen(false);
        },
        tag: lang.toUpperCase(),
      },
      {
        group: themeGroup,
        label: lang === 'en' ? 'Theme · Pure Black (Default)' : 'Tema · Negro Puro (Por defecto)',
        icon: <Moon size={14} />,
        action: () => {
          setTheme('liquid');
          setIsCommandMenuOpen(false);
        },
        tag: theme === 'liquid' ? 'ON' : '',
      },
      {
        group: themeGroup,
        label: lang === 'en' ? 'Theme · Carbon Slate' : 'Tema · Gris Carbón',
        icon: <Laptop size={14} />,
        action: () => {
          setTheme('slate');
          setIsCommandMenuOpen(false);
        },
        tag: theme === 'slate' ? 'ON' : '',
      },
      {
        group: themeGroup,
        label: lang === 'en' ? 'Theme · Frost Light' : 'Tema · Claro Cristal',
        icon: <Sun size={14} />,
        action: () => {
          setTheme('frost');
          setIsCommandMenuOpen(false);
        },
        tag: theme === 'frost' ? 'ON' : '',
      },
    ];
  }, [lang, t, theme]);

  const filteredFlatCommands = useMemo(() => {
    const q = commandQuery.trim().toLowerCase();
    if (!q) return allCommands;
    return allCommands.filter(
      (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [allCommands, commandQuery]);

  const handleCommandKeyDown = (e: React.KeyboardEvent) => {
    if (filteredFlatCommands.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (activeCommandIdx + 1) % filteredFlatCommands.length;
      setActiveCommandIdx(next);
      commandListRef.current
        ?.querySelector(`[data-cmd-idx="${next}"]`)
        ?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (activeCommandIdx - 1 + filteredFlatCommands.length) % filteredFlatCommands.length;
      setActiveCommandIdx(prev);
      commandListRef.current
        ?.querySelector(`[data-cmd-idx="${prev}"]`)
        ?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filteredFlatCommands[activeCommandIdx]?.action();
    }
  };

  const groupedCommands = useMemo(() => {
    const map = new Map<string, { item: CommandActionItem; flatIdx: number }[]>();
    filteredFlatCommands.forEach((item, idx) => {
      const list = map.get(item.group) || [];
      list.push({ item, flatIdx: idx });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filteredFlatCommands]);

  const stackGroups = [
    {
      title: t.stackFrontend,
      icon: <Code2 size={16} />,
      skills: [
        { name: 'React 19', core: true },
        { name: 'TypeScript', core: true },
        { name: 'Next.js', core: true },
        { name: 'JavaScript (ES6+)', core: true },
        { name: 'Tailwind CSS', core: true },
        { name: 'HTML5 / Modern CSS', core: true },
        { name: 'AngularJS', core: false },
        { name: 'Mithril.js', core: false },
      ],
    },
    {
      title: t.stackBackend,
      icon: <Server size={16} />,
      skills: [
        { name: 'Node.js', core: true },
        { name: 'PHP / Laravel', core: true },
        { name: 'REST APIs & MVC', core: true },
        { name: 'PostgreSQL / MySQL', core: true },
        { name: 'MongoDB', core: true },
        { name: 'Java', core: false },
        { name: 'WebSockets / SignalR', core: false },
      ],
    },
    {
      title: t.stackTools,
      icon: <Cloud size={16} />,
      skills: [
        { name: 'Swift & SwiftUI (iOS)', core: true },
        { name: 'AWS Cloud', core: true },
        { name: 'Git & GitHub', core: true },
        { name: 'Docker', core: true },
        { name: 'Vite & Vercel', core: true },
        { name: 'WordPress / Drupal', core: false },
      ],
    },
  ];

  return (
    <div className="portfolio-liquid-root">
      {/* 🔮 WEBGL VOLUMETRIC LIGHT RAYS ENGINE (Niladri-inspired shader) */}
      <LightRaysBackground theme={theme} accent={accent} />

      {/* 🧭 UNIFIED STICKY GLASS TOP NAVBAR */}
      <TopNavbar
        lang={lang}
        onToggleLang={toggleLang}
        onOpenCommand={() => {
          setCommandQuery('');
          setActiveCommandIdx(0);
          setIsCommandMenuOpen(true);
        }}
        theme={theme}
        onChangeTheme={setTheme}
        accent={accent}
        onChangeAccent={setAccent}
        cvUrl={portfolioData.cv.fileUrl}
        cvFileName={portfolioData.cv.fileName}
        onDownloadCv={handleDownloadCV}
      />

      <main className="app-container">
        {/* ================================================================
            00. HERO SECTION (Niladri-inspired Clean Centered Architecture)
            ================================================================ */}
        <section id="inicio" className="hero-section">
          <div className="hero-center-stack">
            {/* Animated Conic Border Status Pill */}
            <div className="hero-status-pill hero-stagger-1">
              <span className="status-live-dot" />
              <span>{t.statusBadge}</span>
            </div>

            {/* Display Name + Gradient Engineering Headline */}
            <h1 className="hero-display-name hero-stagger-2">
              {portfolioData.main.name}
            </h1>

            <p className="hero-gradient-headline hero-stagger-3">
              {lang === 'en' ? portfolioData.homepage.headlineEn : portfolioData.homepage.headline}
            </p>

            {/* Technical Cipher Role Badge */}
            <div className="hero-role-cipher-row hero-stagger-3">
              <span className="cipher-bracket">[</span>
              <TextScrambleRole
                key={lang}
                phrases={
                  lang === 'en'
                    ? portfolioData.homepage.scrambleRolesEn
                    : portfolioData.homepage.scrambleRoles
                }
              />
              <span className="cipher-bracket">]</span>
            </div>

            {/* Concise 2-Line Pitch */}
            <p className="hero-bio-pitch hero-stagger-4">
              {lang === 'en'
                ? portfolioData.homepage.descriptionEn
                : portfolioData.homepage.description}
            </p>

            {/* Dual Magnetic Pill CTAs */}
            <div className="hero-cta-row hero-stagger-5">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => scrollToSection('proyectos')}
                  className="hero-btn-primary"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight size={15} />
                </button>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={portfolioData.cv.fileUrl}
                  download={portfolioData.cv.fileName}
                  onClick={handleDownloadCV}
                  className="hero-btn-secondary"
                >
                  <FileDown size={15} />
                  <span>{t.heroSecondaryCta}</span>
                </a>
              </MagneticWrap>
            </div>

            {/* Niladri-Signature Inline CLI Email Copy Pill */}
            <button
              type="button"
              onClick={copyEmailToClipboard}
              className="hero-cli-email-btn hero-stagger-5"
              title={t.emailCopyHint}
            >
              <span className="cli-triangle">▲</span>
              <span className="cli-tilde">~</span>
              <span className="cli-email-address">{portfolioData.main.email}</span>
              <span className="cli-copy-icon">
                {copied ? (
                  <Check size={13} style={{ color: '#34d399' }} />
                ) : (
                  <Copy size={13} />
                )}
              </span>
            </button>
          </div>

          {/* 4-Column Animated Impact Metrics Row */}
          <div className="stats-impact-grid hero-stagger-6">
            {[
              {
                prefix: '+',
                target: 1,
                suffix: lang === 'en' ? ' yr' : ' año',
                label: t.stat1Label,
                detail: t.stat1Detail,
              },
              {
                prefix: '',
                target: 8,
                suffix: '+',
                label: t.stat2Label,
                detail: t.stat2Detail,
              },
              {
                prefix: '',
                target: 5,
                suffix: '',
                label: t.stat3Label,
                detail: t.stat3Detail,
              },
              {
                prefix: '',
                target: 2,
                suffix: '',
                label: t.stat4Label,
                detail: t.stat4Detail,
              },
            ].map((stat, idx) => (
              <SpotlightCard key={idx} className="stat-impact-card">
                <div className="stat-card-top">
                  <span className="stat-card-badge">[ 0{idx + 1} ]</span>
                  <span className="stat-card-dot" />
                </div>
                <div className="stat-impact-value">
                  <AnimatedCounter
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="stat-impact-label">{stat.label}</div>
                <div className="stat-impact-detail">{stat.detail}</div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ================================================================
            01. SELECTED PROJECTS (Case Studies + iPhone Mockup + Grid)
            ================================================================ */}
        <section id="proyectos" className="portfolio-section">
          <ScrollReveal>
            <div className="section-header-editorial">
              <div>
                <span className="section-index">{t.projectsIndex}</span>
                <h2 className="section-title-editorial">{t.projectsTitle}</h2>
                <span className="section-subtitle-editorial">{t.projectsSubtitle}</span>
              </div>

              {/* Clean Segmented Stack Filter */}
              <div className="filter-pills-row" role="tablist" aria-label={t.filterByStack}>
                {[
                  { id: 'ALL' as CategoryFilter, label: t.filterAll, count: categoryCounts.ALL },
                  {
                    id: 'FRONT_END' as CategoryFilter,
                    label: t.filterFrontend,
                    count: categoryCounts.FRONT_END,
                  },
                  {
                    id: 'FULL_STACK' as CategoryFilter,
                    label: t.filterFullstack,
                    count: categoryCounts.FULL_STACK,
                  },
                  {
                    id: 'MÓVIL_IOS' as CategoryFilter,
                    label: t.filterMobile,
                    count: categoryCounts.MÓVIL_IOS,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`filter-pill-btn ${selectedCategory === tab.id ? 'active' : ''}`}
                  >
                    <span>{tab.label}</span>
                    <span className="filter-pill-count">{tab.count}</span>
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Featured Case Studies */}
          <div className="featured-projects-stack">
            {featuredProjects.map((project, idx) => {
              const projectDesc =
                lang === 'en' && project.descriptionEn
                  ? project.descriptionEn
                  : project.description;
              const currentRole =
                lang === 'en' && project.roleEn ? project.roleEn : project.role || 'Full-Stack';
              const hasChallenge = Boolean(project.challenge || project.challengeEn);
              const isExpanded = Boolean(expandedChallenge[project.title]);
              const isIphone = project.mockupType === 'iphone';

              return (
                <ScrollReveal key={project.title} delay={idx * 60}>
                  <SpotlightCard
                    as="article"
                    className={`project-sheet ${idx % 2 === 1 ? 'is-reversed' : ''}`}
                  >
                    {/* Visual Mockup Column */}
                    <div
                      className={`project-render-container ${
                        isIphone ? 'is-iphone-stage' : ''
                      }`}
                    >
                      <div className="blueprint-overlay" />
                      <div className="blueprint-cropmark crop-tl" />
                      <div className="blueprint-cropmark crop-tr" />
                      <div className="blueprint-cropmark crop-bl" />
                      <div className="blueprint-cropmark crop-br" />

                      {isIphone && project.previewImage ? (
                        /* Dedicated Native iPhone 16 Pro Hardware Frame */
                        <div className="iphone-device-mockup">
                          <div className="iphone-bezel">
                            <div className="iphone-dynamic-island" />
                            <img
                              src={project.previewImage}
                              alt={project.title}
                              className="iphone-screen-img"
                              loading="lazy"
                            />
                          </div>
                          <div className="iphone-stage-caption">
                            <Smartphone size={11} />
                            <span>iOS Native · SwiftUI</span>
                          </div>
                        </div>
                      ) : project.previewImage ? (
                        /* Sleek Desktop Browser Mockup */
                        <div className="project-preview-frame">
                          <div className="project-preview-browser-bar">
                            <div className="traffic-lights">
                              <span className="traffic-dot red" />
                              <span className="traffic-dot yellow" />
                              <span className="traffic-dot green" />
                            </div>
                            <span className="browser-url-text">
                              {project.demoUrl
                                ? project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                                : `github.com/alehinarejos/${project.link.split('/').pop()}`}
                            </span>
                            <span className="browser-cat-badge">
                              {project.tech?.[0] || 'WEB'}
                            </span>
                          </div>
                          <div className="project-preview-img-wrap">
                            <img
                              src={project.previewImage}
                              alt={project.title}
                              className="project-preview-img"
                              loading="lazy"
                            />
                            <div className="project-preview-glaze" />
                          </div>
                        </div>
                      ) : null}
                    </div>

                    {/* Engineering Details Column */}
                    <div className="project-spec-container">
                      <div className="project-spec-meta">
                        <div className="project-top-badges">
                          <span className="mono-tag">[ {t.featuredBadge} 0{idx + 1} ]</span>
                          <span className="project-role-pill">{currentRole}</span>
                        </div>

                        <h3 className="project-spec-title">{project.title}</h3>
                        <p className="project-spec-description">{projectDesc}</p>

                        <div className="project-tech-pills">
                          {project.tech?.map((techItem) => (
                            <span key={techItem} className="tag-tech">
                              {techItem}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        {/* Action Buttons */}
                        <div className="project-actions-row">
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="technical-link-btn"
                            >
                              <span>{t.liveDemo}</span>
                              <ArrowUpRight size={14} />
                            </a>
                          )}
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`technical-demo-btn ${
                              !project.demoUrl ? 'is-primary-fallback' : ''
                            }`}
                          >
                            <Code2 size={14} />
                            <span>{t.sourceCode}</span>
                            <ExternalLink size={12} />
                          </a>
                        </div>

                        {/* Expandable Engineering Architecture Drawer */}
                        {hasChallenge && (
                          <div className="challenge-wrap">
                            <button
                              type="button"
                              onClick={() => toggleChallenge(project.title)}
                              className={`project-challenge-btn ${isExpanded ? 'expanded' : ''}`}
                            >
                              <Sparkles size={12} />
                              <span>{isExpanded ? t.hideChallenge : t.viewChallenge}</span>
                              {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>

                            {isExpanded && (
                              <div className="project-challenge-drawer">
                                <div className="challenge-block">
                                  <span className="challenge-header-title">
                                    {t.challengeTitle}
                                  </span>
                                  <p className="challenge-body-text">
                                    {lang === 'en' && project.challengeEn
                                      ? project.challengeEn
                                      : project.challenge}
                                  </p>
                                </div>
                                <div className="challenge-block">
                                  <span className="challenge-header-title">
                                    {t.solutionTitle}
                                  </span>
                                  <p className="challenge-body-text">
                                    {lang === 'en' && project.solutionEn
                                      ? project.solutionEn
                                      : project.solution}
                                  </p>
                                </div>
                                {((lang === 'en' && project.architecturePointsEn) ||
                                  project.architecturePoints) && (
                                  <div className="challenge-block">
                                    <span className="challenge-header-title">
                                      {t.keyTechTitle}
                                    </span>
                                    <ul className="architecture-points-list">
                                      {(lang === 'en' && project.architecturePointsEn
                                        ? project.architecturePointsEn
                                        : project.architecturePoints
                                      )?.map((pt, pIdx) => (
                                        <li key={pIdx}>{pt}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Secondary Compact Projects Grid (Niladri-inspired cards) */}
          {secondaryProjects.length > 0 && (
            <ScrollReveal delay={100}>
              <div className="secondary-projects-block">
                <h3 className="secondary-projects-heading">{t.moreProjectsTitle}</h3>
                <div className="secondary-projects-grid">
                  {secondaryProjects.map((project) => {
                    const desc =
                      lang === 'en' && project.descriptionEn
                        ? project.descriptionEn
                        : project.description;
                    return (
                      <SpotlightCard key={project.title} className="compact-project-card">
                        {project.previewImage && (
                          <div className="compact-project-thumb">
                            <img
                              src={project.previewImage}
                              alt={project.title}
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div className="compact-project-body">
                          <h4 className="compact-project-title">{project.title}</h4>
                          <p className="compact-project-desc">{desc}</p>
                          <div className="project-tech-pills">
                            {project.tech?.map((item) => (
                              <span key={item} className="tag-tech">
                                {item}
                              </span>
                            ))}
                          </div>
                          <div className="compact-project-links">
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="compact-link"
                            >
                              <Code2 size={13} />
                              <span>{t.sourceCode}</span>
                            </a>
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="compact-link accent"
                              >
                                <span>{t.liveDemo}</span>
                                <ArrowUpRight size={13} />
                              </a>
                            )}
                          </div>
                        </div>
                      </SpotlightCard>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Integrated Non-Redundant Live GitHub Telemetry Strip */}
          <ScrollReveal delay={120}>
            <div style={{ marginTop: '28px' }}>
              <GitHubActivity username="alehinarejos" lang={lang} />
            </div>
          </ScrollReveal>
        </section>

        {/* ================================================================
            02. EXPERIENCE, EDUCATION & COMPACT CV BANNER
            ================================================================ */}
        <section id="experiencia" className="portfolio-section">
          <ScrollReveal>
            <div className="section-header-editorial">
              <div>
                <span className="section-index">
                  {lang === 'en' ? '[ 02 / EXPERIENCE & EDUCATION ]' : '[ 02 / TRAYECTORIA ]'}
                </span>
                <h2 className="section-title-editorial">{t.experienceTitle}</h2>
                <span className="section-subtitle-editorial">{t.experienceSubtitle}</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="editorial-double-column">
            {/* Work Experience */}
            <ScrollReveal>
              <div className="column-editorial">
                <div className="subcolumn-heading">
                  <Briefcase size={15} style={{ color: 'var(--accent-color)' }} />
                  <span>{t.experienceTitle}</span>
                </div>
                {portfolioData.experience.map((exp, idx) => {
                  const metrics =
                    lang === 'en' && exp.highlightsMetricsEn
                      ? exp.highlightsMetricsEn
                      : exp.highlightsMetrics;
                  return (
                    <SpotlightCard key={idx} className="experience-feature-card">
                      <div className="exp-header-top">
                        <span className="timeline-date-mono">{exp.date}</span>
                        <span className="exp-verified-badge">PRODUCTION</span>
                      </div>
                      <h3 className="exp-role-title">
                        {lang === 'en' && exp.titleEn ? exp.titleEn : exp.title}
                      </h3>
                      <span className="timeline-subtitle-editorial">
                        {lang === 'en' && exp.companyEn ? exp.companyEn : exp.company}
                      </span>

                      {metrics && (
                        <div className="exp-metrics-pills">
                          {metrics.map((m) => (
                            <span key={m} className="exp-metric-pill">
                              {m}
                            </span>
                          ))}
                        </div>
                      )}

                      <p className="timeline-desc-editorial">
                        {lang === 'en' && exp.descriptionEn ? exp.descriptionEn : exp.description}
                      </p>
                    </SpotlightCard>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Academic Education */}
            <ScrollReveal delay={80}>
              <div id="educacion" className="column-editorial">
                <div className="subcolumn-heading">
                  <GraduationCap size={15} style={{ color: 'var(--accent-color)' }} />
                  <span>{t.educationTitle}</span>
                </div>
                <div className="technical-timeline">
                  {portfolioData.education.map((edu, idx) => (
                    <SpotlightCard key={idx} className="timeline-editorial-item">
                      <div className="timeline-date-mono">{edu.date}</div>
                      <div className="timeline-detail-wrap">
                        <h4 className="timeline-title-editorial">
                          {lang === 'en' && edu.titleEn ? edu.titleEn : edu.title}
                        </h4>
                        <span className="timeline-subtitle-editorial">{edu.subtitle}</span>
                        <p className="timeline-desc-editorial">
                          {lang === 'en' && edu.descriptionEn
                            ? edu.descriptionEn
                            : edu.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Streamlined High-Conversion CV Download Banner */}
          <ScrollReveal delay={120}>
            <SpotlightCard className="cv-compact-banner">
              <div className="cv-banner-left">
                <div className="cv-banner-icon">
                  <FileText size={20} />
                </div>
                <div>
                  <div className="cv-banner-tags">
                    <span className="mono-tag">[ {t.cvOfficialPdf} ]</span>
                    {(lang === 'en' ? portfolioData.cv.badgesEn : portfolioData.cv.badges).map(
                      (b) => (
                        <span key={b} className="cv-mini-pill">
                          {b}
                        </span>
                      )
                    )}
                  </div>
                  <h3 className="cv-banner-title">
                    {lang === 'en' ? portfolioData.cv.roleEn : portfolioData.cv.role}
                  </h3>
                  <p className="cv-banner-desc">
                    {lang === 'en' ? portfolioData.cv.summaryEn : portfolioData.cv.summary}
                  </p>
                </div>
              </div>

              <div className="cv-banner-actions">
                <a
                  href={portfolioData.cv.fileUrl}
                  download={portfolioData.cv.fileName}
                  onClick={handleDownloadCV}
                  className="cv-download-primary-btn"
                >
                  <FileDown size={15} />
                  <span>{t.cvDownloadBtn}</span>
                </a>
                <a
                  href={portfolioData.cv.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-view-secondary-btn"
                >
                  <Eye size={15} />
                  <span>{t.cvViewBtn}</span>
                </a>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </section>

        {/* ================================================================
            03. TECH STACK BENTO GRID (Niladri-inspired 3-Column Cards)
            ================================================================ */}
        <section id="stack" className="portfolio-section">
          <ScrollReveal>
            <div className="section-header-editorial">
              <div>
                <span className="section-index">[ 03 / TECH STACK ]</span>
                <h2 className="section-title-editorial">{t.stackTitle}</h2>
                <span className="section-subtitle-editorial">{t.stackSubtitle}</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="stack-bento-grid">
            {stackGroups.map((group, gIdx) => (
              <ScrollReveal key={group.title} delay={gIdx * 70}>
                <SpotlightCard className="stack-bento-card">
                  <div className="stack-bento-header">
                    <span className="stack-bento-icon">{group.icon}</span>
                    <h3 className="stack-bento-title">{group.title}</h3>
                  </div>
                  <div className="stack-tiles-grid">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`stack-skill-tile ${skill.core ? 'is-core' : 'is-eco'}`}
                      >
                        <span className="skill-tile-dot" />
                        <span className="skill-tile-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ================================================================
            04. OFFICIAL CERTIFICATIONS
            ================================================================ */}
        <section id="certificaciones" className="portfolio-section">
          <ScrollReveal>
            <div className="section-header-editorial">
              <div>
                <span className="section-index">{t.certificationsIndex}</span>
                <h2 className="section-title-editorial">{t.certificationsTitle}</h2>
                <span className="section-subtitle-editorial">{t.certificationsSubtitle}</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="certifications-grid">
            {portfolioData.certifications.map((cert, idx) => (
              <ScrollReveal key={cert.title} delay={idx * 55}>
                <SpotlightCard className="certification-card">
                  <div className="cert-card-header">
                    <span className="cert-vendor-tag">[ {cert.badge} ]</span>
                    <span className="cert-type-pill">
                      <CheckCircle2 size={12} style={{ color: 'var(--accent-color)' }} />
                      {lang === 'en' && cert.dateEn ? cert.dateEn : cert.date}
                    </span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <div className="cert-issuer-meta">
                    <span className="cert-issuer-name">{cert.issuer}</span>
                    <span className="cert-category-badge">
                      {lang === 'en' && cert.categoryEn ? cert.categoryEn : cert.category}
                    </span>
                  </div>
                  <p className="cert-description">
                    {lang === 'en' && cert.descriptionEn ? cert.descriptionEn : cert.description}
                  </p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ================================================================
            05. ABOUT ME (Niladri-inspired 2-Column Split + Live Telemetry)
            ================================================================ */}
        <section id="sobre-mi" className="portfolio-section">
          <ScrollReveal>
            <div className="section-header-editorial">
              <div>
                <span className="section-index">
                  {lang === 'en' ? '[ 05 / ABOUT ME ]' : '[ 05 / SOBRE MÍ ]'}
                </span>
                <h2 className="section-title-editorial">{t.aboutTitle}</h2>
                <span className="section-subtitle-editorial">{t.aboutSubtitle}</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="about-split-grid">
            <ScrollReveal>
              <DeveloperTelemetryCard lang={lang} />
            </ScrollReveal>

            <ScrollReveal delay={90}>
              <SpotlightCard className="about-narrative-card">
                <h3 className="about-lead-heading">
                  {lang === 'en' ? portfolioData.about.titleEn : portfolioData.about.title}
                </h3>

                <div className="about-paragraphs-flow">
                  {(lang === 'en'
                    ? portfolioData.about.paragraphsEn
                    : portfolioData.about.paragraphs
                  ).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="about-quick-facts">
                  <h4 className="quick-facts-heading">{t.quickFactsTitle}</h4>
                  <ul className="quick-facts-list">
                    {(lang === 'en'
                      ? portfolioData.about.quickFactsEn
                      : portfolioData.about.quickFacts
                    ).map((fact, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={14} style={{ color: 'var(--accent-color)' }} />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================
            06. UNIFIED CONTACT & SOCIAL CHANNELS
            ================================================================ */}
        <section id="contacto" className="portfolio-section">
          <ScrollReveal>
            <div className="section-header-editorial">
              <div>
                <span className="section-index">{t.contactIndex}</span>
                <h2 className="section-title-editorial">{t.contactTitle}</h2>
                <span className="section-subtitle-editorial">{t.contactSubtitle}</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="contact-unified-grid">
            {/* Left: Direct 1-Click AJAX Form */}
            <ScrollReveal>
              <SpotlightCard className="technical-contact-form-wrap">
                {submitted ? (
                  <div className="contact-success-state">
                    <div className="contact-success-icon">
                      <CheckCircle2 size={26} />
                    </div>
                    <h3 className="contact-success-title">{t.contactSuccessTitle}</h3>
                    <p className="contact-success-desc">{t.contactSuccessDesc}</p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="hero-btn-secondary"
                    >
                      <span>{t.contactSendAnotherBtn}</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="technical-contact-form">
                    {/* Hidden anti-spam honeypot */}
                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ display: 'none' }}
                      value={emailForm.honey}
                      onChange={(e) => setEmailForm({ ...emailForm, honey: e.target.value })}
                    />
                    <div className="contact-form-grid">
                      <div className="form-group-technical">
                        <label className="form-label-technical">
                          {lang === 'en' ? 'Name / Company' : 'Nombre o Empresa'}
                        </label>
                        <input
                          type="text"
                          className="form-input-technical"
                          placeholder={t.contactNamePlaceholder}
                          required
                          disabled={isSending}
                          value={emailForm.name}
                          onChange={(e) => setEmailForm({ ...emailForm, name: e.target.value })}
                        />
                      </div>
                      <div className="form-group-technical">
                        <label className="form-label-technical">
                          {lang === 'en' ? 'Email Address' : 'Correo Electrónico'}
                        </label>
                        <input
                          type="email"
                          className="form-input-technical"
                          placeholder={t.contactEmailPlaceholder}
                          required
                          disabled={isSending}
                          value={emailForm.email}
                          onChange={(e) => setEmailForm({ ...emailForm, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-group-technical">
                      <label className="form-label-technical">
                        {lang === 'en' ? 'Message' : 'Mensaje o Propuesta'}
                      </label>
                      <textarea
                        className="form-input-technical form-textarea-technical"
                        placeholder={t.contactMessagePlaceholder}
                        required
                        disabled={isSending}
                        rows={4}
                        value={emailForm.message}
                        onChange={(e) => setEmailForm({ ...emailForm, message: e.target.value })}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSending}
                      className="form-submit-technical-btn"
                    >
                      <Send size={13} />
                      <span>{isSending ? t.contactSendingBtn : t.contactSendBtn}</span>
                    </button>
                  </form>
                )}
              </SpotlightCard>
            </ScrollReveal>

            {/* Right: Direct Channels & Social Profiles */}
            <ScrollReveal delay={90}>
              <div className="contact-channels-stack">
                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="channel-action-card"
                >
                  <div className="mail-bar-details">
                    <div className="mail-bar-icon-wrap">
                      <Mail size={16} />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <p className="contact-bar-sub">{t.contactDirectEmail}</p>
                      <p className="contact-bar-main">{portfolioData.main.email}</p>
                    </div>
                  </div>
                  <span className="channel-right-icon">
                    {copied ? (
                      <Check size={16} style={{ color: '#34d399' }} />
                    ) : (
                      <Copy size={15} />
                    )}
                  </span>
                </button>

                <a
                  href="https://wa.me/34633344337?text=Hola%20Alejandro,%20he%20visto%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20contactar%20contigo."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dashboard-whatsapp-bar"
                >
                  <div className="mail-bar-details">
                    <div className="whatsapp-bar-icon-wrap">
                      <MessageCircle size={16} />
                    </div>
                    <div>
                      <p className="contact-bar-sub">WhatsApp Direct</p>
                      <p className="contact-bar-main">{portfolioData.main.phone}</p>
                    </div>
                  </div>
                  <div className="contact-online-badge">
                    <span className="online-dot" />
                    <span>24×7</span>
                    <ArrowUpRight size={13} />
                  </div>
                </a>

                <div className="social-mini-cards-row">
                  <a
                    href={portfolioData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-mini-card"
                  >
                    <div>
                      <span className="mono-tag">LINKEDIN</span>
                      <p className="social-mini-handle">Alejandro Hinarejos</p>
                    </div>
                    <ArrowUpRight size={15} />
                  </a>

                  <a
                    href={portfolioData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-mini-card"
                  >
                    <div>
                      <span className="mono-tag">GITHUB</span>
                      <p className="social-mini-handle">@alehinarejos</p>
                    </div>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================
            FOOTER
            ================================================================ */}
        <footer className="editorial-footer">
          <div className="footer-left-brand">
            <span className="brand-monogram small">AH</span>
            <p>© {new Date().getFullYear()} {t.footerRights}</p>
          </div>
          <div className="footer-right-meta">
            <button
              type="button"
              onClick={copyPortfolioLink}
              className="footer-command-hint"
            >
              [ {copiedLink ? t.copied : t.share} ]
            </button>
            <button
              type="button"
              onClick={() => setIsCommandMenuOpen(true)}
              className="footer-command-hint"
            >
              [ ⌘K ]
            </button>
            <span>{t.footerStackNotice}</span>
          </div>
        </footer>

        {/* HUD Toast Alerts */}
        <div className={`toast ${copied ? 'show' : ''}`}>
          <Check size={14} />
          <span>{t.contactCopied}</span>
        </div>
        <div className={`toast ${copiedLink ? 'show' : ''}`}>
          <Check size={14} />
          <span>{lang === 'en' ? 'Portfolio URL copied' : 'Enlace copiado al portapapeles'}</span>
        </div>
        <div className={`toast ${submitted ? 'show' : ''}`}>
          <Check size={14} />
          <span>{t.contactSuccessTitle}</span>
        </div>
        <div className={`toast ${downloadedCV ? 'show' : ''}`}>
          <Check size={14} />
          <span>{lang === 'en' ? 'Downloading CV PDF...' : 'Iniciando descarga del CV...'}</span>
        </div>
      </main>

      {/* 🚀 KEYBOARD-NAVIGABLE COMMAND PALETTE MODAL (⌘K / CTRL+K) */}
      {isCommandMenuOpen && (
        <div
          className="command-palette-backdrop"
          onClick={() => setIsCommandMenuOpen(false)}
        >
          <div
            className="command-palette-modal"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleCommandKeyDown}
            role="dialog"
            aria-modal="true"
            aria-label={t.commands}
          >
            <div className="command-input-wrap">
              <Search size={16} className="command-search-icon" />
              <input
                type="text"
                autoFocus
                placeholder={
                  lang === 'en'
                    ? 'Search sections, actions, or themes...'
                    : 'Busca secciones, acciones o temas...'
                }
                className="command-search-input"
                value={commandQuery}
                onChange={(e) => {
                  setCommandQuery(e.target.value);
                  setActiveCommandIdx(0);
                }}
              />
              <button
                type="button"
                onClick={() => setIsCommandMenuOpen(false)}
                className="command-close-btn"
              >
                <span className="command-kbd-esc">ESC</span>
                <X size={14} />
              </button>
            </div>

            <div className="command-results-list" ref={commandListRef}>
              {groupedCommands.length === 0 ? (
                <div className="command-empty-state">
                  <span>
                    {lang === 'en'
                      ? `No results for "${commandQuery}"`
                      : `Sin resultados para "${commandQuery}"`}
                  </span>
                </div>
              ) : (
                groupedCommands.map(([groupName, entries]) => (
                  <div key={groupName} className="command-group-block">
                    <div className="command-group-title">{groupName}</div>
                    <div className="command-group-items">
                      {entries.map(({ item, flatIdx }) => (
                        <button
                          key={item.label}
                          type="button"
                          data-cmd-idx={flatIdx}
                          onMouseEnter={() => setActiveCommandIdx(flatIdx)}
                          onClick={item.action}
                          className={`command-item-btn ${
                            activeCommandIdx === flatIdx ? 'is-selected' : ''
                          }`}
                        >
                          <div className="command-item-left">
                            <span className="command-item-icon">{item.icon}</span>
                            <span className="command-item-label">{item.label}</span>
                          </div>
                          {item.tag && <span className="command-item-tag">{item.tag}</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="command-palette-footer">
              <span className="command-footer-tip">
                <span className="command-kbd">↑↓</span>{' '}
                {lang === 'en' ? 'navigate' : 'navegar'}
              </span>
              <span className="command-footer-tip">
                <span className="command-kbd">↵</span>{' '}
                {lang === 'en' ? 'execute' : 'ejecutar'}
              </span>
              <span className="command-footer-tip">
                <span className="command-kbd">ESC</span>{' '}
                {lang === 'en' ? 'close' : 'cerrar'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
