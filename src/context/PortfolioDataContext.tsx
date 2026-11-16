import React, { useState } from 'react';
import { PortfolioDataContext } from './PortfolioDataContextDef';
import {
  personalProfile as defaultProfile,
  projects as defaultProjects,
  skillGroups as defaultSkills,
  experiences as defaultExperiences,
  educations as defaultEducations,
  certifications as defaultCertifications,
  socialLinks as defaultSocial,
} from '../data/portfolioData';

const defaultSections = [
  { section_id: 'hero', title: 'Hero & Overview', is_visible: true, sort_order: 1 },
  { section_id: 'about', title: 'Engineering Background & Philosophy', is_visible: true, sort_order: 2 },
  { section_id: 'projects', title: 'Featured Engineering Systems', is_visible: true, sort_order: 3 },
  { section_id: 'skills', title: 'Technical Stack & Specializations', is_visible: true, sort_order: 4 },
  { section_id: 'experience', title: 'Professional Experience & Trajectory', is_visible: true, sort_order: 5 },
  { section_id: 'education', title: 'Academic Foundation', is_visible: true, sort_order: 6 },
  { section_id: 'certifications', title: 'Accreditations & Continuous Learning', is_visible: true, sort_order: 7 },
  { section_id: 'contact', title: 'Contact & Collaboration', is_visible: true, sort_order: 8 },
];

const defaultThemeSettings = {
  default_theme: 'dark',
  accent_color: 'blue',
  font_family: 'Inter',
  show_grid_blueprint: true,
};

export const PortfolioDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile] = useState(defaultProfile);
  const [projects] = useState(defaultProjects);
  const [skillGroups] = useState(defaultSkills);
  const [experiences] = useState(defaultExperiences);
  const [education] = useState(defaultEducations);
  const [certifications] = useState(defaultCertifications);
  const [socialLinks] = useState(defaultSocial);
  const [sections] = useState(defaultSections);
  const [themeSettings] = useState(defaultThemeSettings);
  const [activeCvUrl] = useState<string | undefined>('/cv/cv-ismail-rhouzali.pdf');

  return (
    <PortfolioDataContext.Provider
      value={{
        profile,
        projects,
        skillGroups,
        experiences,
        education,
        certifications,
        socialLinks,
        sections,
        themeSettings,
        activeCvUrl,
        isBackendConnected: false,
        refreshPortfolioData: async () => {},
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};
