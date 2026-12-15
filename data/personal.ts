export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Education {
  id: number;
  degree: string;
  school: string;
  location: string;
  period: string;
  status: string;
  description: string;
  highlights: string[];
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  file?: string;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const personalData = {
  about: {
    title: "À propos de moi",
    name: "Mame Diarra Dieng",
    shortName: "Mame Diarra",
    role: "Développeuse Full-Stack | Systèmes d’Information, Automatisation & Support IT",
    shortRole: "Développeuse Full-Stack",
    location: "Dakar, Sénégal",
    email: "diengmamediarra372@gmail.com",
    github: "https://github.com/jarrah-web",
    githubHandle: "github.com/jarrah-web",
    linkedin: "https://www.linkedin.com/in/mamediarra-dieng-19b092306/",
    linkedinHandle: "linkedin.com/in/mamediarra-dieng-19b092306",
    subtext: "Diplômée en Conception des Systèmes d'Information (EPF Africa)",
    description:
      "Développeuse Full-Stack (Next.js, NestJS, TypeScript, Laravel, PostgreSQL), diplômée en Conception des Systèmes d'Information (EPF Africa, 2026). Fondatrice de KërFlow, un SaaS de gestion locative avec vérification IA des paiements Wave et Orange Money.",
    bioParagraphs: [
      "Développeuse Full-Stack diplômée en Conception des Systèmes d'Information (EPF Africa, 2026), je suis passionnée par les technologies numériques et la conception de solutions innovantes répondant à des besoins concrets.",
      "Fondatrice de KërFlow, une plateforme SaaS de gestion locative au Sénégal, j'ai également livré en méthode Agile un module de gestion d'infrastructures géolocalisées (Yeesal) chez Khidma Systems Consulting et piloté le déploiement de l'application mobile SENTINELLE PRIX auprès de 400 volontaires du Ministère du Commerce chez SYCAD.",
      "Mon parcours académique et mes expériences m'ont permis de maîtriser le développement web et mobile (Next.js, NestJS, React, Laravel, TypeScript, Go, Flutter), les bases de données (PostgreSQL, MySQL), l'automatisation des processus avec n8n, ainsi que le support IT et l'administration systèmes et réseaux.",
      "Lauréate de la 2e place au Pink Hackathon « Debug le Cancer » (Zone01 Dakar), je porte un intérêt particulier aux systèmes d'information, à la cybersécurité, à la gouvernance numérique et à l'intelligence artificielle."
    ],
    keyCompetencies: [
      "Développement Full-Stack (Web & Mobile)",
      "Conception des Systèmes d'Information & SIG",
      "Bases de données : PostgreSQL, MySQL, Prisma, Supabase",
      "Automatisation des processus avec n8n & APIs IA (Gemini)",
      "Support IT, déploiement applicatif et formation utilisateurs",
      "Administration réseau et système (Linux, Windows)",
      "Cybersécurité, gouvernance numérique et IA"
    ]
  },
  skillCategories: [
    {
      category: "Développement Web & Mobile",
      items: ["Next.js", "React", "NestJS", "TypeScript", "JavaScript", "Laravel", "PHP", "Node.js", "Go", "Flutter", "Tailwind CSS"]
    },
    {
      category: "Systèmes d'Information & Données",
      items: ["PostgreSQL", "MySQL", "SQL Server", "Prisma", "Supabase", "Modélisation UML / Merise", "API REST"]
    },
    {
      category: "Automatisation, Support IT & Réseau",
      items: ["n8n", "Déploiement applicatif", "Support N1 & formation", "Administration réseau & système", "Linux / Kali Linux", "Docker", "Git / GitHub", "Vercel"]
    },
    {
      category: "IA, Sécurité & Méthodes",
      items: ["API Google Gemini", "ChatGPT & Claude", "Cybersécurité & Protection des données", "Méthode Agile / Scrum"]
    }
  ] as SkillCategory[],
  education: [
    {
      id: 1,
      degree: "Licence en Conception des Systèmes d'Information",
      school: "EPF Africa — École Supérieure Polytechnique",
      location: "Dakar, Sénégal",
      period: "2023 – 2026",
      status: "Diplômée",
      description: "Formation complète en conception des systèmes d'information, développement d'applications, bases de données, systèmes et réseaux.",
      highlights: [
        "Développement Full-Stack (Web & Mobile)",
        "Bases de données relationnelles, non relationnelles et objets",
        "Modélisation UML / Merise et architecture logicielle",
        "Gestion de projets agiles et travail en équipe"
      ]
    },
    {
      id: 2,
      degree: "Baccalauréat Général — Série S2",
      school: "Lycée d'Enseignement Général de Diourbel",
      location: "Diourbel, Sénégal",
      period: "2023",
      status: "Obtenu",
      description: "Formation scientifique axée sur les mathématiques, les sciences physiques et les sciences de la vie et de la Terre.",
      highlights: []
    }
  ] as Education[],
  certifications: [
    {
      id: 1,
      title: "Comprendre le numérique aujourd'hui",
      issuer: "Institut des Algorithmes du Sénégal (IAS)",
      date: "18 nov. 2026",
      credentialId: "IAS-2026-263787E7"
    },
    {
      id: 2,
      title: "Communication professionnelle digitale",
      issuer: "Institut des Algorithmes du Sénégal (IAS)",
      date: "12 nov. 2026",
      credentialId: "IAS-2026-F4231A8D"
    },
    {
      id: 3,
      title: "Introduction à la cybersécurité",
      issuer: "Institut des Algorithmes du Sénégal (IAS)",
      date: "10 nov. 2026",
      credentialId: "IAS-2026-F6702CCF"
    },
    {
      id: 4,
      title: "Les outils IA pour la productivité",
      issuer: "Institut des Algorithmes du Sénégal (IAS)",
      date: "10 nov. 2026",
      credentialId: "IAS-2026-B431DC42"
    },
    {
      id: 5,
      title: "Sécurité en ligne et protection des données",
      issuer: "Institut des Algorithmes du Sénégal (IAS)",
      date: "6 nov. 2026",
      credentialId: "IAS-2026-1B035307"
    },
    {
      id: 6,
      title: "Maîtriser ChatGPT et Claude",
      issuer: "Institut des Algorithmes du Sénégal (IAS)",
      date: "2 nov. 2026",
      credentialId: "IAS-2026-BC529444"
    },
    {
      id: 7,
      title: "L'IA au quotidien",
      issuer: "Institut des Algorithmes du Sénégal (IAS)",
      date: "2 nov. 2026",
      credentialId: "IAS-2026-A82A9975"
    },
    {
      id: 8,
      title: "Comprendre les données",
      issuer: "Institut des Algorithmes du Sénégal (IAS)",
      date: "2 nov. 2026",
      credentialId: "IAS-2026-2E37829C"
    },
    {
      id: 9,
      title: "Formation en Intelligence Artificielle — Programme Tech Ki",
      issuer: "Orange Digital Center (Sonatel)",
      date: "2023 – 2024",
      file: "/certificates/attestation-tech-ki.pdf"
    }
  ] as Certification[],
  experiences: [
    {
      id: 1,
      title: "Stagiaire Support IT et Déploiement applicatif",
      company: "SYCAD — Application mobile SENTINELLE PRIX",
      location: "Dakar, Sénégal",
      period: "10/2026 – 12/2026",
      type: "Stage",
      description:
        "Déploiement opérationnel et support technique de l'application mobile SENTINELLE PRIX auprès des agents et volontaires du Ministère du Commerce.",
      achievements: [
        "Déployé l'application auprès de 400 volontaires du Ministère du Commerce, autonomes en 4 semaines via des formations en groupe et un accompagnement terrain",
        "Fiabilisé la collecte des prix et des stocks sur le terrain (90 % de données synchronisées sans erreur) en supervisant chaque cycle de synchronisation",
        "Résolu 70 % des incidents de niveau 1 et escaladé les cas techniques complexes au chef de projet après diagnostic"
      ],
      technologies: ["Support IT", "Déploiement mobile", "Formation utilisateurs", "Synchronisation de données"]
    },
    {
      id: 2,
      title: "Stagiaire Développeuse Full Stack et Conception IT",
      company: "Khidma Systems Consulting — Projet Yeesal",
      location: "Dakar, Sénégal",
      period: "04/2026 – 06/2026",
      type: "Stage",
      description:
        "Conception et développement en méthode Agile de Yeesal, plateforme de digitalisation du recensement et de la gestion territoriale des quartiers.",
      achievements: [
        "Livré en méthode Agile le module web de gestion des infrastructures (opérations CRUD complètes) en NestJS",
        "Permis le signalement d'anomalies géolocalisées avec photo (4 types de signalement) via capture photographique et coordonnées GPS",
        "Automatisé l'affectation des interventions au technicien le plus proche grâce à un SIG, supprimant l'attribution manuelle"
      ],
      technologies: ["NestJS", "TypeScript", "SIG / Géolocalisation", "Agile"]
    },
    {
      id: 3,
      title: "Stagiaire en Communication et Relations publiques",
      company: "Mots Rales",
      location: "Dakar, Sénégal",
      period: "05/2026 – 07/2026",
      type: "Stage",
      description:
        "Prospection B2B et appui organisationnel lors d'événements institutionnels.",
      achievements: [
        "Prospection B2B par courrier électronique auprès d'entreprises partenaires",
        "Accueil, orientation des visiteurs et appui logistique lors d'événements"
      ],
      technologies: ["Communication B2B", "Gestion événementielle"]
    },
    {
      id: 4,
      title: "Stagiaire Développeuse Web",
      company: "NTS (Nexus Tech Stacks)",
      location: "Dakar, Sénégal",
      period: "02/2026 – 03/2026",
      type: "Stage",
      description:
        "Conception et intégration front-end du site vitrine de l'entreprise.",
      achievements: [
        "Réalisation de 5 pages du site vitrine de l'entreprise en HTML, CSS et JavaScript"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript"]
    },
    {
      id: 5,
      title: "Participante — Pink Hackathon « Debug le Cancer » (2e place)",
      company: "Zone01 Dakar",
      location: "Dakar, Sénégal",
      period: "24 – 26 oct. 2025",
      type: "Hackathon",
      description:
        "Conception collaborative d'une plateforme web de sensibilisation sur le cancer du sein et du col de l'utérus en temps limité.",
      achievements: [
        "Intégration d'une carte interactive des centres de dépistage, d'un chatbot intelligent et d'un questionnaire de suivi",
        "2e place remportée parmi les équipes participantes"
      ],
      technologies: ["Développement Web", "Cartographie interactive", "Chatbot IA"]
    },
    {
      id: 6,
      title: "Stagiaire Administration Réseaux et Systèmes",
      company: "Sénégal Numérique",
      location: "Sénégal",
      period: "08/2025 – 09/2025",
      type: "Stage",
      description:
        "Supervision, maintenance des infrastructures informatiques et administration système.",
      achievements: [
        "Supervision et maintenance des infrastructures informatiques",
        "Configuration réseau et opérations d'administration système"
      ],
      technologies: ["Administration Système", "Réseaux", "Linux"]
    }
  ] as Experience[]
};
