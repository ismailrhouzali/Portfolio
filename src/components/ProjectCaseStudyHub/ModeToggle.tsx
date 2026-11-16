import React from 'react';
import { Briefcase, Brain, Lock, ShieldCheck } from 'lucide-react';

interface ModeToggleProps {
  mode: 'recruiter' | 'revision';
  onModeChange: (mode: 'recruiter' | 'revision') => void;
  revisionQuestionCount: number;
  reviewedQuestionCount: number;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({
  mode,
  onModeChange,
  revisionQuestionCount,
  reviewedQuestionCount
}) => {
  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 p-2 sm:p-2.5 rounded-2xl bg-secondary/80 border border-card backdrop-blur-md shadow-xl">
      {/* Mode Switcher Tabs */}
      <div className="flex items-center p-1 bg-tertiary/70 rounded-xl border border-subtle w-full sm:w-auto">
        <button
          onClick={() => onModeChange('recruiter')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2.5 px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
            mode === 'recruiter'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/30'
              : 'text-secondary hover:text-primary hover:bg-white/5'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Recruiter Mode</span>
          <span className="hidden md:inline-block text-[10px] px-1.5 py-0.5 rounded bg-blue-900/50 text-blue-200 border border-blue-400/20 uppercase tracking-wider font-mono">
            Public
          </span>
        </button>

        <button
          onClick={() => onModeChange('revision')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2.5 px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
            mode === 'revision'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
              : 'text-secondary hover:text-primary hover:bg-white/5'
          }`}
        >
          <Brain className="w-4 h-4 text-indigo-300" />
          <span>Revision &amp; Interview Hub</span>
          <span className="hidden md:inline-block text-[10px] px-1.5 py-0.5 rounded bg-indigo-900/50 text-indigo-200 border border-indigo-400/20 uppercase tracking-wider font-mono">
            Private
          </span>
        </button>
      </div>

      {/* Mode Context Badge & Revision Status */}
      <div className="flex items-center gap-3 text-xs text-secondary px-2">
        {mode === 'recruiter' ? (
          <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 font-mono text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>High-Signal Recruiter Presentation</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 bg-indigo-500/10 text-indigo-300 px-3 py-1.5 rounded-lg border border-indigo-500/20 font-mono text-[11px]">
            <Lock className="w-3.5 h-3.5" />
            <span>
              Candidate Workspace: <strong className="text-indigo-950 dark:text-white font-bold">{reviewedQuestionCount}/{revisionQuestionCount}</strong> Qs Reviewed
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
