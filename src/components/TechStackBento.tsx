import React, { useState } from 'react';
import { 
  Layers, 
  Code2, 
  Server, 
  Database, 
  Terminal, 
  Layout, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TechIcon } from './TechIcons';

interface SkillItem {
  name: string;
  category: 'languages' | 'backend' | 'data' | 'devops' | 'frontend';
  featured?: boolean;
}

const ALL_SKILLS: SkillItem[] = [
  // Programming Languages
  { name: 'Python', category: 'languages', featured: true },
  { name: 'TypeScript', category: 'languages', featured: true },
  { name: 'Java', category: 'languages', featured: true },
  { name: 'SQL', category: 'languages', featured: true },
  { name: 'Bash', category: 'languages' },

  // Backend & Distributed Systems
  { name: 'FastAPI', category: 'backend', featured: true },
  { name: 'PyTorch', category: 'backend', featured: true },
  { name: 'Apache Kafka', category: 'backend', featured: true },
  { name: 'Apache Spark', category: 'backend', featured: true },
  { name: 'Spring Boot', category: 'backend' },

  // Big Data, AI & Databases
  { name: 'PostgreSQL', category: 'data', featured: true },
  { name: 'MongoDB', category: 'data', featured: true },
  { name: 'Redis', category: 'data', featured: true },
  { name: 'Neo4j', category: 'data', featured: true },
  { name: 'Scikit-learn', category: 'data', featured: true },
  { name: 'Ollama', category: 'data', featured: true },

  // DevOps & Cloud Engineering
  { name: 'Docker', category: 'devops', featured: true },
  { name: 'Kubernetes', category: 'devops', featured: true },
  { name: 'Git', category: 'devops', featured: true },
  { name: 'Linux', category: 'devops', featured: true },
  { name: 'Postman', category: 'devops' },

  // Frontend & UI
  { name: 'React', category: 'frontend', featured: true },
  { name: 'Next.js', category: 'frontend', featured: true },
  { name: 'Tailwind CSS', category: 'frontend', featured: true },
];

export const TechStackBento: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: language === 'fr' ? 'Toutes les compétences' : 'All Competencies', icon: Sparkles },
    { id: 'languages', label: t.skills.categories.languages, icon: Code2 },
    { id: 'backend', label: t.skills.categories.backend, icon: Server },
    { id: 'data', label: t.skills.categories.data, icon: Database },
    { id: 'devops', label: t.skills.categories.devops, icon: Terminal },
    { id: 'frontend', label: t.skills.categories.frontend, icon: Layout },
  ];

  const skillGroups = [
    {
      id: 'languages',
      title: t.skills.categories.languages,
      description: language === 'fr' ? 'Langages fondamentaux pour l’ingénierie logicielle et le traitement de données.' : 'Core programming languages for robust systems and data processing.',
      icon: Code2,
      skills: ALL_SKILLS.filter(s => s.category === 'languages')
    },
    {
      id: 'backend',
      title: t.skills.categories.backend,
      description: language === 'fr' ? 'Frameworks asynchrones, streaming distribué et orchestration IA.' : 'Asynchronous frameworks, distributed streaming, and AI orchestration.',
      icon: Server,
      skills: ALL_SKILLS.filter(s => s.category === 'backend')
    },
    {
      id: 'data',
      title: t.skills.categories.data,
      description: language === 'fr' ? 'Bases de données relationnelles, NoSQL, graphes et moteurs d’inférence.' : 'Relational, NoSQL, graph databases, and local vector stores.',
      icon: Database,
      skills: ALL_SKILLS.filter(s => s.category === 'data')
    },
    {
      id: 'devops',
      title: t.skills.categories.devops,
      description: language === 'fr' ? 'Conteneurisation, orchestration, environnements UNIX et observabilité.' : 'Containerization, orchestration, UNIX environments, and testing.',
      icon: Terminal,
      skills: ALL_SKILLS.filter(s => s.category === 'devops')
    },
    {
      id: 'frontend',
      title: t.skills.categories.frontend,
      description: language === 'fr' ? 'Interfaces web ergonomiques, dashboards HITL et applications réactives.' : 'Ergonomic user interfaces, HITL review dashboards, and reactive web apps.',
      icon: Layout,
      skills: ALL_SKILLS.filter(s => s.category === 'frontend')
    }
  ];

  const visibleGroups = selectedCategory === 'all'
    ? skillGroups
    : skillGroups.filter(g => g.id === selectedCategory);

  return (
    <section id="skills" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>{t.skills.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.skills.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-md">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                    : 'bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200/80 dark:border-white/5 shadow-2xs'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Clean, Well-Organized, Airy Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div 
                key={group.id} 
                className="bento-card p-6 flex flex-col justify-between space-y-5 hover:border-blue-500/40 transition-all shadow-xs"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 dark:border-white/10">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {group.title}
                      </h3>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {group.skills.length} {language === 'fr' ? 'technologies' : 'tools'}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 my-3 leading-relaxed">
                    {group.description}
                  </p>

                  {/* Clean Visual Logo Badges */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {group.skills.map((skill) => (
                      <div 
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5 hover:border-blue-500/40 hover:bg-slate-200/50 dark:hover:bg-white/[0.06] transition-all text-xs font-mono text-slate-800 dark:text-slate-200 shadow-2xs group/skill"
                      >
                        <TechIcon name={skill.name} className="w-4 h-4 shrink-0 group-hover/skill:scale-110 transition-transform" />
                        <span className="font-medium">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {language === 'fr' ? 'Éprouvé en production' : 'Production verified'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
