export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  role: string;
  duration: string;
  github: string;
  demo: string | null;
  image: string;
  features: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    name: "KërFlow — SaaS de Gestion Locative",
    description:
      "Plateforme SaaS conçue de A à Z pour les agences immobilières au Sénégal : automatisation de l'encaissement des loyers, vérification par IA (Google Gemini) des reçus Wave et Orange Money envoyés via WhatsApp, et génération automatique de documents PDF personnalisés.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase", "Google Gemini", "Tailwind CSS"],
    role: "Fondatrice & Développeuse Full-Stack",
    duration: "2026",
    github: "https://github.com/jarrah-web",
    demo: null,
    image: "/images/kerflow.jpg",
    features: [
      "Vérification automatisée par IA (Google Gemini) des reçus Wave et Orange Money reçus sur WhatsApp",
      "Génération automatique de 4 types de PDF personnalisés (quittances, reçus de caution, contrats de bail, relevés propriétaires)",
      "Gestion locative multi-agences (immeubles, lots, baux)",
      "Alertes de préavis à 60 jours et rappels d'impayés automatisés"
    ]
  },
  {
    id: 2,
    name: "Plateforme de dépôt de mémoires",
    description:
      "Application web de gestion et de dépôt de mémoires académiques structurée autour de 3 rôles (étudiant, enseignant, administrateur), permettant le suivi d'avancement, l'encadrement et la validation des soutenances.",
    technologies: ["Next.js", "Node.js", "Tailwind CSS", "MySQL"],
    role: "Développeuse Full-Stack",
    duration: "02/2026 – 05/2026",
    github: "https://github.com/jarrah-web/gestion_etudiant",
    demo: null,
    image: "/images/redaction-memoir.jpg",
    features: [
      "Gestion des 3 rôles : étudiant, enseignant/encadreur et administrateur",
      "Dépôt de versions de mémoires et suivi de l'avancement",
      "Planification des séances d'encadrement et composition du jury",
      "Bibliothèque numérique et archivage des mémoires validés"
    ]
  },
  {
    id: 3,
    name: "Marketplace EPF",
    description:
      "Plateforme web e-commerce développée en binôme avec React : catalogue de produits, authentification des utilisateurs, gestion dynamique du panier d'achat et suivi des commandes.",
    technologies: ["React", "JavaScript", "CSS"],
    role: "Développeuse Front-End (Binôme)",
    duration: "06/2026 – 07/2026",
    github: "https://github.com/jarrah-web/frontend_marketplace_epf",
    demo: null,
    image: "/images/marketplace-epf.jpg",
    features: [
      "Catalogue de produits responsive et filtrable",
      "Authentification et gestion de session utilisateur",
      "Panier d'achat dynamique et récapitulatif de commande",
      "Interface structurée et adaptée mobile/desktop"
    ]
  },
  {
    id: 4,
    name: "Auto-École Numérique",
    description:
      "Application numérique conçue pour les auto-écoles permettant la digitalisation du cahier de code, la diffusion d'alertes de sécurité routière et l'apprentissage par vidéos de conduite.",
    technologies: ["JavaScript", "HTML5", "CSS3"],
    role: "Développeuse Full-Stack",
    duration: "2026",
    github: "https://github.com/jarrah-web/auto-ecole",
    demo: null,
    image: "/images/auto-ecole.jpg",
    features: [
      "Digitalisation du cahier de code de la route",
      "Diffusion d'alertes de sécurité routière",
      "Modules d'apprentissage par vidéos de conduite",
      "Suivi de progression des apprenants"
    ]
  },
  {
    id: 5,
    name: "Module de gestion des tâches",
    description:
      "Application web de gestion de tâches personnelle développée avec Laravel, intégrant authentification sécurisée, récupération de mot de passe par email et protection des routes.",
    technologies: ["Laravel", "PHP", "MySQL", "CSS"],
    role: "Développeuse Backend & Full-Stack",
    duration: "2026",
    github: "https://github.com/jarrah-web/projetEber",
    demo: null,
    image: "/images/gestion-taches.jpg",
    features: [
      "Inscription et connexion sécurisées",
      "Récupération de mot de passe par email",
      "Protection des routes utilisateur",
      "CRUD complet des tâches et suivi d'état"
    ]
  },
  {
    id: 6,
    name: "Application Mobile Flutter",
    description:
      "Application mobile cross-platform développée en binôme avec Flutter, mettant en pratique la navigation multi-écrans et la structuration de composants mobiles.",
    technologies: ["Flutter", "Dart", "Mobile"],
    role: "Développeuse Mobile (Binôme)",
    duration: "2026",
    github: "https://github.com/jarrah-web/projet_flutter_binome",
    demo: null,
    image: "/images/projet-flutter.jpg",
    features: [
      "Interface mobile cross-platform",
      "Navigation structurée entre écrans",
      "Composants UI réutilisables",
      "Développement collaboratif sous Git"
    ]
  }
];
