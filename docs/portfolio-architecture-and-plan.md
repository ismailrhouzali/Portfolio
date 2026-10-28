# Ismail's Personal Portfolio — Reference Analysis & Technical Architecture Plan

**Document Version:** 1.0.0  
**Target Engineer:** Ismail (AI & Data Engineer / Data Scientist / Full-Stack Developer)  
**Date:** October 2026  
**Status:** Approved for Implementation Planning  

---

## 1. Executive Summary & Reference Analysis

This document outlines the architectural and design blueprint for Ismail's modern personal portfolio. The concept synthesizes visual and structural patterns extracted directly from four benchmark developer portfolios:

### 1.1 Benchmark Portfolio Synthesis

| Reference Portfolio | Key Visual & Structural Highlights | Applied Portfolio Elements |
| :--- | :--- | :--- |
| **Mohamed Amakrane**<br>`mohamedamak.vercel.app` | • Floating frosted glass pill navigation bar (`backdrop-blur-md`)<br>• Asymmetric bento cards with soft border radii (`rounded-3xl`)<br>• Clean monochrome styling with minimalist micro-interactions<br>• Compact, icon-driven horizontal tech stack pill grid | • Floating pill nav with active tab indicator<br>• Bento container radius tokens (`24px` – `32px`)<br>• Subtle hover lift and border glow states |
| **Ayman El Hamioui**<br>`aymanelhamioui.me` | • Technical architectural grid background pattern<br>• Active availability indicator (pulsing green radar dot)<br>• Integrated keyboard command palette shortcut (`Ctrl + K`)<br>• Structured experience timeline with technology badges per role<br>• Instant "Copy email" action button with toast feedback | • Blueprint grid pattern with subtle radial mask<br>• Real-time status badge ("Available for AI & Data roles")<br>• `Ctrl + K` Quick Command Palette<br>• Interactive clipboard action for direct contact |
| **Cobalt Bento Folio**<br>`claude-directory.pulkitxm.com/...` | • Deep slate dark canvas punctuated by vibrant cobalt blue accents (`#2563EB`, `#3B82F6`)<br>• Asymmetric bento grid layouts combining wide hero cards with compact utility widgets<br>• Technical wordmarks, precision borders (`1px solid rgba(255,255,255,0.08)`)<br>• Animated SVG circular skill meters and engineering metric counters | • Curated Cobalt Blue color palette and glow effects<br>• Asymmetric 12-column grid system<br>• Engineering statistics ticker (Models deployed, pipelines built)<br>• Precision mono labels with `JetBrains Mono` |
| **NeatDev**<br>`neatdev.vercel.app` | • Modern engineering project showcases with live preview buttons and GitHub links<br>• Dense, high-signal project cards detailing architecture, tools, and technical outcomes<br>• Clean category tabs and readable technical typography | • Evidence-first project cards with metrics (latency reduction, accuracy, throughput)<br>• Modal / expandable deep-dives for project architectures |

---

## 2. Professional Positioning & Persona Strategy

### 2.1 Target Persona
* **Primary Title:** **AI & Data Engineer**
* **Secondary Title:** **Data Scientist / Machine Learning Engineer**
* **Specialized Capabilities:** LLM Application Developer (RAG, Agents, Fine-Tuning) & Python Backend / Full-Stack Developer (FastAPI, PyTorch, React, Vector Databases).

### 2.2 Core Narrative
> *"Bridging the gap between cutting-edge AI research and production-grade software engineering — architecting resilient data pipelines, scalable ML systems, and modern intelligent applications."*

---

## 3. Verified CV Data & Profile Ingestion

### 3.1 Verified Profile Information
* **Full Name:** **RHOUZALI ISMAIL** (Ismail Rhouzali)
* **Title:** **Ingénieur Data & IA — Systèmes Multi-Agents**
* **Location:** Rabat, Maroc
* **Contact:**
  * Phone: `(+212) 694-579386`
  * Email: `i.rhouzali@gmail.com`
  * LinkedIn: `linkedin.com/in/ismail-rhouzali`
  * GitHub: `github.com/ismailrhouzali`
* **Professional Summary:**
  > Jeune diplômé du Master Science et Ingénierie des Données (Mention Très Bien), spécialisé en systèmes multi-agents LLM, RAG et Data/IA de bout en bout. Rigoureux, autonome et doté d'un bon relationnel, à la recherche d'une opportunité en Data & IA.

### 3.2 Verified Education (Formation)
1. **2024 – 2026:** Master Science et Ingénierie des Données – Faculté des Sciences de Rabat – *Mention Très Bien*
2. **2021 – 2024:** Licence Sciences Mathématiques et Informatique – Faculté des Sciences de Rabat
3. **2020 – 2021:** Baccalauréat Sciences Physiques et Chimiques – Lycée Moulay Youssef, Rabat

### 3.3 Verified Professional Experience
* **Company:** Société Nationale de Radiodiffusion et de Télévision (SNRT) — DISI
* **Period:** Avril 2026 – Octobre 2026
* **Role:** Projet de Fin d’Études (PFE) — Ingénieur Data / IA stagiaire
* **Flagship Project:** **Système Multi-Agent de Génération Automatique de Contenus Journalistiques Multimodaux (SMAGCJM)**
  * *Overview:* 100% local multi-agent system generating verified articles in FR/AR/EN/ES with accompanying image & audio.
  * *Architecture (4 couches):* React (HITL), FastAPI + LangGraph, 9 agents spécialisés, ChromaDB / SearXNG / Ollama / Docker.
  * *Anti-hallucination loop:* Boucle NLI anti-hallucination (max 3 itérations), collecte multi-sources, reranking BM25, rédaction Fact-First, traduction et multimodal.
  * *Quantifiable Results:* 9/9 agents opérationnels, pipeline end-to-end 100%, TSR 100%, F1 Vérificateur 0.93, latence 18,47 min/article.
  * *Skills:* Python, LangGraph, FastAPI, React/TypeScript, ChromaDB, Ollama, Docker, RAG, NLI, LLM locaux.

### 3.4 Key Technical Projects (Projets Clés)
1. **Big Data Temps Réel : Détection d'Arythmie**
   * *Architecture:* Pipeline distribué (Kafka, Spark Streaming) pour traitement ECG en temps réel (< 500 ms).
   * *Models:* Modèles DL (ResNet1D) avec **98.5% de précision** sur ICENTIA11K (1 To).
   * *Serving:* Alertes temps réel via FastAPI & Streamlit.
2. **NLP : Classification Multilingue**
   * *Highlights:* Classification de 500k+ articles (précision **94%**) via AraBERT + XGBoost.
   * *Pipeline:* Pipeline complet de web scraping et nettoyage de données pour la langue arabe.
3. **Smart City : Optimisation & Prédiction du Trafic**
   * *Graph Modeling:* Modélisation du réseau routier (200k+ arcs) sous Neo4j.
   * *Deep Learning:* Prédiction de congestion spatio-temporelle par ST-GCN (GCN + GRU).
4. **Plateforme de Prédiction de Salaire**
   * *Model:* XGBoost (**88.5% de précision**) entraîné sur 49k+ profils et 267 features.
   * *Interface:* Dataviz interactive avec Streamlit.
5. **Application MERN & DevOps CI/CD**
   * *DevOps:* Pipeline CI/CD GitLab avec couverture de tests à **93%** et scan de sécurité SAST.
   * *Infra:* Conteneurisation Docker et orchestration Kubernetes.
6. **Tableau de Bord des Ventes & Business Intelligence**
   * *BI Architecture:* Power BI & SQL avec modélisation en schéma en étoile sur plus de **6M$+** de transactions.
   * *Analytics:* Reporting temps réel avec mesures DAX complexes.

### 3.5 Extracurricular Leadership (ENACTUS FSR CLUB)
* **2024 – 2025:** Chef de Cellule Multimédia — Encadrement des membres et suivi des réalisations médias.
* **2022 – 2023:** VP Communication — Gestion des réseaux sociaux et création de contenu graphique.
* **2021 – 2022:** Membre Actif — Participation active aux projets sociétaux PRO C et DIVERSITY COM.

### 3.6 Certifications & Languages
* **Certifications:**
  * The Machine Learning Process A-Z (365DataScience)
  * Data Cleaning and Preprocessing with pandas
  * Web Scraping and API Fundamentals in Python
  * Introduction to FastAPI (DataCamp)
* **Languages:** Arabe (Maternelle), Français (Intermédiaire B2), Anglais (Intermédiaire B1).

---

## 4. Design Token Specification

### 4.1 Typography

```css
/* Font Families */
--font-sans: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

/* Font Sizes & Line Heights */
--text-xs: 0.75rem;    /* 12px | line-height: 1rem */
--text-sm: 0.875rem;   /* 14px | line-height: 1.25rem */
--text-base: 1rem;     /* 16px | line-height: 1.5rem */
--text-lg: 1.125rem;   /* 18px | line-height: 1.75rem */
--text-xl: 1.25rem;    /* 20px | line-height: 1.75rem */
--text-2xl: 1.5rem;    /* 24px | line-height: 2rem */
--text-3xl: 1.875rem;  /* 30px | line-height: 2.25rem */
--text-4xl: 2.25rem;   /* 36px | line-height: 2.5rem */
--text-5xl: 3rem;      /* 48px | line-height: 1.1 */
```

### 4.2 Color Palette & Semantic Tokens

#### Dark Theme (Default)
```css
:root[data-theme="dark"] {
  /* Canvas & Surfaces */
  --bg-primary: #0A0D14;          /* Deep Obsidian slate */
  --bg-secondary: #0F1420;        /* Elevated card background */
  --bg-tertiary: #161C2C;         /* Sub-card / pill background */
  --bg-glass: rgba(15, 20, 32, 0.75);

  /* Borders & Dividers */
  --border-subtle: rgba(255, 255, 255, 0.07);
  --border-card: rgba(255, 255, 255, 0.12);
  --border-hover: rgba(59, 130, 246, 0.45);

  /* Cobalt Accents */
  --cobalt-500: #2563EB;          /* Primary Cobalt */
  --cobalt-400: #3B82F6;          /* Bright interactive Cobalt */
  --cobalt-600: #1D4ED8;          /* Active Cobalt press state */
  --cobalt-glow: rgba(37, 99, 235, 0.22);
  --cobalt-glow-strong: rgba(59, 130, 246, 0.4);

  /* Typography */
  --text-primary: #F8FAFC;        /* Slate-50 */
  --text-secondary: #94A3B8;      /* Slate-400 */
  --text-muted: #64748B;          /* Slate-500 */
  --text-accent: #60A5FA;         /* Cobalt-300 */

  /* Status */
  --status-available: #10B981;    /* Emerald pulse */
  --status-available-bg: rgba(16, 185, 129, 0.15);
}
```

#### Light Theme
```css
:root[data-theme="light"] {
  /* Canvas & Surfaces */
  --bg-primary: #F8FAFC;          /* Clean snow-slate */
  --bg-secondary: #FFFFFF;        /* Pure white cards */
  --bg-tertiary: #F1F5F9;         /* Slate-100 pills */
  --bg-glass: rgba(255, 255, 255, 0.82);

  /* Borders & Dividers */
  --border-subtle: rgba(0, 0, 0, 0.06);
  --border-card: rgba(0, 0, 0, 0.10);
  --border-hover: rgba(37, 99, 235, 0.5);

  /* Cobalt Accents */
  --cobalt-500: #1D4ED8;          /* High-contrast Cobalt */
  --cobalt-400: #2563EB;
  --cobalt-600: #1E40AF;
  --cobalt-glow: rgba(37, 99, 235, 0.12);
  --cobalt-glow-strong: rgba(37, 99, 235, 0.25);

  /* Typography */
  --text-primary: #0F172A;        /* Slate-900 */
  --text-secondary: #475569;      /* Slate-600 */
  --text-muted: #94A3B8;          /* Slate-400 */
  --text-accent: #1D4ED8;

  /* Status */
  --status-available: #059669;
  --status-available-bg: rgba(5, 150, 105, 0.12);
}
```

### 4.3 Border Radius, Shadows, and Spacing
* **Radii:**
  * Bento container cards: `var(--radius-3xl) = 24px` (or `28px` on wide screens)
  * Buttons & input controls: `var(--radius-xl) = 14px`
  * Pills & badges: `var(--radius-full) = 9999px`
* **Card Shadows:**
  * Standard: `0 10px 30px -10px rgba(0, 0, 0, 0.5)`
  * Cobalt Hover Glow: `0 12px 36px -8px rgba(37, 99, 235, 0.25)`
* **Icon Guidelines:**
  * **Strict Constraint:** Exclusively use `lucide-react` icons. Zero emojis.

---

## 5. Sitemap & Component Hierarchy

```
App Container
├── TopBar / FloatingNavbar
│   ├── MonogramBrand ("ISMAIL.DEV")
│   ├── DesktopNavLinks ("About", "Projects", "Stack", "Experience", "Contact")
│   ├── QuickSearchButton ("Ctrl+K")
│   └── ThemeToggle (Dark / Light switch)
│
├── CommandPaletteModal (Ctrl+K search dialog with fuzzy search)
│
├── Main Content Container (<main class="bento-container">)
│   │
│   ├── Section 1: Hero Bento Section
│   │   ├── PrimaryHeroCard (Col 1-8)
│   │   │   ├── AvailabilityBadge (Active pulsing dot + "Open for AI & Data Roles")
│   │   │   ├── DynamicHeadline ("Ismail — AI & Data Engineer")
│   │   │   ├── Subtitle & Specialization Pills (#MachineLearning, #LLMApps, #DataPipelines)
│   │   │   └── HeroActionButtons ("Explore Projects", "Download Resume", "Copy Email")
│   │   │
│   │   └── EngineeringStatsCard (Col 9-12)
│   │       ├── Metric Item 1: ML Models / Pipelines Deployed
│   │       ├── Metric Item 2: Production Codebases & Repos
│   │       ├── Metric Item 3: Key Core Competencies
│   │       └── Tech Spec Terminal Snippet (JetBrains Mono live status)
│   │
│   ├── Section 2: Core Expertise & Tech Stack Bento
│   │   ├── PillarCard: AI, Machine Learning & LLMs (Col 1-4)
│   │   ├── PillarCard: Data Engineering & Distributed Systems (Col 5-8)
│   │   └── PillarCard: Backend & Cloud Infrastructure (Col 9-12)
│   │   └── InteractiveTechGrid: Interactive categorised chips with official tech icons
│   │
│   ├── Section 3: Featured Projects Showcase (Asymmetric Bento Grid)
│   │   ├── FeaturedProjectCardLarge (Col 1-8): Primary flagship project with screenshot & metrics
│   │   ├── FeaturedProjectCardMedium (Col 9-12): LLM / RAG specialized application
│   │   ├── FeaturedProjectCardMedium (Col 1-6): Data Pipeline / ETL Platform
│   │   └── FeaturedProjectCardMedium (Col 7-12): Computer Vision or NLP Deep-dive
│   │
│   ├── Section 4: Experience & Education Bento
│   │   ├── CareerTimelineCard (Col 1-7): Detailed chronological roles, impact metrics, tech tags
│   │   └── EducationAndCertsCard (Col 8-12): Degree, CS coursework, credentials
│   │
│   └── Section 5: Contact & Action Bento
│       ├── CollaborativeCTACard (Col 1-7): Direct booking / pitch / message prompt
│       └── InteractiveContactCard (Col 8-12): Email copier, LinkedIn, GitHub, Location
│
└── SiteFooter
    ├── Copyright & Year
    ├── Tech Stack Citation ("Built with React, Vite & Modern CSS")
    └── Social Quick Links
```

---

## 6. Responsive Layout Plan (Bento 12-Column Grid)

### Breakpoint Strategy
* **Mobile (< 640px):** Single-column stacked cards (`col-span-12`), floating bottom or top compact bar, touch-friendly tap targets (`min 44px`).
* **Tablet (640px – 1024px):** 6-column or 12-column paired cards (`col-span-6`).
* **Desktop (≥ 1024px):** Full 12-column asymmetric bento layout with distinct col/row span hierarchy.

```
Desktop (12 Columns):
+-------------------------------------------------------+-------------------------+
| Hero: Profile, Title, Subtitle, CTA (col-span-8)      | Stats & Spec (col-sp-4) |
+---------------------------+---------------------------+-------------------------+
| AI & LLMs (col-span-4)    | Data Eng (col-span-4)     | Backend (col-span-4)    |
+-------------------------------------------------------+-------------------------+
| Flagship Project 1 (col-span-8)                       | Project 2 (col-span-4)  |
+-----------------------------------+-------------------+-------------------------+
| Project 3 (col-span-6)            | Project 4 (col-span-6)                      |
+-----------------------------------+---------------------------------------------+
| Experience Timeline (col-span-7)  | Education & Certs (col-span-5)              |
+-----------------------------------+---------------------------------------------+
| Contact CTA & Message Form (col-span-7) | Social & Channels (col-span-5)        |
+-----------------------------------------+---------------------------------------+
```

---

## 7. Content Data Model Specification

To ensure total separation of concerns, all portfolio content is strictly typed in TypeScript:

```typescript
export interface SocialLink {
  platform: 'github' | 'linkedin' | 'email' | 'x' | 'cv';
  url: string;
  label: string;
  icon: string; // Lucide icon name
}

export interface Metric {
  value: string;
  label: string;
  trend?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'AI / ML' | 'LLM & NLP' | 'Data Engineering' | 'Full-Stack';
  description: string;
  technicalHighlights: string[];
  metrics: Metric[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewImage?: string;
  featured: boolean;
  span: 'large' | 'medium' | 'small';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent: boolean;
  achievements: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level?: string;
    isPrimary?: boolean;
    icon?: string;
  }[];
}

export interface PortfolioData {
  owner: {
    name: string;
    provisionalTitles: string[];
    bio: string;
    status: {
      isAvailable: boolean;
      text: string;
    };
    location: string;
    avatarUrl?: string;
  };
  metrics: Metric[];
  skills: SkillCategory[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  socials: SocialLink[];
}
```

---

## 8. Local-Only Technical Architecture

### 8.1 Stack Selection
* **Core Runtime:** Vite + React (TypeScript).
* **Styling:** Modern Vanilla CSS with CSS Custom Properties (Tokens) & CSS Grid/Flexbox modules. (Maximum control, zero framework bloat, flawless performance).
* **Iconography:** `lucide-react` (Strict requirement: no emojis anywhere).
* **Typography:** Loaded locally or via Google Fonts (`Poppins` + `JetBrains Mono`).
* **Environment Boundaries:**
  * Local development only (`npm run dev`).
  * No remote deployment, no publishing to GitHub or external services.

---

## 9. Phased Implementation Roadmap

### Phase 1: Environment Setup & Design Tokens
1. Initialize Vite + React + TypeScript in workspace `c:\Users\ISMAIL\Desktop\portfolio`.
2. Configure typography imports (`Poppins` and `JetBrains Mono`).
3. Build complete design system tokens in `src/styles/tokens.css` (Colors, Radii, Shadows, Typography, Grid).
4. Establish Lucide icon infrastructure.

### Phase 2: Theme System & Navigation Shell
1. Implement persistent Theme Provider (`dark` default, `light` support with zero flash).
2. Build `FloatingNavbar` with frosted glass effect, section links, and active scroll spy.
3. Build `CommandPalette` (`Ctrl + K`) for instant navigation and quick actions.

### Phase 3: Content Architecture & Hero Bento Section
1. Create `src/data/portfolioData.ts` adhering to the verified data model.
2. Build `HeroSection` (Asymmetric layout, pulsing availability radar, action buttons).
3. Build `EngineeringStatsCard` with animated numbers and JetBrains Mono tech specs.

### Phase 4: Core Project Showcase (Evidence-Driven)
1. Build `ProjectsGrid` featuring 12-column asymmetric bento cards.
2. Implement category filter tabs (AI/ML, Data Engineering, LLMs, Full-Stack).
3. Add project architecture dialog / deep-dive drawer with technical highlights and metric chips.

### Phase 5: Technical Stack, Experience & Education Bento
1. Build categorized Skills Bento with interactive tag highlights.
2. Build Experience Timeline with company badges, impact metrics, and tech pills.
3. Build Education & Credentials card.

### Phase 6: Contact Bento, Polish & Verification
1. Build interactive Contact Bento with one-click email copier + toast notification.
2. Full accessibility review (keyboard navigation, focus states, ARIA roles, contrast).
3. Responsive validation across Mobile, Tablet, and Desktop screen widths.
