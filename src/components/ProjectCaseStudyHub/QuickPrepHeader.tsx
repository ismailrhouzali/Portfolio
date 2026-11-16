import React, { useState, useEffect } from 'react';
import type { QuickInterviewPitches } from '../../types/portfolio';
import { 
  Timer, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  KeyRound, 
  ListOrdered, 
  Edit3, 
  Save, 
  ChevronDown, 
  ChevronUp,
  Sparkles
} from 'lucide-react';

interface QuickPrepHeaderProps {
  pitches: QuickInterviewPitches;
  onUpdatePitches?: (updated: QuickInterviewPitches) => void;
  onSelectQuestion?: (questionText: string) => void;
}

export const QuickPrepHeader: React.FC<QuickPrepHeaderProps> = ({
  pitches,
  onUpdatePitches,
  onSelectQuestion
}) => {
  const [selectedPitchDuration, setSelectedPitchDuration] = useState<30 | 120 | 300>(30);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(30);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isEditingPitches, setIsEditingPitches] = useState<boolean>(false);
  const [editablePitches, setEditablePitches] = useState<QuickInterviewPitches>(pitches);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  // Sync state if props change
  useEffect(() => {
    setEditablePitches(pitches);
  }, [pitches]);

  // Handle timer reset on duration change
  useEffect(() => {
    setIsTimerRunning(false);
    setTimerSecondsLeft(selectedPitchDuration);
  }, [selectedPitchDuration]);

  // Timer interval countdown
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSecondsLeft > 0) {
      interval = setInterval(() => {
        setTimerSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (timerSecondsLeft === 0) {
      setIsTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerSecondsLeft]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSavePitches = () => {
    setIsEditingPitches(false);
    if (onUpdatePitches) {
      onUpdatePitches(editablePitches);
    }
  };

  const currentPitchText = 
    selectedPitchDuration === 30 
      ? editablePitches.pitch30s 
      : selectedPitchDuration === 120 
        ? editablePitches.pitch2min 
        : editablePitches.pitch5min;

  return (
    <div className="w-full rounded-3xl bg-secondary/90 border border-card p-5 sm:p-7 shadow-2xl backdrop-blur-md mb-8">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-subtle">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-primary flex items-center gap-2">
              <span>Quick Interview Preparation</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Live Simulator
              </span>
            </h2>
            <p className="text-xs text-muted">
              Pitches chronométrés, points clés de soutenance et questions éliminatoires.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditingPitches(!isEditingPitches)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-tertiary text-secondary hover:text-primary hover:bg-white/5 border border-subtle transition-colors"
          >
            {isEditingPitches ? (
              <>
                <Save className="w-3.5 h-3.5 text-emerald-400" />
                <span onClick={handleSavePitches}>Save Pitches</span>
              </>
            ) : (
              <>
                <Edit3 className="w-3.5 h-3.5 text-blue-400" />
                <span>Edit Pitch Text</span>
              </>
            )}
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-xl bg-tertiary text-secondary hover:text-primary border border-subtle transition-colors"
            title={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-6 space-y-6">
          {/* Pitch Countdown & Speech Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Pitch Selector & Timer Controls */}
            <div className="lg:col-span-4 flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-tertiary/70 border border-subtle">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted block mb-3">
                  Format d'Élocution
                </span>
                <div className="grid grid-cols-3 gap-2 mb-5">
                  <button
                    onClick={() => setSelectedPitchDuration(30)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold font-mono transition-all ${
                      selectedPitchDuration === 30
                        ? 'bg-blue-600 text-white shadow-md border border-blue-400/30'
                        : 'bg-card text-secondary hover:text-primary border border-subtle'
                    }`}
                  >
                    30s Elevator
                  </button>
                  <button
                    onClick={() => setSelectedPitchDuration(120)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold font-mono transition-all ${
                      selectedPitchDuration === 120
                        ? 'bg-blue-600 text-white shadow-md border border-blue-400/30'
                        : 'bg-card text-secondary hover:text-primary border border-subtle'
                    }`}
                  >
                    2m Résumé
                  </button>
                  <button
                    onClick={() => setSelectedPitchDuration(300)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold font-mono transition-all ${
                      selectedPitchDuration === 300
                        ? 'bg-blue-600 text-white shadow-md border border-blue-400/30'
                        : 'bg-card text-secondary hover:text-primary border border-subtle'
                    }`}
                  >
                    5m Deep Dive
                  </button>
                </div>

                {/* Digital Timer Display */}
                <div className="text-center py-4 bg-primary/40 rounded-2xl border border-subtle mb-4">
                  <div className="flex items-center justify-center gap-2 text-muted mb-1 text-xs">
                    <Timer className="w-3.5 h-3.5 text-blue-400" />
                    <span className="font-mono">Chrono Entretien</span>
                  </div>
                  <div className={`text-4xl sm:text-5xl font-mono font-bold tracking-tight transition-colors ${
                    timerSecondsLeft === 0 
                      ? 'text-red-400 animate-pulse' 
                      : timerSecondsLeft < 10 
                        ? 'text-amber-400' 
                        : 'text-slate-900 dark:text-white'
                  }`}>
                    {formatTimer(timerSecondsLeft)}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isTimerRunning
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
                  }`}
                >
                  {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isTimerRunning ? 'Pause' : 'Démarrer l\'Explication'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSecondsLeft(selectedPitchDuration);
                  }}
                  className="p-2.5 rounded-xl bg-card text-secondary hover:text-primary border border-subtle transition-colors"
                  title="Réinitialiser le chrono"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Pitch Script & Rehearsal Notes */}
            <div className="lg:col-span-8 p-4 sm:p-5 rounded-2xl bg-tertiary/70 border border-subtle flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>Script Suggéré ({selectedPitchDuration === 30 ? '30 Secondes' : selectedPitchDuration === 120 ? '2 Minutes' : '5 Minutes'})</span>
                  </span>
                  <span className="text-[11px] text-muted font-mono">
                    {currentPitchText.split(/\s+/).filter(Boolean).length} mots • ~{Math.round(currentPitchText.split(/\s+/).filter(Boolean).length / 2.3)}s à voix haute
                  </span>
                </div>

                {isEditingPitches ? (
                  <textarea
                    rows={7}
                    value={
                      selectedPitchDuration === 30 
                        ? editablePitches.pitch30s 
                        : selectedPitchDuration === 120 
                          ? editablePitches.pitch2min 
                          : editablePitches.pitch5min
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      if (selectedPitchDuration === 30) {
                        setEditablePitches({ ...editablePitches, pitch30s: val });
                      } else if (selectedPitchDuration === 120) {
                        setEditablePitches({ ...editablePitches, pitch2min: val });
                      } else {
                        setEditablePitches({ ...editablePitches, pitch5min: val });
                      }
                    }}
                    className="w-full p-3 rounded-xl bg-primary/70 border border-blue-500/40 text-sm text-primary font-sans leading-relaxed focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Écrivez votre pitch..."
                  />
                ) : (
                  <div className="p-4 rounded-xl bg-primary/50 border border-subtle/80 text-sm leading-relaxed text-secondary font-sans whitespace-pre-line selection:bg-blue-600/30">
                    {currentPitchText}
                  </div>
                )}
              </div>

              {/* Speaking tip */}
              <div className="mt-4 pt-3 border-t border-subtle flex items-center justify-between text-xs text-muted">
                <span className="italic">
                  💡 Conseil : Parlez calmement, posez le problème avant de détailler l'architecture et citez toujours au moins une métrique chiffrée.
                </span>
              </div>
            </div>
          </div>

          {/* Key concepts & Technical Highlights Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {/* 1. Concepts to mention */}
            <div className="p-4 rounded-2xl bg-tertiary/50 border border-subtle">
              <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-primary">
                <KeyRound className="w-4 h-4 text-amber-400" />
                <span>Concepts Clés à Mentionner</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {pitches.keyConcepts?.map((concept, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            {/* 2. Most challenging decisions */}
            <div className="p-4 rounded-2xl bg-tertiary/50 border border-subtle">
              <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-primary">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>Décisions Techniques Difficiles</span>
              </div>
              <ul className="space-y-2">
                {pitches.challengingDecisions?.map((decision, idx) => (
                  <li key={idx} className="text-xs text-secondary flex items-start gap-2 leading-snug">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-1.5" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Must-answer questions */}
            <div className="p-4 rounded-2xl bg-tertiary/50 border border-subtle">
              <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-primary">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Questions Éliminatoires (Sans Assistance)</span>
              </div>
              <ul className="space-y-2">
                {pitches.mustAnswerQuestions?.map((q, idx) => (
                  <li 
                    key={idx} 
                    onClick={() => onSelectQuestion && onSelectQuestion(q)}
                    className="text-xs text-secondary hover:text-primary cursor-pointer flex items-start gap-2 leading-snug transition-colors group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5 group-hover:scale-125 transition-transform" />
                    <span className="group-hover:underline underline-offset-2">{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Top 10 Questions Quick Bar */}
          {pitches.top10Questions && pitches.top10Questions.length > 0 && (
            <div className="p-4 rounded-2xl bg-tertiary/40 border border-subtle">
              <div className="flex items-center gap-2 mb-2.5 text-xs font-semibold text-primary">
                <ListOrdered className="w-4 h-4 text-blue-400" />
                <span>Top 10 Questions Fréquentes du Projet</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {pitches.top10Questions.map((qText, index) => (
                  <button
                    key={index}
                    onClick={() => onSelectQuestion && onSelectQuestion(qText)}
                    className="text-xs text-left px-3 py-1.5 rounded-xl bg-card hover:bg-blue-600/10 text-secondary hover:text-blue-300 border border-subtle hover:border-blue-500/30 transition-all flex items-center gap-2 group"
                  >
                    <span className="font-mono text-[10px] text-muted group-hover:text-blue-400">
                      #{index + 1}
                    </span>
                    <span className="truncate max-w-xs sm:max-w-md">{qText}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
