# Ismail Rhouzali — Data & AI Engineer Portfolio

A modern, high-performance, evidence-driven personal portfolio engineered with **React 19**, **TypeScript**, **Tailwind CSS**, and **Vite**.

Designed to showcase production-grade architectures in **Autonomous Multi-Agent Systems**, **Distributed Real-Time Streaming**, **Domain-Specific NLP**, and **Full-Stack AI Engineering**.

---

## Technical Stack & Engineering Foundation

- **Frontend Core**: React 19, TypeScript, Tailwind CSS (v4), Vite.
- **Visuals & Typography**: Lucide React iconography, JetBrains Mono & Inter typography, CSS blueprint grid canvas.
- **Internationalization**: Persistent bilingual state (French / English) with instantaneous language switching across all sections.
- **Architecture**: 100% file-based static architecture with zero database or backend requirements, ultra-fast 0ms initial load.
- **AI & Big Data Competencies**: LangGraph, Ollama, PyTorch, PySpark, Kafka, Redis, Neo4j, scikit-learn, Docker.

---

## Content & Media Management Guide

For complete instructions on adding, updating, or removing CV PDFs, images, projects, skills, or experiences, see the comprehensive guide:
👉 **[Content Management Guide](docs/CONTENT_MANAGEMENT_GUIDE.md)**

---

## Key Engineering Highlights

### 1. Flagship Engineering Projects
- **SMAG-CJM (SNRT DISI)**:
  - 100% locally-hosted multi-agent system orchestrating 9 specialized agents (Information Collection, BM25 Reranker, Fact-First Drafter, NLI Verifier, Multilingual Translators, Audio Synthesizer, and Visual Prompt Generator).
  - Automated anti-hallucination feedback loop using Natural Language Inference (NLI) achieving a 0.93 F1 verifier score.
- **Distributed Real-Time Financial Fraud Detection Engine**:
  - High-throughput streaming pipeline processing 10,000+ transactions/sec via Apache Kafka and PySpark Structured Streaming.
  - Sub-50ms hybrid inference combining LightGBM gradient boosting with Neo4j graph fraud rings and Redis feature store caching.
- **Legal-Bert Moroccan Judicial Intelligence & Semantic Search**:
  - Domain fine-tuned Arabic & French legal transformer model covering 80,000+ Moroccan appellate decisions.
  - Sub-30ms semantic retrieval over 2.4M statute tokens powered by FAISS vector indexing and hybrid lexical-semantic reranking.

### 2. Interactive Architectural Topology Visualizer
- Visual node topology renderer illustrating real-time data flows, multi-agent reasoning paths, and distributed infrastructure layers.
- Interactive deep-dive modal detailing problem statements, system architectures, mathematical formulas, key engineering challenges, and benchmark metrics.

### 3. Compact "Instants" Photo Decks
- 3-photo interactive fan-out cards with squircle geometry, depth shadows, and fluid hover mechanics.
- Integrated across Professional Experience, ENACTUS Community Mandates, and the Life & Photography gallery.

### 4. Bilingual Internationalization (FR / EN)
- Complete dual-language content with reactive toggle, preserving user preference in local storage.
- Bilingual Curriculum Vitae documents downloadable directly from the hero section (`cv-ismail-rhouzali-fr.pdf` and `cv-ismail-rhouzali-en.pdf`).

---

## Repository Structure

```
portfolio/
├── public/                     # Static assets, CVs, photos, and icons
│   ├── cv/                     # Downloadable Curriculum Vitae PDFs (FR, EN)
│   ├── images/                 # Profile images & project captures
│   ├── logos/                  # Tech & institution logos (SNRT, UM5, Moulay Youssef, etc.)
│   └── photos/                 # Interactive photography & event gallery
├── src/
│   ├── components/             # Bento architecture components & interactive sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ProjectsBento.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   ├── TechStackBento.tsx
│   │   ├── CertificationsAchievementsBento.tsx
│   │   ├── ContactSection.tsx
│   │   ├── InstantsStack.tsx
│   │   └── Navbar.tsx
│   ├── context/                # Theme and Language internationalization providers
│   ├── data/                   # Single source of truth for portfolio data & case studies
│   │   ├── portfolioData.ts    # Profile, projects list, skills, experience, education
│   │   └── caseStudyData.ts    # Deep case studies & technical interview questions
│   ├── App.tsx                 # Root application composition & view router
│   ├── main.tsx                # Entry point
│   └── index.css               # Design system tokens and custom utilities
├── docs/                       # Content management and architecture documentation
│   └── CONTENT_MANAGEMENT_GUIDE.md
└── package.json
```

---

## Getting Started Locally

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm**

### Installation & Execution

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ismailrhouzali/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```
   The production-ready assets will be generated in the `dist/` directory.

---

## Contact & Connect

- **Engineer**: Ismail Rhouzali
- **Title**: Data & AI Engineer
- **Location**: Rabat, Morocco
- **Email**: [i.rhouzali@gmail.com](mailto:i.rhouzali@gmail.com)
- **LinkedIn**: [linkedin.com/in/ismail-rhouzali](https://linkedin.com/in/ismail-rhouzali)
- **GitHub**: [github.com/ismailrhouzali](https://github.com/ismailrhouzali)
