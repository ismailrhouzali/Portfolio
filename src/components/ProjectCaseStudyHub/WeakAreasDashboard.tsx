import React from 'react';
import type { 
  InterviewQuestionItem, 
  RevisionProgressItem 
} from '../../types/portfolio';
import { 
  BarChart3, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';

interface WeakAreasDashboardProps {
  questions: InterviewQuestionItem[];
  progress: Record<string, RevisionProgressItem>;
  onSelectQuestion: (questionText: string) => void;
}

export const WeakAreasDashboard: React.FC<WeakAreasDashboardProps> = ({
  questions,
  progress,
  onSelectQuestion
}) => {
  const totalQuestions = questions.length;
  
  let reviewedCount = 0;
  let masteredCount = 0; // can_answer or deep_explanation
  let needRevisionCount = 0;
  let notUnderstoodCount = 0;
  let unratedCount = 0;

  questions.forEach(q => {
    const p = progress[q.id];
    if (p && p.reviewed) reviewedCount++;
    if (!p || !p.selfAssessment) {
      unratedCount++;
    } else if (p.selfAssessment === 'deep_explanation' || p.selfAssessment === 'can_answer') {
      masteredCount++;
    } else if (p.selfAssessment === 'need_revision') {
      needRevisionCount++;
    } else if (p.selfAssessment === 'not_understood') {
      notUnderstoodCount++;
    }
  });

  const percentMastered = totalQuestions > 0 ? Math.round((masteredCount / totalQuestions) * 100) : 0;
  const percentReviewed = totalQuestions > 0 ? Math.round((reviewedCount / totalQuestions) * 100) : 0;

  // Weak questions list (not understood + need revision)
  const weakQuestions = questions.filter(q => {
    const p = progress[q.id];
    return p && (p.selfAssessment === 'not_understood' || p.selfAssessment === 'need_revision');
  });

  // Group by category to find category weaknesses
  const categoryStats: Record<string, { total: number; mastered: number; weak: number }> = {};
  questions.forEach(q => {
    if (!categoryStats[q.category]) {
      categoryStats[q.category] = { total: 0, mastered: 0, weak: 0 };
    }
    categoryStats[q.category].total++;
    const p = progress[q.id];
    if (p && (p.selfAssessment === 'deep_explanation' || p.selfAssessment === 'can_answer')) {
      categoryStats[q.category].mastered++;
    } else if (p && (p.selfAssessment === 'need_revision' || p.selfAssessment === 'not_understood')) {
      categoryStats[q.category].weak++;
    }
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Global Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-secondary/80 border border-card shadow-lg flex flex-col justify-between">
          <span className="text-xs font-mono text-muted uppercase tracking-wider block mb-1">
            Questions Révisées
          </span>
          <div className="text-3xl font-mono font-extrabold text-slate-900 dark:text-white">
            {reviewedCount} <span className="text-sm text-muted font-normal">/ {totalQuestions}</span>
          </div>
          <div className="w-full bg-tertiary h-2 rounded-full overflow-hidden mt-3">
            <div 
              className="bg-blue-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${percentReviewed}%` }} 
            />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-secondary/80 border border-card shadow-lg flex flex-col justify-between">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1">
            Maîtrisées (Autonome)
          </span>
          <div className="text-3xl font-mono font-extrabold text-emerald-400">
            {masteredCount} <span className="text-sm text-muted font-normal">({percentMastered}%)</span>
          </div>
          <div className="w-full bg-tertiary h-2 rounded-full overflow-hidden mt-3">
            <div 
              className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${percentMastered}%` }} 
            />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-secondary/80 border border-card shadow-lg flex flex-col justify-between">
          <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-1">
            À Réviser Prioritairement
          </span>
          <div className="text-3xl font-mono font-extrabold text-amber-400">
            {needRevisionCount}
          </div>
          <span className="text-[11px] text-muted font-sans mt-2">
            Points techniques hésitants
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-secondary/80 border border-card shadow-lg flex flex-col justify-between">
          <span className="text-xs font-mono text-rose-400 uppercase tracking-wider block mb-1">
            Non Comprises / Lacunes
          </span>
          <div className="text-3xl font-mono font-extrabold text-rose-400">
            {notUnderstoodCount}
          </div>
          <span className="text-[11px] text-muted font-sans mt-2">
            Nécessite approfondissement théorique
          </span>
        </div>
      </div>

      {/* 2. Urgent Weak Areas Action List */}
      <div className="p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-card shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-primary">
              Questions Fragiles à Travailler ({weakQuestions.length})
            </h3>
          </div>
          <span className="text-xs text-muted font-mono">
            Cliquez pour ouvrir la question dans la banque
          </span>
        </div>

        {weakQuestions.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-tertiary/40 border border-subtle">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
            <h4 className="text-sm font-semibold text-primary">Aucune question signalée comme fragile !</h4>
            <p className="text-xs text-muted mt-1">
              Vous avez validé toutes les questions évaluées ou n'avez pas encore marqué de lacunes.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {weakQuestions.map((q) => {
              const p = progress[q.id];
              const isRed = p?.selfAssessment === 'not_understood';

              return (
                <div
                  key={q.id}
                  onClick={() => onSelectQuestion(q.question)}
                  className="p-3.5 sm:p-4 rounded-2xl bg-tertiary/60 hover:bg-tertiary border border-subtle hover:border-blue-500/40 transition-all cursor-pointer flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 shrink-0">
                      {isRed ? '🔴' : '🟡'}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-muted bg-card px-2 py-0.5 rounded border border-subtle">
                          {q.category}
                        </span>
                        <span className="text-[10px] font-mono text-muted">
                          {q.difficulty}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-semibold text-primary group-hover:text-blue-300 transition-colors font-sans leading-snug">
                        {q.question}
                      </h4>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-blue-400 group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Category Breakdown Grid */}
      <div className="p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-card shadow-xl backdrop-blur-md">
        <h3 className="text-base sm:text-lg font-bold text-primary mb-2 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-400" />
          <span>Diagnostic par Catégorie Technique</span>
        </h3>
        <p className="text-xs text-muted mb-6">
          Taux d'assimilation sur les 12 piliers de l'entretien technique.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(categoryStats).map(([catName, stats]) => {
            const catPercent = Math.round((stats.mastered / stats.total) * 100);
            return (
              <div key={catName} className="p-4 rounded-2xl bg-tertiary/60 border border-subtle flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-primary font-mono truncate max-w-[200px]" title={catName}>
                      {catName}
                    </span>
                    <span className="text-xs font-mono font-bold text-blue-400">
                      {catPercent}%
                    </span>
                  </div>
                  <div className="w-full bg-card h-1.5 rounded-full overflow-hidden mb-3">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${
                        catPercent >= 80 ? 'bg-emerald-500' : catPercent >= 50 ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${catPercent}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted pt-2 border-t border-subtle">
                  <span>Total : {stats.total} Qs</span>
                  {stats.weak > 0 ? (
                    <span className="text-amber-400 font-mono">{stats.weak} fragile(s)</span>
                  ) : (
                    <span className="text-emerald-400 font-mono">0 fragiles</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
