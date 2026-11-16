import React, { useState, useEffect } from 'react';
import type { 
  Project, 
  SelfAssessmentLevel, 
  RevisionProgressItem 
} from '../../types/portfolio';
import { ModeToggle } from './ModeToggle';
import { RecruiterView } from './RecruiterView';
import { QuickPrepHeader } from './QuickPrepHeader';
import { DeepCaseStudyView } from './DeepCaseStudyView';
import { InterviewQuestionBank } from './InterviewQuestionBank';
import { FlashcardsMode } from './FlashcardsMode';
import { MockInterviewMode } from './MockInterviewMode';
import { WeakAreasDashboard } from './WeakAreasDashboard';
import { RevisionNotesView } from './RevisionNotesView';
import { 
  HelpCircle, 
  RotateCcw, 
  Brain, 
  BarChart3, 
  FileEdit,
  Layers
} from 'lucide-react';

interface ProjectCaseStudyHubProps {
  project: Project;
  onNavigateHome?: () => void;
  onNavigateProject?: (slug: string) => void;
}

export const ProjectCaseStudyHub: React.FC<ProjectCaseStudyHubProps> = ({
  project
}) => {
  const [hubMode, setHubMode] = useState<'recruiter' | 'revision'>('recruiter');
  const [revisionTab, setRevisionTab] = useState<'deep_doc' | 'questions' | 'flashcards' | 'mock_interview' | 'weak_areas' | 'notes'>('questions');
  const [targetQuestionText, setTargetQuestionText] = useState<string | null>(null);

  // Local revision progress state initialized from localStorage
  const storageKey = `portfolio_revision_${project.slug}`;
  const [progress, setProgress] = useState<Record<string, RevisionProgressItem>>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [revisionNotes, setRevisionNotes] = useState<string>(() => {
    return project.revisionNotes || localStorage.getItem(`portfolio_notes_${project.slug}`) || '';
  });

  // Fetch progress from SQLite API if available, merging with localStorage
  useEffect(() => {
    const fetchRemoteProgress = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/projects/${project.slug}/revision-progress`);
        if (res.ok) {
          const data = await res.json();
          if (data.progress) {
            setProgress(prev => {
              const merged = { ...prev, ...data.progress };
              localStorage.setItem(storageKey, JSON.stringify(merged));
              return merged;
            });
          }
          if (data.revisionNotes) {
            setRevisionNotes(data.revisionNotes);
          }
        }
      } catch {
        // Backend offline, keep local state
      }
    };

    fetchRemoteProgress();
  }, [project.slug, storageKey]);

  // Update progress for a question
  const handleUpdateProgress = (
    questionId: string, 
    reviewed: boolean, 
    assessment?: SelfAssessmentLevel, 
    notes?: string
  ) => {
    const now = new Date().toISOString();
    const updatedRecord: RevisionProgressItem = {
      questionId,
      projectSlug: project.slug,
      reviewed,
      selfAssessment: assessment,
      lastReviewedAt: now,
      personalNotes: notes || progress[questionId]?.personalNotes || ''
    };

    const newProgress = {
      ...progress,
      [questionId]: updatedRecord
    };

    setProgress(newProgress);
    localStorage.setItem(storageKey, JSON.stringify(newProgress));

    // Async sync to SQLite backend if online
    fetch(`http://127.0.0.1:8000/api/projects/${project.slug}/revision-progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        questionId,
        reviewed,
        selfAssessment: assessment,
        notes: notes || progress[questionId]?.personalNotes || ''
      })
    }).catch(() => {});
  };

  // Save project revision notes
  const handleSaveNotes = (newNotes: string) => {
    setRevisionNotes(newNotes);
    localStorage.setItem(`portfolio_notes_${project.slug}`, newNotes);

    fetch(`http://127.0.0.1:8000/api/projects/${project.slug}/revision-progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        revisionNotes: newNotes
      })
    }).catch(() => {});
  };

  const questions = project.interviewPrep?.questions || [];
  const pitches = project.interviewPrep?.pitches || {
    pitch30s: project.summary,
    pitch2min: project.description,
    pitch5min: `${project.description}\n\nArchitecture: ${project.architecture?.description || ''}`,
    keyConcepts: project.technologies,
    top10Questions: [],
    challengingDecisions: project.challenges?.map(c => c.challenge) || [],
    mustAnswerQuestions: []
  };

  const reviewedCount = Object.values(progress).filter(p => p.reviewed).length;

  const handleSelectQuestionFromOtherViews = (qText: string) => {
    setTargetQuestionText(qText);
    setRevisionTab('questions');
  };

  return (
    <div className="space-y-6">
      {/* 1. Mode Switcher (Recruiter Mode vs Revision Mode) */}
      <ModeToggle
        mode={hubMode}
        onModeChange={(newMode) => setHubMode(newMode)}
        revisionQuestionCount={questions.length}
        reviewedQuestionCount={reviewedCount}
      />

      {/* 2. Mode Content Display */}
      {hubMode === 'recruiter' ? (
        /* Recruiter Mode: High-signal, executive presentation */
        <RecruiterView
          project={project}
          onSwitchToRevision={() => {
            setHubMode('revision');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        /* Revision Mode: Candidate Technical Preparation Workspace */
        <div className="space-y-6 animate-fadeIn">
          {/* Quick Interview Preparation Header at the very top */}
          <QuickPrepHeader
            pitches={pitches}
            onSelectQuestion={handleSelectQuestionFromOtherViews}
          />

          {/* Sub-Navigation Tabs for Revision Mode */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-secondary/80 border border-card backdrop-blur-md overflow-x-auto scrollbar-none shadow-lg">
            <button
              onClick={() => setRevisionTab('deep_doc')}
              className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                revisionTab === 'deep_doc'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-secondary hover:text-primary hover:bg-white/5'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>1. Documentation Approfondie (A à L)</span>
            </button>

            <button
              onClick={() => setRevisionTab('questions')}
              className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                revisionTab === 'questions'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-secondary hover:text-primary hover:bg-white/5'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-emerald-400" />
              <span>2. Banque de Questions ({questions.length})</span>
            </button>

            <button
              onClick={() => setRevisionTab('flashcards')}
              className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                revisionTab === 'flashcards'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-secondary hover:text-primary hover:bg-white/5'
              }`}
            >
              <RotateCcw className="w-4 h-4 text-amber-400" />
              <span>3. Flashcards Interactives</span>
            </button>

            <button
              onClick={() => setRevisionTab('mock_interview')}
              className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                revisionTab === 'mock_interview'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-secondary hover:text-primary hover:bg-white/5'
              }`}
            >
              <Brain className="w-4 h-4 text-purple-400" />
              <span>4. Mock Interview Simulator</span>
            </button>

            <button
              onClick={() => setRevisionTab('weak_areas')}
              className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                revisionTab === 'weak_areas'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-secondary hover:text-primary hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-rose-400" />
              <span>5. Dashboard Zones Faibles</span>
            </button>

            <button
              onClick={() => setRevisionTab('notes')}
              className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                revisionTab === 'notes'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-secondary hover:text-primary hover:bg-white/5'
              }`}
            >
              <FileEdit className="w-4 h-4 text-cyan-400" />
              <span>6. Notes Privées</span>
            </button>
          </div>

          {/* Active Revision Workspace View */}
          {revisionTab === 'deep_doc' && (
            <DeepCaseStudyView project={project} />
          )}

          {revisionTab === 'questions' && (
            <InterviewQuestionBank
              questions={questions}
              progress={progress}
              onUpdateProgress={handleUpdateProgress}
              targetQuestionText={targetQuestionText}
              onClearTargetQuestion={() => setTargetQuestionText(null)}
            />
          )}

          {revisionTab === 'flashcards' && (
            <FlashcardsMode
              questions={questions}
              progress={progress}
              onUpdateProgress={handleUpdateProgress}
            />
          )}

          {revisionTab === 'mock_interview' && (
            <MockInterviewMode
              questions={questions}
              progress={progress}
              onUpdateProgress={handleUpdateProgress}
            />
          )}

          {revisionTab === 'weak_areas' && (
            <WeakAreasDashboard
              questions={questions}
              progress={progress}
              onSelectQuestion={handleSelectQuestionFromOtherViews}
            />
          )}

          {revisionTab === 'notes' && (
            <RevisionNotesView
              projectSlug={project.slug}
              initialNotes={revisionNotes}
              onSaveNotes={handleSaveNotes}
            />
          )}
        </div>
      )}
    </div>
  );
};
