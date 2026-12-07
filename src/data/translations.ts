export type Language = 'es' | 'en';

export interface Translations {
  statusBadge: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  emailCopyHint: string;
  theme: string;
  accent: string;
  language: string;
  commands: string;
  share: string;
  copied: string;
  downloadCv: string;
  settingsTitle: string;
  settingsClose: string;

  // Stats
  stat1Label: string;
  stat1Detail: string;
  stat2Label: string;
  stat2Detail: string;
  stat3Label: string;
  stat3Detail: string;
  stat4Label: string;
  stat4Detail: string;

  // Projects
  projectsTitle: string;
  projectsSubtitle: string;
  projectsIndex: string;
  featuredBadge: string;
  moreProjectsTitle: string;
  filterByStack: string;
  filterAll: string;
  filterFrontend: string;
  filterMobile: string;
  filterFullstack: string;
  liveDemo: string;
  sourceCode: string;
  viewChallenge: string;
  hideChallenge: string;
  challengeTitle: string;
  solutionTitle: string;
  keyTechTitle: string;

  // GitHub Strip
  githubTitle: string;
  githubSubtitle: string;
  githubPublicRepos: string;
  githubStars: string;

  // About & Experience
  aboutTitle: string;
  aboutSubtitle: string;
  quickFactsTitle: string;
  experienceTitle: string;
  experienceSubtitle: string;
  educationTitle: string;
  certificationsTitle: string;
  certificationsSubtitle: string;
  certificationsIndex: string;
  dockCertifications: string;

  // CV Banner
  cvOfficialPdf: string;
  cvDownloadBtn: string;
  cvViewBtn: string;

  // Tech Stack
  stackTitle: string;
  stackSubtitle: string;
  stackFrontend: string;
  stackBackend: string;
  stackTools: string;
  stackCoreTag: string;
  stackEcosystemTag: string;

  // Contact & Socials
  contactTitle: string;
  contactSubtitle: string;
  contactIndex: string;
  contactDirectEmail: string;
  contactCopyEmail: string;
  contactCopied: string;
  contactFormTitle: string;
  contactNamePlaceholder: string;
  contactEmailPlaceholder: string;
  contactMessagePlaceholder: string;
  contactSendBtn: string;
  contactSendingBtn: string;
  contactSuccessTitle: string;
  contactSuccessDesc: string;
  contactSendAnotherBtn: string;
  socialsTitle: string;

  // Navigation
  dockTop: string;
  dockProjects: string;
  dockAbout: string;
  dockExperience: string;
  dockStack: string;
  dockContact: string;

  // Footer
  footerRights: string;
  footerStackNotice: string;
}

export const translations: Record<Language, Translations> = {
  es: {
    statusBadge: 'Disponible para incorporación inmediata · Valencia / Remoto',
    heroPrimaryCta: 'Explorar Proyectos',
    heroSecondaryCta: 'Descargar CV',
    emailCopyHint: 'Clic para copiar correo',
    theme: 'TEMA',
    accent: 'ACENTO',
    language: 'IDIOMA',
    commands: 'Buscar comandos (⌘K)',
    share: 'Compartir',
    copied: 'Copiado',
    downloadCv: 'Descargar CV',
    settingsTitle: 'Apariencia & Luz',
    settingsClose: 'Cerrar',

    stat1Label: 'Exp. en Empresa',
    stat1Detail: 'Digital Value S.L. · Valencia',
    stat2Label: 'Proyectos & Repos',
    stat2Detail: 'Web Apps, Mapas & iOS Nativo',
    stat3Label: 'Certificaciones',
    stat3Detail: 'AWS Cloud, Microsoft & IA',
    stat4Label: 'Grados Oficiales',
    stat4Detail: 'Doble CFGS: DAM + DAW',

    projectsTitle: 'Proyectos Seleccionados',
    projectsSubtitle:
      'Casos de estudio en producción, arquitectura de interfaces de alta frecuencia y desarrollo nativo iOS',
    projectsIndex: '[ 01 / PROYECTOS ]',
    featuredBadge: 'CASO DE ESTUDIO',
    moreProjectsTitle: 'Otros Proyectos y Utilidades',
    filterByStack: 'FILTRAR:',
    filterAll: 'Todos',
    filterFrontend: 'Frontend',
    filterMobile: 'iOS Nativo',
    filterFullstack: 'Full-Stack',
    liveDemo: 'Demo en Vivo',
    sourceCode: 'Código',
    viewChallenge: 'Ver Arquitectura y Reto Técnico',
    hideChallenge: 'Ocultar Detalles de Ingeniería',
    challengeTitle: 'Reto de Ingeniería',
    solutionTitle: 'Solución Arquitectónica',
    keyTechTitle: 'Decisiones Clave',

    githubTitle: 'Actividad Open Source en GitHub',
    githubSubtitle: 'Repositorios públicos, distribución de lenguajes y despliegues continuos en Vercel',
    githubPublicRepos: 'Repos Públicos',
    githubStars: 'Stars',

    aboutTitle: 'Sobre Mí',
    aboutSubtitle: 'Perfil de ingeniería, trayectoria y filosofía de desarrollo',
    quickFactsTitle: 'Datos Clave',
    experienceTitle: 'Experiencia Profesional',
    experienceSubtitle: 'Impacto medible en entornos reales de producción y formación oficial',
    educationTitle: 'Formación Académica',
    certificationsTitle: 'Certificaciones y Especializaciones',
    certificationsSubtitle:
      'Acreditaciones técnicas verificadas en Cloud Computing, desarrollo web e Inteligencia Artificial',
    certificationsIndex: '[ 04 / CERTIFICACIONES ]',
    dockCertifications: 'Certificados',

    cvOfficialPdf: 'DOSSIER CURRICULAR PDF',
    cvDownloadBtn: 'Descargar CV (PDF)',
    cvViewBtn: 'Ver en pestaña nueva',

    stackTitle: 'Stack Tecnológico',
    stackSubtitle: 'Tecnologías principales de producción y herramientas del ecosistema full-stack',
    stackFrontend: 'Frontend & UI Engineering',
    stackBackend: 'Backend, APIs & Datos',
    stackTools: 'Cloud, Mobile & DevOps',
    stackCoreTag: 'CORE',
    stackEcosystemTag: 'ECOSISTEMA',

    contactTitle: 'Hablemos',
    contactSubtitle:
      '¿Buscas incorporar un desarrollador Full-Stack a tu equipo o lanzar un producto? Respondo en menos de 24 h.',
    contactIndex: '[ 06 / CONTACTO ]',
    contactDirectEmail: 'Correo Directo',
    contactCopyEmail: 'Copiar dirección de correo',
    contactCopied: 'Correo copiado al portapapeles',
    contactFormTitle: 'Mensaje Directo',
    contactNamePlaceholder: 'Tu nombre o empresa',
    contactEmailPlaceholder: 'tu@empresa.com',
    contactMessagePlaceholder: 'Cuéntame sobre la posición, equipo o proyecto...',
    contactSendBtn: 'Enviar Mensaje',
    contactSendingBtn: 'Enviando mensaje...',
    contactSuccessTitle: '¡Mensaje enviado directamente!',
    contactSuccessDesc: 'Gracias por escribir. He recibido tu mensaje en mi bandeja y te responderé en menos de 24 h.',
    contactSendAnotherBtn: 'Enviar otro mensaje',
    socialsTitle: 'Canales Directos y Perfiles',

    dockTop: 'Inicio',
    dockProjects: 'Proyectos',
    dockExperience: 'Trayectoria',
    dockStack: 'Stack',
    dockAbout: 'Sobre mí',
    dockContact: 'Contacto',

    footerRights: 'Alejandro Hinarejos. Diseñado y desarrollado en Valencia.',
    footerStackNotice: 'React 19 · TypeScript · Custom WebGL LightRays Shader',
  },
  en: {
    statusBadge: 'Available for immediate start · Valencia / Remote',
    heroPrimaryCta: 'Explore Projects',
    heroSecondaryCta: 'Download CV',
    emailCopyHint: 'Click to copy email',
    theme: 'THEME',
    accent: 'ACCENT',
    language: 'LANGUAGE',
    commands: 'Search commands (⌘K)',
    share: 'Share',
    copied: 'Copied',
    downloadCv: 'Download CV',
    settingsTitle: 'Appearance & Light',
    settingsClose: 'Close',

    stat1Label: 'Company Tenure',
    stat1Detail: 'Digital Value S.L. · Valencia',
    stat2Label: 'Projects & Repos',
    stat2Detail: 'Web Apps, GIS Maps & Native iOS',
    stat3Label: 'Certifications',
    stat3Detail: 'AWS Cloud, Microsoft & AI',
    stat4Label: 'Official Degrees',
    stat4Detail: 'Dual HND: DAM + DAW',

    projectsTitle: 'Selected Projects',
    projectsSubtitle:
      'Production case studies, high-frequency UI architectures, and native iOS engineering',
    projectsIndex: '[ 01 / PROJECTS ]',
    featuredBadge: 'CASE STUDY',
    moreProjectsTitle: 'More Projects & Utilities',
    filterByStack: 'FILTER:',
    filterAll: 'All',
    filterFrontend: 'Frontend',
    filterMobile: 'Native iOS',
    filterFullstack: 'Full-Stack',
    liveDemo: 'Live Demo',
    sourceCode: 'Code',
    viewChallenge: 'View Architecture & Engineering Challenge',
    hideChallenge: 'Hide Engineering Details',
    challengeTitle: 'Engineering Challenge',
    solutionTitle: 'Architectural Solution',
    keyTechTitle: 'Key Decisions',

    githubTitle: 'Open Source Activity on GitHub',
    githubSubtitle: 'Public repositories, language distribution, and continuous Vercel deployments',
    githubPublicRepos: 'Public Repos',
    githubStars: 'Stars',

    aboutTitle: 'About Me',
    aboutSubtitle: 'Engineering profile, background, and software craft philosophy',
    quickFactsTitle: 'Quick Facts',
    experienceTitle: 'Professional Experience',
    experienceSubtitle: 'Measurable production impact and official engineering degrees',
    educationTitle: 'Academic Education',
    certificationsTitle: 'Certifications & Credentials',
    certificationsSubtitle:
      'Verified industry credentials across Cloud Computing, Web Engineering, and Artificial Intelligence',
    certificationsIndex: '[ 04 / CERTIFICATIONS ]',
    dockCertifications: 'Certificates',

    cvOfficialPdf: 'OFFICIAL PDF RESUME',
    cvDownloadBtn: 'Download CV (PDF)',
    cvViewBtn: 'Open in new tab',

    stackTitle: 'Tech Stack',
    stackSubtitle: 'Primary production technologies and full-stack ecosystem tooling',
    stackFrontend: 'Frontend & UI Engineering',
    stackBackend: 'Backend, APIs & Data',
    stackTools: 'Cloud, Mobile & DevOps',
    stackCoreTag: 'CORE',
    stackEcosystemTag: 'ECOSYSTEM',

    contactTitle: "Let's Connect",
    contactSubtitle:
      'Looking to bring a Full-Stack Developer onto your team or ship a new product? I reply within 24 hours.',
    contactIndex: '[ 06 / CONTACT ]',
    contactDirectEmail: 'Direct Email',
    contactCopyEmail: 'Copy email address',
    contactCopied: 'Email copied to clipboard',
    contactFormTitle: 'Direct Message',
    contactNamePlaceholder: 'Your name or company',
    contactEmailPlaceholder: 'you@company.com',
    contactMessagePlaceholder: 'Tell me about the role, team, or project...',
    contactSendBtn: 'Send Message',
    contactSendingBtn: 'Sending message...',
    contactSuccessTitle: 'Message sent directly!',
    contactSuccessDesc: 'Thanks for reaching out. Your message landed in my inbox and I will reply within 24 hours.',
    contactSendAnotherBtn: 'Send another message',
    socialsTitle: 'Direct Channels & Profiles',

    dockTop: 'Home',
    dockProjects: 'Projects',
    dockExperience: 'Experience',
    dockStack: 'Stack',
    dockAbout: 'About',
    dockContact: 'Contact',

    footerRights: 'Alejandro Hinarejos. Designed & engineered in Valencia.',
    footerStackNotice: 'React 19 · TypeScript · Custom WebGL LightRays Shader',
  },
};
