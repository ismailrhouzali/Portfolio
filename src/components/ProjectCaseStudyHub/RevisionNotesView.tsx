import React, { useState, useEffect } from 'react';
import { Save, Check, FileEdit, Sparkles, Clock } from 'lucide-react';

interface RevisionNotesViewProps {
  projectSlug: string;
  initialNotes?: string;
  onSaveNotes: (notes: string) => void;
}

export const RevisionNotesView: React.FC<RevisionNotesViewProps> = ({
  projectSlug,
  initialNotes = '',
  onSaveNotes
}) => {
  const [notes, setNotes] = useState<string>(initialNotes);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);

  // Sync if initialNotes change
  useEffect(() => {
    setNotes(initialNotes);
  }, [initialNotes]);

  const handleSave = () => {
    onSaveNotes(notes);
    setIsSaved(true);
    setLastSavedTime(new Date().toLocaleTimeString());
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="p-6 sm:p-8 rounded-3xl bg-secondary/80 border border-card shadow-xl backdrop-blur-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-subtle mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <FileEdit className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-primary">Carnet de Révision Privé du Projet</h3>
              <p className="text-xs text-muted">
                Vos notes personnelles, doutes à éclaircir et rappels spécifiques avant le jour J.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {lastSavedTime && (
              <span className="text-[11px] font-mono text-muted flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>Enregistré à {lastSavedTime}</span>
              </span>
            )}
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/25 transition-all"
            >
              {isSaved ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
              <span>{isSaved ? 'Enregistré localement' : 'Enregistrer mes Notes'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <textarea
            rows={14}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={`Notes personnelles pour ${projectSlug}...
Exemples :
- Relire l'équation du Reciprocal Rank Fusion avant l'entretien
- Se rappeler du pic VRAM exact (14.2 Go) et de la justification de Llama-3 Q4_K_M
- Insister sur le fait que le F1 de 0.93 a été mesuré sur un test set sans data leakage
- Points d'hésitation : bien expliquer le choix de DeBERTa-v3 par rapport à RoBERTa...`}
            className="w-full p-5 rounded-2xl bg-tertiary/70 border border-subtle text-sm text-primary font-mono leading-relaxed placeholder:text-muted/60 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y"
          />

          <div className="p-4 rounded-2xl bg-primary/40 border border-subtle text-xs text-muted flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <span>
              🔒 <strong>Confidentialité garantie :</strong> Ces notes sont stockées exclusivement dans votre base SQLite locale et votre navigateur. Elles ne sont jamais affichées dans le <em>Recruiter Mode</em> public.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
