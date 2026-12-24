export const marqueeTech = [
  { name: "React.js", icon: "react" },
  { name: "TypeScript", icon: "ts" },
  { name: "Next.js", icon: "next" },
  { name: "Node.js", icon: "node" },
  { name: "Nest.js", icon: "nest" },
  { name: "MongoDB", icon: "mongo" },
  { name: "Express.js", icon: "express" },
  { name: "Laravel", icon: "laravel" },
  { name: "Docker", icon: "docker" },
  { name: "PHP 8", icon: "php" },
  { name: "PostgreSQL", icon: "postgres" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "JavaScript ES6+", icon: "js" },
  { name: "Git", icon: "git" }
];

const sharedInfo = {
  firstName: "MOHAMED",
  lastName: "AMINE",
  fullName: "Mohamed Amine Teljaoui",
  year: "©2026",
  email: "medamine.teljaoui@gmail.com",
  phone: "+212 634-555918",
  socials: {
    github: "https://github.com/MoAmiine",
    linkedin: "https://www.linkedin.com/in/mohamed-amine-teljaoui-6b3592396/",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com"
  }
};

export const portfolioContent = {
  fr: {
    personalData: {
      ...sharedInfo,
      taglineSmall: "JE CONÇOIS DES APPLICATIONS WEB SÉCURISÉES, RAPIDES ET ÉLÉGANTES.",
      role: "Développeur MERN Stack",
      status: "En recherche active d'un emploi (Contrat / CDI)",
      statusSub: "Également ouvert aux missions Freelance",
      school: "YouCode UM6P (Campus Youssoufia)",
      location: "Marrakech / Youssoufia, Maroc",
      bio: "DÉVELOPPEUR WEB FULL-STACK SPÉCIALISÉ SUR LA STACK MERN (MONGODB, EXPRESS.JS, REACT, NODE.JS). JE CONÇOIS ET DÉVELOPPE DES APPLICATIONS WEB COMPLÈTES, DE L'INTERFACE UTILISATEUR RÉACTIVE JUSQU'À UNE ARCHITECTURE BACKEND SOLIDE. RIGOUREUX, DOTÉ D'UNE GRANDE AUTONOMIE ET D'UNE FORTE ADAPTABILITÉ, ET ATTACHÉ AUX BONNES PRATIQUES (CLEAN CODE, DESIGN PATTERNS, TESTS JEST/SUPERTEST), J'ACCORDE UNE PRIORITÉ PARTICULIÈRE À LA SÉCURITÉ APPLICATIVE ET À L'OPTIMISATION DES BASES DE DONNÉES.",
      stats: [
        { number: "36+", label: "PROJETS RÉALISÉS", sub: "Dépôts GitHub & YouCode" },
        { number: "02+", label: "ANNÉES D'EXPERTISE ACTIVE", sub: "MERN, NestJS & Laravel" },
        { number: "100%", label: "TESTS & CLEAN CODE", sub: "Jest / Supertest / OWASP" }
      ]
    },
    servicesData: [
      {
        id: "mern",
        num: "001",
        title: "DÉVELOPPEMENT FULL-STACK MERN",
        subtitle: "Applications web end-to-end ultra-réactives & scalables",
        description: "Conception complète d'applications web modernes associant la puissance asynchrone de Node.js / Express, la flexibilité NoSQL de MongoDB, le cache Redis et l'interactivité de React.js / Next.js.",
        longDescription: "Je conçois et déploie des architectures MERN modulaires et scalables prêtes pour la production. Chaque composant est optimisé : gestion d'état centralisée côté client, API RESTful sécurisée par JWT, mise en cache Redis, et schémas NoSQL Mongoose pensés pour les performances.",
        deliverables: [
          "Application Single Page (SPA) & SSR avec React.js et Next.js",
          "API RESTful modulaire haute disponibilité sous Node.js & Express",
          "Schémas NoSQL MongoDB avec validation et mise en cache Redis",
          "Authentification robuste par JWT et cookies SameSite sécurisés",
          "Architecture Clean Code avec Design Patterns (Repository, DTO, Factory)"
        ],
        technologies: [
          { name: "React.js", role: "Interface utilisateur dynamique & composants réactifs", icon: "react" },
          { name: "Node.js", role: "Moteur d'exécution backend asynchrone haute performance", icon: "node" },
          { name: "Express.js", role: "Framework API REST & chaîne de middlewares", icon: "express" },
          { name: "MongoDB", role: "Base de données NoSQL scalable & agrégations", icon: "mongo" },
          { name: "Docker", role: "Conteneurisation de la stack MERN", icon: "docker" }
        ],
        tags: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Redis", "JWT"],
        image: "/images/services/service-mern.jpg"
      },
      {
        id: "docker",
        num: "002",
        title: "DEVOPS, DOCKER & CI/CD",
        subtitle: "Conteneurisation, GitHub Actions & déploiements automatisés",
        description: "Conteneurisation complète de vos architectures multi-services avec Docker et automatisation des pipelines CI/CD via GitHub Actions pour des livraisons fiables et reproductibles.",
        longDescription: "Éliminez définitivement les écarts entre les environnements de développement et de production. Élaboration de Dockerfiles multi-stage ultra-légers, orchestration multi-conteneurs (React, Node/NestJS/Laravel, MongoDB/PostgreSQL, Redis) et pipelines CI/CD automatisés avec GitHub Actions.",
        deliverables: [
          "Dockerfiles optimisés en multi-stage build pour des images minimales",
          "Orchestration multi-conteneurs avec Docker Compose",
          "Pipelines CI/CD automatisés sous GitHub Actions (lint, tests, build)",
          "Isolation des réseaux virtuels et gestion sécurisée des variables (.env)",
          "Workflow Git/GitHub rigoureux et revue de code"
        ],
        technologies: [
          { name: "Docker", role: "Conteneurisation et standardisation d'environnements", icon: "docker" },
          { name: "Git", role: "Gestion de versions & CI/CD GitHub Actions", icon: "git" },
          { name: "Node.js", role: "Applications serveur conteneurisées", icon: "node" },
          { name: "MongoDB", role: "Stockage persistant isolé en conteneur", icon: "mongo" }
        ],
        tags: ["Docker", "CI/CD", "GitHub Actions", "Git", "DevOps", "Linux"],
        image: "/images/services/service-security.jpg"
      },
      {
        id: "database",
        num: "003",
        title: "BASES DE DONNÉES, REDIS & UML",
        subtitle: "Architecture MongoDB, PostgreSQL, MySQL & Modélisation UML",
        description: "Conception et optimisation de bases de données relationnelles (MySQL, PostgreSQL) et NoSQL (MongoDB), complétées par le cache Redis et la modélisation UML (LucidChart, Draw.io).",
        longDescription: "La fiabilité d'une plateforme repose sur la modélisation de ses données. J'élabore des schémas NoSQL performants avec MongoDB, des schémas relationnels normalisés sous PostgreSQL et MySQL, et j'intègre Redis pour accélérer les requêtes critiques. Chaque architecture est documentée via UML sur LucidChart et Draw.io.",
        deliverables: [
          "Modélisation NoSQL MongoDB et mise en cache haute vitesse Redis",
          "Schémas relationnels normalisés (3NF) sous PostgreSQL & MySQL",
          "Diagrammes UML (Cas d'utilisation, Classes) sur LucidChart & Draw.io",
          "Stratégies d'indexation pour réduire la latence des requêtes",
          "Intégrité référentielle, transactions et optimisation SQL"
        ],
        technologies: [
          { name: "MongoDB", role: "Base de données NoSQL documents & haute scalabilité", icon: "mongo" },
          { name: "PostgreSQL", role: "SGBD relationnel avancé & intégrité stricte", icon: "postgres" },
          { name: "Node.js", role: "Connecteurs ODM/ORM & intégration Redis", icon: "node" },
          { name: "Docker", role: "Déploiement de bases isolées en conteneurs", icon: "docker" }
        ],
        tags: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "UML / Draw.io", "LucidChart"],
        image: "/images/services/service-laravel.jpg"
      },
      {
        id: "laravel",
        num: "004",
        title: "BACKEND LARAVEL, NEST.JS & PATTERNS",
        subtitle: "APIs RESTful robustes, MVC, OOP & Design Patterns",
        description: "Développement de backends structurés avec Laravel (PHP) et Nest.js (Node.js). Application rigoureuse de la POO et des Design Patterns : Builder, Factory, Singleton, Repository Pattern et DTO.",
        longDescription: "Conception de backends d'entreprise maintenables et extensibles avec Laravel (Sanctum, Eloquent) et Nest.js. Chaque couche métier s'appuie sur des principes OOP solides et des Design Patterns éprouvés (Repository Pattern, DTO, Factory, Builder, Singleton) pour garantir un code propre et testable.",
        deliverables: [
          "Architecture logicielle MVC & modulaire respectant la POO",
          "APIs RESTful sécurisées avec Laravel Sanctum ou Nest.js / JWT",
          "Implémentation des Design Patterns (Repository, DTO, Factory, Builder, Singleton)",
          "Gestion des rôles, permissions et validation stricte des requêtes",
          "Documentation et tests d'API complets"
        ],
        technologies: [
          { name: "Laravel", role: "Framework backend PHP & écosystème Sanctum", icon: "laravel" },
          { name: "PHP 8", role: "Langage backend moderne orienté objet", icon: "php" },
          { name: "PostgreSQL", role: "Base de données relationnelle robuste", icon: "postgres" },
          { name: "Docker", role: "Environnement d'exécution isolé", icon: "docker" }
        ],
        tags: ["Laravel", "Nest.js", "PHP", "Design Patterns", "MVC / OOP", "Sanctum"],
        image: "/images/services/service-laravel.jpg"
      },
      {
        id: "security",
        num: "005",
        title: "TESTS (JEST / SUPERTEST) & SÉCURITÉ",
        subtitle: "Tests unitaires, tests d'intégration & protection applicative",
        description: "Fiabilisation du code par des tests unitaires et d'intégration avec Jest & Supertest, combinée au blindage applicatif (JWT, validation stricte, XSS, CSRF).",
        longDescription: "La qualité logicielle passe par une couverture de tests rigoureuse et une sécurité intégrée dès la conception. J'écris des suites de tests unitaires et d'intégration automatisées avec Jest et Supertest pour valider chaque endpoint et règle métier, tout en appliquant les protections OWASP.",
        deliverables: [
          "Suites de tests unitaires et d'intégration avec Jest & Supertest",
          "Validation automatique des endpoints REST et gestion des erreurs",
          "Sécurisation des flux par JWT, cookies HttpOnly & SameSite",
          "Protection contre les vulnérabilités XSS, CSRF et injections",
          "Exécution automatique des tests dans le pipeline CI/CD"
        ],
        technologies: [
          { name: "Node.js", role: "Exécution des suites Jest & Supertest", icon: "node" },
          { name: "Express.js", role: "Tests d'intégration HTTP & middlewares sécurisés", icon: "express" },
          { name: "MongoDB", role: "Isolation des bases de test & validation", icon: "mongo" },
          { name: "Laravel", role: "Protections CSRF, Sanctum & validation serveur", icon: "laravel" }
        ],
        tags: ["Jest", "Supertest", "Tests Unitaires", "Tests d'Intégration", "JWT", "OWASP"],
        image: "/images/services/service-security.jpg"
      },
      {
        id: "ui",
        num: "006",
        title: "FRONTEND REACT, NEXT.JS & DESIGN",
        subtitle: "Interfaces immersives, responsive & prototypage Figma / Canva",
        description: "Création d'interfaces web modernes avec React.js, Next.js, Vue.js, Tailwind CSS et Bootstrap, ainsi que les moteurs de templates EJS, Blade et Twig. Maquettage sur Figma et Canva.",
        longDescription: "Développement d'interfaces visuellement percutantes et accessibles sur mobile, tablette et desktop. Maîtrise complète du prototypage UI/UX sur Figma et Canva jusqu'à l'intégration pixel-perfect en React.js, Next.js, Vue.js ou via les moteurs de templates EJS, Blade et Twig.",
        deliverables: [
          "Applications React.js, Next.js et Vue.js réactives et fluides",
          "Design systems modulaires avec Tailwind CSS & Bootstrap",
          "Intégration de vues serveur avec EJS, Blade et Twig",
          "Prototypage et maquettes UI sur Figma & Canva",
          "Ergonomie responsive et micro-interactions soignées"
        ],
        technologies: [
          { name: "React.js", role: "Composants d'interface réactifs & Next.js", icon: "react" },
          { name: "Tailwind CSS", role: "Stylisation utilitaire moderne & design system", icon: "tailwind" },
          { name: "Vue.js", role: "Interfaces modulaires réactives", icon: "vue" },
          { name: "JavaScript ES6+", role: "Logique frontend moderne & HTML5/CSS3", icon: "js" }
        ],
        tags: ["React.js", "Next.js", "Vue.js", "Tailwind CSS", "EJS / Blade / Twig", "Figma"],
        image: "/images/services/service-ui.jpg"
      }
    ],
    projectsList: [
      {
        id: "revio",
        title: "REVIO",
        category: "/Web & NFC • Stage WLC",
        client: "WLC Marrakech",
        badge: "EXPÉRIENCE PRO • STAGE",
        period: "Juillet – Août 2026",
        summary: "API REST sécurisée sous Laravel & Sanctum, modélisation MySQL et interface React avec tableau de bord analytique et modération des avis.",
        description: "Conception et développement complet de la plateforme Revio (collecte d'avis clients via cartes NFC) lors de mon stage chez WLC Marrakech. Développement et sécurisation de l'API REST sous Laravel et Sanctum, modélisation de la base de données MySQL, et intégration d'une interface React avec tableau de bord analytique et modération des avis.",
        tech: ["Laravel", "Sanctum", "React.js", "MySQL", "API REST", "NFC"],
        image: "/images/projects/revio.jpg",
        githubUrl: "https://github.com/MoAmiine",
        aspect: "tall"
      },
      {
        id: "truckflow",
        title: "TRUCKFLOW",
        category: "/Supervision Logistique",
        client: "Projet Full-Stack MERN",
        badge: "PROJET PHARE",
        period: "2026",
        summary: "Supervision logistique : gestion des camions/remorques/pneumatiques, planification sans conflit, suivi carburant, scoring éco-conduite, bilan carbone CO2 et export PDF.",
        description: "Développement d'une application de supervision logistique : gestion des ressources (camions, remorques, pneumatiques), planification des missions sans conflit d'assignation, suivi kilométrique/carburant et reporting analytique (scoring éco-conduite, bilan carbone CO2, export PDF).",
        tech: ["React.js", "Node.js", "Express", "MongoDB", "Redis", "Docker", "JWT", "Tailwind CSS"],
        image: "/images/projects/truckflow.jpg",
        githubUrl: "https://github.com/MoAmiine/TruckFlow",
        aspect: "wide"
      },
      {
        id: "amateur2pro",
        title: "AMATEUR2PRO",
        category: "/Tournois E-Sport",
        client: "YouCode UM6P",
        badge: "APPLICATION WEB",
        period: "2026",
        summary: "Plateforme de gestion complète de tournois e-sport pour joueurs amateurs : création de tournois, équipes, matchs, scores et annonces.",
        description: "Développement d'une application web permettant la gestion complète de tournois e-sport pour joueurs amateurs : création de tournois, gestion des équipes, planification des matchs, saisie des scores et système d'annonces.",
        tech: ["Laravel", "Blade", "Tailwind CSS", "JavaScript", "MySQL", "MVC", "UML"],
        image: "/images/projects/amateur2pro.jpg",
        githubUrl: "https://github.com/MoAmiine/Amateur2pro",
        aspect: "tall"
      },
      {
        id: "munisport",
        title: "MUNISPORT",
        category: "/Portail Municipal",
        client: "YouCode UM6P",
        badge: "PROJET MAJEUR",
        period: "2026",
        summary: "Portail complet de réservation sportive municipale avec calcul tarifaire automatisé (Pass'Sport) et gestion des créneaux en temps réel.",
        description: "Développement d'un portail complet pour la ville, les associations et les citoyens : catalogue d'activités avec filtres avancés, calcul tarifaire automatisé (Pass'Sport, quotient familial, dégressivité), gestion des créneaux en temps réel et notifications de repêchage en file d'attente.",
        tech: ["Node.js", "PostgreSQL", "EJS", "find-my-way", "CSS3", "Architecture modulaire"],
        image: "/images/projects/munisport.jpg",
        githubUrl: "https://github.com/MoAmiine/MuniSport",
        aspect: "wide"
      }
    ],
    processSteps: [
      {
        step: "01",
        title: "ANALYSE & UML",
        desc: "Analyse des besoins en méthode Agile SCRUM (Jira, Trello) et modélisation UML complète sur LucidChart & Draw.io."
      },
      {
        step: "02",
        title: "CONCEPTION",
        desc: "Architecture MVC & Design Patterns (Repository, DTO, Factory, Builder, Singleton), schémas MySQL / PostgreSQL / MongoDB et cache Redis."
      },
      {
        step: "03",
        title: "DÉVELOPPEMENT",
        desc: "Développement Full-Stack propre (React, Next.js, Node.js, Nest.js, Laravel) avec authentification JWT/Sanctum et maquettes Figma."
      },
      {
        step: "04",
        title: "TESTS & CI/CD",
        desc: "Tests unitaires et d'intégration (Jest, Supertest), conteneurisation Docker et déploiement automatisé via CI/CD GitHub Actions."
      }
    ],
    whyChoosePoints: [
      {
        num: "01",
        title: "EXPÉRIENCE TERRAIN (WLC MARRAKECH)",
        desc: "Conception et déploiement complet de la plateforme NFC Revio en stage : API Laravel Sanctum, MySQL et dashboard analytique React."
      },
      {
        num: "02",
        title: "STACK MERN, NEXT.JS, NEST.JS & LARAVEL",
        desc: "Maîtrise complète du Full-Stack moderne (React, Next.js, Node, NestJS, Laravel) avec cache Redis et bases SQL/NoSQL."
      },
      {
        num: "03",
        title: "DESIGN PATTERNS & TESTS AUTOMATISÉS",
        desc: "Code maintenable grâce aux patterns (Repository, DTO, Factory, Builder, Singleton) et fiabilisé par Jest & Supertest."
      },
      {
        num: "04",
        title: "DEVOPS, CI/CD & SOFT SKILLS",
        desc: "Livraison continue via Docker & GitHub Actions, alliée à l'esprit d'équipe, l'adaptabilité, l'autonomie et la résolution de problèmes."
      }
    ],
    uiText: {
      nav: {
        projects: "PROJETS",
        services: "SERVICES",
        process: "MÉTHODE",
        contact: "CONTACT",
        discuss: "DISCUTER",
        cvTitle: "Consulter mon CV (PDF)",
        cvAria: "Consulter mon CV",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu",
        menuMain: "MENU PRINCIPAL",
        infoContact: "INFORMATIONS & CONTACT",
        proEmail: "Email professionnel",
        phoneWhatsapp: "Téléphone / WhatsApp",
        socialsCode: "Réseaux & Code",
        rightsReserved: "TOUS DROITS RÉSERVÉS",
        githubTitle: "Profil GitHub",
        linkedinTitle: "Profil LinkedIn"
      },
      hero: {
        pill: "DÉVELOPPEUR MERN STACK",
        school: "YOUCODE UM6P",
        letsTalk: "LET'S TALK",
        openContact: "Ouvrir le contact"
      },
      marquee: {
        label: "STACK UTILISÉE"
      },
      about: {
        pill: "DES PARCOURS NUMÉRIQUES MEILLEURS",
        schoolMeta: "YOUCODE (UM6P) • 2025–EN COURS",
        titleLines: ["MON IMPACT", "À TRAVERS", "L'EXPÉRIENCE"],
        roleBadge: "DÉVELOPPEUR FULL-STACK MERN",
        sectionLabel: "// PROFIL TECHNIQUE & VISION",
        subTextPrefix: "Conception d'applications web scalables, testées et sécurisées avec l'écosystème",
        and: "et",
        stageBadge: "STAGE WLC MARRAKECH • REVIO NFC (JUILLET–AOÛT 2026)"
      },
      services: {
        pill: "MES SERVICES",
        titleWords: ["SERVICES", "WEB", "PUISSANTS", "POUR", "VOTRE", "MARQUE."],
        hint: "CLIQUEZ SUR UN SERVICE POUR LES DÉTAILS",
        openBtn: "OUVRIR"
      },
      projects: {
        pill: "PORTFOLIO SÉLECTIONNÉ",
        titlePart1: "MES ",
        titlePart2: "PROJETS.",
        allProjects: "TOUS LES PROJETS"
      },
      process: {
        pill: "MA MÉTHODE DE TRAVAIL",
        titlePart1: "UN PROCESSUS RIGOUREUX ",
        titlePart2: "DE BOUT EN BOUT."
      },
      whyMe: {
        pill: "POURQUOI MOI",
        headline: "CONCENTRÉ SUR UN CODE QUI DONNE DES RÉSULTATS.",
        splitIndex: 4
      },
      footer: {
        pill: "DISPONIBLE POUR NOUVEAUX DÉFIS",
        headlinePrefix: "PARLONS",
        headlineSuffix: "-EN.",
        subHeadline: "CONSTRUISONS QUELQUE CHOSE D'EXTRAORDINAIRE.",
        copyTitle: "Copier l'adresse email",
        copiedToast: "Email copié :",
        cvButton: "CONSULTER LE CV (PDF)",
        directPhone: "Téléphone direct",
        proNetwork: "Réseau Professionnel",
        linkedinProfile: "Profil LinkedIn",
        locationLabel: "Localisation",
        currentStatus: "Statut actuel",
        navImpact: "Impact",
        navServices: "Services",
        navProjects: "Projets",
        navProcess: "Méthode",
        navWhyMe: "Pourquoi moi",
        backToTop: "Retour en haut",
        rights: "TOUS DROITS RÉSERVÉS."
      },
      modals: {
        closeAria: "Fermer la modale",
        closeEsc: "Fermer [ESC]",
        techSpecs: "SPÉCIFICATIONS TECHNIQUES & ARCHITECTURE",
        techUsed: "TECHNOLOGIES UTILISÉES",
        viewGithub: "VOIR LE CODE SOURCE GITHUB",
        serviceTag: "EXPERTISE TECHNIQUE",
        serviceAvail: "DISPONIBLE EN MISSION & PRODUCTION",
        serviceIntro: "PRÉSENTATION DU SERVICE",
        serviceIncluded: "CE QUI EST INCLUS DANS CE SERVICE",
        serviceLogos: "TECHNOLOGIES & LOGOS OFFICIELS",
        discussService: "DISCUTER DE CE SERVICE",
        cvBadge: "CURRICULUM VITAE // 2026",
        cvRole: "DÉVELOPPEUR FULL-STACK MERN & LARAVEL",
        cvDownload: "TÉLÉCHARGER LE CV",
        cvOpenPdf: "OUVRIR LE PDF"
      },
      cursor: {
        view: "VOIR"
      },
      backToTop: {
        aria: "Retour en haut de page",
        title: "Retour en haut",
        sr: "Haut de page"
      }
    }
  },
  en: {
    personalData: {
      ...sharedInfo,
      taglineSmall: "I BUILD SECURE, FAST, AND ELEGANT FULL-STACK WEB APPLICATIONS.",
      role: "MERN Stack Developer",
      status: "Actively seeking a Full-Time role (Contract / CDI)",
      statusSub: "Also available for Freelance projects",
      school: "YouCode UM6P (Youssoufia Campus)",
      location: "Marrakech / Youssoufia, Morocco",
      bio: "FULL-STACK WEB DEVELOPER SPECIALIZED IN THE MERN STACK (MONGODB, EXPRESS.JS, REACT, NODE.JS). I DESIGN AND BUILD COMPLETE WEB APPLICATIONS, FROM REACTIVE USER INTERFACES TO SOLID BACKEND ARCHITECTURES. RIGOROUS, HIGHLY AUTONOMOUS, AND ADAPTABLE, I AM COMMITTED TO CLEAN CODE, DESIGN PATTERNS, AND AUTOMATED TESTING (JEST/SUPERTEST), WITH A STRONG FOCUS ON APPLICATION SECURITY AND DATABASE OPTIMIZATION.",
      stats: [
        { number: "36+", label: "PROJECTS BUILT", sub: "GitHub & YouCode Repos" },
        { number: "02+", label: "YEARS OF ACTIVE EXPERTISE", sub: "MERN, NestJS & Laravel" },
        { number: "100%", label: "TESTING & CLEAN CODE", sub: "Jest / Supertest / OWASP" }
      ]
    },
    servicesData: [
      {
        id: "mern",
        num: "001",
        title: "FULL-STACK MERN DEVELOPMENT",
        subtitle: "Ultra-responsive & scalable end-to-end web applications",
        description: "End-to-end engineering of modern web applications combining Node.js / Express asynchronous power, MongoDB NoSQL flexibility, Redis caching, and React.js / Next.js interactivity.",
        longDescription: "I architect and deploy modular, production-ready MERN applications. Every layer is tuned for performance: client-side state management, JWT-secured RESTful APIs, Redis caching, and indexed Mongoose NoSQL schemas.",
        deliverables: [
          "High-speed Single Page (SPA) & SSR apps with React.js and Next.js",
          "Modular, high-availability RESTful APIs with Node.js & Express",
          "MongoDB NoSQL schemas with validation and Redis caching",
          "Robust JWT authentication and secure SameSite cookies",
          "Clean Code architecture using Design Patterns (Repository, DTO, Factory)"
        ],
        technologies: [
          { name: "React.js", role: "Dynamic user interfaces & reactive components", icon: "react" },
          { name: "Node.js", role: "High-performance asynchronous backend runtime", icon: "node" },
          { name: "Express.js", role: "REST API framework & middleware pipeline", icon: "express" },
          { name: "MongoDB", role: "Scalable NoSQL database & aggregations", icon: "mongo" },
          { name: "Docker", role: "Containerization for the MERN stack", icon: "docker" }
        ],
        tags: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Redis", "JWT"],
        image: "/images/services/service-mern.jpg"
      },
      {
        id: "docker",
        num: "002",
        title: "DEVOPS, DOCKER & CI/CD",
        subtitle: "Containerization, GitHub Actions & automated deployments",
        description: "Full containerization of multi-service architectures with Docker and automated CI/CD pipelines via GitHub Actions for reliable, reproducible deliveries.",
        longDescription: "Eliminate environment drift between development and production. I build lightweight multi-stage Dockerfiles, orchestrate multi-container stacks (React, Node/NestJS/Laravel, MongoDB/PostgreSQL, Redis), and automate testing and deployment pipelines with GitHub Actions.",
        deliverables: [
          "Optimized multi-stage Dockerfiles for minimal production images",
          "Multi-container orchestration with Docker Compose",
          "Automated CI/CD pipelines on GitHub Actions (lint, test, build)",
          "Isolated virtual networks and secure environment config (.env)",
          "Disciplined Git/GitHub workflow and code reviews"
        ],
        technologies: [
          { name: "Docker", role: "Containerization & reproducible environments", icon: "docker" },
          { name: "Git", role: "Version control & GitHub Actions CI/CD", icon: "git" },
          { name: "Node.js", role: "Containerized server applications", icon: "node" },
          { name: "MongoDB", role: "Persistent isolated database containers", icon: "mongo" }
        ],
        tags: ["Docker", "CI/CD", "GitHub Actions", "Git", "DevOps", "Linux"],
        image: "/images/services/service-security.jpg"
      },
      {
        id: "database",
        num: "003",
        title: "DATABASES, REDIS & UML",
        subtitle: "MongoDB, PostgreSQL, MySQL Architecture & UML Modeling",
        description: "Design and optimization of relational (MySQL, PostgreSQL) and NoSQL (MongoDB) databases, enhanced with Redis caching and UML modeling (LucidChart, Draw.io).",
        longDescription: "Platform reliability starts with solid data modeling. I craft performant MongoDB NoSQL schemas, normalized 3NF relational databases in PostgreSQL and MySQL, and integrate Redis to accelerate critical queries—all documented via UML in LucidChart and Draw.io.",
        deliverables: [
          "MongoDB NoSQL collection design & high-speed Redis caching",
          "Normalized relational schemas (3NF) in PostgreSQL & MySQL",
          "UML diagrams (Use Case, Class) in LucidChart & Draw.io",
          "Indexing strategies to slash query latency",
          "Referential integrity, transactions & SQL optimization"
        ],
        technologies: [
          { name: "MongoDB", role: "Document NoSQL database & high scalability", icon: "mongo" },
          { name: "PostgreSQL", role: "Advanced relational DBMS & strict integrity", icon: "postgres" },
          { name: "Node.js", role: "ODM/ORM connectors & Redis integration", icon: "node" },
          { name: "Docker", role: "Containerized database deployment", icon: "docker" }
        ],
        tags: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "UML / Draw.io", "LucidChart"],
        image: "/images/services/service-laravel.jpg"
      },
      {
        id: "laravel",
        num: "004",
        title: "LARAVEL, NEST.JS & DESIGN PATTERNS",
        subtitle: "Robust RESTful APIs, MVC, OOP & Architectural Patterns",
        description: "Structured backend development using Laravel (PHP) and Nest.js (Node.js). Strict OOP and Design Patterns: Builder, Factory, Singleton, Repository Pattern, and DTO.",
        longDescription: "Engineering maintainable and extensible enterprise backends with Laravel (Sanctum, Eloquent) and Nest.js. Every business layer relies on solid OOP principles and proven Design Patterns (Repository Pattern, DTO, Factory, Builder, Singleton) for clean, testable code.",
        deliverables: [
          "Modular MVC software architecture built on OOP principles",
          "Secured RESTful APIs with Laravel Sanctum or Nest.js / JWT",
          "Implementation of Design Patterns (Repository, DTO, Factory, Builder, Singleton)",
          "Role-based access control and strict request validation",
          "Comprehensive API documentation and testing"
        ],
        technologies: [
          { name: "Laravel", role: "Enterprise PHP framework & Sanctum auth", icon: "laravel" },
          { name: "PHP 8", role: "Modern object-oriented backend language", icon: "php" },
          { name: "PostgreSQL", role: "Robust relational database system", icon: "postgres" },
          { name: "Docker", role: "Isolated execution environment", icon: "docker" }
        ],
        tags: ["Laravel", "Nest.js", "PHP", "Design Patterns", "MVC / OOP", "Sanctum"],
        image: "/images/services/service-laravel.jpg"
      },
      {
        id: "security",
        num: "005",
        title: "TESTING (JEST / SUPERTEST) & SECURITY",
        subtitle: "Unit & integration testing combined with OWASP hardening",
        description: "Code reliability through unit and integration tests with Jest & Supertest, paired with application security hardening (JWT, strict validation, XSS, CSRF).",
        longDescription: "Software quality requires rigorous test coverage and security by design. I write automated unit and integration test suites with Jest and Supertest to validate every endpoint and business rule while enforcing OWASP protections.",
        deliverables: [
          "Unit and integration test suites using Jest & Supertest",
          "Automated REST endpoint validation and error handling tests",
          "Token-based security with JWT, HttpOnly & SameSite cookies",
          "Protection against XSS, CSRF, and injection vulnerabilities",
          "Automated test execution in CI/CD pipelines"
        ],
        technologies: [
          { name: "Node.js", role: "Jest & Supertest test runner environment", icon: "node" },
          { name: "Express.js", role: "HTTP integration testing & security middlewares", icon: "express" },
          { name: "MongoDB", role: "Isolated test databases & schema validation", icon: "mongo" },
          { name: "Laravel", role: "Built-in CSRF, Sanctum & server validation", icon: "laravel" }
        ],
        tags: ["Jest", "Supertest", "Unit Testing", "Integration Tests", "JWT", "OWASP"],
        image: "/images/services/service-security.jpg"
      },
      {
        id: "ui",
        num: "006",
        title: "FRONTEND REACT, NEXT.JS & DESIGN",
        subtitle: "Immersive responsive UIs & Figma / Canva prototyping",
        description: "Modern web interfaces with React.js, Next.js, Vue.js, Tailwind CSS, and Bootstrap, plus EJS, Blade, and Twig template engines. UI prototyping with Figma and Canva.",
        longDescription: "Building visually striking, accessible interfaces across mobile, tablet, and desktop. Full mastery from UI/UX prototyping in Figma and Canva to pixel-perfect implementation in React.js, Next.js, Vue.js, or server templates (EJS, Blade, Twig).",
        deliverables: [
          "Reactive and fluid React.js, Next.js, and Vue.js applications",
          "Modular design systems with Tailwind CSS & Bootstrap",
          "Server-rendered views with EJS, Blade, and Twig",
          "UI/UX prototyping and wireframes in Figma & Canva",
          "Responsive ergonomics and smooth micro-interactions"
        ],
        technologies: [
          { name: "React.js", role: "Reactive UI components & Next.js", icon: "react" },
          { name: "Tailwind CSS", role: "Modern utility styling & design systems", icon: "tailwind" },
          { name: "Vue.js", role: "Modular reactive interfaces", icon: "vue" },
          { name: "JavaScript ES6+", role: "Modern frontend logic & HTML5/CSS3", icon: "js" }
        ],
        tags: ["React.js", "Next.js", "Vue.js", "Tailwind CSS", "EJS / Blade / Twig", "Figma"],
        image: "/images/services/service-ui.jpg"
      }
    ],
    projectsList: [
      {
        id: "revio",
        title: "REVIO",
        category: "/Web & NFC • WLC Internship",
        client: "WLC Marrakech",
        badge: "PRO EXPERIENCE • INTERNSHIP",
        period: "July – August 2026",
        summary: "Secured REST API with Laravel & Sanctum, MySQL database modeling, and React interface featuring an analytics dashboard and review moderation.",
        description: "End-to-end design and development of the Revio platform (customer review collection via NFC cards) during my Full-Stack internship at WLC Marrakech. Built and secured the REST API with Laravel and Sanctum, modeled the MySQL database, and integrated a React interface with an analytics dashboard and review moderation.",
        tech: ["Laravel", "Sanctum", "React.js", "MySQL", "REST API", "NFC"],
        image: "/images/projects/revio.jpg",
        githubUrl: "https://github.com/MoAmiine",
        aspect: "tall"
      },
      {
        id: "truckflow",
        title: "TRUCKFLOW",
        category: "/Logistics Supervision",
        client: "Full-Stack MERN Project",
        badge: "FLAGSHIP PROJECT",
        period: "2026",
        summary: "Logistics supervision platform: fleet resource management (trucks, trailers, tires), conflict-free mission scheduling, fuel tracking, eco-driving score, CO2 footprint & PDF export.",
        description: "Development of a logistics supervision application: resource management (trucks, trailers, tires), conflict-free mission scheduling, mileage/fuel tracking, and analytical reporting (eco-driving scoring, CO2 carbon footprint, PDF export).",
        tech: ["React.js", "Node.js", "Express", "MongoDB", "Redis", "Docker", "JWT", "Tailwind CSS"],
        image: "/images/projects/truckflow.jpg",
        githubUrl: "https://github.com/MoAmiine/TruckFlow",
        aspect: "wide"
      },
      {
        id: "amateur2pro",
        title: "AMATEUR2PRO",
        category: "/E-Sports Tournaments",
        client: "YouCode UM6P",
        badge: "WEB APPLICATION",
        period: "2026",
        summary: "Complete e-sports tournament management platform for amateur players: tournament creation, team management, match scheduling, score tracking, and announcements.",
        description: "Development of a web application enabling complete management of e-sports tournaments for amateur players: tournament creation, team management, match scheduling, score entry, and an announcement system.",
        tech: ["Laravel", "Blade", "Tailwind CSS", "JavaScript", "MySQL", "MVC", "UML"],
        image: "/images/projects/amateur2pro.jpg",
        githubUrl: "https://github.com/MoAmiine/Amateur2pro",
        aspect: "tall"
      },
      {
        id: "munisport",
        title: "MUNISPORT",
        category: "/Municipal Portal",
        client: "YouCode UM6P",
        badge: "MAJOR PROJECT",
        period: "2026",
        summary: "Municipal sports booking portal with automated pricing engine (Pass'Sport, family quotient) and real-time slot management.",
        description: "Development of a complete portal for the city, associations, and citizens: activity catalog with advanced filters, automated pricing calculation (Pass'Sport, family quotient, sliding scale), real-time slot management, and waitlist notifications.",
        tech: ["Node.js", "PostgreSQL", "EJS", "find-my-way", "CSS3", "Modular Architecture"],
        image: "/images/projects/munisport.jpg",
        githubUrl: "https://github.com/MoAmiine/MuniSport",
        aspect: "wide"
      }
    ],
    processSteps: [
      {
        step: "01",
        title: "ANALYSIS & UML",
        desc: "Agile SCRUM requirement analysis (Jira, Trello) and full UML modeling using LucidChart & Draw.io."
      },
      {
        step: "02",
        title: "ARCHITECTURE",
        desc: "MVC & Design Patterns (Repository, DTO, Factory, Builder, Singleton), MySQL / PostgreSQL / MongoDB schemas, and Redis caching."
      },
      {
        step: "03",
        title: "DEVELOPMENT",
        desc: "Clean Full-Stack engineering (React, Next.js, Node.js, Nest.js, Laravel) with JWT/Sanctum auth and Figma prototypes."
      },
      {
        step: "04",
        title: "TESTING & CI/CD",
        desc: "Unit & integration testing (Jest, Supertest), Docker containerization, and automated CI/CD pipelines via GitHub Actions."
      }
    ],
    whyChoosePoints: [
      {
        num: "01",
        title: "REAL-WORLD INTERNSHIP (WLC MARRAKECH)",
        desc: "End-to-end delivery of the Revio NFC platform during internship: Laravel Sanctum REST API, MySQL, and React analytics dashboard."
      },
      {
        num: "02",
        title: "MERN, NEXT.JS, NEST.JS & LARAVEL",
        desc: "Full command of modern Full-Stack ecosystems (React, Next.js, Node, NestJS, Laravel) with Redis caching and SQL/NoSQL."
      },
      {
        num: "03",
        title: "DESIGN PATTERNS & AUTOMATED TESTS",
        desc: "Maintainable code via proven patterns (Repository, DTO, Factory, Builder, Singleton) backed by Jest & Supertest suites."
      },
      {
        num: "04",
        title: "DEVOPS, CI/CD & SOFT SKILLS",
        desc: "Continuous delivery with Docker & GitHub Actions, paired with strong teamwork, problem-solving, adaptability, and autonomy."
      }
    ],
    uiText: {
      nav: {
        projects: "PROJECTS",
        services: "SERVICES",
        process: "PROCESS",
        contact: "CONTACT",
        discuss: "LET'S TALK",
        cvTitle: "View my Resume (PDF)",
        cvAria: "View my Resume",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        menuMain: "MAIN MENU",
        infoContact: "INFO & CONTACT",
        proEmail: "Professional email",
        phoneWhatsapp: "Phone / WhatsApp",
        socialsCode: "Socials & Code",
        rightsReserved: "ALL RIGHTS RESERVED",
        githubTitle: "GitHub Profile",
        linkedinTitle: "LinkedIn Profile"
      },
      hero: {
        pill: "MERN STACK DEVELOPER",
        school: "YOUCODE UM6P",
        letsTalk: "LET'S TALK",
        openContact: "Go to contact"
      },
      marquee: {
        label: "TECH STACK"
      },
      about: {
        pill: "BUILDING BETTER DIGITAL EXPERIENCES",
        schoolMeta: "YOUCODE (UM6P) • 2025–PRESENT",
        titleLines: ["MY IMPACT", "THROUGH", "EXPERIENCE"],
        roleBadge: "FULL-STACK MERN DEVELOPER",
        sectionLabel: "// TECHNICAL PROFILE & VISION",
        subTextPrefix: "Engineering scalable, tested, and secure web applications across the",
        and: "and",
        stageBadge: "WLC MARRAKECH INTERNSHIP • REVIO NFC (JULY–AUG 2026)"
      },
      services: {
        pill: "MY SERVICES",
        titleWords: ["POWERFUL", "WEB", "SERVICES", "FOR", "YOUR", "BRAND."],
        hint: "CLICK ON A SERVICE FOR DETAILS",
        openBtn: "OPEN"
      },
      projects: {
        pill: "SELECTED PORTFOLIO",
        titlePart1: "FEATURED ",
        titlePart2: "PROJECTS.",
        allProjects: "ALL PROJECTS"
      },
      process: {
        pill: "MY WORKFLOW",
        titlePart1: "A RIGOROUS PROCESS ",
        titlePart2: "FROM START TO FINISH."
      },
      whyMe: {
        pill: "WHY CHOOSE ME",
        headline: "FOCUSED ON CLEAN CODE THAT DELIVERS RESULTS.",
        splitIndex: 4
      },
      footer: {
        pill: "AVAILABLE FOR NEW CHALLENGES",
        headlinePrefix: "LET'S ",
        headlineSuffix: "TALK.",
        subHeadline: "LET'S BUILD SOMETHING EXTRAORDINARY.",
        copyTitle: "Copy email address",
        copiedToast: "Email copied:",
        cvButton: "VIEW RESUME (PDF)",
        directPhone: "Direct phone",
        proNetwork: "Professional Network",
        linkedinProfile: "LinkedIn Profile",
        locationLabel: "Location",
        currentStatus: "Current status",
        navImpact: "Impact",
        navServices: "Services",
        navProjects: "Projects",
        navProcess: "Process",
        navWhyMe: "Why me",
        backToTop: "Back to top",
        rights: "ALL RIGHTS RESERVED."
      },
      modals: {
        closeAria: "Close modal",
        closeEsc: "Close [ESC]",
        techSpecs: "TECHNICAL SPECIFICATIONS & ARCHITECTURE",
        techUsed: "TECHNOLOGIES USED",
        viewGithub: "VIEW SOURCE CODE ON GITHUB",
        serviceTag: "TECHNICAL EXPERTISE",
        serviceAvail: "AVAILABLE FOR PRODUCTION & CONTRACTS",
        serviceIntro: "SERVICE OVERVIEW",
        serviceIncluded: "WHAT IS INCLUDED",
        serviceLogos: "TECHNOLOGIES & OFFICIAL STACK",
        discussService: "DISCUSS THIS SERVICE",
        cvBadge: "CURRICULUM VITAE // 2026",
        cvRole: "FULL-STACK MERN & LARAVEL DEVELOPER",
        cvDownload: "DOWNLOAD RESUME",
        cvOpenPdf: "OPEN PDF"
      },
      cursor: {
        view: "VIEW"
      },
      backToTop: {
        aria: "Back to top",
        title: "Back to top",
        sr: "Back to top"
      }
    }
  }
};

export function getPortfolioData(lang = 'fr') {
  return portfolioContent[lang] || portfolioContent.fr;
}

// Default FR exports for backward compatibility
export const personalData = portfolioContent.fr.personalData;
export const servicesData = portfolioContent.fr.servicesData;
export const projectsList = portfolioContent.fr.projectsList;
export const processSteps = portfolioContent.fr.processSteps;
export const whyChoosePoints = portfolioContent.fr.whyChoosePoints;
