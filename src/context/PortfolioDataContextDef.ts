import { createContext } from 'react';
import type { 
  PersonalProfile, 
  Project, 
  SkillGroup, 
  ExperienceItem, 
  EducationItem, 
  CertificationItem, 
  SocialLink 
} from '../types/portfolio';

export interface PortfolioDataContextType {
  profile: PersonalProfile;
  projects: Project[];
  skillGroups: SkillGroup[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  socialLinks: SocialLink[];
  sections: Array<{ section_id: string; title: string; is_visible: boolean; sort_order: number }>;
  themeSettings: { default_theme: string; accent_color: string; font_family: string; show_grid_blueprint: boolean };
  activeCvUrl?: string;
  isBackendConnected: boolean;
  refreshPortfolioData: () => Promise<void>;
}

export const PortfolioDataContext = createContext<PortfolioDataContextType | undefined>(undefined);
