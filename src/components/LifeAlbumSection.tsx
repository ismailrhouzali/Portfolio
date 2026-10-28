import React, { useState } from 'react';
import { Camera, MapPin, Calendar, X, ZoomIn, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InstantsStack } from './InstantsStack';

interface PhotoItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  date: string;
  imageUrl: string;
  category: 'Landmark' | 'Workspace' | 'Team' | 'Engineering';
  span: string;
}

const LIFE_PHOTOS: PhotoItem[] = [
  {
    id: 'rabat-theatre',
    title: 'Grand Théâtre de Rabat',
    caption: 'Iconic architecture by Zaha Hadid overlooking the Bouregreg valley.',
    location: 'Rabat, Morocco',
    date: '2026',
    imageUrl: '/photos/rabat_theatre.jpg',
    category: 'Landmark',
    span: 'col-span-12 md:col-span-7 row-span-2'
  },
  {
    id: 'workspace-setup',
    title: 'Data & AI Development Setup',
    caption: 'Daily engineering environment with ultrawide monitor and local LLM pipelines.',
    location: 'Rabat Workstation',
    date: '2026',
    imageUrl: '/photos/workspace.jpg',
    category: 'Workspace',
    span: 'col-span-12 md:col-span-5'
  },
  {
    id: 'team-selfie',
    title: 'Hackathon & Engineering Team',
    caption: 'Collaborative sprints, innovative challenges, and shared team milestones.',
    location: 'University Innovation Lab',
    date: '2025 – 2026',
    imageUrl: '/photos/team.jpg',
    category: 'Team',
    span: 'col-span-12 md:col-span-5'
  },
  {
    id: 'snrt-ops',
    title: 'SNRT Broadcasting Operations',
    caption: 'Telecommunications and digital media stream distribution facility.',
    location: 'SNRT DISI — Rabat',
    date: '2026',
    imageUrl: '/photos/snrt_engineering.jpg',
    category: 'Engineering',
    span: 'col-span-12'
  }
];

export const LifeAlbumSection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [likedPhotos, setLikedPhotos] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPhotos(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="life" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <Camera className="w-3.5 h-3.5" />
              <span>{t.life.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.life.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-sm">
            {t.life.subtitle}
          </p>
        </div>

        {/* Featured "Introducing Instants" Fan-Out Deck */}
        <div className="mb-8 sm:mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-slate-100/90 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10">
          <div className="space-y-2 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-semibold">
              <Camera className="w-3.5 h-3.5" />
              <span>Instants &amp; Album Photo</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Introducing Instants
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
              Moments capturés sur le vif : architecture emblématique du Grand Théâtre de Rabat, station d'ingénierie et séances d'équipe.
            </p>
          </div>

          <InstantsStack
            photos={LIFE_PHOTOS.map(p => ({ url: p.imageUrl, title: p.title, caption: p.caption }))}
            title="Introducing Instants"
            subtitle={`${LIFE_PHOTOS.length} photos • Cliquer pour ouvrir`}
            onClick={() => setSelectedPhoto(LIFE_PHOTOS[0])}
            className="w-full md:w-auto bg-transparent border-0 shadow-none p-0"
          />
        </div>

        {/* Asymmetric Instagram / Bento Photo Album Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          {LIFE_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className={`${photo.span} group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 dark:border-white/10 shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]`}
            >
              {/* Photo Image */}
              <div className="w-full h-64 sm:h-80 lg:h-96 overflow-hidden">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Gradient Scrim & Info Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity flex flex-col justify-between p-5 sm:p-6 text-white pointer-events-none">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md font-semibold border border-white/20">
                    {photo.category}
                  </span>
                  
                  <div className="flex items-center gap-2 pointer-events-auto">
                    <button
                      onClick={(e) => toggleLike(photo.id, e)}
                      className="p-2 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white transition-transform active:scale-90"
                      title="Like photo"
                    >
                      <Heart 
                        className={`w-4 h-4 ${likedPhotos[photo.id] ? 'fill-red-500 text-red-500' : 'text-white'}`} 
                      />
                    </button>
                    <div className="p-2 rounded-full bg-black/40 backdrop-blur-md text-white/80 group-hover:text-white">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {photo.caption}
                  </p>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-blue-400" />
                      {photo.location}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {photo.date}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox / Instagram-style Zoom Modal */}
      {selectedPhoto && (
        <div 
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Modal Image */}
            <div className="md:w-3/5 bg-black flex items-center justify-center overflow-hidden">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="w-full h-full max-h-[70vh] md:max-h-[85vh] object-contain"
              />
            </div>

            {/* Modal Details Panel */}
            <div className="md:w-2/5 p-6 flex flex-col justify-between text-white space-y-4">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      {selectedPhoto.category}
                    </span>
                    <h3 className="text-xl font-bold mt-2 text-white">
                      {selectedPhoto.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedPhoto.caption}
                </p>

                <div className="space-y-2 pt-2 border-t border-white/10 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{selectedPhoto.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{selectedPhoto.date}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Ismail Rhouzali Archive</span>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
