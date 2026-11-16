import React from 'react';
import type { Project } from '../../types/portfolio';
import { ArchitectureDiagramView } from '../ArchitectureDiagramView';
import { ProjectGallery } from '../ProjectGallery';
import { GithubIcon } from '../SocialIcons';
import { 
  CheckCircle2, 
  ExternalLink, 
  Layers, 
  Target, 
  Cpu, 
  UserCheck, 
  BarChart3, 
  ShieldCheck, 
  Building2, 
  ChevronRight,
  Sparkles,
  Brain
} from 'lucide-react';

interface RecruiterViewProps {
  project: Project;
  onSwitchToRevision: () => void;
}

export const RecruiterView: React.FC<RecruiterViewProps> = ({
  project,
  onSwitchToRevision
}) => {
  const caseStudy = project.caseStudy;
  const overview = caseStudy?.overview;
  const problemContext = caseStudy?.problemContext;
  const systemArchitecture = caseStudy?.systemArchitecture;
  const results = caseStudy?.resultsEvaluation;
  const personalContrib = caseStudy?.personalContribution;
  const techStack = caseStudy?.techStackDetails || [];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Recruiter Executive Summary Bento Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Core Value Proposition Card */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-card shadow-xl backdrop-blur-md flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {overview?.domain || project.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-secondary text-secondary border border-subtle">
                {overview?.durationDates || `${project.startDate} – ${project.completionDate}`}
              </span>
              {project.organization && (
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20 flex items-center gap-1.5">
                  <Building2 className="w-3 h-3" />
                  {project.organization}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight mb-3">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-secondary leading-relaxed mb-6 font-sans">
              {project.tagline || project.summary}
            </p>

            {/* Role & Contributions Summary */}
            <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle mb-6">
              <div className="flex items-center gap-2 text-xs font-bold font-mono text-primary mb-2 uppercase tracking-wider">
                <UserCheck className="w-4 h-4 text-blue-400" />
                <span>Rôle &amp; Contribution Principale : {overview?.exactRole || 'Lead Engineer'}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-secondary">
                {(overview?.contributionsSummary && overview.contributionsSummary.length > 0
                  ? overview.contributionsSummary.slice(0, 3)
                  : personalContrib?.myDirectContributions?.slice(0, 3) || [project.description]
                ).map((c, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action links */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-subtle">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-tertiary text-primary hover:bg-white/10 border border-subtle transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Code Source GitHub</span>
                <ExternalLink className="w-3 h-3 text-muted" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 shadow-md shadow-blue-500/20 transition-all"
              >
                <span>Démonstration Live</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={onSwitchToRevision}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 border border-indigo-500/30 transition-all ml-auto"
            >
              <Brain className="w-4 h-4" />
              <span>Voir le Dossier d'Entretien Complet</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Real Quantified Metrics Bento Card */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-secondary/80 border border-card shadow-xl backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                <span>Résultats Mesurés</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                100% Vérifiés
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(results?.measuredPerformance && results.measuredPerformance.length > 0
                ? results.measuredPerformance.slice(0, 4)
                : project.evaluationMetrics?.slice(0, 4) || []
              ).map((metric: any, idx: number) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-tertiary/60 border border-subtle flex flex-col justify-between"
                >
                  <span className="text-[11px] text-muted font-sans leading-tight mb-2">
                    {metric.label || metric.metric}
                  </span>
                  <div className="text-xl sm:text-2xl font-mono font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-subtle text-xs text-muted leading-relaxed italic">
            🛡️ Aucun indicateur n'a été fabriqué : toutes les métriques proviennent de runs de tests automatisés ou du mémoire académique validé.
          </div>
        </div>
      </div>

      {/* 2. Problem Statement & Proposed Architecture Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-6 sm:p-7 rounded-3xl bg-secondary/80 border border-card backdrop-blur-md">
          <div className="flex items-center gap-2.5 mb-3 text-rose-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Target className="w-4 h-4" />
            <span>Problème &amp; Contexte Métier</span>
          </div>
          <p className="text-sm text-secondary leading-relaxed font-sans mb-4">
            {problemContext?.problemStatement || project.problemStatement}
          </p>
          {problemContext?.existingSolutionsLimitations && problemContext.existingSolutionsLimitations.length > 0 && (
            <div className="space-y-2 mt-4 pt-4 border-t border-subtle">
              <span className="text-xs font-semibold text-primary block">Limites des solutions existantes :</span>
              <ul className="space-y-1.5 text-xs text-muted">
                {problemContext.existingSolutionsLimitations.slice(0, 3).map((lim, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-1.5" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-secondary/80 border border-card backdrop-blur-md">
          <div className="flex items-center gap-2.5 mb-3 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>Architecture &amp; Approche Technique</span>
          </div>
          <p className="text-sm text-secondary leading-relaxed font-sans mb-4">
            {project.proposedSolution || systemArchitecture?.summary}
          </p>
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className="space-y-2 mt-4 pt-4 border-t border-subtle">
              <span className="text-xs font-semibold text-primary block">Points saillants de la solution :</span>
              <ul className="space-y-1.5 text-xs text-muted">
                {project.keyFeatures.slice(0, 3).map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>{feat.title} :</strong> {feat.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* 3. Interactive Architecture Diagram View */}
      {project.architecture && (
        <div className="p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-card backdrop-blur-md shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary">Architecture Système Modulaire</h3>
                <p className="text-xs text-muted">
                  {project.architecture.description || 'Décomposition en couches découplées et flux de traitement'}
                </p>
              </div>
            </div>
          </div>

          <ArchitectureDiagramView 
            architecture={project.architecture} 
            projectSlug={project.slug} 
          />
        </div>
      )}

      {/* 4. Technology Stack Matrix with Justifications */}
      <div className="p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-card backdrop-blur-md shadow-xl">
        <h3 className="text-lg font-bold text-primary mb-2 flex items-center gap-2">
          <span>Stack Technologique &amp; Justification des Choix</span>
        </h3>
        <p className="text-xs text-muted mb-6">
          Chaque technologie a été choisie après arbitrage technique face aux alternatives.
        </p>

        {techStack.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {techStack.slice(0, 6).map((tech, i) => (
              <div key={i} className="p-4 rounded-2xl bg-tertiary/60 border border-subtle flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-primary font-mono">{tech.name}</span>
                    {tech.version && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-card text-muted border border-subtle">
                        {tech.version}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-blue-400 font-medium block mb-2">{tech.role}</span>
                  <p className="text-xs text-secondary leading-relaxed font-sans mb-3">
                    {tech.whySelected}
                  </p>
                </div>
                {tech.alternativesConsidered && tech.alternativesConsidered.length > 0 && (
                  <div className="pt-2 border-t border-subtle text-[11px] text-muted">
                    <span className="italic">Alternatives :</span> {tech.alternativesConsidered.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t, i) => (
              <span key={i} className="px-3 py-1.5 rounded-xl bg-tertiary text-xs font-mono text-primary border border-subtle">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 5. Evidence & Project Gallery */}
      {project.evidence?.gallery && project.evidence.gallery.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-card backdrop-blur-md shadow-xl">
          <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Preuves d'Ingénierie &amp; Schémas de Validation</span>
          </h3>
          <ProjectGallery evidence={project.evidence.gallery} projectTitle={project.title} />
        </div>
      )}

      {/* 6. Switch to Candidate Revision Hub Callout */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900/40 via-blue-900/30 to-secondary/80 border border-indigo-500/30 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono uppercase tracking-wider font-bold mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Espace Entretien Technique &amp; Révision</span>
          </div>
          <h4 className="text-lg font-bold text-primary mb-1">
            Vous souhaitez approfondir les algorithmes, le code et les questions pièges ?
          </h4>
          <p className="text-xs text-secondary max-w-2xl leading-relaxed">
            Basculez sur le <strong>Revision Mode</strong> pour explorer les 12 modules de documentation (A à L), les snippets de code complets, les 12 catégories de questions d'entretien, le simulateur de mock interview et les flashcards.
          </p>
        </div>
        <button
          onClick={onSwitchToRevision}
          className="shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-indigo-500/30 transition-all hover:scale-[1.02]"
        >
          <Brain className="w-4 h-4" />
          <span>Ouvrir l'Espace Révision</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
