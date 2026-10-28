import React from 'react';

interface InstitutionLogoProps {
  name: string;
  logoUrl?: string;
  className?: string;
  fallbackText?: string;
}

const INST_PATHS: Record<string, string> = {
  snrt: '/logos/institutions/snrt.svg',
  radiodiffusion: '/logos/institutions/snrt.svg',
  fsr: '/logos/institutions/um5.svg',
  'faculté des sciences': '/logos/institutions/um5.svg',
  'faculte des sciences': '/logos/institutions/um5.svg',
  'mohammed v': '/logos/institutions/um5.svg',
  um5: '/logos/institutions/um5.svg',
  'moulay youssef': '/logos/institutions/moulay_youssef.svg',
  enactus: '/logos/institutions/enactus.svg',
  datacamp: '/logos/institutions/datacamp.svg',
  '365': '/logos/institutions/365datascience.svg',
  '365datascience': '/logos/institutions/365datascience.svg',
  deeplearning: '/logos/institutions/deeplearningai.svg',
  'deeplearning.ai': '/logos/institutions/deeplearningai.svg',
  oracle: '/logos/institutions/oracle.svg',
  linkedin: '/logos/institutions/linkedin.svg'
};

export const InstitutionLogo: React.FC<InstitutionLogoProps> = ({
  name,
  logoUrl,
  className = 'w-12 h-12',
  fallbackText,
}) => {
  // If an uploaded or configured image URL exists
  if (logoUrl) {
    const src = logoUrl.startsWith('/api/') ? `http://127.0.0.1:8000${logoUrl}` : logoUrl;
    return (
      <img
        src={src}
        alt={name}
        className={`${className} object-cover rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-sm shrink-0 bg-white`}
      />
    );
  }

  const normalized = name.toLowerCase();

  // Match in real authentic logos
  for (const [key, path] of Object.entries(INST_PATHS)) {
    if (normalized.includes(key)) {
      return (
        <img
          src={path}
          alt={name}
          className={`${className} object-contain rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-sm shrink-0 bg-slate-900 p-1`}
          loading="lazy"
        />
      );
    }
  }

  // Fallback Monogram
  const initials = fallbackText || name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className={`${className} rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 font-mono text-xs font-bold shrink-0 shadow-sm`}>
      {initials}
    </div>
  );
};
