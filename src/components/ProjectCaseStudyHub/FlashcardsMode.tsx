import React, { useState, useEffect } from 'react';
import type { 
  InterviewQuestionItem, 
  SelfAssessmentLevel, 
  RevisionProgressItem 
} from '../../types/portfolio';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCw, 
  Sparkles 
} from 'lucide-react';

interface FlashcardsModeProps {
  questions: InterviewQuestionItem[];
  progress: Record<string, RevisionProgressItem>;
  onUpdateProgress: (questionId: string, reviewed: boolean, assessment?: SelfAssessmentLevel) => void;
}

export const FlashcardsMode: React.FC<FlashcardsModeProps> = ({
  questions,
  progress,
  onUpdateProgress
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  // Keyboard navigation: ArrowLeft, ArrowRight, Space to flip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped(prev => !prev);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, questions.length]);

  if (questions.length === 0) {
    return (
      <div className="p-12 text-center rounded-3xl bg-secondary/80 border border-card shadow-xl">
        <p className="text-sm text-secondary">Aucune question disponible pour le mode Flashcards.</p>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const qProgress = progress[currentQ.id];
  const assessment = qProgress?.selfAssessment;

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % questions.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + questions.length) % questions.length);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls & Counter */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/80 border border-card">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20">
            Carte {currentIndex + 1} / {questions.length}
          </span>
          <span className="text-xs text-muted font-sans hidden sm:inline-block">
            Astuce : Espace pour retourner • Flèches pour naviguer
          </span>
        </div>

        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-tertiary text-primary hover:bg-white/10 border border-subtle transition-all"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>{isFlipped ? 'Voir Question' : 'Voir Réponse'}</span>
        </button>
      </div>

      {/* 3D Flashcard Container */}
      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full min-h-[380px] sm:min-h-[440px] rounded-3xl bg-secondary/90 border border-card p-6 sm:p-10 shadow-2xl backdrop-blur-md cursor-pointer hover:border-blue-500/50 transition-all flex flex-col justify-between relative select-none group"
      >
        {!isFlipped ? (
          /* FRONT: Question */
          <div className="flex flex-col justify-between h-full animate-fadeIn">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20">
                  {currentQ.category}
                </span>
                <span className="text-xs font-mono text-muted bg-tertiary px-3 py-1 rounded-lg border border-subtle">
                  Difficulté : {currentQ.difficulty}
                </span>
              </div>

              <div className="py-6">
                <span className="text-xs font-mono text-muted uppercase tracking-wider block mb-2">
                  Question d'Entretien
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-primary leading-snug font-sans">
                  {currentQ.question}
                </h3>
                {currentQ.relatedModule && (
                  <span className="inline-block mt-4 text-xs font-mono text-blue-300 bg-blue-500/5 px-2.5 py-1 rounded-md border border-blue-500/20">
                    Module : {currentQ.relatedModule}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-subtle flex items-center justify-between text-xs text-muted">
              <span className="flex items-center gap-2 text-indigo-400 font-mono text-[11px]">
                <RotateCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                <span>Cliquez ou appuyez sur Espace pour révéler la réponse</span>
              </span>
              <span className="font-mono text-[11px]">
                {assessment ? `Statut : ${assessment}` : 'Non Évalué'}
              </span>
            </div>
          </div>
        ) : (
          /* BACK: Answer, Key Concepts, Traps */
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="flex flex-col justify-between h-full animate-fadeIn cursor-default"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-subtle">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Réponse Suggérée</span>
                </span>
                <button
                  onClick={() => setIsFlipped(false)}
                  className="text-xs font-mono text-muted hover:text-primary px-2 py-1 rounded bg-tertiary"
                >
                  Retour Question
                </button>
              </div>

              <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans max-h-56 overflow-y-auto pr-2 scrollbar-none whitespace-pre-line">
                {currentQ.suggestedAnswer}
              </p>

              {currentQ.keyConceptsToMention && currentQ.keyConceptsToMention.length > 0 && (
                <div className="pt-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block mb-1.5">
                    Mots-clés indispensables :
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentQ.keyConceptsToMention.map((c, idx) => (
                      <span key={idx} className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Self-Assessment Buttons on Card Back */}
            <div className="pt-5 mt-4 border-t border-subtle">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted block mb-2">
                Évaluez votre maîtrise :
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => onUpdateProgress(currentQ.id, true, 'not_understood')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-mono font-semibold transition-all border ${
                    assessment === 'not_understood' ? 'bg-rose-500/30 text-rose-200 border-rose-400' : 'bg-tertiary text-muted hover:text-primary border-subtle'
                  }`}
                >
                  🔴 Pas Compris
                </button>
                <button
                  onClick={() => onUpdateProgress(currentQ.id, true, 'need_revision')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-mono font-semibold transition-all border ${
                    assessment === 'need_revision' ? 'bg-amber-500/30 text-amber-200 border-amber-400' : 'bg-tertiary text-muted hover:text-primary border-subtle'
                  }`}
                >
                  🟡 À Réviser
                </button>
                <button
                  onClick={() => onUpdateProgress(currentQ.id, true, 'can_answer')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-mono font-semibold transition-all border ${
                    assessment === 'can_answer' ? 'bg-blue-500/30 text-blue-200 border-blue-400' : 'bg-tertiary text-muted hover:text-primary border-subtle'
                  }`}
                >
                  🔵 Autonome
                </button>
                <button
                  onClick={() => onUpdateProgress(currentQ.id, true, 'deep_explanation')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-mono font-semibold transition-all border ${
                    assessment === 'deep_explanation' ? 'bg-purple-500/30 text-purple-200 border-purple-400' : 'bg-tertiary text-muted hover:text-primary border-subtle'
                  }`}
                >
                  🟣 Maîtrise Totale
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Nav Buttons */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-secondary hover:bg-tertiary text-primary text-xs font-semibold border border-subtle transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Précédente</span>
        </button>

        <button
          onClick={handleNext}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all"
        >
          <span>Suivante</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
