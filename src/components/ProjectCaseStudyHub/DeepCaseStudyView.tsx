import React, { useState } from 'react';
import type { Project } from '../../types/portfolio';
import { 
  FileText, 
  Target, 
  ListChecks, 
  Layers, 
  Cpu, 
  Database, 
  Code2, 
  Sparkles, 
  AlertTriangle, 
  BarChart3, 
  TrendingUp, 
  UserCheck, 
  CheckCircle2,
  Copy, 
  Check, 
  Terminal, 
  Workflow, 
  Server, 
  Network
} from 'lucide-react';

interface DeepCaseStudyViewProps {
  project: Project;
}

export const DeepCaseStudyView: React.FC<DeepCaseStudyViewProps> = ({ project }) => {
  const caseStudy = project.caseStudy;
  const [activeSection, setActiveSection] = useState<string>('architecture');
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    caseStudy?.technicalModules?.[0]?.id || ''
  );

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const sections = [
    { id: 'overview', label: 'A. Overview & Role', icon: FileText, hasContent: !!caseStudy?.overview },
    { id: 'problem', label: 'B. Problem & Context', icon: Target, hasContent: !!caseStudy?.problemContext },
    { id: 'objectives', label: 'C. Objectives & Specs', icon: ListChecks, hasContent: !!caseStudy?.objectivesRequirements },
    { id: 'architecture', label: 'D. System Architecture', icon: Layers, hasContent: !!caseStudy?.systemArchitecture },
    { id: 'techstack', label: 'E. Technology Stack', icon: Cpu, hasContent: !!(caseStudy?.techStackDetails && caseStudy.techStackDetails.length > 0) },
    { id: 'dataprocessing', label: 'F. Data Pipeline', icon: Database, hasContent: !!caseStudy?.dataProcessing },
    { id: 'modules', label: 'G. Technical Deep Dive', icon: Code2, hasContent: !!(caseStudy?.technicalModules && caseStudy.technicalModules.length > 0) },
    { id: 'aiml', label: 'H. AI / ML Methodology', icon: Sparkles, hasContent: !!caseStudy?.aimlMethodology },
    { id: 'challenges', label: 'I. Challenges & Decisions', icon: AlertTriangle, hasContent: !!(caseStudy?.challengesDecisions && caseStudy.challengesDecisions.length > 0) },
    { id: 'results', label: 'J. Results & Evaluation', icon: BarChart3, hasContent: !!caseStudy?.resultsEvaluation },
    { id: 'limitations', label: 'K. Limitations & Future', icon: TrendingUp, hasContent: !!caseStudy?.limitationsFuture },
    { id: 'contributions', label: 'L. Personal Contributions', icon: UserCheck, hasContent: !!caseStudy?.personalContribution },
  ].filter(s => s.hasContent);

  const currentModule = caseStudy?.technicalModules?.find(m => m.id === selectedModuleId) || caseStudy?.technicalModules?.[0];

  return (
    <div className="space-y-6">
      {/* Sticky Top Horizontal Navigation Pills for Sections A through L */}
      <div className="sticky top-20 z-20 py-2.5 px-3 rounded-2xl bg-secondary/90 border border-card backdrop-blur-lg shadow-lg flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {sections.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all duration-150 ${
                activeSection === s.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 border border-blue-400/30'
                  : 'text-secondary hover:text-primary hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Sections */}
      <div className="p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-card shadow-2xl backdrop-blur-md">
        {/* =========================================================================
            A. PROJECT OVERVIEW
           ========================================================================= */}
        {activeSection === 'overview' && caseStudy?.overview && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section A
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Vue d'Ensemble &amp; Périmètre du Projet</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <span className="text-xs text-muted block mb-1">Domaine &amp; Spécialité</span>
                <span className="text-sm font-semibold text-primary">{caseStudy.overview.domain}</span>
              </div>
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <span className="text-xs text-muted block mb-1">Durée &amp; Période</span>
                <span className="text-sm font-semibold text-primary">{caseStudy.overview.durationDates}</span>
              </div>
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <span className="text-xs text-muted block mb-1">Nature du Projet</span>
                <span className="text-sm font-semibold text-primary">{caseStudy.overview.projectTypeNature}</span>
              </div>
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <span className="text-xs text-muted block mb-1">Mon Rôle Exact</span>
                <span className="text-sm font-semibold text-primary">{caseStudy.overview.exactRole}</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
              <h4 className="text-sm font-bold text-primary mb-3 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span>Contributions Majeures Réalisées</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-secondary">
                {caseStudy.overview.contributionsSummary.map((c, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-2" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* =========================================================================
            B. PROBLEM STATEMENT & CONTEXT
           ========================================================================= */}
        {activeSection === 'problem' && caseStudy?.problemContext && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section B
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Problématique &amp; Contexte Métier</h2>
            </div>

            <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
              <h4 className="text-sm font-bold text-rose-400 mb-2">Le Problème Traité</h4>
              <p className="text-sm text-secondary leading-relaxed font-sans">
                {caseStudy.problemContext.problemStatement}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <h5 className="text-xs font-bold text-primary mb-1">Utilisateurs Cibles</h5>
                <p className="text-xs text-secondary leading-relaxed">{caseStudy.problemContext.targetUsers}</p>
              </div>
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <h5 className="text-xs font-bold text-primary mb-1">Contexte Métier &amp; Organisationnel</h5>
                <p className="text-xs text-secondary leading-relaxed">{caseStudy.problemContext.businessContext}</p>
              </div>
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <h5 className="text-xs font-bold text-primary mb-1">Contexte Technique &amp; Contraintes Matérielles</h5>
                <p className="text-xs text-secondary leading-relaxed">{caseStudy.problemContext.technicalContext}</p>
              </div>
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <h5 className="text-xs font-bold text-primary mb-1">Pourquoi ce Projet Était Nécessaire</h5>
                <p className="text-xs text-secondary leading-relaxed">{caseStudy.problemContext.whyNecessary}</p>
              </div>
            </div>

            {caseStudy.problemContext.existingSolutionsLimitations && (
              <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
                <h4 className="text-sm font-bold text-primary mb-3">Limites Critiques des Solutions Existantes</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-secondary">
                  {caseStudy.problemContext.existingSolutionsLimitations.map((lim, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-2" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            C. OBJECTIVES & REQUIREMENTS
           ========================================================================= */}
        {activeSection === 'objectives' && caseStudy?.objectivesRequirements && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section C
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Objectifs, Spécifications &amp; Contraintes</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
                <h4 className="text-sm font-bold text-emerald-400 mb-3 flex items-center gap-2">
                  <ListChecks className="w-4 h-4" />
                  <span>Exigences Fonctionnelles (FR)</span>
                </h4>
                <ul className="space-y-2 text-xs text-secondary">
                  {caseStudy.objectivesRequirements.functionalRequirements.map((fr, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                      <span>{fr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
                <h4 className="text-sm font-bold text-blue-400 mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  <span>Exigences Non-Fonctionnelles (NFR)</span>
                </h4>
                <ul className="space-y-2 text-xs text-secondary">
                  {caseStudy.objectivesRequirements.nonFunctionalRequirements.map((nfr, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5" />
                      <span>{nfr}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
                <h4 className="text-sm font-bold text-amber-400 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Contraintes Techniques</span>
                </h4>
                <ul className="space-y-2 text-xs text-secondary">
                  {caseStudy.objectivesRequirements.technicalConstraints.map((tc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                      <span>{tc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
                <h4 className="text-sm font-bold text-purple-400 mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  <span>Critères d'Acceptation Formels</span>
                </h4>
                <ul className="space-y-2 text-xs text-secondary">
                  {caseStudy.objectivesRequirements.acceptanceCriteria.map((ac, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 mt-1.5" />
                      <span>{ac}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            D. SYSTEM ARCHITECTURE
           ========================================================================= */}
        {activeSection === 'architecture' && caseStudy?.systemArchitecture && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section D
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Architecture Système &amp; Spécification des Composants</h2>
              <p className="text-xs text-muted mt-1">{caseStudy.systemArchitecture.summary}</p>
            </div>

            {/* Component breakdown cards with Inputs, Outputs, Responsibilities, Dependencies */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-primary flex items-center gap-2">
                <Workflow className="w-4 h-4 text-blue-400" />
                <span>Spécification Modulaire des Composants</span>
              </h4>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {caseStudy.systemArchitecture.components.map((comp) => (
                  <div key={comp.id} className="p-5 rounded-2xl bg-tertiary/70 border border-subtle flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-primary font-mono">{comp.name}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {comp.id}
                        </span>
                      </div>
                      <p className="text-xs text-secondary leading-relaxed mb-4">{comp.description}</p>

                      <div className="grid grid-cols-2 gap-3 text-[11px] mb-3">
                        <div className="p-2.5 rounded-xl bg-card border border-subtle">
                          <span className="text-muted font-mono block mb-1 uppercase tracking-wider text-[10px]">Inputs</span>
                          <span className="text-primary">{comp.inputs.join(', ')}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-card border border-subtle">
                          <span className="text-muted font-mono block mb-1 uppercase tracking-wider text-[10px]">Outputs</span>
                          <span className="text-primary">{comp.outputs.join(', ')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-subtle text-[11px] space-y-1">
                      <div>
                        <strong className="text-muted">Responsabilités :</strong>{' '}
                        <span className="text-secondary">{comp.responsibilities.join(' • ')}</span>
                      </div>
                      <div>
                        <strong className="text-muted">Dépendances :</strong>{' '}
                        <span className="text-blue-300 font-mono">{comp.dependencies.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Data flow & Inter-component communication */}
            <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
              <h4 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                <Network className="w-4 h-4 text-emerald-400" />
                <span>Flux de Données &amp; Protocoles d'Échange</span>
              </h4>
              <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans mb-3">
                {caseStudy.systemArchitecture.dataFlowDescription}
              </p>
              <div className="p-3 rounded-xl bg-card border border-subtle text-xs text-muted">
                <strong className="text-primary">Communication Inter-Composants :</strong>{' '}
                {caseStudy.systemArchitecture.interComponentCommunication}
              </div>
            </div>

            {/* Infrastructure & Execution Environment */}
            <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
              <h4 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                <Server className="w-4 h-4 text-purple-400" />
                <span>Infrastructure &amp; Environnement d'Exécution</span>
              </h4>
              <p className="text-xs sm:text-sm text-secondary leading-relaxed font-mono">
                {caseStudy.systemArchitecture.infrastructureEnvironment}
              </p>
            </div>
          </div>
        )}

        {/* =========================================================================
            E. TECHNOLOGY STACK MATRIX
           ========================================================================= */}
        {activeSection === 'techstack' && caseStudy?.techStackDetails && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section E
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Matrice Décisionnelle de la Stack Technologique</h2>
              <p className="text-xs text-muted mt-1">
                Pourquoi chaque outil a été retenu, alternatives étudiées et concepts sous-jacents.
              </p>
            </div>

            <div className="space-y-4">
              {caseStudy.techStackDetails.map((tech, i) => (
                <div key={i} className="p-5 rounded-2xl bg-tertiary/60 border border-subtle space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-primary font-mono">{tech.name}</span>
                      {tech.version && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {tech.version}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-muted font-sans font-medium">{tech.role}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    <strong className="text-primary">Justification du Choix :</strong> {tech.whySelected}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-card border border-subtle">
                      <strong className="text-emerald-400 block mb-1">Avantages Clés :</strong>
                      <ul className="space-y-1 text-muted">
                        {tech.pros?.map((p, idx) => <li key={idx}>✓ {p}</li>)}
                      </ul>
                    </div>
                    <div className="p-3 rounded-xl bg-card border border-subtle">
                      <strong className="text-rose-400 block mb-1">Inconvénients &amp; Compromis :</strong>
                      <ul className="space-y-1 text-muted">
                        {tech.cons?.map((c, idx) => <li key={idx}>✗ {c}</li>)}
                      </ul>
                    </div>
                  </div>

                  {tech.keyConceptsToUnderstand && tech.keyConceptsToUnderstand.length > 0 && (
                    <div className="pt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-muted font-mono mr-1">Concepts à Maîtriser :</span>
                      {tech.keyConceptsToUnderstand.map((c, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-tertiary text-blue-300 border border-subtle">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
            F. DATA & PROCESSING
           ========================================================================= */}
        {activeSection === 'dataprocessing' && caseStudy?.dataProcessing && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section F
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Ingénierie des Données &amp; Pipeline de Traitement</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <span className="text-xs text-muted block mb-1">Source du Dataset</span>
                <span className="text-sm font-semibold text-primary">{caseStudy.dataProcessing.datasetSource}</span>
              </div>
              <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle">
                <span className="text-xs text-muted block mb-1">Taille &amp; Structure</span>
                <span className="text-sm font-semibold text-primary">{caseStudy.dataProcessing.datasetSizeStructure}</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
              <h4 className="text-sm font-bold text-primary mb-3">Étapes de Nettoyage &amp; Prétraitement</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-secondary">
                {caseStudy.dataProcessing.preprocessingSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-2" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
              <h4 className="text-sm font-bold text-primary mb-2">Méthodologie d'Entraînement &amp; de Test</h4>
              <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans">
                {caseStudy.dataProcessing.trainingTestingMethodology}
              </p>
            </div>
          </div>
        )}

        {/* =========================================================================
            G. TECHNICAL DEEP DIVE (MODULES & CODE)
           ========================================================================= */}
        {activeSection === 'modules' && caseStudy?.technicalModules && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section G
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Deep Dive Technique par Module &amp; Code Réel</h2>
            </div>

            {/* Module selection tabs */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-subtle">
              {caseStudy.technicalModules.map((mod) => (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${
                    (currentModule?.id === mod.id)
                      ? 'bg-blue-600 text-white shadow-md border border-blue-400/30'
                      : 'bg-tertiary text-secondary hover:text-primary border border-subtle'
                  }`}
                >
                  {mod.name}
                </button>
              ))}
            </div>

            {/* Selected Module Detail */}
            {currentModule && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-tertiary/70 border border-subtle">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400 block">
                      Type : {currentModule.type}
                    </span>
                    <h3 className="text-lg font-bold text-primary">{currentModule.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {currentModule.importantConcepts.map((c, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-card text-blue-300 border border-subtle">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-tertiary/50 border border-subtle">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2 font-mono">Fonction &amp; Implémentation</h4>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans">
                    {currentModule.implementationExplanation}
                  </p>
                </div>

                {/* Code Snippets */}
                {currentModule.codeSnippets && currentModule.codeSnippets.length > 0 && (
                  <div className="space-y-4">
                    {currentModule.codeSnippets.map((snippet, idx) => {
                      const snippetId = `${currentModule.id}-snippet-${idx}`;
                      return (
                        <div key={idx} className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl">
                          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                              <Terminal className="w-3.5 h-3.5 text-blue-400" />
                              <span className="font-semibold">{snippet.title}</span>
                              <span className="text-[10px] text-slate-500 uppercase">({snippet.language})</span>
                            </div>
                            <button
                              onClick={() => copyToClipboard(snippet.code, snippetId)}
                              className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/80 hover:bg-slate-700 transition-colors"
                            >
                              {copiedIndex === snippetId ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-400" />
                                  <span className="text-emerald-400">Copié</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copier</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed selection:bg-blue-600/40">
                            <code>{snippet.code}</code>
                          </pre>
                          {snippet.explanation && (
                            <div className="p-3 bg-slate-900/60 border-t border-slate-800/80 text-xs text-slate-400 font-sans italic">
                              💡 {snippet.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            H. AI / ML METHODOLOGY
           ========================================================================= */}
        {activeSection === 'aiml' && caseStudy?.aimlMethodology && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section H
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Méthodologie IA / Machine Learning / LLMs</h2>
            </div>

            <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
              <h4 className="text-sm font-bold text-primary mb-2">Choix du Modèle &amp; Justification</h4>
              <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans mb-4">
                {caseStudy.aimlMethodology.modelSelectionRationale}
              </p>
              <h4 className="text-sm font-bold text-primary mb-2">Architecture du Réseau</h4>
              <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans">
                {caseStudy.aimlMethodology.modelArchitectureDetails}
              </p>
            </div>

            {/* LLM & RAG specific breakdown if available */}
            {caseStudy.aimlMethodology.llmRagDetails && (
              <div className="p-5 rounded-2xl bg-tertiary/70 border border-blue-500/20 space-y-4">
                <h4 className="text-sm font-bold text-blue-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Détails Spécifiques RAG &amp; LLM Local</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-card border border-subtle">
                    <strong className="text-primary block mb-1">Modèle d'Embeddings :</strong>
                    <span className="text-secondary">{caseStudy.aimlMethodology.llmRagDetails.embeddingModels}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-card border border-subtle">
                    <strong className="text-primary block mb-1">Stratégie de Chunking :</strong>
                    <span className="text-secondary">{caseStudy.aimlMethodology.llmRagDetails.chunkingStrategy}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-card border border-subtle">
                    <strong className="text-primary block mb-1">Base Vectorielle :</strong>
                    <span className="text-secondary">{caseStudy.aimlMethodology.llmRagDetails.vectorDatabase}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-card border border-subtle">
                    <strong className="text-primary block mb-1">Méthode de Retrieval :</strong>
                    <span className="text-secondary">{caseStudy.aimlMethodology.llmRagDetails.retrievalMethodology}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-card border border-subtle md:col-span-2">
                    <strong className="text-primary block mb-1">Gestion des Hallucinations :</strong>
                    <span className="text-secondary">{caseStudy.aimlMethodology.llmRagDetails.hallucinationManagement}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            I. CHALLENGES & TECHNICAL DECISIONS
           ========================================================================= */}
        {activeSection === 'challenges' && caseStudy?.challengesDecisions && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section I
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Défis Résolus &amp; Décisions d'Ingénierie</h2>
            </div>

            <div className="space-y-5">
              {caseStudy.challengesDecisions.map((item) => (
                <div key={item.id} className="p-5 rounded-2xl bg-tertiary/60 border border-subtle space-y-3">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-primary">{item.problem}</h4>
                      <p className="text-xs text-muted mt-0.5">Cause Racine : {item.rootCause}</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs leading-relaxed text-secondary">
                    <strong className="text-emerald-400 block mb-1">Solution Retenue &amp; Justification :</strong>
                    {item.chosenSolution} — {item.justification}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-card border border-subtle">
                      <strong className="text-primary block mb-1">Résultats Concrets :</strong>
                      <span className="text-secondary">{item.actualResults}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-card border border-subtle">
                      <strong className="text-blue-400 block mb-1">Leçon d'Ingénierie Apprise :</strong>
                      <span className="text-secondary">{item.lessonsLearned}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
            J. RESULTS & EVALUATION
           ========================================================================= */}
        {activeSection === 'results' && caseStudy?.resultsEvaluation && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section J
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Résultats Mesurés, Évaluation &amp; Preuves</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {caseStudy.resultsEvaluation.measuredPerformance.map((item, i) => (
                <div key={i} className="p-4 rounded-2xl bg-tertiary/70 border border-subtle">
                  <span className="text-xs text-muted block mb-1">{item.metric}</span>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono tracking-tight mb-1">{item.value}</div>
                  {item.description && <p className="text-[11px] text-secondary">{item.description}</p>}
                </div>
              ))}
            </div>

            {/* Comparison Tables */}
            {caseStudy.resultsEvaluation.comparisonTables && (
              <div className="space-y-4">
                {caseStudy.resultsEvaluation.comparisonTables.map((tbl, idx) => (
                  <div key={idx} className="rounded-2xl bg-tertiary/60 border border-subtle overflow-hidden">
                    <div className="p-4 bg-tertiary border-b border-subtle">
                      <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-mono">{tbl.title}</h4>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-card text-muted uppercase font-mono text-[10px]">
                          <tr>
                            {tbl.columns.map((c, i) => <th key={i} className="px-4 py-2.5">{c}</th>)}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-subtle">
                          {tbl.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={`px-4 py-2.5 ${cIdx === 0 ? 'font-semibold text-primary' : 'text-secondary font-mono'}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            K. LIMITATIONS & FUTURE IMPROVEMENTS
           ========================================================================= */}
        {activeSection === 'limitations' && caseStudy?.limitationsFuture && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section K
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Limites Actuelles, Dette Technique &amp; Feuille de Route</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
                <h4 className="text-sm font-bold text-amber-400 mb-3">Limites Techniques Actuelles</h4>
                <ul className="space-y-2 text-xs text-secondary">
                  {caseStudy.limitationsFuture.currentLimitations.map((lim, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
                <h4 className="text-sm font-bold text-blue-400 mb-3">Axes d'Amélioration &amp; Évolutivité</h4>
                <ul className="space-y-2 text-xs text-secondary">
                  {caseStudy.limitationsFuture.potentialImprovements.map((imp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            L. PERSONAL CONTRIBUTIONS
           ========================================================================= */}
        {activeSection === 'contributions' && caseStudy?.personalContribution && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider block mb-1">
                Section L
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">Contributions Personnelles &amp; Retour d'Expérience</h2>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <h4 className="text-sm font-bold text-emerald-400 mb-3">Ce Que J'ai Conçu &amp; Implémenté Personnellement</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-secondary">
                {caseStudy.personalContribution.myDirectContributions.map((c, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-tertiary/60 border border-subtle">
              <h4 className="text-sm font-bold text-primary mb-3">Leçons d'Ingénierie Clés Retirées</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-secondary">
                {caseStudy.personalContribution.lessonsLearnedPersonally.map((l, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-2" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
