import React, { useState, useEffect, useCallback } from 'react';
import { PortfolioDataContext } from './PortfolioDataContextDef';
import type { 
  PersonalProfile, 
  Project, 
  SkillGroup, 
  ExperienceItem, 
  EducationItem, 
  CertificationItem, 
  SocialLink 
} from '../types/portfolio';
import {
  personalProfile as fallbackProfile,
  projects as fallbackProjects,
  skillGroups as fallbackSkills,
  experiences as fallbackExperiences,
  educations as fallbackEducations,
  certifications as fallbackCertifications,
  socialLinks as fallbackSocial,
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
  const [profile, setProfile] = useState<PersonalProfile>(fallbackProfile);
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [skillGroups, setSkillGroups] = useState<SkillGroup[]>(fallbackSkills);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(fallbackExperiences);
  const [education, setEducation] = useState<EducationItem[]>(fallbackEducations);
  const [certifications, setCertifications] = useState<CertificationItem[]>(fallbackCertifications);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(fallbackSocial);
  const [sections, setSections] = useState(defaultSections);
  const [themeSettings, setThemeSettings] = useState(defaultThemeSettings);
  const [activeCvUrl, setActiveCvUrl] = useState<string | undefined>(undefined);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);

  const fetchPortfolioData = useCallback(async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1000);
      let res: Response;
      try {
        res = await fetch('/api/portfolio', { signal: controller.signal });
      } catch {
        res = await fetch('http://127.0.0.1:8000/api/portfolio', { signal: controller.signal });
      }
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        if (data.profile) {
          setProfile((prev) => ({
            ...prev,
            ...data.profile,
            name: data.profile.name || prev.name || 'Ismail Rhouzali',
            headline: data.profile.headline || data.profile.title || prev.headline,
            shortBio: data.profile.shortBio || data.profile.short_bio || prev.shortBio,
            philosophy: data.profile.philosophy || data.profile.about_text || prev.philosophy,
            email: data.profile.email || prev.email,
            location: data.profile.location || prev.location,
            availability: (data.profile.availability && data.profile.availability.badgeText)
              ? data.profile.availability
              : {
                  status: 'available',
                  badgeText: data.profile.availability_status || prev.availability?.badgeText || 'Available for AI & Data Roles',
                  description: 'Actively exploring roles',
                },
            stats: data.profile.stats || prev.stats,
            fullBio: data.profile.fullBio || prev.fullBio,
            portraitUrl: data.profile.portrait_url || data.profile.portraitUrl || prev.portraitUrl || '/ismail.png',
            languages: data.profile.languages || prev.languages,
          }));
        }
        if (data.projects && Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
        }
        if (data.skillGroups && Array.isArray(data.skillGroups) && data.skillGroups.length > 0) {
          setSkillGroups(data.skillGroups);
        }
        if (data.experiences && Array.isArray(data.experiences) && data.experiences.length > 0) {
          setExperiences(data.experiences);
        }
        if (data.education && Array.isArray(data.education) && data.education.length > 0) {
          setEducation(data.education);
        }
        if (data.certifications && Array.isArray(data.certifications) && data.certifications.length > 0) {
          setCertifications(data.certifications);
        }
        if (data.socialLinks && Array.isArray(data.socialLinks) && data.socialLinks.length > 0) {
          setSocialLinks(data.socialLinks);
        }
        if (data.sections && Array.isArray(data.sections) && data.sections.length > 0) {
          setSections(data.sections);
        }
        if (data.themeSettings) {
          setThemeSettings(data.themeSettings);
        }
        if (data.activeCv?.file_url) {
          setActiveCvUrl(data.activeCv.file_url);
        }
        setIsBackendConnected(true);
      } else {
        setIsBackendConnected(false);
      }
    } catch {
      // Backend not running; fallback data remains active
      setIsBackendConnected(false);
    }
  }, []);

  useEffect(() => {
    void fetchPortfolioData();
  }, [fetchPortfolioData]);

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
        isBackendConnected,
        refreshPortfolioData: fetchPortfolioData,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};
