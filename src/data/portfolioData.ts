export interface Project {
  title: string;
  description: string;
  descriptionEn?: string;
  challenge?: string;
  challengeEn?: string;
  solution?: string;
  solutionEn?: string;
  architecturePoints?: string[];
  architecturePointsEn?: string[];
  logo: string;
  linkText: string;
  link: string;
  demoUrl?: string;
  previewImage?: string;
  mockupType?: 'browser' | 'iphone' | 'blueprint';
  tech?: string[];
  category?: 'FRONT_END' | 'MÓVIL_IOS' | 'FULL_STACK';
  role?: string;
  roleEn?: string;
  featured?: boolean;
}

export interface Education {
  date: string;
  title: string;
  titleEn?: string;
  subtitle: string;
  description: string;
  descriptionEn?: string;
}

export interface Certification {
  date: string;
  dateEn?: string;
  title: string;
  issuer: string;
  badge: string;
  category: string;
  categoryEn?: string;
  description: string;
  descriptionEn?: string;
}

export interface WorkExperience {
  date: string;
  title: string;
  titleEn?: string;
  company: string;
  companyEn?: string;
  highlightsMetrics?: string[];
  highlightsMetricsEn?: string[];
  description: string;
  descriptionEn?: string;
}

export interface Socials {
  github: string;
  linkedin: string;
  instagram: string;
}

export interface MainInfo {
  title: string;
  name: string;
  email: string;
  phone: string;
  logo: string;
}

export interface HomepageInfo {
  headline: string;
  headlineEn: string;
  description: string;
  descriptionEn: string;
  scrambleRoles: string[];
  scrambleRolesEn: string[];
}

export interface AboutInfo {
  title: string;
  titleEn: string;
  paragraphs: string[];
  paragraphsEn: string[];
  quickFacts: string[];
  quickFactsEn: string[];
}

export interface ResumeInfo {
  fileUrl: string;
  fileName: string;
  fileSize: string;
  lastUpdated: string;
  role: string;
  roleEn: string;
  summary: string;
  summaryEn: string;
  badges: string[];
  badgesEn: string[];
}

export interface PortfolioData {
  main: MainInfo;
  socials: Socials;
  homepage: HomepageInfo;
  about: AboutInfo;
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  experience: WorkExperience[];
  cv: ResumeInfo;
}

export const portfolioData: PortfolioData = {
  main: {
    title: 'Portfolio by Alejandro Hinarejos',
    name: 'Alejandro Hinarejos',
    email: 'jandrohinarejos@gmail.com',
    phone: '+34 633 344 337',
    logo: '/logo.png',
  },

  socials: {
    github: 'https://github.com/alehinarejos',
    linkedin: 'https://linkedin.com/in/alejandro-hinarejos-gonzalez-0b7982276/',
    instagram: 'https://instagram.com/alehinarejos',
  },

  homepage: {
    headline: 'Diseño y construyo productos web rápidos y escalables',
    headlineEn: 'I design & engineer fast, scalable web products',
    description:
      'Desarrollador Full-Stack en Valencia especializado en React, TypeScript, Next.js y arquitecturas API REST (Node.js / Laravel). Experiencia en empresa reduciendo ~20% los tiempos de carga y acelerando ~30% la entrega de producto.',
    descriptionEn:
      'Full-Stack Developer based in Valencia specializing in React, TypeScript, Next.js, and REST API architectures (Node.js / Laravel). Proven industry impact cutting load times by ~20% and accelerating delivery by ~30%.',
    scrambleRoles: [
      'Full-Stack Developer',
      'React & TypeScript Engineer',
      'Arquitecturas Web & APIs REST',
      'iOS Native · Swift & SwiftUI',
    ],
    scrambleRolesEn: [
      'Full-Stack Developer',
      'React & TypeScript Engineer',
      'Web Architectures & REST APIs',
      'Native iOS · Swift & SwiftUI',
    ],
  },

  about: {
    title: 'Ingeniería orientada a rendimiento, diseño cuidado y código mantenible.',
    titleEn: 'Performance-driven engineering, thoughtful UI, and maintainable code.',
    paragraphs: [
      'Soy desarrollador Full-Stack afincado en Valencia, especializado en crear aplicaciones web modernas con TypeScript, React y Next.js, conectadas a backends sólidos bajo arquitecturas MVC y APIs REST.',
      'Durante mi etapa como Programador Full-Stack en Digital Value S.L. desarrollé y desplegué ecosistemas digitales de alto tráfico, logrando reducir ~20% los tiempos de carga y acelerar ~30% el lanzamiento de nuevos productos mediante sistemas de componentes reutilizables.',
      'Combino doble titulación superior en desarrollo de software (CFGS DAW + CFGS DAM), exploración nativa en iOS con SwiftUI y 5 certificaciones técnicas en Cloud (AWS), Microsoft e Inteligencia Artificial.',
    ],
    paragraphsEn: [
      'I am a Full-Stack Developer based in Valencia, Spain, focused on crafting modern web applications with TypeScript, React, and Next.js backed by clean MVC architectures and RESTful APIs.',
      'During my tenure as a Full-Stack Developer at Digital Value S.L., I built and shipped production web ecosystems—reducing page load times by ~20% and accelerating new product delivery by ~30% through reusable UI component libraries.',
      'I combine dual Higher National Diplomas in Web & Cross-Platform Development (DAW + DAM), native iOS development in SwiftUI, and 5 official certifications across AWS Cloud, Microsoft, and Artificial Intelligence.',
    ],
    quickFacts: [
      'Ubicado en Valencia, España (remoto, híbrido o presencial)',
      'Doble titulación oficial: CFGS DAW + CFGS DAM',
      'Incorporación inmediata y vehículo propio',
      'Enfoque en rendimiento, DX y sistemas de diseño',
    ],
    quickFactsEn: [
      'Based in Valencia, Spain (remote, hybrid, or on-site)',
      'Dual Higher Diplomas in Software Engineering (DAW + DAM)',
      'Immediate availability & full mobility',
      'Focused on performance, DX, and UI design systems',
    ],
  },

  projects: [
    {
      title: 'Undercut F1',
      description:
        'Dashboard de telemetría y cronometraje de Fórmula 1 en tiempo real con tiempos por sector, deltas entre pilotos, compuestos y mapas vectoriales dinámicos de cada circuito.',
      descriptionEn:
        'Real-time Formula 1 telemetry and timing dashboard featuring sector splits, live driver deltas, tire stint tracking, and dynamic SVG circuit maps.',
      challenge:
        'Procesar diferencias de tiempos (deltas) y telemetría de 20 monoplazas en milisegundos sin bloquear el hilo principal de React ni perder fluidez en pantallas de 120 Hz.',
      challengeEn:
        'Process millisecond telemetry deltas across 20 race cars without blocking React’s main render thread or dropping frames on 120 Hz displays.',
      solution:
        'Desacoplamiento de la ingesta de telemetría mediante transformadores puros, actualizaciones por lotes y memoización selectiva de filas y sectores.',
      solutionEn:
        'Decoupled telemetry ingestion using pure data transformers, batched state updates, and selective row/sector memoization.',
      architecturePoints: [
        'Ingesta y normalización de telemetría en tiempo real',
        'Memoización selectiva de tablas de cronometraje',
        'Mapas vectoriales SVG dinámicos con trazada activa',
      ],
      architecturePointsEn: [
        'Real-time telemetry ingestion and normalization',
        'Selective memoization across live timing tables',
        'Dynamic SVG circuit maps with active track sectors',
      ],
      logo: '/undercut.svg',
      linkText: 'Código GitHub',
      link: 'https://github.com/alehinarejos/Undercut-F1',
      demoUrl: 'https://undercut-f1-live.vercel.app/',
      previewImage: '/previews/undercut-f1-opt.jpg',
      mockupType: 'browser',
      tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      category: 'FRONT_END',
      role: 'Creador & Frontend Lead',
      roleEn: 'Creator & Frontend Lead',
      featured: true,
    },
    {
      title: 'InfoEdu CV',
      description:
        'Plataforma full-stack de búsqueda y geolocalización de los 3.669 centros educativos oficiales y ciclos de FP en la Comunitat Valenciana con mapas interactivos.',
      descriptionEn:
        'Full-stack search and geolocation platform indexing all 3,669 official schools and vocational training centers across the Valencian Community with interactive maps.',
      challenge:
        'Renderizar y filtrar +3.600 centros georreferenciados sobre mapas Leaflet en dispositivos móviles sin agotar la memoria ni introducir latencia al escribir.',
      challengeEn:
        'Render and filter 3,600+ geolocated institutions on interactive Leaflet maps on mobile devices without memory spikes or input lag.',
      solution:
        'Clusterización espacial de marcadores, carga diferida de capas cartográficas y motor de filtrado multicriterio indexado en memoria con debounce reactivo.',
      solutionEn:
        'Implemented spatial marker clustering, lazy map layer hydration, and an indexed in-memory multi-criteria filter engine with reactive debouncing.',
      architecturePoints: [
        'Clusterización geoespacial optimizada para móvil',
        'Filtrado multicriterio instantáneo (provincia, titularidad, ciclo)',
        'Arquitectura Next.js con SSR/SSG y OpenStreetMap',
      ],
      architecturePointsEn: [
        'Mobile-optimized geospatial marker clustering',
        'Zero-latency multi-criteria search (province, ownership, degree)',
        'Next.js architecture integrating OpenStreetMap & browser geolocation',
      ],
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
      linkText: 'Código GitHub',
      link: 'https://github.com/alehinarejos/infoeducv',
      demoUrl: 'https://infoeducv.vercel.app',
      previewImage: '/previews/infoedu-cv-map.jpg',
      mockupType: 'browser',
      tech: ['Next.js', 'TypeScript', 'Leaflet', 'Tailwind CSS'],
      category: 'FULL_STACK',
      role: 'Arquitectura & Full-Stack',
      roleEn: 'Architecture & Full-Stack',
      featured: true,
    },
    {
      title: 'Dopamine Lock',
      description:
        'Aplicación nativa para iOS en SwiftUI diseñada para reducir la adicción a pantallas mediante bloqueo inteligente de apps, temporizadores de foco y refuerzo positivo.',
      descriptionEn:
        'Native iOS application built in SwiftUI to curb screen addiction through smart app shielding, focus timers, and positive habit reinforcement.',
      challenge:
        'Implementar escudos de bloqueo y control de tiempo de uso reales en iOS respetando estrictamente el Sandbox, FamilyControls y la privacidad local de Apple.',
      challengeEn:
        'Implement system-level app shielding and usage budgets on iOS while complying 100% with Apple’s Sandbox, FamilyControls, and on-device privacy rules.',
      solution:
        'Integración nativa con Screen Time API / DeviceActivity, concurrencia estructurada en Swift y persistencia cifrada 100% en el dispositivo.',
      solutionEn:
        'Integrated Apple Screen Time & DeviceActivity APIs with Swift structured concurrency and encrypted on-device persistence.',
      architecturePoints: [
        'Interfaz declarativa nativa en SwiftUI + Swift Concurrency',
        'Integración con Screen Time API / DeviceActivity',
        'Privacidad total on-device y respuesta háptica',
      ],
      architecturePointsEn: [
        'Declarative native SwiftUI + Swift Concurrency architecture',
        'System-level Screen Time & DeviceActivity integration',
        'Zero-cloud on-device privacy with haptic feedback',
      ],
      logo: 'https://images.icon-icons.com/2699/PNG/512/swift_logo_icon_168770.png',
      linkText: 'Código GitHub',
      link: 'https://github.com/alehinarejos/dopamine-blocker',
      previewImage: '/previews/dopamine-lock-real.png',
      mockupType: 'iphone',
      tech: ['Swift', 'SwiftUI', 'Screen Time API', 'iOS SDK'],
      category: 'MÓVIL_IOS',
      role: 'Diseñador & iOS Developer',
      roleEn: 'Designer & iOS Developer',
      featured: true,
    },
    {
      title: 'Notify My World Cup 2026',
      description:
        'Simulador en tiempo real y planificador interactivo del Mundial FIFA 2026 con motor de cruces de 48 selecciones, exportación `.ics` y alertas web.',
      descriptionEn:
        'Real-time simulator and match planner for the 48-team FIFA World Cup 2026 featuring deterministic bracket resolution, `.ics` calendar sync, and web alerts.',
      challenge:
        'Modelar el nuevo reglamento FIFA de 48 selecciones con resolución dinámica de los 8 mejores terceros y sincronización de alertas sin necesidad de cuenta.',
      challengeEn:
        'Model the expanded 48-team FIFA tournament rules with dynamic best-third-place knockout resolution and zero-login calendar/alert persistence.',
      solution:
        'Motor determinista en TypeScript puro para cálculo instantáneo de tablas y llaves, generación de calendarios `.ics` en cliente y estado persistente.',
      solutionEn:
        'Built a pure TypeScript deterministic bracket engine, client-side `.ics` generator for Apple/Google/Outlook calendars, and LocalStorage persistence.',
      architecturePoints: [
        'Motor determinista de clasificación y cruces de 48 equipos',
        'Exportación nativa `.ics` y notificaciones locales del navegador',
        'Simulador de jornada en vivo libre de latencia',
      ],
      architecturePointsEn: [
        'Deterministic 48-team standings and knockout engine',
        'Client-side `.ics` calendar export & browser notifications',
        'Zero-latency live matchday simulation mode',
      ],
      logo: '/notifymyworldcup.svg',
      linkText: 'Código GitHub',
      link: 'https://github.com/alehinarejos/NotifyMyWorldCup',
      demoUrl: 'https://notify-my-world-cup.vercel.app/',
      previewImage: '/previews/worldcup-2026-opt.jpg',
      mockupType: 'browser',
      tech: ['React 19', 'TypeScript', 'Vite', 'ICS Calendar'],
      category: 'FULL_STACK',
      role: 'Creador & Full-Stack Dev',
      roleEn: 'Creator & Full-Stack Dev',
      featured: true,
    },
    {
      title: 'Calorie & Macro Tracker',
      description:
        'Aplicación reactiva para seguimiento de balance energético, distribución de macronutrientes y registro de entrenamiento con persistencia local.',
      descriptionEn:
        'Reactive nutrition and workout tracker calculating caloric deficit/surplus and macronutrient splits with persistent session storage.',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
      linkText: 'Código GitHub',
      link: 'https://github.com/alehinarejos/calorie-tracker',
      demoUrl: 'https://calorie-tracker-peach.vercel.app',
      previewImage: '/previews/calorie-tracker-real.png',
      mockupType: 'browser',
      tech: ['React', 'TypeScript', 'useReducer', 'Tailwind CSS'],
      category: 'FRONT_END',
      role: 'Frontend Developer',
      roleEn: 'Frontend Developer',
      featured: false,
    },
    {
      title: 'Split & Tip Calculator',
      description:
        'Calculadora instantánea de consumo compartido y propinas con aritmética entera libre de errores de coma flotante.',
      descriptionEn:
        'Instant bill-splitting and tip utility engineered with cents-based integer math to avoid JavaScript floating-point rounding errors.',
      logo: 'https://cdn.jsdelivr.net/npm/programming-languages-logos/src/typescript/typescript.png',
      linkText: 'Código GitHub',
      link: 'https://github.com/alehinarejos/calculadora_propinas',
      previewImage: '/previews/tips-calculator.jpg',
      mockupType: 'browser',
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      category: 'FRONT_END',
      role: 'Frontend Developer',
      roleEn: 'Frontend Developer',
      featured: false,
    },
  ],

  education: [
    {
      date: '09/2025 - 06/2026',
      title: 'CFGS en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      titleEn: 'HND in Cross-Platform Application Development (DAM)',
      subtitle: 'Florida Universitària · Valencia',
      description:
        'Arquitectura de software multiplataforma, desarrollo móvil nativo, concurrencia, acceso a datos e interfaces avanzadas.',
      descriptionEn:
        'Cross-platform software architecture, native mobile engineering, concurrency, data access layers, and modern UI systems.',
    },
    {
      date: '2022 - 2024',
      title: 'CFGS en Desarrollo de Aplicaciones Web (DAW)',
      titleEn: 'HND in Web Application Development (DAW)',
      subtitle: 'IES Conselleria · Valencia',
      description:
        'Ingeniería web full-stack: JavaScript moderno, PHP/Laravel, bases de datos SQL, patrones MVC y despliegue de aplicaciones.',
      descriptionEn:
        'Full-stack web engineering: modern JavaScript, PHP/Laravel, relational SQL databases, MVC architecture, and web deployment.',
    },
    {
      date: '2019 - 2021',
      title: 'Bachillerato de Ciencias y Tecnología',
      titleEn: 'Scientific & Technological Baccalaureate',
      subtitle: 'Colegio Santísima Trinidad · Valencia',
      description: 'Especialización científico-tecnológica con base matemática y computacional.',
      descriptionEn: 'STEM-focused curriculum with strong foundations in mathematics and computing.',
    },
  ],

  certifications: [
    {
      date: 'Certificación Oficial',
      dateEn: 'Official Credential',
      title: 'AWS Technical Essentials',
      issuer: 'Amazon Web Services',
      badge: 'AWS CLOUD',
      category: 'Cloud & Infraestructura',
      categoryEn: 'Cloud & Infrastructure',
      description:
        'Arquitectura en la nube, cómputo EC2/Lambda, almacenamiento, bases de datos gestionadas y seguridad IAM en AWS.',
      descriptionEn:
        'Cloud architecture fundamentals, compute, storage, managed databases, and IAM security best practices on AWS.',
    },
    {
      date: 'Certificación Oficial',
      dateEn: 'Official Credential',
      title: 'MTA: HTML5 Application Development Fundamentals',
      issuer: 'Microsoft',
      badge: 'MICROSOFT',
      category: 'Arquitectura Frontend',
      categoryEn: 'Frontend Architecture',
      description:
        'Acreditación oficial de Microsoft en ciclo de vida de aplicaciones web HTML5, APIs del navegador, CSS3 y JavaScript.',
      descriptionEn:
        'Official Microsoft credential covering HTML5 application lifecycle, browser APIs, modern CSS3, and JavaScript.',
    },
    {
      date: 'Certificación Oficial',
      dateEn: 'Official Credential',
      title: 'MTA: Introduction to Programming Using HTML & CSS',
      issuer: 'Microsoft',
      badge: 'MICROSOFT',
      category: 'Fundamentos Web',
      categoryEn: 'Web Fundamentals',
      description:
        'Acreditación oficial de Microsoft en semántica estructural, accesibilidad web y maquetación adaptable.',
      descriptionEn:
        'Official Microsoft credential in semantic markup, web accessibility standards, and responsive layout engineering.',
    },
    {
      date: 'Certificación Oficial',
      dateEn: 'Official Credential',
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'Certificación Profesional',
      badge: 'AI & ML',
      category: 'Inteligencia Artificial',
      categoryEn: 'Artificial Intelligence',
      description:
        'Modelos de aprendizaje automático, redes neuronales e integración práctica de capacidades de IA en productos digitales.',
      descriptionEn:
        'Machine learning foundations, neural models, and practical integration of AI capabilities into software products.',
    },
    {
      date: 'Especialización Técnica',
      dateEn: 'Technical Specialization',
      title: 'React Avanzado: Hooks, Router, Redux & Next.js',
      issuer: 'Udemy Engineering',
      badge: 'REACT / NEXT',
      category: 'Ecosistema React',
      categoryEn: 'React Ecosystem',
      description:
        'Patrones avanzados de estado, custom hooks, renderizado híbrido con Next.js y arquitectura de aplicaciones en producción.',
      descriptionEn:
        'Advanced state patterns, custom hooks, hybrid SSR/SSG rendering with Next.js, and production React architecture.',
    },
  ],

  experience: [
    {
      date: '02/2024 — 03/2025',
      title: 'Full-Stack Developer',
      titleEn: 'Full-Stack Developer',
      company: 'DIGITAL VALUE S.L. · Valencia (1 año 2 meses)',
      companyEn: 'DIGITAL VALUE S.L. · Valencia (1 yr 2 mos)',
      highlightsMetrics: ['-20% Tiempo de carga', '+30% Velocidad de entrega', 'APIs REST & MVC'],
      highlightsMetricsEn: ['-20% Load time', '+30% Delivery speed', 'REST APIs & MVC'],
      description:
        '• Desarrollé y desplegué ecosistemas web escalables con JavaScript (React.js / Mithril.js), WordPress y Drupal, reduciendo ~20% los tiempos de carga.\n• Diseñé librerías de componentes y plantillas modulares reutilizables, acelerando ~30% la entrega de nuevos productos digitales.\n• Integré APIs REST bajo arquitectura MVC para automatizar flujos de datos entre plataformas.\n• Mantuve y optimicé pipelines front-end existentes con AngularJS y herramientas de automatización.',
      descriptionEn:
        '• Built and deployed scalable web ecosystems using JavaScript (React.js / Mithril.js), WordPress, and Drupal, cutting page load times by ~20%.\n• Engineered reusable UI component systems and modular templates, accelerating digital product delivery by ~30%.\n• Integrated REST APIs under MVC architectures to automate cross-system data pipelines.\n• Maintained and optimized front-end build workflows across enterprise portals.',
    },
  ],

  cv: {
    fileUrl: '/Alejandro_Hinarejos_CV.pdf',
    fileName: 'Alejandro_Hinarejos_CV.pdf',
    fileSize: '48 KB',
    lastUpdated: '2026',
    role: 'Alejandro Hinarejos — Dossier Curricular Completo (PDF)',
    roleEn: 'Alejandro Hinarejos — Official Resume / CV (PDF)',
    summary:
      'Versión oficial lista para imprimir o compartir con equipos de selección: experiencia verificada en Digital Value S.L., doble titulación DAM + DAW y 5 certificaciones técnicas.',
    summaryEn:
      'Print-ready official PDF resume tailored for engineering hiring teams: verified tenure at Digital Value S.L., dual HND degrees (DAM + DAW), and 5 technical certifications.',
    badges: ['INCORPORACIÓN INMEDIATA', 'VALENCIA / REMOTO', 'VEHÍCULO PROPIO', 'DAM + DAW'],
    badgesEn: ['IMMEDIATE START', 'VALENCIA / REMOTE', 'OWN VEHICLE', 'DUAL HND (DAM + DAW)'],
  },
};
