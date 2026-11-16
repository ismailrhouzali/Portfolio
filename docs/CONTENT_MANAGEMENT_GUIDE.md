# Guide de Gestion du Contenu et des Médias (Sans Base de Données)

Ce portfolio fonctionne désormais selon une **architecture 100% statique et orientée fichiers**. 
Il ne nécessite **aucune base de données (SQLite supprimée)**, **aucun serveur backend à exécuter**, et offre une latence de chargement instantanée (0ms).

Tout le contenu est centralisé dans deux emplacements clairs :
1. **Les fichiers statiques et médias** : dans le dossier `public/` (CV, photos, logos, captures).
2. **Les données, textes et projets** : dans le dossier `src/data/` (fichiers TypeScript typés).

---

## 1. Arborescence des Dossiers Médias (`public/`)

```text
public/
├── cv/                                    # Documents PDF téléchargeables
│   ├── cv-ismail-rhouzali.pdf             # CV principal
│   ├── cv-ismail-rhouzali-fr.pdf          # Version française
│   └── cv-ismail-rhouzali-en.pdf          # Version anglaise
├── images/                                # Photos et visuels principaux
│   ├── ismail.png                         # Photo de profil du Hero
│   ├── logo_snrt.png                      # Logo SNRT
│   ├── fsr_invisible.png                  # Logo Faculté des Sciences
│   └── projects/                          # Captures d'écran et schémas projets
├── logos/
│   ├── institutions/                      # Logos universités, entreprises, partenaires
│   │   ├── snrt.svg, um5.svg, datacamp.svg, enactus.svg, moulay_youssef.svg, etc.
│   └── tech/                              # Logos technologies
│       ├── python.svg, docker.svg, react.svg, fastapi.svg, kafka.svg, etc.
└── photos/                                # Photos d'équipe, ateliers et vie associative
    ├── enactus_competition.jpg, enactus_workshop.jpg, snrt_engineering.jpg, etc.
```

---

## 2. Comment Mettre à Jour les Médias

### A. Remplacer ou Mettre à Jour le CV (PDF)
1. Exportez votre nouveau CV au format PDF.
2. Déposez-le dans le dossier `public/cv/` sous le nom approprié :
   - Pour le français : `public/cv/cv-ismail-rhouzali-fr.pdf` (et copier sous `cv-ismail-rhouzali.pdf` pour le CV principal).
   - Pour l'anglais : `public/cv/cv-ismail-rhouzali-en.pdf`.
3. Le bouton de téléchargement du site prend automatiquement en compte le nouveau fichier sans toucher au code.

### B. Mettre à Jour votre Photo de Profil
1. Déposez votre nouvelle photo dans `public/images/ismail.png`.
2. Si vous souhaitez changer le nom ou l'extension du fichier (ex: `profil.jpg`) :
   - Ouvrez [src/data/portfolioData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/portfolioData.ts).
   - Modifiez la propriété `portraitUrl` dans `personalProfile` :
     ```ts
     portraitUrl: '/images/profil.jpg',
     ```

### C. Ajouter des Images ou Captures pour un Projet
1. Déposez vos images dans `public/images/projects/` (ex: `smart-city-architecture.png`).
2. Référencez le chemin `/images/projects/smart-city-architecture.png` dans [src/data/caseStudyData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/caseStudyData.ts).

---

## 3. Comment Modifier le Contenu Textuel et Technique

Tous les contenus sont structurés dans [src/data/portfolioData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/portfolioData.ts) et [src/data/caseStudyData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/caseStudyData.ts).

### A. Profil, Titre, Contact et Liens
Ouvrez [src/data/portfolioData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/portfolioData.ts), objet `personalProfile` :
```ts
export const personalProfile: PersonalProfile = {
  name: 'RHOUZALI ISMAIL',
  headline: 'Ingénieur Data & IA — Systèmes Multi-Agents',
  location: 'Rabat, Maroc',
  email: 'i.rhouzali@gmail.com',
  phone: '(+212) 694-579386',
  githubUrl: 'https://github.com/ismailrhouzali',
  linkedinUrl: 'https://linkedin.com/in/ismail-rhouzali',
  shortBio: 'Jeune diplômé du Master Science et Ingénierie des Données (Mention Très Bien)...',
  // ...
};
```

### B. Ajouter ou Modifier un Projet (Bento + Détails)
1. **Dans la liste principale** [src/data/portfolioData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/portfolioData.ts) (tableau `projects`) :
```ts
{
  id: 'mon-nouveau-projet',
  title: 'Titre du Projet',
  category: 'Multi-Agent', // 'Multi-Agent' | 'Data / IA' | 'Big Data' | 'Full-Stack' | 'BI & Analytics'
  summary: 'Description courte résumée en 1 phrase.',
  technologies: ['Python', 'LangGraph', 'Docker'],
  githubUrl: 'https://github.com/ismailrhouzali/...',
  liveUrl: 'https://...',
  isFeatured: true,
  // ...
}
```
2. **Dans le Hub d'Étude de Cas Technique** [src/data/caseStudyData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/caseStudyData.ts) :
Ajoutez ou modifiez l'entrée sous la clé `'mon-nouveau-projet'` avec l'architecture complète, la méthodologie IA/ML, les métriques mesurées, et les questions de révision pour entretien technique.

### C. Modifier les Compétences Techniques (6 Piliers)
Dans [src/data/portfolioData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/portfolioData.ts), tableau `skillGroups` :
```ts
{
  id: 'agents',
  title: 'Systèmes Multi-Agents & LLM',
  skills: [
    { name: 'LangGraph', level: 'Advanced' },
    { name: 'RAG', level: 'Advanced' },
    // ...
  ]
}
```

### D. Modifier l'Expérience Professionnelle
Dans [src/data/portfolioData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/portfolioData.ts), tableau `experiences` :
```ts
{
  id: 'snrt-pfe-2026',
  role: 'Projet de Fin d\'Études (PFE) — Ingénieur Data / IA stagiaire',
  company: 'Société Nationale de Radiodiffusion et de Télévision (SNRT) — DISI',
  location: 'Rabat, Maroc',
  startDate: 'Avril 2026',
  endDate: 'Octobre 2026',
  highlights: [
    'SMAGCJM : système multi-agent 100% local pour générer des articles vérifiés...',
    // ...
  ],
  technologies: ['Python', 'LangGraph', 'FastAPI', 'Docker', 'ChromaDB', 'Ollama']
}
```

### E. Modifier la Formation Académique
Dans [src/data/portfolioData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/portfolioData.ts), tableau `educations` :
```ts
{
  id: 'master-fsr-2026',
  degree: 'Master Science et Ingénierie des Données',
  institution: 'Faculté des Sciences de Rabat (FSR)',
  period: '2024 – 2026',
  description: 'Mention Très Bien.',
  relevantCourses: ['Multi-Agent Systems', 'Deep Learning', 'Distributed Systems']
}
```

### F. Certifications et Vie Associative
Dans [src/data/portfolioData.ts](file:///c:/Users/ISMAIL/Desktop/portfolio/src/data/portfolioData.ts) :
- Tableau `certifications` pour les certifications (DataCamp, OpenClassrooms, etc.).
- Tableau `achievements` pour l'engagement associatif (Enactus FSR, etc.).

---

## 4. Tester et Déployer

Après avoir modifié vos fichiers :

1. **Tester en local** :
   ```bash
   npm run dev
   ```
   Ouvrez `http://localhost:5173`. Vos modifications sont visibles en direct grâce au Hot Module Replacement (HMR).

2. **Vérifier le build de production** :
   ```bash
   npm run build
   ```
   *(La compilation prend moins de 2 secondes).*

3. **Publier vos modifications sur GitHub** :
   ```bash
   git add .
   git commit -m "Mise à jour du CV et des projets"
   git push origin main
   ```
