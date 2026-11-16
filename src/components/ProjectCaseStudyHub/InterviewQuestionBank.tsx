import React, { useState } from 'react';
import type { 
  InterviewQuestionItem, 
  InterviewQuestionDifficulty, 
  SelfAssessmentLevel, 
  RevisionProgressItem 
} from '../../types/portfolio';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  AlertTriangle, 
  Shuffle, 
  Search, 
  Check 
} from 'lucide-react';

interface InterviewQuestionBankProps {
  questions: InterviewQuestionItem[];
  progress: Record<string, RevisionProgressItem>;
  onUpdateProgress: (questionId: string, reviewed: boolean, assessment?: SelfAssessmentLevel, notes?: string) => void;
  targetQuestionText?: string | null;
  onClearTargetQuestion?: () => void;
}

export const InterviewQuestionBank: React.FC<InterviewQuestionBankProps> = ({
  questions,
  progress,
  onUpdateProgress,
  targetQuestionText,
  onClearTargetQuestion
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [showFollowUps, setShowFollowUps] = useState<Record<string, boolean>>({});
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(null);

  // If a target question was passed from QuickPrepHeader, find and highlight it
  React.useEffect(() => {
    if (targetQuestionText) {
      const match = questions.find(q => 
        q.question.toLowerCase().includes(targetQuestionText.toLowerCase()) ||
        targetQuestionText.toLowerCase().includes(q.question.toLowerCase())
      );
      if (match) {
        setHighlightedQuestionId(match.id);
        setRevealedAnswers(prev => ({ ...prev, [match.id]: true }));
        setSelectedCategory('All');
        setSelectedDifficulty('All');
        setSearchQuery('');
        // Smooth scroll to the question card
        setTimeout(() => {
          const el = document.getElementById(`q-card-${match.id}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 150);
      }
    }
  }, [targetQuestionText, questions]);

  const categories: Array<{ id: string; label: string }> = [
    { id: 'All', label: 'Toutes les Catégories' },
    { id: 'Project Understanding', label: '1. Compréhension Projet' },
    { id: 'Architecture & System Design', label: '2. Architecture & Design' },
    { id: 'Technology Stack', label: '3. Stack Technologique' },
    { id: 'Data Engineering', label: '4. Data Engineering' },
    { id: 'Machine Learning & AI', label: '5. Machine Learning & IA' },
    { id: 'Implementation & Coding', label: '6. Code & Implémentation' },
    { id: 'Database & API', label: '7. Base de Données & APIs' },
    { id: 'Security & Testing', label: '8. Sécurité & Tests' },
    { id: 'Performance & Scalability', label: '9. Performance & Échelle' },
    { id: 'Challenges & Problem Solving', label: '10. Défis & Résolution' },
    { id: 'Technical Decisions', label: '11. Décisions Techniques' },
    { id: 'Behavioral Questions', label: '12. Questions Comportementales' },
  ];

  const toggleRevealAnswer = (id: string) => {
    setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFollowUps = (id: string) => {
    setShowFollowUps(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePickRandom = () => {
    if (questions.length === 0) return;
    const randomIndex = Math.floor(Math.random() * questions.length);
    const chosen = questions[randomIndex];
    setHighlightedQuestionId(chosen.id);
    setRevealedAnswers(prev => ({ ...prev, [chosen.id]: true }));
    setTimeout(() => {
      const el = document.getElementById(`q-card-${chosen.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  // Filtering questions
  const filteredQuestions = questions.filter(q => {
    const matchesCategory = selectedCategory === 'All' || q.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || q.difficulty === selectedDifficulty;
    const matchesSearch = searchQuery.trim() === '' || 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.suggestedAnswer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.keyConceptsToMention && q.keyConceptsToMention.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())));

    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  const getDifficultyBadge = (diff: InterviewQuestionDifficulty) => {
    switch (diff) {
      case 'Easy':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Facile</span>;
      case 'Intermediate':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">Intermédiaire</span>;
      case 'Advanced':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">Avancé</span>;
    }
  };

  const getAssessmentLabel = (level?: SelfAssessmentLevel) => {
    switch (level) {
      case 'not_understood':
        return { label: 'Pas Compris', color: 'bg-rose-500/15 text-rose-400 border-rose-500/30' };
      case 'need_revision':
        return { label: 'À Réviser', color: 'bg-amber-500/15 text-amber-400 border-amber-500/30' };
      case 'can_answer':
        return { label: 'Autonome', color: 'bg-blue-500/15 text-blue-400 border-blue-500/30' };
      case 'deep_explanation':
        return { label: 'Maîtrise Totale', color: 'bg-purple-500/15 text-purple-300 border-purple-500/30' };
      default:
        return { label: 'Non Évalué', color: 'bg-tertiary text-muted border-subtle' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Search, Filter & Random Question Toolbar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-secondary/80 border border-card backdrop-blur-md shadow-xl flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par mot-clé, concept ou question..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-tertiary text-xs sm:text-sm text-primary placeholder:text-muted border border-subtle focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Filter dropdowns & Random question button */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3 py-2 rounded-xl bg-tertiary text-xs text-secondary border border-subtle focus:outline-none"
          >
            <option value="All">Toutes Difficultés</option>
            <option value="Easy">Facile</option>
            <option value="Intermediate">Intermédiaire</option>
            <option value="Advanced">Avancé</option>
          </select>

          <button
            onClick={handlePickRandom}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition-all"
            title="Tirer une question au hasard"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Question Aléatoire</span>
          </button>
        </div>
      </div>

      {/* 12 Categories Pill Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${
              selectedCategory === c.id
                ? 'bg-blue-600 text-white shadow-md border border-blue-400/30'
                : 'bg-secondary text-secondary hover:text-primary hover:bg-white/5 border border-subtle'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Questions Count and Highlight Info */}
      <div className="flex items-center justify-between text-xs text-muted px-2">
        <span>
          Affichage de <strong className="text-slate-900 dark:text-white">{filteredQuestions.length}</strong> questions (sur {questions.length} au total)
        </span>
        {highlightedQuestionId && (
          <button
            onClick={() => {
              setHighlightedQuestionId(null);
              if (onClearTargetQuestion) onClearTargetQuestion();
            }}
            className="text-blue-400 hover:underline"
          >
            Effacer la surbrillance
          </button>
        )}
      </div>

      {/* Question Cards List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-secondary/50 border border-subtle">
            <HelpCircle className="w-8 h-8 text-muted mx-auto mb-3" />
            <h4 className="text-sm font-semibold text-primary mb-1">Aucune question ne correspond à vos filtres</h4>
            <p className="text-xs text-muted">Essayez de réinitialiser la recherche ou de changer de catégorie.</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isRevealed = !!revealedAnswers[q.id];
            const hasFollowUps = q.followUpQuestions && q.followUpQuestions.length > 0;
            const isFollowUpsOpen = !!showFollowUps[q.id];
            const qProgress = progress[q.id];
            const isReviewed = qProgress?.reviewed || false;
            const assessment = qProgress?.selfAssessment;
            const assessmentBadge = getAssessmentLabel(assessment);
            const isHighlighted = highlightedQuestionId === q.id;

            return (
              <div
                key={q.id}
                id={`q-card-${q.id}`}
                className={`p-5 sm:p-6 rounded-3xl transition-all duration-200 border ${
                  isHighlighted 
                    ? 'bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/30 shadow-2xl' 
                    : isReviewed 
                      ? 'bg-secondary/70 border-card opacity-95' 
                      : 'bg-secondary/90 border-card shadow-lg hover:border-slate-600'
                }`}
              >
                {/* Question Header: Category, Difficulty, Module & Status */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-md border border-blue-500/20">
                      {q.category}
                    </span>
                    {getDifficultyBadge(q.difficulty)}
                    {q.relatedModule && (
                      <span className="text-[10px] font-mono text-muted bg-tertiary px-2 py-0.5 rounded border border-subtle">
                        Module: {q.relatedModule}
                      </span>
                    )}
                    {q.isVerifiedFact && (
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20" title="Basé sur des faits vérifiés du mémoire">
                        ✓ Fait Vérifié
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Reviewed Checkbox */}
                    <button
                      onClick={() => onUpdateProgress(q.id, !isReviewed, assessment)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-colors border ${
                        isReviewed 
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                          : 'bg-tertiary text-muted hover:text-primary border-subtle'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isReviewed ? 'Révisée' : 'À Réviser'}</span>
                    </button>

                    {/* Assessment Status Pill */}
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border ${assessmentBadge.color}`}>
                      {assessmentBadge.label}
                    </span>
                  </div>
                </div>

                {/* Question Statement */}
                <h3 className="text-base sm:text-lg font-bold text-primary mb-4 leading-snug font-sans">
                  {q.question}
                </h3>

                {/* Reveal Answer Toggle */}
                <div className="pt-2">
                  <button
                    onClick={() => toggleRevealAnswer(q.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-tertiary hover:bg-white/10 text-primary border border-subtle transition-all"
                  >
                    <span>{isRevealed ? 'Masquer la Réponse Suggérée' : 'Révéler la Réponse Suggérée'}</span>
                    {isRevealed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Expandable Suggested Answer & Deep Notes */}
                {isRevealed && (
                  <div className="mt-5 pt-5 border-t border-subtle space-y-4 animate-fadeIn">
                    <div className="p-4 sm:p-5 rounded-2xl bg-tertiary/70 border border-subtle">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">
                        <Sparkles className="w-4 h-4" />
                        <span>Réponse Recommandée en Entretien</span>
                      </div>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans whitespace-pre-line">
                        {q.suggestedAnswer}
                      </p>
                    </div>

                    {/* Key Concepts to Mention */}
                    {q.keyConceptsToMention && q.keyConceptsToMention.length > 0 && (
                      <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block mb-2">
                          Mots-Clés &amp; Concepts Techniques Indispensables :
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {q.keyConceptsToMention.map((c, idx) => (
                            <span key={idx} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Common Mistakes / Traps */}
                    {q.commonMistakes && q.commonMistakes.length > 0 && (
                      <div className="p-3.5 rounded-2xl bg-rose-500/5 border border-rose-500/20 text-xs">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-rose-400 font-bold block mb-1 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>Pièges Fréquents &amp; Erreurs à Éviter :</span>
                        </span>
                        <ul className="space-y-1 text-secondary list-disc list-inside">
                          {q.commonMistakes.map((m, idx) => (
                            <li key={idx} className="leading-relaxed">{m}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Follow-up Questions Drawer */}
                    {hasFollowUps && (
                      <div className="p-3.5 rounded-2xl bg-indigo-500/5 border border-indigo-500/20">
                        <button
                          onClick={() => toggleFollowUps(q.id)}
                          className="w-full flex items-center justify-between text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold"
                        >
                          <span>Questions de Relance Probables ({q.followUpQuestions?.length})</span>
                          {isFollowUpsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                        {isFollowUpsOpen && (
                          <ul className="mt-3 space-y-2 text-xs text-secondary animate-fadeIn">
                            {q.followUpQuestions?.map((fu, idx) => (
                              <li key={idx} className="flex items-start gap-2 bg-card p-2.5 rounded-xl border border-subtle">
                                <span className="text-indigo-400 font-mono font-bold">Q.{idx + 1}</span>
                                <span>{fu}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {/* Self-Assessment 4-Level Rating Bar */}
                    <div className="pt-3 border-t border-subtle">
                      <span className="text-[11px] font-mono text-muted uppercase tracking-wider block mb-2">
                        Votre Niveau d'Auto-Évaluation pour cette Question :
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <button
                          onClick={() => onUpdateProgress(q.id, true, 'not_understood')}
                          className={`py-2 px-2.5 rounded-xl text-xs font-mono font-semibold transition-all border ${
                            assessment === 'not_understood'
                              ? 'bg-rose-500/30 text-rose-200 border-rose-400 shadow-md ring-1 ring-rose-500'
                              : 'bg-tertiary text-muted hover:text-primary border-subtle'
                          }`}
                        >
                          🔴 1. Pas Compris
                        </button>

                        <button
                          onClick={() => onUpdateProgress(q.id, true, 'need_revision')}
                          className={`py-2 px-2.5 rounded-xl text-xs font-mono font-semibold transition-all border ${
                            assessment === 'need_revision'
                              ? 'bg-amber-500/30 text-amber-200 border-amber-400 shadow-md ring-1 ring-amber-500'
                              : 'bg-tertiary text-muted hover:text-primary border-subtle'
                          }`}
                        >
                          🟡 2. À Réviser
                        </button>

                        <button
                          onClick={() => onUpdateProgress(q.id, true, 'can_answer')}
                          className={`py-2 px-2.5 rounded-xl text-xs font-mono font-semibold transition-all border ${
                            assessment === 'can_answer'
                              ? 'bg-blue-500/30 text-blue-200 border-blue-400 shadow-md ring-1 ring-blue-500'
                              : 'bg-tertiary text-muted hover:text-primary border-subtle'
                          }`}
                        >
                          🔵 3. Autonome
                        </button>

                        <button
                          onClick={() => onUpdateProgress(q.id, true, 'deep_explanation')}
                          className={`py-2 px-2.5 rounded-xl text-xs font-mono font-semibold transition-all border ${
                            assessment === 'deep_explanation'
                              ? 'bg-purple-500/30 text-purple-200 border-purple-400 shadow-md ring-1 ring-purple-500'
                              : 'bg-tertiary text-muted hover:text-primary border-subtle'
                          }`}
                        >
                          🟣 4. Maîtrise Totale
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
