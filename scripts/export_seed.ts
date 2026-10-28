import * as fs from 'fs';
import * as path from 'path';
import { 
  personalProfile, 
  projects, 
  skillGroups, 
  experiences, 
  educations, 
  certifications, 
  socialLinks 
} from '../src/data/portfolioData';

const seedData = {
  profile: personalProfile,
  projects,
  skillGroups,
  experiences,
  education: educations,
  certifications,
  socialLinks,
  sectionSettings: [
    { section_id: 'hero', title: 'Hero Introduction', is_visible: 1, sort_order: 1 },
    { section_id: 'about', title: 'About Biography & Architecture', is_visible: 1, sort_order: 2 },
    { section_id: 'projects', title: 'Featured Systems & Projects', is_visible: 1, sort_order: 3 },
    { section_id: 'skills', title: 'Technical Skills Matrix', is_visible: 1, sort_order: 4 },
    { section_id: 'experience', title: 'Professional Experience & Education', is_visible: 1, sort_order: 5 },
    { section_id: 'certifications', title: 'Certifications & Credentials', is_visible: 1, sort_order: 6 },
    { section_id: 'contact', title: 'Contact & Collaboration', is_visible: 1, sort_order: 7 }
  ],
  themeSettings: {
    default_theme: 'dark',
    accent_color: 'blue',
    font_family: 'sans',
    show_grid_blueprint: 1
  }
};

const targetPath = path.resolve(process.cwd(), 'backend/app/portfolio_seed.json');
fs.writeFileSync(targetPath, JSON.stringify(seedData, null, 2), 'utf-8');
console.log('Seed data successfully generated at:', targetPath);
