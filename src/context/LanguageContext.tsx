import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'fr' | 'en';

export interface Translations {
  nav: {
    about: string;
    experience: string;
    education: string;
    projects: string;
    skills: string;
    certifications: string;
    life: string;
    blog: string;
    contact: string;
    cvFr: string;
    cvEn: string;
    quickSearch: string;
  };
  hero: {
    badge: string;
    availableBadge: string;
    portfolioBadge: string;
    copyEmail: string;
    copied: string;
    directInquiry: string;
    downloadCv: string;
    telemetryTitle: string;
    activeStatus: string;
    shortBio: string;
    headline: string;
    secondaryHeadline: string;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    focusTitle: string;
    focusItems: { title: string; desc: string }[];
  };
  experience: {
    badge: string;
    title: string;
    subtitle: string;
    viewPhotos: string;
    present: string;
    achievementsLabel: string;
    closeModal: string;
  };
  education: {
    badge: string;
    title: string;
    subtitle: string;
    diploma: string;
    honors: string;
    keyModules: string;
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    allFilter: string;
    viewCaseStudy: string;
    sourceCode: string;
    liveDemo: string;
    keyMetrics: string;
  };
  skills: {
    badge: string;
    title: string;
    subtitle: string;
    categories: {
      languages: string;
      backend: string;
      frontend: string;
      data: string;
      devops: string;
    };
  };
  certifications: {
    badge: string;
    title: string;
    subtitle: string;
    verifiedCredential: string;
    clickToVerify: string;
    leadershipTitle: string;
  };
  life: {
    badge: string;
    title: string;
    subtitle: string;
    close: string;
  };
  blog: {
    badge: string;
    title: string;
    subtitle: string;
    comingSoonBadge: string;
    notifyMe: string;
    readTime: string;
    plannedArticle: string;
    teaserTag: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendButton: string;
    sending: string;
    successMessage: string;
    locationLabel: string;
    directEmailLabel: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    backToTop: string;
  };
}

const translations: Record<Language, Translations> = {
  fr: {
    nav: {
      about: 'À propos',
      experience: 'Expérience',
      education: 'Formation',
      projects: 'Projets',
      skills: 'Compétences',
      certifications: 'Certifications',
      life: 'Moments',
      blog: 'Blog',
      contact: 'Contact',
      cvFr: 'CV (FR)',
      cvEn: 'CV (EN)',
      quickSearch: 'Recherche (Ctrl+K)'
    },
    hero: {
      badge: 'Portfolio Ingénieur',
      availableBadge: 'Disponible pour opportunités',
      portfolioBadge: 'Ingénierie Logicielle & Données',
      copyEmail: 'Copier mon email',
      copied: 'Email copié dans le presse-papiers',
      directInquiry: 'Me contacter',
      downloadCv: 'Télécharger CV',
      telemetryTitle: 'Télémétrie d’ingénierie',
      activeStatus: 'Actif',
      shortBio: "Jeune diplômé du Master Science et Ingénierie des Données (Mention Très Bien), spécialisé en systèmes multi-agents LLM, RAG et Data/IA de bout en bout. Rigoureux, autonome et doté d'un bon relationnel, je recherche une opportunité en Data & IA.",
      headline: 'Ingénieur Data & IA — Systèmes Multi-Agents',
      secondaryHeadline: 'Systèmes Multi-Agents, RAG & Data/IA de bout en bout'
    },
    about: {
      badge: 'Parcours & Vision',
      title: 'À propos de moi',
      subtitle: 'Conception de systèmes robustes, scalables et centrés sur la performance.',
      paragraphs: [
        'Ingénieur passionné par les systèmes distribués, les flux de données temps réel et l’ingénierie logicielle avancée. J’accorde une importance primordiale à la robustesse architecturale, à la maintenabilité du code et à l’impact opérationnel mesurable.',
        'De l’optimisation des chaînes de traitement de données à grande échelle au déploiement d’infrastructures cloud conteneurisées, je conçois des solutions pérennes conformes aux standards industriels les plus rigoureux.'
      ],
      focusTitle: 'Axes d’expertise prioritaires',
      focusItems: [
        { title: 'Architectures Distribuées', desc: 'Conception de microservices asynchrones, event-driven (Kafka) et tolérants aux pannes.' },
        { title: 'Big Data & Pipeline Streaming', desc: 'Traitement par lots et flux continus avec Apache Spark, PySpark et connecteurs optimisés.' },
        { title: 'IA & Systèmes Décisionnels', desc: 'Intégration d’algorithmes de Machine Learning et de modèles de langage (LLM) en production.' },
        { title: 'Fiabilité & DevOps', desc: 'Conteneurisation Docker, orchestration Kubernetes, CI/CD et surveillance proactive.' }
      ]
    },
    experience: {
      badge: 'Parcours Professionnel',
      title: 'Expérience Professionnelle',
      subtitle: 'Missions en entreprise et réalisations concrètes en ingénierie.',
      viewPhotos: 'Voir preuves & photos',
      present: 'Présent',
      achievementsLabel: 'Missions et réalisations clés',
      closeModal: 'Fermer'
    },
    education: {
      badge: 'Formation Académique',
      title: 'Formation & Diplômes',
      subtitle: 'Excellence académique en informatique, mathématiques et sciences de l’ingénieur.',
      diploma: 'Diplôme',
      honors: 'Mention / Distinctions',
      keyModules: 'Enseignements majeurs'
    },
    projects: {
      badge: 'Réalisations Concrètes',
      title: 'Projets Majeurs & Systèmes',
      subtitle: 'Systèmes de production, architectures distribuées et applications complètes.',
      allFilter: 'Tous les projets',
      viewCaseStudy: 'Étude de cas détaillée',
      sourceCode: 'Code source',
      liveDemo: 'Démo en ligne',
      keyMetrics: 'Indicateurs clés'
    },
    skills: {
      badge: 'Stack & Maîtrise Technique',
      title: 'Compétences Techniques',
      subtitle: 'Technologies et outils éprouvés en production, organisés par domaine d’application.',
      categories: {
        languages: 'Langages de Programmation',
        backend: 'Backend & Systèmes',
        frontend: 'Frontend & UI',
        data: 'Big Data, IA & Base de données',
        devops: 'DevOps, Cloud & Outils'
      }
    },
    certifications: {
      badge: 'Titres & Certifications',
      title: 'Certifications & Leadership',
      subtitle: 'Certifications officielles vérifiées et engagements d’impact associatif.',
      verifiedCredential: 'Certification Vérifiée',
      clickToVerify: 'Cliquer pour vérifier le titre officiel',
      leadershipTitle: 'Leadership & Impact Associatif'
    },
    life: {
      badge: 'Instants & Parcours',
      title: 'Moments & Photographies',
      subtitle: 'Aperçu photographique de mon environnement de travail, projets et engagements.',
      close: 'Fermer'
    },
    blog: {
      badge: 'Articles & Réflexions Techniques',
      title: 'Blog d’Ingénierie & Notes',
      subtitle: 'Retours d’expérience approfondis sur les systèmes distribués, architectures multi-agents et MLOps.',
      comingSoonBadge: 'Bientôt disponible',
      notifyMe: 'Être notifié de la sortie',
      readTime: 'Temps de lecture estimé',
      plannedArticle: 'Article en cours de rédaction',
      teaserTag: 'Ingénierie & R&D'
    },
    contact: {
      badge: 'Collaboration & Échanges',
      title: 'Contactez-moi',
      subtitle: 'Une opportunité d’ingénierie, un projet ou une question ? Échangeons directement.',
      nameLabel: 'Nom complet',
      emailLabel: 'Adresse email',
      subjectLabel: 'Sujet du message',
      messageLabel: 'Votre message',
      sendButton: 'Envoyer le message',
      sending: 'Transmission en cours...',
      successMessage: 'Message envoyé avec succès ! Je vous répondrai rapidement.',
      locationLabel: 'Localisation',
      directEmailLabel: 'Email direct'
    },
    footer: {
      rights: 'Tous droits réservés.',
      builtWith: 'Conçu avec précision logicielle, React & FastAPI.',
      backToTop: 'Haut de page'
    }
  },
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      education: 'Education',
      projects: 'Projects',
      skills: 'Skills',
      certifications: 'Certifications',
      life: 'Moments',
      blog: 'Blog',
      contact: 'Contact',
      cvFr: 'CV (FR)',
      cvEn: 'CV (EN)',
      quickSearch: 'Search (Ctrl+K)'
    },
    hero: {
      badge: 'Software Engineering Portfolio',
      availableBadge: 'Open to Opportunities',
      portfolioBadge: 'Software & Data Engineering',
      copyEmail: 'Copy Email',
      copied: 'Email copied to clipboard',
      directInquiry: 'Get in Touch',
      downloadCv: 'Download CV',
      telemetryTitle: 'Engineering Telemetry',
      activeStatus: 'Active',
      shortBio: 'Data Science & Engineering Master graduate (Highest Honors), specialized in end-to-end multi-agent LLM systems, RAG, and production Data/AI engineering.',
      headline: 'Data & AI Engineer — Multi-Agent Systems',
      secondaryHeadline: 'Multi-Agent Systems, RAG & End-to-End Data/AI'
    },
    about: {
      badge: 'Background & Principles',
      title: 'About Me',
      subtitle: 'Engineering robust, scalable, and performance-centric software solutions.',
      paragraphs: [
        'Software engineer passionate about distributed systems, real-time data streaming, and production-grade software design. I prioritize architectural durability, clean maintainable code, and tangible business impact.',
        'From high-throughput data processing pipelines to containerized cloud deployments, I build dependable solutions following rigorous engineering standards.'
      ],
      focusTitle: 'Primary Engineering Focus Areas',
      focusItems: [
        { title: 'Distributed Architectures', desc: 'Asynchronous event-driven microservices (Kafka) engineered for fault tolerance.' },
        { title: 'Big Data & Streaming Pipelines', desc: 'Batch and stream processing with Apache Spark, PySpark, and tuned storage engines.' },
        { title: 'AI & Decision Systems', desc: 'Production deployment of Machine Learning and Large Language Models (LLMs).' },
        { title: 'Reliability & DevOps', desc: 'Docker containerization, Kubernetes orchestration, robust CI/CD, and monitoring.' }
      ]
    },
    experience: {
      badge: 'Career History',
      title: 'Professional Experience',
      subtitle: 'Industry roles, engineering missions, and measurable impact.',
      viewPhotos: 'View Photos & Proof',
      present: 'Present',
      achievementsLabel: 'Key Missions and Accomplishments',
      closeModal: 'Close'
    },
    education: {
      badge: 'Academic Journey',
      title: 'Education & Degrees',
      subtitle: 'Rigorous engineering training in computer science, mathematics, and data systems.',
      diploma: 'Degree',
      honors: 'Honors / Distinction',
      keyModules: 'Core Coursework'
    },
    projects: {
      badge: 'Proven Implementations',
      title: 'Featured Engineering Systems',
      subtitle: 'Production software systems, distributed architectures, and full-stack solutions.',
      allFilter: 'All Projects',
      viewCaseStudy: 'Detailed Case Study',
      sourceCode: 'Source Code',
      liveDemo: 'Live Demo',
      keyMetrics: 'Key Metrics'
    },
    skills: {
      badge: 'Technical Proficiency',
      title: 'Technical Skills Matrix',
      subtitle: 'Production-proven technologies, frameworks, and tools categorized by engineering domain.',
      categories: {
        languages: 'Programming Languages',
        backend: 'Backend & Systems',
        frontend: 'Frontend & UI',
        data: 'Big Data, AI & Databases',
        devops: 'DevOps, Cloud & Tooling'
      }
    },
    certifications: {
      badge: 'Verified Credentials',
      title: 'Certifications & Leadership',
      subtitle: 'Official industry credentials and recognized extracurricular leadership.',
      verifiedCredential: 'Verified Credential',
      clickToVerify: 'Click to verify official credential',
      leadershipTitle: 'Leadership & Social Impact'
    },
    life: {
      badge: 'Moments & Highlights',
      title: 'Life & Photographic Moments',
      subtitle: 'Photographic snapshots of workspaces, campus collaborations, and tech milestones.',
      close: 'Close'
    },
    blog: {
      badge: 'Technical Writing & Architecture Notes',
      title: 'Engineering Blog & Insights',
      subtitle: 'In-depth writeups on distributed systems, multi-agent LLM reasoning graphs, and scalable MLOps.',
      comingSoonBadge: 'Coming Soon',
      notifyMe: 'Notify me upon release',
      readTime: 'Estimated read time',
      plannedArticle: 'Article in preparation',
      teaserTag: 'Engineering & R&D'
    },
    contact: {
      badge: 'Get In Touch',
      title: 'Contact & Collaboration',
      subtitle: 'Have an engineering challenge, an opportunity, or a project in mind? Let us connect.',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      subjectLabel: 'Subject',
      messageLabel: 'Your Message',
      sendButton: 'Send Message',
      sending: 'Sending...',
      successMessage: 'Message transmitted successfully! I will get back to you shortly.',
      locationLabel: 'Location',
      directEmailLabel: 'Direct Email'
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Engineered with software precision using React & FastAPI.',
      backToTop: 'Back to Top'
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('portfolio_language') as Language;
      return saved === 'en' ? 'en' : 'fr';
    } catch {
      return 'fr';
    }
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('portfolio_language', lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
