import React, { useState, useEffect } from 'react';
import type { 
  InterviewQuestionItem, 
  SelfAssessmentLevel, 
  RevisionProgressItem 
} from '../../types/portfolio';
import { 
  Play, 
  Pause, 
  Brain, 
  Award, 
  Clock, 
  Sparkles, 
  RefreshCw 
} from 'lucide-react';

interface MockInterviewModeProps {
  questions: InterviewQuestionItem[];
  progress: Record<string, RevisionProgressItem>;
  onUpdateProgress: (questionId: string, reviewed: boolean, assessment?: SelfAssessmentLevel, notes?: string) => void;
}

export const MockInterviewMode: React.FC<MockInterviewModeProps> = ({
  questions,
  progress,
  onUpdateProgress
}) => {
  const [sessionState, setSessionState] = useState<'setup' | 'active' | 'finished'>('setup');
  const [questionCountChoice, setQuestionCountChoice] = useState<number>(5);
  const [focusOnWeakAreas, setFocusOnWeakAreas] = useState<boolean>(false);
  const [activeQuestions, setActiveQuestions] = useState<InterviewQuestionItem[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [questionTimer, setQuestionTimer] = useState<number>(120); // 2 minutes
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState<boolean>(false);
  const [candidateNotes, setCandidateNotes] = useState<string>('');
  const [sessionScores, setSessionScores] = useState<Record<string, SelfAssessmentLevel>>({});

  // Countdown timer effect
  useEffect(() => {
    let interval: any = null;
    if (sessionState === 'active' && isTimerRunning && questionTimer > 0) {
      interval = setInterval(() => {
        setQuestionTimer((prev) => prev - 1);
      }, 1000);
    } else if (questionTimer === 0) {
      setIsTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [sessionState, isTimerRunning, questionTimer]);

  const handleStartSession = () => {
    let pool = [...questions];
    if (focusOnWeakAreas) {
      const weak = pool.filter(q => {
        const p = progress[q.id];
        return !p || p.selfAssessment === 'not_understood' || p.selfAssessment === 'need_revision';
      });
      if (weak.length > 0) {
        pool = weak;
      }
    }

    // Shuffle pool
    const shuffled = pool.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(questionCountChoice, shuffled.length));

    setActiveQuestions(selected);
    setCurrentStepIndex(0);
    setQuestionTimer(120);
    setIsTimerRunning(true);
    setIsAnswerRevealed(false);
    setCandidateNotes('');
    setSessionScores({});
    setSessionState('active');
  };

  const currentQ = activeQuestions[currentStepIndex];

  const handleRecordScore = (assessment: SelfAssessmentLevel) => {
    if (!currentQ) return;
    setSessionScores(prev => ({ ...prev, [currentQ.id]: assessment }));
    onUpdateProgress(currentQ.id, true, assessment, candidateNotes);

    if (currentStepIndex + 1 < activeQuestions.length) {
      setCurrentStepIndex(prev => prev + 1);
      setQuestionTimer(120);
      setIsTimerRunning(true);
      setIsAnswerRevealed(false);
      setCandidateNotes('');
    } else {
      setSessionState('finished');
      setIsTimerRunning(false);
    }
  };

  const calculateReadinessScore = () => {
    const total = activeQuestions.length;
    if (total === 0) return 0;
    let points = 0;
    Object.values(sessionScores).forEach(score => {
      if (score === 'deep_explanation') points += 100;
      else if (score === 'can_answer') points += 80;
      else if (score === 'need_revision') points += 40;
      else points += 10;
    });
    return Math.round(points / total);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* State 1: Setup screen */}
      {sessionState === 'setup' && (
        <div className="p-6 sm:p-10 rounded-3xl bg-secondary/80 border border-card shadow-xl backdrop-blur-md max-w-2xl mx-auto space-y-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mx-auto flex items-center justify-center">
            <Brain className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-primary mb-2">Simulateur de Mock Interview Technique</h2>
            <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans">
              Testez vos réflexes en conditions réelles d'entretien. Répondez à voix haute avec un chronomètre de 2 minutes par question avant de valider votre performance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-2">
            <div className="p-4 rounded-2xl bg-tertiary/70 border border-subtle">
              <span className="text-xs font-mono uppercase tracking-wider text-muted block mb-2">
                Nombre de Questions
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[3, 5, 10].map(cnt => (
                  <button
                    key={cnt}
                    onClick={() => setQuestionCountChoice(cnt)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono font-bold transition-all ${
                      questionCountChoice === cnt
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-card text-secondary hover:text-primary border border-subtle'
                    }`}
                  >
                    {cnt} Qs
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-tertiary/70 border border-subtle flex flex-col justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-muted block mb-2">
                Ciblage Spécifique
              </span>
              <label className="flex items-center gap-2.5 text-xs text-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={focusOnWeakAreas}
                  onChange={(e) => setFocusOnWeakAreas(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-0 bg-primary border-subtle"
                />
                <span>Prioriser mes zones faibles (À réviser)</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleStartSession}
            className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Lancer la Simulation d'Entretien</span>
          </button>
        </div>
      )}

      {/* State 2: Active Session */}
      {sessionState === 'active' && currentQ && (
        <div className="space-y-6">
          {/* Status Bar */}
          <div className="p-4 rounded-2xl bg-secondary/80 border border-card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
                Question {currentStepIndex + 1} sur {activeQuestions.length}
              </span>
              <span className="text-xs font-mono text-muted hidden sm:inline">
                Catégorie : {currentQ.category}
              </span>
            </div>

            {/* Timer */}
            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-xl font-mono text-sm font-bold border ${
                questionTimer < 20 
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/30 animate-pulse' 
                  : 'bg-tertiary text-primary border-subtle'
              }`}>
                <Clock className="w-4 h-4 text-blue-400" />
                <span>{formatTimer(questionTimer)}</span>
              </div>

              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="p-1.5 rounded-lg bg-tertiary text-secondary hover:text-primary"
                title={isTimerRunning ? 'Pause timer' : 'Resume timer'}
              >
                {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
            </div>
          </div>

          {/* Question Prompt Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-secondary/90 border border-card shadow-2xl backdrop-blur-md space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted block mb-2">
                Le Recruteur vous pose cette question :
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-primary font-sans leading-snug">
                "{currentQ.question}"
              </h3>
            </div>

            {/* Live Notes Scratchpad during verbal answer */}
            <div className="p-4 rounded-2xl bg-tertiary/60 border border-subtle space-y-2">
              <span className="text-xs font-mono text-muted block">
                Brouillon / Notes de Réflexion (Optionnel) :
              </span>
              <textarea
                rows={3}
                value={candidateNotes}
                onChange={(e) => setCandidateNotes(e.target.value)}
                placeholder="Notez vos arguments clés avant de parler..."
                className="w-full p-2.5 rounded-xl bg-primary/70 text-xs font-sans text-primary placeholder:text-muted border border-subtle focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Reveal Answer Button */}
            {!isAnswerRevealed ? (
              <button
                onClick={() => {
                  setIsAnswerRevealed(true);
                  setIsTimerRunning(false);
                }}
                className="px-5 py-3 rounded-2xl bg-tertiary hover:bg-white/10 text-primary text-xs font-semibold border border-subtle transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>J'ai Répondu — Découvrir la Réponse Attendue &amp; M'Évaluer</span>
              </button>
            ) : (
              /* Revealed Answer and Self-Assessment */
              <div className="space-y-4 pt-4 border-t border-subtle animate-fadeIn">
                <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-2">
                    Éléments de Réponse Attendus :
                  </span>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed font-sans whitespace-pre-line mb-3">
                    {currentQ.suggestedAnswer}
                  </p>
                  {currentQ.keyConceptsToMention && currentQ.keyConceptsToMention.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-emerald-500/20">
                      <span className="text-[10px] font-mono text-emerald-300 mr-1">Mots-clés :</span>
                      {currentQ.keyConceptsToMention.map((c, i) => (
                        <span key={i} className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Score This Question */}
                <div className="p-4 rounded-2xl bg-tertiary/70 border border-subtle">
                  <span className="text-xs font-mono uppercase tracking-wider text-muted block mb-3 text-center">
                    Comment jugez-vous votre réponse orale ?
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <button
                      onClick={() => handleRecordScore('not_understood')}
                      className="py-3 px-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 font-mono text-xs font-bold border border-rose-500/30 transition-all"
                    >
                      🔴 1. Pas Compris
                    </button>
                    <button
                      onClick={() => handleRecordScore('need_revision')}
                      className="py-3 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-mono text-xs font-bold border border-amber-500/30 transition-all"
                    >
                      🟡 2. À Réviser
                    </button>
                    <button
                      onClick={() => handleRecordScore('can_answer')}
                      className="py-3 px-3 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 font-mono text-xs font-bold border border-blue-500/30 transition-all"
                    >
                      🔵 3. Autonome
                    </button>
                    <button
                      onClick={() => handleRecordScore('deep_explanation')}
                      className="py-3 px-3 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 text-purple-200 font-mono text-xs font-bold border border-purple-500/30 transition-all"
                    >
                      🟣 4. Maîtrise Totale
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* State 3: Session Finished Report */}
      {sessionState === 'finished' && (
        <div className="p-6 sm:p-10 rounded-3xl bg-secondary/80 border border-card shadow-2xl backdrop-blur-md max-w-2xl mx-auto space-y-6 text-center animate-fadeIn">
          <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mx-auto flex items-center justify-center">
            <Award className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-primary mb-1">Session d'Entretien Terminée !</h2>
            <p className="text-xs sm:text-sm text-secondary font-sans">
              Voici votre score de préparation estimé sur ce projet :
            </p>
          </div>

          <div className="py-6 bg-tertiary/70 rounded-3xl border border-subtle">
            <div className="text-5xl font-mono font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
              {calculateReadinessScore()}%
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted">
              Score Global de Prêt pour Entretien
            </span>
          </div>

          <div className="space-y-2 text-left">
            <span className="text-xs font-mono uppercase tracking-wider text-muted block mb-2">
              Récapitulatif des Questions Répondues :
            </span>
            {activeQuestions.map((q, idx) => {
              const score = sessionScores[q.id];
              return (
                <div key={idx} className="p-3 rounded-xl bg-tertiary/50 border border-subtle flex items-center justify-between text-xs">
                  <span className="text-secondary truncate max-w-md">{q.question}</span>
                  <span className="font-mono text-[11px] font-bold shrink-0 ml-2">
                    {score === 'deep_explanation' && '🟣 Maîtrise Totale'}
                    {score === 'can_answer' && '🔵 Autonome'}
                    {score === 'need_revision' && '🟡 À Réviser'}
                    {score === 'not_understood' && '🔴 Pas Compris'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pt-4">
            <button
              onClick={() => setSessionState('setup')}
              className="flex-1 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Relancer une Nouvelle Session</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
