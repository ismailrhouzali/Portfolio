from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from pathlib import Path

PUBLIC_DIR = Path("public")
PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

def build_pdf(filename, lang="fr"):
    doc = SimpleDocTemplate(
        str(PUBLIC_DIR / filename),
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=36,
        bottomMargin=36
    )
    
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#0F172A')
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=colors.HexColor('#2563EB')
    )
    
    contact_style = ParagraphStyle(
        'DocContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#475569')
    )
    
    heading_style = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#0F172A'),
        spaceAfter=4
    )
    
    role_style = ParagraphStyle(
        'RoleTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#1E293B')
    )
    
    meta_style = ParagraphStyle(
        'MetaText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor('#64748B')
    )
    
    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#334155')
    )
    
    badge_style = ParagraphStyle(
        'BadgeText',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=colors.HexColor('#1D4ED8')
    )

    story = []
    
    # Header
    name = "ISMAIL RHOUZALI"
    headline = "ÉLÈVE INGÉNIEUR EN SCIENCE DES DONNÉES & IA" if lang == "fr" else "DATA & ARTIFICIAL INTELLIGENCE ENGINEER"
    contact = "Rabat, Maroc  •  ismail.rhouzali@um5r.ac.ma  •  +212 6 00 00 00 00  •  github.com/ismailrhouzali  •  linkedin.com/in/ismailrhouzali"
    
    story.append(Paragraph(name, title_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(headline, subtitle_style))
    story.append(Spacer(1, 4))
    story.append(Paragraph(contact, contact_style))
    story.append(Spacer(1, 8))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#CBD5E1'), spaceAfter=8))
    
    # Summary
    if lang == "fr":
        summary_title = "PROFIL PROFESSIONNEL"
        summary_text = "Élève ingénieur diplômé du Master Science et Ingénierie des Données (FSR - Université Mohammed V de Rabat). Spécialisé dans la conception de systèmes multi-agents (LangGraph), le streaming distribué de données (Kafka, Spark) et le déploiement de modèles d'IA en production (FastAPI, Docker, MLOps). Expérience appliquée à la Société Nationale de Radiodiffusion et de Télévision (SNRT)."
    else:
        summary_title = "PROFESSIONAL PROFILE"
        summary_text = "Data & AI Engineering Master graduate from Faculty of Sciences Rabat (Mohammed V University). Specialized in agentic AI architectures (LangGraph, multi-agent RAG), distributed real-time streaming (Kafka, Spark Streaming), and containerized microservices deployment (FastAPI, Docker, PyTorch). Applied engineering experience at the Moroccan National Broadcaster (SNRT)."
    
    story.append(Paragraph(summary_title, heading_style))
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 8))
    
    # Experience
    exp_title = "EXPÉRIENCE PROFESSIONNELLE" if lang == "fr" else "PROFESSIONAL EXPERIENCE"
    story.append(Paragraph(exp_title, heading_style))
    
    if lang == "fr":
        exp_role = "Stagiaire Ingénieur Données & IA (PFE)"
        exp_company = "SNRT — Société Nationale de Radiodiffusion et de Télévision (Département DISI)"
        exp_period = "Avril 2026 – Octobre 2026  •  Rabat, Maroc"
        exp_bullets = [
            "Conception et implémentation d'un système multi-agent de RAG juridique et documentaire sous LangGraph et ChromaDB.",
            "Déploiement d'un pipeline de monitoring et d'indexation automatisée réduisant les temps de recherche documentaire de 70%.",
            "Conteneurisation des modèles LLM locaux (Ollama) et des API REST FastAPI avec Docker et orchestration sécurisée."
        ]
    else:
        exp_role = "Data & AI Engineer Intern (Master Capstone)"
        exp_company = "SNRT — Moroccan Public Broadcasting Company (DISI Department)"
        exp_period = "April 2026 – October 2026  •  Rabat, Morocco"
        exp_bullets = [
            "Architected and deployed an enterprise multi-agent RAG system using LangGraph and ChromaDB for institutional media retrieval.",
            "Engineered automated semantic indexing pipelines reducing internal document discovery latencies by over 70%.",
            "Packaged local LLM runtimes (Ollama) and high-performance FastAPI backends within secure Docker container topologies."
        ]
        
    story.append(Paragraph(exp_role, role_style))
    story.append(Paragraph(f"{exp_company} | {exp_period}", meta_style))
    story.append(Spacer(1, 3))
    for b in exp_bullets:
        story.append(Paragraph(f"• {b}", body_style))
    story.append(Spacer(1, 8))
    
    # Education
    edu_title = "FORMATION ACADÉMIQUE" if lang == "fr" else "EDUCATION"
    story.append(Paragraph(edu_title, heading_style))
    
    if lang == "fr":
        edus = [
            ("Master en Science et Ingénierie des Données (SID)", "Faculté des Sciences de Rabat — Université Mohammed V", "2024 – 2026", "Mention Très Bien. Modules: Systèmes distribués, Deep Learning, MLOps, Architectures Cloud."),
            ("Licence Fondamentale en Sciences Mathématiques et Informatique (SMI)", "Faculté des Sciences de Rabat", "2021 – 2024", "Major de promotion. Algorithmique avancée, structures de données, bases de données relationnelles."),
            ("Classes Préparatoires / Baccalauréat Sciences Mathématiques", "Lycée Moulay Youssef — Rabat", "2020 – 2021", "Option Sciences Mathématiques B. Mention Très Bien.")
        ]
    else:
        edus = [
            ("Master in Data Science and Engineering", "Faculty of Sciences Rabat — Mohammed V University", "2024 – 2026", "Highest Honors. Core: Distributed Systems, Deep Learning, MLOps, Big Data Pipelines."),
            ("Bachelor of Science in Mathematics and Computer Science", "Faculty of Sciences Rabat", "2021 – 2024", "Dean's List. Advanced algorithms, systems engineering, databases, linear algebra."),
            ("Scientific Baccalaureate (Mathematics Stream B)", "Lycée Moulay Youssef — Rabat", "2020 – 2021", "Highest Honors. Mathematics and Engineering Sciences.")
        ]
        
    for deg, inst, yr, detail in edus:
        story.append(Paragraph(f"<b>{deg}</b> — {inst} ({yr})", role_style))
        story.append(Paragraph(detail, meta_style))
        story.append(Spacer(1, 3))
    story.append(Spacer(1, 6))

    # Key Projects
    proj_title = "PROJETS D'INGÉNIERIE PHARES" if lang == "fr" else "KEY ENGINEERING PROJECTS"
    story.append(Paragraph(proj_title, heading_style))
    
    if lang == "fr":
        projs = [
            ("SMAG-CJM — Système Multi-Agent LangGraph", "Python, LangGraph, ChromaDB, FastAPI", "Orchestration multi-agent avec validation anti-hallucination par NLI et routage conditionnel de requêtes complexes."),
            ("Plateforme de Streaming Temps Réel", "Apache Kafka, Apache Spark, PostgreSQL, Docker", "Pipeline de capture et d'analyse en continu d'événements médias avec latence inférieure à 500ms."),
            ("Pipeline MLOps & Détection d'Anomalies", "PyTorch, Scikit-learn, MLflow, FastAPI", "Modèle d'inférence en temps réel avec monitoring de drift et réentraînement automatisé.")
        ]
    else:
        projs = [
            ("SMAG-CJM — Multi-Agent LangGraph System", "Python, LangGraph, ChromaDB, FastAPI", "Self-correcting agentic graph with NLI verification loops and deterministic multi-step reasoning."),
            ("Real-Time Event Streaming Infrastructure", "Apache Kafka, Apache Spark, PostgreSQL, Docker", "Distributed streaming pipeline processing high-throughput media telemetry under 500ms."),
            ("Production MLOps Anomaly Detection", "PyTorch, Scikit-learn, MLflow, FastAPI", "Automated deployment pipeline with continuous model monitoring and drift detection.")
        ]
        
    for p_name, p_tech, p_desc in projs:
        story.append(Paragraph(f"<b>{p_name}</b> <font color='#2563EB'>[{p_tech}]</font>", role_style))
        story.append(Paragraph(p_desc, body_style))
        story.append(Spacer(1, 3))
    story.append(Spacer(1, 6))

    # Technical Skills
    skills_title = "COMPÉTENCES TECHNIQUES" if lang == "fr" else "TECHNICAL SKILLS"
    story.append(Paragraph(skills_title, heading_style))
    
    skills_data = [
        ("Langages / Languages:", "Python, SQL, TypeScript, Bash, C++"),
        ("IA & Multi-Agents:", "LangGraph, LangChain, PyTorch, Hugging Face, ChromaDB, Ollama"),
        ("Big Data & Streaming:", "Apache Kafka, Apache Spark, PostgreSQL, Redis, Neo4j"),
        ("DevOps & MLOps:", "Docker, Kubernetes, FastAPI, Git, CI/CD, MLflow, Linux")
    ]
    
    for cat, items in skills_data:
        story.append(Paragraph(f"<b>{cat}</b> {items}", body_style))
        story.append(Spacer(1, 2))
    story.append(Spacer(1, 6))
    
    # Certifications & Languages
    bottom_title = "CERTIFICATIONS & LANGUES" if lang == "fr" else "CERTIFICATIONS & LANGUAGES"
    story.append(Paragraph(bottom_title, heading_style))
    
    if lang == "fr":
        bottom_text = "<b>Certifications:</b> DeepLearning.AI (Deep Learning Specialization) • 365 Data Science • DataCamp<br/><b>Langues:</b> Français (Courant - C1), Anglais (Technique - B2), Arabe (Natif)"
    else:
        bottom_text = "<b>Certifications:</b> DeepLearning.AI (Deep Learning Specialization) • 365 Data Science • DataCamp<br/><b>Languages:</b> French (Fluent - C1), English (Professional - B2), Arabic (Native)"
        
    story.append(Paragraph(bottom_text, body_style))

    doc.build(story)
    print(f"Generated {filename}")

build_pdf("cv-ismail-rhouzali-fr.pdf", "fr")
build_pdf("cv-ismail-rhouzali-en.pdf", "en")
build_pdf("cv-ismail-rhouzali.pdf", "fr")  # Default alias
print("Bilingual CVs built successfully.")
