import React from 'react';
import { Images } from 'lucide-react';

interface PhotoItem {
  url: string;
  title: string;
  caption?: string;
}

interface InstantsStackProps {
  photos: PhotoItem[];
  title: string;
  subtitle?: string;
  onClick: () => void;
  className?: string;
}

export const InstantsStack: React.FC<InstantsStackProps> = ({
  photos,
  title,
  subtitle,
  onClick,
  className = ''
}) => {
  if (!photos || photos.length === 0) return null;

  const photo1 = photos[0];
  const photo2 = photos[1] || photos[0];
  const photo3 = photos[2] || photos[1] || photos[0];

  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-2xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 hover:border-blue-500/60 transition-all duration-300 shadow-sm hover:shadow-xl shrink-0 ${className}`}
      title={title}
    >
      {/* Compact 3-Card "Instants" Fan-Out Deck */}
      <div className="relative w-28 h-28 sm:w-30 sm:h-30 flex items-center justify-center my-0.5">
        {/* Back Card (Tilted Left) */}
        <div className="absolute w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden shadow-md border-2 border-white/60 dark:border-white/15 transition-all duration-500 ease-out -rotate-8 -translate-x-2 -translate-y-1 group-hover:-rotate-14 group-hover:-translate-x-3.5 group-hover:-translate-y-2.5 bg-slate-900">
          <img
            src={photo3.url}
            alt={photo3.title}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            loading="lazy"
          />
        </div>

        {/* Middle Card (Tilted Right) */}
        <div className="absolute w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden shadow-md border-2 border-white/70 dark:border-white/20 transition-all duration-500 ease-out rotate-8 translate-x-2 -translate-y-0.5 group-hover:rotate-14 group-hover:translate-x-3.5 group-hover:-translate-y-2 bg-slate-900">
          <img
            src={photo2.url}
            alt={photo2.title}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            loading="lazy"
          />
        </div>

        {/* Front Card (Centered squircle with deep shadow) */}
        <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden shadow-xl border-2 border-white dark:border-white/25 transition-all duration-500 ease-out -rotate-1 group-hover:rotate-0 group-hover:scale-105 z-10 bg-slate-900">
          <img
            src={photo1.url}
            alt={photo1.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />
          <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[8px] font-mono text-white flex items-center gap-0.5">
            <Images className="w-2.5 h-2.5" />
            <span>{photos.length}</span>
          </div>
        </div>
      </div>

      {/* Label Underneath (Introducing Instants style) */}
      <div className="mt-1.5 text-center space-y-0.5">
        <div className="font-bold text-slate-900 dark:text-white text-xs tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-center gap-1">
          <span>{title}</span>
        </div>
        {subtitle && (
          <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
