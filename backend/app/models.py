from pydantic import BaseModel, Field
from typing import List, Optional, Any, Dict

# Auth Models
class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    username: str

class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str

class UserResponse(BaseModel):
    id: int
    username: str

# Profile Models
class ProfileUpdateRequest(BaseModel):
    name: str
    title: str
    short_bio: str
    about_text: str
    email: str
    phone: str
    location: str
    availability_status: str
    portrait_url: Optional[str] = ""
    resume_url: Optional[str] = ""
    github_url: Optional[str] = ""
    linkedin_url: Optional[str] = ""
    kaggle_url: Optional[str] = ""

# Project Models
class ProjectFeature(BaseModel):
    title: str
    description: str

class DetailedMetric(BaseModel):
    label: str
    value: str
    status: str  # 'measured' | 'not-measured'
    benchmarkDetail: Optional[str] = ""

class ProjectEvidenceItem(BaseModel):
    id: str
    title: str
    caption: str
    altText: str
    type: str  # 'architecture' | 'schematic' | 'interface' | 'pipeline' | 'metrics'
    diagramKey: Optional[str] = ""

class ProjectCreateRequest(BaseModel):
    slug: str
    title: str
    tagline: str
    category: str
    project_type: str = "personal"  # pfe-internship, academic, personal, demonstration
    status: str = "Completed"  # Production, Completed, Research, In Progress
    featured: bool = False
    start_date: str
    completion_date: str
    organization: Optional[str] = ""
    span: str = "col-span-12 lg:col-span-6"
    summary: str
    description: str
    problem_statement: str
    proposed_solution: str
    objectives: List[str] = []
    key_features: List[Dict[str, Any]] = []
    technologies: List[str] = []
    architecture: Dict[str, Any] = {}
    methodology: List[Dict[str, Any]] = []
    evaluation_metrics: List[Dict[str, Any]] = []
    challenges: List[Dict[str, Any]] = []
    limitations: List[str] = []
    lessons_learned: List[str] = []
    evidence: Dict[str, Any] = {"mainImageAlt": "", "mainImageCaption": "", "gallery": []}
    metrics: List[Dict[str, str]] = []
    architecture_highlights: List[str] = []
    cover_image: Optional[str] = ""
    cover_placeholder_color: Optional[str] = ""
    github_url: Optional[str] = ""
    live_url: Optional[str] = ""
    documentation_url: Optional[str] = ""
    video_url: Optional[str] = ""
    case_study: Optional[Dict[str, Any]] = {}
    interview_prep: Optional[Dict[str, Any]] = {}
    revision_notes: Optional[str] = ""
    sort_order: Optional[int] = 0
    is_published: Optional[bool] = True

class ProjectUpdateRequest(ProjectCreateRequest):
    pass

class RevisionProgressUpdate(BaseModel):
    project_slug: str
    question_id: str
    reviewed: bool
    self_assessment: str = "not_understood"
    notes: Optional[str] = ""

# Skills Models
class SkillItemModel(BaseModel):
    name: str
    category: str
    level: Optional[str] = "Advanced"
    featured: Optional[bool] = False
    icon_name: Optional[str] = ""
    sort_order: Optional[int] = 0

class SkillGroupModel(BaseModel):
    id: Optional[str] = None
    title: str
    description: str
    sort_order: Optional[int] = 0
    skills: Optional[List[SkillItemModel]] = []

# Experience Models
class ExperienceModel(BaseModel):
    id: Optional[str] = None
    role: str
    company: str
    organization_type: str
    location: str
    period: str
    is_current: bool = False
    summary: str
    key_contributions: List[str] = []
    technologies: List[str] = []
    logo_url: Optional[str] = ""
    sort_order: Optional[int] = 0

# Education Models
class EducationModel(BaseModel):
    id: Optional[str] = None
    degree: str
    institution: str
    location: str
    period: str
    honors: Optional[str] = ""
    description: str
    coursework: List[str] = []
    logo_url: Optional[str] = ""
    sort_order: Optional[int] = 0

# Certification Models
class CertificationModel(BaseModel):
    id: Optional[str] = None
    name: str
    issuer: str
    date: str
    category: str
    featured: bool = False
    verification_url: Optional[str] = ""
    credential_id: Optional[str] = ""
    skills: List[str] = []
    logo_url: Optional[str] = ""
    sort_order: Optional[int] = 0

# Social Links Models
class SocialLinkModel(BaseModel):
    id: Optional[str] = None
    platform: str
    url: str
    username: str
    is_active: bool = True
    sort_order: Optional[int] = 0

# Layout Section Model
class SectionSettingModel(BaseModel):
    section_id: str
    title: str
    is_visible: bool
    sort_order: int

# Theme Setting Model
class ThemeSettingModel(BaseModel):
    default_theme: str = "dark"
    accent_color: str = "blue"
    font_family: str = "sans"
    show_grid_blueprint: bool = True

# Contact Inquiry Models
class ContactInquiryCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str
