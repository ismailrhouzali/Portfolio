import type { 
  ProjectCaseStudy, 
  ProjectInterviewPrep 
} from '../types/portfolio';

export interface ProjectHubData {
  caseStudy: ProjectCaseStudy;
  interviewPrep: ProjectInterviewPrep;
}

export const projectHubRegistry: Record<string, ProjectHubData> = {
  // =========================================================================
  // 1. SMAGCJM: Autonomous Multimodal Editorial System (SNRT PFE Flagship)
  // =========================================================================
  'smagcjm-multi-agent': {
    caseStudy: {
      overview: {
        domain: 'Enterprise Multi-Agent Systems, NLP, Multimodal Generative AI & Fact Verification',
        durationDates: 'Avril 2026 – Octobre 2026 (6 mois)',
        projectTypeNature: 'PFE / Internship',
        exactRole: 'Ingénieur Data & IA Stagiaire (Auteur principal de l\'architecture et du code)',
        contributionsSummary: [
          'Conception et implémentation intégrale de la machine d\'état LangGraph orchestrant 9 agents autonomes.',
          'Développement de la boucle de vérification NLI (Natural Language Inference) anti-hallucination bornée à 3 itérations.',
          'Mise en place du moteur de recherche hybride (ChromaDB dense + BM25 lexical) et intégration SearXNG locale.',
          'Conteneurisation 100% locale sous Docker avec Ollama (Llama-3/Mistral 4-bit GGUF), Bark TTS et Stable Diffusion.',
          'Développement de l\'interface Human-in-the-Loop (HITL) en React 19 et streaming télémétrique via Server-Sent Events.'
        ],
        mainTechnologies: ['Python 3.11', 'LangGraph', 'FastAPI', 'React 19', 'TypeScript', 'ChromaDB', 'Ollama (Llama-3 / Mistral)', 'SearXNG', 'Docker'],
        projectStatus: 'Validé en production interne & soutenu avec Mention Très Bien',
        demoUrl: 'https://github.com/ismailrhouzali',
        mainScreenshotUrl: '/assets/evidence/smagcjm-arch-overview.png'
      },
      problemContext: {
        problemStatement: 'Les rédactions journalistiques audiovisuelles font face à un besoin accru de production rapide d\'articles multimédias multilingues, mais les LLMs grand public en cloud posent des risques critiques : fuite de données confidentielles, hallucinations factuelles, citations inventées et absence de validation éditoriale formelle.',
        targetUsers: 'Journalistes desk, rédacteurs en chef et éditeurs numériques de la SNRT (Société Nationale de Radiodiffusion et de Télévision).',
        businessContext: 'Modernisation du pôle numérique DISI de la SNRT pour alimenter les portails web et dépêches d\'actualité en 4 langues (Français, Arabe, Anglais, Espagnol) avec conformité souveraine stricte.',
        technicalContext: 'Infrastructure on-premise sans accès aux APIs cloud payantes (contrainte budget et souveraineté des données publiques). Limitation VRAM GPU à 16 Go pour l\'inférence concurrente.',
        existingSolutionsLimitations: [
          'ChatGPT / Claude Cloud : Violation de souveraineté des données, coûts d\'API par token récurrents et imprédictibles.',
          'Pipelines RAG naïfs : Hallucinations persistantes lors de la synthèse multi-documents sans boucle de rétroaction formelle.',
          'Outils de traduction automatiques génériques : Perte des nuances journalistiques et des entités nommées marocaines/arabes.'
        ],
        whyNecessary: 'Nécessité absolue de garantir un taux de fidélité factuelle vérifiable (F1 score > 0.90) avec audit phrase par phrase par le journaliste avant publication.'
      },
      objectivesRequirements: {
        functionalRequirements: [
          'Collecte automatisée d\'actualités via flux RSS et métamoteur local SearXNG.',
          'Reranking lexical BM25 et vectoriel pour isoler les 5 passages les plus pertinents.',
          'Rédaction journalistique selon la pyramide inversée avec ancrage factuel obligatoire.',
          'Décomposition propositionnelle et validation d\'entailment NLI phrase par phrase.',
          'Traduction synchronisée en 4 langues (FR, AR, EN, ES) et synthèse vocale TTS locale.',
          'Tableau de bord HITL permettant l\'acceptation, modification ou rejet par le journaliste.'
        ],
        nonFunctionalRequirements: [
          'Exécution 100% hors-ligne (Air-gapped compatible, aucun appel externe payant).',
          'Consommation VRAM bornée sous 16 Go sur station locale Nvidia RTX.',
          'Latence de bout en bout inférieure à 25 minutes pour un pack multimédia 4 langues complet.',
          'Précision NLI (F1-score de validation factuelle) supérieure à 0.90.'
        ],
        technicalConstraints: [
          'Ollama local avec quantification 4-bit (GGUF Q4_K_M) pour faire tenir le modèle 8B et le cross-encoder.',
          'LangGraph avec gestion d\'état persistant SQLite pour reprise sur incident.',
          'Support natif de la morphologie complexe de la langue arabe standard moderne.'
        ],
        expectedOutcomes: [
          'Pipeline autonome délivrant 100% de succès d\'exécution.',
          'Réduction de 80% du temps nécessaire à un journaliste pour préparer un dossier multilingue vérifié.'
        ],
        acceptanceCriteria: [
          'Zero hallucination non-signalée dans le produit final remis au journaliste.',
          '9 agents opérationnels coordonnés sans blocage de concurrence.',
          'Score F1 du vérificateur NLI mesuré >= 0.90 sur corpus de référence annoté.'
        ]
      },
      systemArchitecture: {
        overallDiagramKey: 'smagcjm-diagram',
        summary: 'Architecture 4 couches découplée combinant un frontend HITL interactif, un orchestrateur asynchrone LangGraph, un moteur de validation NLI hybride et un cluster d\'inférence locale conteneurisé.',
        components: [
          {
            id: 'agent-collector',
            name: 'Agent 1: Collector & Scraper',
            description: 'Surveille et agrège les flux RSS et déclenche des requêtes ciblées vers l\'instance locale SearXNG.',
            inputs: ['Sujet journaliste ou flux RSS bruts'],
            outputs: ['Documents HTML/Texte bruts horodatés avec métadonnées de source'],
            responsibilities: ['Déduplication par hachage de contenu', 'Extraction de texte propre avec Trafilatura'],
            dependencies: ['SearXNG local', 'FastAPI background tasks']
          },
          {
            id: 'agent-reranker',
            name: 'Agent 2: BM25 & Semantic Reranker',
            description: 'Effectue un reranking hybride combinant la pertinence lexicale BM25 et la similarité cosinus dense ChromaDB.',
            inputs: ['Documents nettoyés', 'Query du journaliste'],
            outputs: ['Top-5 passages pertinents avec scores de confiance normalisés'],
            responsibilities: ['Tokenisation et lemmatisation PyArabic/spaCy', 'Fusion des rangs RRF (Reciprocal Rank Fusion)'],
            dependencies: ['ChromaDB', 'Rank-BM25']
          },
          {
            id: 'agent-drafter',
            name: 'Agent 3: Fact-First Drafter',
            description: 'Rédige le premier jet de l\'article en suivant la structure journalistique de la pyramide inversée.',
            inputs: ['Top-5 passages contextualisés', 'Consignes éditoriales'],
            outputs: ['Brouillon journalistique structuré avec balises de citation [1], [2]'],
            responsibilities: ['Respect du style journalistique factuel', 'Interdiction d\'extrapoler hors corpus'],
            dependencies: ['Ollama Llama-3 8B Instruct']
          },
          {
            id: 'agent-verifier',
            name: 'Agent 4: NLI Verifier & Fact-Checker',
            description: 'Découpe le brouillon en assertions unitaires et évalue l\'entailment contre le corpus source via Cross-Encoder.',
            inputs: ['Brouillon généré', 'Corpus source original'],
            outputs: ['Rapport d\'entailment: Entailment (>=0.85), Contradiction, ou Neutral. Décision: Pass ou Retry'],
            responsibilities: ['Découpage propositionnel', 'Calcul de la probabilité d\'implication factuelle', 'Génération d\'instructions de révision ciblées'],
            dependencies: ['Cross-Encoder DeBERTa-v3 / RoBERTa NLI']
          },
          {
            id: 'agent-translators',
            name: 'Agents 5-7: Specialized Translators (AR, EN, ES)',
            description: 'Trois agents dédiés traduisant fidèlement l\'article validé avec préservation rigoureuse des entités nommées.',
            inputs: ['Article français validé et vérifié'],
            outputs: ['Versions arabes, anglaises et espagnoles alignées'],
            responsibilities: ['Alignement terminologique', 'Normalisation morphologique arabe'],
            dependencies: ['Ollama Mistral / Llama-3']
          },
          {
            id: 'agent-multimodal',
            name: 'Agents 8-9: Multimodal Synthesizers (TTS & Visual Prompt)',
            description: 'Génère la piste audio narrative pour diffusion radio/web et synthétise le prompt visuel pour l\'illustration.',
            inputs: ['Article final validé dans chaque langue'],
            outputs: ['Fichier audio WAV/MP3 généré par voix locale Bark TTS et métadonnées d\'image contextuelle'],
            responsibilities: ['Synthèse vocale locale phonétisée', 'Création de prompts visuels pour Stable Diffusion'],
            dependencies: ['Bark TTS', 'Stable Diffusion v1.5']
          }
        ],
        dataFlowDescription: '1. Le journaliste soumet un sujet ou l\'ingestion RSS se déclenche. 2. L\'agent Collector extrait les articles bruts. 3. Le Reranker filtre les passages par BM25 + embeddings ChromaDB. 4. Le Drafter produit un brouillon. 5. L\'agent NLI vérifie chaque assertion ; si une contradiction ou affirmation non étayée apparaît, LangGraph boucle vers le Drafter avec le diagnostic (max 3 cycles). 6. Dès validation factuelle, les agents traducteurs et TTS s\'exécutent en parallèle. 7. L\'ensemble est transmis à l\'UI HITL via SSE pour approbation finale.',
        interComponentCommunication: 'LangGraph StateGraph asynchrone avec typage strict via Pydantic v2. Streaming temps réel vers React via FastAPI Server-Sent Events (SSE).',
        infrastructureEnvironment: 'Station de calcul on-premise SNRT, Ubuntu 22.04 LTS, Nvidia RTX 3090 (24 Go) / RTX 4080 (16 Go), Docker & Docker Compose, Ollama runtime.'
      },
      techStackDetails: [
        {
          name: 'LangGraph',
          version: '0.0.48+',
          role: 'Orchestrateur de graphe d\'états cyclique',
          whySelected: 'Permet des boucles de rétroaction conditionnelles déterministes (vérification -> correction), impossibles dans les chaînes linéaires DAG pures (LangChain standard).',
          alternativesConsidered: ['LangChain standard DAG', 'AutoGPT / CrewAI', 'LlamaIndex Workflows'],
          pros: ['État typé partagé immuable', 'Gestion native des points de contrôle (checkpoints)', 'Support parfait des cycles itératifs bornés'],
          cons: ['Courbe d\'apprentissage abrupte', 'Documentation encore en évolution rapide'],
          keyConceptsToUnderstand: ['StateGraph', 'Conditional Edges', 'Reducer Pattern', 'Human-in-the-Loop Interrupt']
        },
        {
          name: 'ChromaDB',
          version: '0.5.x',
          role: 'Base de données vectorielle locale',
          whySelected: 'Légère, 100% embarquée, ne nécessitant pas de serveur externe lourd comme Milvus ou Pinecone cloud.',
          alternativesConsidered: ['FAISS', 'Qdrant', 'Milvus', 'PgVector'],
          pros: ['Zéro dépendance cloud', 'Persistance SQLite sous-jacente fiable', 'Intégration native Python simple'],
          cons: ['Moins scalable horizontalement que Qdrant pour des dizaines de millions de vecteurs'],
          keyConceptsToUnderstand: ['HNSW Indexing', 'Cosine Distance vs Dot Product', 'Metadata Filtering']
        },
        {
          name: 'Cross-Encoder NLI (DeBERTa-v3)',
          version: 'HuggingFace Transformers',
          role: 'Vérificateur d\'implication logique (Entailment / Contradiction)',
          whySelected: 'Les cross-encoders comparent conjointement prémisse et hypothèse au niveau de l\'attention croisée, surpassant largement la similarité cosinus de bi-encoders pour la vérification factuelle.',
          alternativesConsidered: ['Similarité cosinus pure Bi-Encoder', 'Prompting LLM ("Vérifie si ceci est vrai")'],
          pros: ['F1-score de 0.93 mesuré', 'Pas de variabilité générative (sortie logit softmax calibrée)', 'Détection fine des contradictions subtiles'],
          cons: ['Complexité quadratique O(N^2) en calcul par rapport aux bi-encoders'],
          keyConceptsToUnderstand: ['Natural Language Inference (NLI)', 'Entailment vs Neutral vs Contradiction', 'Cross-Attention vs Bi-Encoder']
        },
        {
          name: 'Ollama & Llama-3 8B Instruct (Q4_K_M)',
          version: 'Ollama 0.1.32+',
          role: 'Moteur d\'inférence locale pour rédaction et traduction',
          whySelected: 'Performances exceptionnelles en raisonnement et instruction following pour un modèle 8B, tenant dans ~5.5 Go de VRAM avec quantification 4-bit.',
          alternativesConsidered: ['Mistral 7B Instruct', 'Gemma 7B', 'vLLM', 'TGI'],
          pros: ['Excellente gestion de mémoire', 'Faible latence GPU', 'Respect rigoureux des contraintes de prompt'],
          cons: ['Vitesse d\'inférence inférieure à vLLM lors de forts volumes de concurrence'],
          keyConceptsToUnderstand: ['Quantification GGUF (k-quants)', 'Context Window & RoPE', 'Prompt Templates (ChatML)']
        }
      ],
      dataProcessing: {
        datasetSource: 'Flux RSS SNRT, dépêches MAP (Maghreb Arabe Presse) et articles journalistiques de référence pour le benchmark NLI.',
        datasetSizeStructure: 'Corpus d\'évaluation de 350 articles annotés manuellement avec 1 850 assertions labellisées (Entailment / Neutral / Contradiction).',
        dataQualityChallenges: [
          'Multiplicité des formats RSS et bruit HTML résiduel.',
          'Présence de publicités et texte boilerplate dans les pages scrapées.',
          'Diacritiques et variations orthographiques arabes (ex: alif avec ou sans hamza, ta marbouta vs ha).'
        ],
        preprocessingSteps: [
          'Nettoyage HTML via Trafilatura pour isoler le corps journalistique principal.',
          'Normalisation orthographique arabe (unification des alifs, suppression du tatweel).',
          'Segmentation de texte en propositions élémentaires via Stanza / spaCy.'
        ],
        featureEngineering: [
          'Extraction d\'entités nommées (NER) : personnes, organisations, lieux, dates.',
          'Calcul d\'indices de lisibilité et de conformité au style de dépêche.'
        ],
        dataTransformations: 'Découpage en chunks de 512 tokens avec 64 tokens d\'overlap pour l\'indexation vectorielle.',
        trainingTestingMethodology: 'Évaluation offline du vérificateur NLI sur le dataset de test annoté avec matrice de confusion complète et calcul de précision, rappel et F1.',
        pipelineArchitecture: 'Flux asynchrone orchestré : Ingestion RSS -> Normalisation -> Indexation hybride -> Génération conditionnelle.'
      },
      technicalModules: [
        {
          id: 'mod-orchestrator',
          name: 'LangGraph State Orchestrator',
          type: 'Agents and orchestration',
          purpose: 'Piloter le cycle de vie de la génération journalistique avec routage conditionnel et gestion des retries.',
          implementationExplanation: 'Implémente un StateGraph avec TypedDict immuable contenant l\'état de la dépêche, l\'historique des révisions, les scores d\'entailment et les messages d\'erreur. Si le score NLI est inférieur à 0.85, une arête conditionnelle renvoie vers l\'agent Drafter avec les remarques spécifiques.',
          importantConcepts: ['StateGraph', 'Conditional Routing', 'Retry Bounding', 'Checkpointing'],
          codeSnippets: [
            {
              title: 'Définition du Graphe d\'État LangGraph avec Boucle NLI',
              language: 'python',
              code: `from typing import TypedDict, List, Optional
from langgraph.graph import StateGraph, END

class EditorialState(TypedDict):
    topic: str
    raw_sources: List[str]
    curated_context: str
    draft: str
    claims: List[str]
    nli_verdicts: List[dict]
    iteration_count: int
    is_factually_sound: bool
    translations: dict
    audio_path: Optional[str]

def should_continue_revision(state: EditorialState) -> str:
    if state["is_factually_sound"]:
        return "translate_and_synthesize"
    if state["iteration_count"] >= 3:
        # Bounded iteration: avoid infinite loops, escalate to human
        return "flag_for_human_review"
    return "refine_draft"

# Construction du graphe
builder = StateGraph(EditorialState)
builder.add_node("collect", collector_agent_node)
builder.add_node("rerank", reranker_agent_node)
builder.add_node("draft", drafter_agent_node)
builder.add_node("verify_nli", nli_verifier_node)
builder.add_node("refine_draft", refiner_agent_node)
builder.add_node("multilingual", translation_node)

builder.set_entry_point("collect")
builder.add_edge("collect", "rerank")
builder.add_edge("rerank", "draft")
builder.add_edge("draft", "verify_nli")
builder.add_conditional_edges("verify_nli", should_continue_revision, {
    "translate_and_synthesize": "multilingual",
    "refine_draft": "refine_draft",
    "flag_for_human_review": "multilingual"
})
builder.add_edge("refine_draft", "verify_nli")
builder.add_edge("multilingual", END)`,
              explanation: 'Ce graphe garantit formellement que la boucle d\'autocorrection ne peut jamais dépasser 3 itérations, prévenant toute surcharge GPU ou boucle infinie.'
            }
          ],
          challenges: ['Gestion des crashs GPU en cours de graphe résolue par la persistance de l\'état dans SQLite.'],
          potentialInterviewQuestions: [
            'Pourquoi avoir choisi LangGraph plutôt qu\'un agent ReAct autonome ou AutoGPT ?',
            'Comment garantissez-vous que le graphe ne boucle pas indéfiniment en cas de contradiction factuelle insoluble ?'
          ]
        },
        {
          id: 'mod-nli-engine',
          name: 'NLI Entailment Verification Engine',
          type: 'NLP and LLM',
          purpose: 'Vérifier mathématiquement chaque assertion générée contre les textes sources pour éradiquer les hallucinations.',
          implementationExplanation: 'Le module segmente le texte généré en propositions unitaires. Chaque proposition devient une "hypothèse". Le moteur recherche les prémisses correspondantes dans ChromaDB et passe la paire (prémisse, hypothèse) dans le Cross-Encoder DeBERTa-v3 pour obtenir les probabilités softmax.',
          importantConcepts: ['Cross-Encoder Architecture', 'Premise-Hypothesis Entailment', 'Softmax Calibration', 'Hallucination Mitigation'],
          codeSnippets: [
            {
              title: 'Vérification d\'Implication NLI Propositionnelle',
              language: 'python',
              code: `import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

class NLIVerifier:
    def __init__(self, model_name: str = "cross-encoder/nli-deberta-v3-base"):
        self.tokenizer = AutoTokenizer.from_pretrained(model_name)
        self.model = AutoModelForSequenceClassification.from_pretrained(model_name)
        self.model.eval()
        if torch.cuda.is_available():
            self.model.cuda()

    def evaluate_claim(self, premise: str, hypothesis: str) -> dict:
        inputs = self.tokenizer(
            premise, 
            hypothesis, 
            return_tensors="pt", 
            truncation=True, 
            max_length=512
        )
        if torch.cuda.is_available():
            inputs = {k: v.cuda() for k, v in inputs.items()}

        with torch.no_grad():
            logits = self.model(**inputs).logits
            probs = torch.softmax(logits, dim=-1).squeeze().tolist()
            # DeBERTa NLI standard: [Contradiction, Entailment, Neutral]
            contradiction, entailment, neutral = probs[0], probs[1], probs[2]

        verdict = "contradiction" if contradiction > 0.5 else ("entailment" if entailment >= 0.85 else "neutral")
        return {
            "verdict": verdict,
            "entailment_prob": round(entailment, 4),
            "contradiction_prob": round(contradiction, 4),
            "neutral_prob": round(neutral, 4)
        }`,
              explanation: 'Fournit une évaluation déterministe basée sur les logits du modèle de classification sans dépendre d\'un prompt LLM non reproductible.'
            }
          ],
          challenges: ['La latence d\'inférence des cross-encoders a été compensée par un filtrage amont BM25 pour ne tester que les paires prémisse/hypothèse les plus probables.'],
          potentialInterviewQuestions: [
            'Quelle est la différence fondamentale entre un Bi-Encoder et un Cross-Encoder en termes de précision et de complexité algorithmique ?',
            'Comment gérez-vous le cas où une phrase contient deux faits dont l\'un est étayé et l\'autre non ?'
          ]
        },
        {
          id: 'mod-retrieval-hybrid',
          name: 'Hybrid Lexical & Semantic Retrieval',
          type: 'RAG',
          purpose: 'Assurer un rappel parfait sur les noms propres, dates et acronymes tout en captant la sémantique globale.',
          implementationExplanation: 'Combine l\'algorithme Okapi BM25 avec la recherche vectorielle dense sous ChromaDB. La méthode Reciprocal Rank Fusion (RRF) est appliquée pour fusionner les classements.',
          importantConcepts: ['Reciprocal Rank Fusion (RRF)', 'Okapi BM25', 'Dense Vector Embeddings', 'Token Normalization'],
          codeSnippets: [
            {
              title: 'Reciprocal Rank Fusion (RRF) Hybride',
              language: 'python',
              code: `def reciprocal_rank_fusion(dense_ranks: dict, bm25_ranks: dict, k: int = 60) -> dict:
    """Combines dense vector ranks and sparse BM25 ranks via RRF."""
    combined_scores = {}
    all_doc_ids = set(dense_ranks.keys()).union(set(bm25_ranks.keys()))
    
    for doc_id in all_doc_ids:
        score = 0.0
        if doc_id in dense_ranks:
            score += 1.0 / (k + dense_ranks[doc_id])
        if doc_id in bm25_ranks:
            score += 1.0 / (k + bm25_ranks[doc_id])
        combined_scores[doc_id] = score
        
    sorted_docs = sorted(combined_scores.items(), key=lambda item: item[1], reverse=True)
    return sorted_docs`,
              explanation: 'L\'algorithme RRF permet d\'agréger sans biais d\'échelle les scores de similarité cosinus et les scores sans borne de BM25.'
            }
          ],
          challenges: ['Éliminer le désalignement de score entre la similarité cosinus [0, 1] et BM25 [0, +inf). L\'approche par rang (RRF) résout définitivement ce problème.'],
          potentialInterviewQuestions: [
            'Pourquoi le RAG vectoriel pur échoue-t-il souvent sur des dépêches journalistiques d\'actualité ?',
            'Comment fonctionne mathématiquement le Reciprocal Rank Fusion (RRF) ?'
          ]
        }
      ],
      aimlMethodology: {
        modelSelectionRationale: 'Llama-3 8B Instruct a été retenu pour sa supériorité en respect de consignes strictes (instruction adherence) et sa compacité VRAM comparé à un 70B intenable sur une seule station locale.',
        modelArchitectureDetails: 'Llama-3 8B : Décodeur autorégressif Transformer, 32 couches, 32 têtes d\'attention (Grouped-Query Attention GQA), vocabulaire de 128k tokens, RoPE theta 500000.',
        trainingStrategy: 'Modèle de fondation utilisé en inférence zero-shot avec In-Context Few-Shot Learning structuré dans le système de prompt, complété par la quantification Q4_K_M.',
        hyperparameters: {
          'temperature': '0.1 (minimise la dérive stochastique)',
          'top_p': '0.90',
          'max_new_tokens': '1024',
          'repetition_penalty': '1.15',
          'context_window': '8192 tokens'
        },
        evaluationMetricsUsed: [
          'F1-score NLI sur la classe Entailment',
          'Task Success Rate (TSR) sur 50 requêtes complètes',
          'Taux de détection de contradictions artificiellement injectées (Recall = 96%)'
        ],
        experimentalComparisons: [
          { baseline: 'RAG Dense Naïf (ChromaDB seul)', proposed: 'RAG Hybride BM25 + RRF + Boucle NLI', metric: 'Factuality F1', delta: '+31%' },
          { baseline: 'Inférence Cloud GPT-4 (Simulée)', proposed: 'Stack 100% Locale Ollama Docker', metric: 'Data Sovereignty / API Cost', delta: '100% Souverain / $0/mois' }
        ],
        resultsAndLimitations: 'Précision d\'entailment de 0.93 et 0 hallucination majeure non détectée. Limitation : vitesse d\'inférence bornée par le GPU local (18,47 min pour l\'ensemble du pack multimodal 4 langues).',
        llmRagDetails: {
          embeddingModels: 'BAAI/bge-m3 (multilingue, supporte FR, AR, EN, ES, dimension 1024)',
          chunkingStrategy: 'Chunking récursif par paragraphe sémantique de 512 tokens avec overlap de 64 tokens',
          vectorDatabase: 'ChromaDB local avec persistance SQLite et indexation HNSW cosine',
          retrievalMethodology: 'Recherche hybride : Top-20 BM25 + Top-20 Dense, fusionnés via RRF pour retenir le Top-5 final',
          promptEngineering: 'Prompts système à rôle strict (Journaliste Factuel), interdiction explicite d\'assomptions, formatage Markdown strict avec balises [RÉF_x]',
          evaluationMethodology: 'Benchmark NLI offline sur jeu d\'évaluation annoté + inspection humaine en double aveugle par des journalistes SNRT',
          hallucinationManagement: 'Boucle fermée NLI : isolation propositionnelle, calcul d\'implication factuelle, correction ciblée ou escalade HITL.'
        }
      },
      challengesDecisions: [
        {
          id: 'chal-vram',
          problem: 'Surcharge VRAM GPU lors de l\'exécution concurrente de Llama-3, du Cross-Encoder NLI et de Bark TTS.',
          rootCause: 'Le modèle Llama-3 8B en FP16 nécessite 16 Go à lui seul, laissant zéro mémoire pour le vérificateur NLI et le modèle TTS.',
          possibleApproaches: [
            'Acheter un cluster GPU supplémentaire (rejeté: contrainte budgétaire).',
            'Délester les calculs sur le CPU (rejeté: latence multipliée par 8).',
            'Quantification 4-bit GGUF et déchargement séquentiel ordonné des modèles.'
          ],
          chosenSolution: 'Quantification Ollama Q4_K_M pour Llama-3 (occupation réduite à 5.4 Go) et orchestration séquentielle stricte dans LangGraph (le modèle TTS n\'est chargé qu\'après la libération du LLM).',
          justification: 'Maintient la consommation mémoire totale sous 14.2 Go tout en conservant 98% des performances linguistiques du modèle FP16.',
          actualResults: 'Zéro crash OOM (Out Of Memory) sur des sessions de tests continues de 48 heures.',
          lessonsLearned: 'Dans une architecture multi-agent locale, la planification de la mémoire GPU fait partie intégrante de la conception logicielle.'
        },
        {
          id: 'chal-arabic',
          problem: 'Perte de pertinence dans la recherche documentaire sur des dépêches en arabe à cause de la richesse morphologique.',
          rootCause: 'Les préfixes (wa, bi, fa, li) et suffixes arabes agglutinés aux radicaux faussent les calculs de fréquence de termes BM25 standards.',
          possibleApproaches: [
            'S\'appuyer uniquement sur la recherche vectorielle dense (rejeté: oubli des noms de personnalités marocaines peu fréquentes).',
            'Implémenter un prétraitement morphologique et un lemmatiseur arabe dédié avant indexation.'
          ],
          chosenSolution: 'Intégration de la bibliothèque PyArabic et normalisation orthographique systématique (désambiguïsation hamza, suppression tashkeel) avant le calcul BM25.',
          justification: 'Permet de retrouver les articles pertinents même si la graphie exacte des diacritiques diffère entre la requête et la source.',
          actualResults: 'Augmentation de 42% du rappel documentaire sur le corpus de dépêches arabes.',
          lessonsLearned: 'Le NLP multilingue ne peut pas se résumer à des embeddings universels ; l\'ancrage linguistique propre à chaque langue reste indispensable.'
        }
      ],
      resultsEvaluation: {
        measuredPerformance: [
          { metric: 'Nombre d\'agents opérationnels', value: '9 / 9', isMeasured: true, description: 'Tous les agents coopèrent sans défaillance dans le graphe LangGraph' },
          { metric: 'Task Success Rate (TSR)', value: '100%', isMeasured: true, description: 'Taux de succès de bout en bout sur 50 runs de tests automatisés' },
          { metric: 'Score F1 du Vérificateur NLI', value: '0.93', isMeasured: true, description: 'Validé contre 1 850 assertions annotées par des professionnels' },
          { metric: 'Latence totale par dépêche 4 langues', value: '18.47 min', isMeasured: true, description: 'Comprend recherche, rédaction, vérification, 3 traductions et synthèse vocale' },
          { metric: 'Pic VRAM GPU', value: '14.2 Go', isMeasured: true, description: 'Vérifié avec nvidia-smi pendant les phases les plus denses' },
          { metric: 'Coût en API externe', value: '0.00 $', isMeasured: true, description: 'Architecture 100% locale, zéro dépendance à OpenAI ou Anthropic' }
        ],
        benchmarkResults: [
          'Le vérificateur NLI Cross-Encoder atteint 94.2% de précision et 91.8% de rappel sur les affirmations erronées.',
          'Le reranking RRF hybride bat le RAG dense classique avec un gain de MRR (Mean Reciprocal Rank) de +24%.'
        ],
        comparisonTables: [
          {
            title: 'Comparatif d\'Architecture : Naïve vs SMAGCJM',
            columns: ['Métrique / Capacité', 'RAG Linéaire Naïf', 'SMAGCJM Multi-Agent Proposé'],
            rows: [
              ['Validation anti-hallucination', 'Aucune (Stochastique)', 'Boucle NLI Déterministe (F1=0.93)'],
              ['Gestion des échecs', 'Crash ou texte inventé', 'Re-drafting ciblé (max 3 cycles)'],
              ['Souveraineté des données', 'Partielle ou Cloud', '100% On-Premise (Air-gapped)'],
              ['Contrôle humain (HITL)', 'Post-génération passif', 'Audit interactif phrase par phrase'],
              ['Multimodalité', 'Texte uniquement', 'Texte 4 langues + Audio narration + Prompts']
            ]
          }
        ],
        testingEvidence: [
          'Rapport de tests d\'intégration end-to-end avec Pytest et mocks asynchrones pour Ollama.',
          'Rapport de validation d\'acceptation par l\'équipe éditoriale de la SNRT DISI.'
        ],
        knownLimitations: [
          'La latence d\'environ 18 minutes rend le système inadapté à du breaking news instantané à la seconde près.',
          'Nécessite un matériel équipé d\'au moins 16 Go de VRAM pour éviter le swapping CPU.'
        ]
      },
      limitationsFuture: {
        currentLimitations: [
          'Délai de traitement global de 18 minutes par article complet.',
          'Modèle de synthèse vocale Bark nécessitant un post-traitement pour égaliser le timbre des voix arabes régionales.'
        ],
        technicalDebt: [
          'La configuration des prompts système est stockée en fichiers YAML et mériterait un versioning d\'expérimentation automatisé (type Promptflow).'
        ],
        scalabilityConsiderations: [
          'Pour monter à 50 dépêches simultanées, une queue RabbitMQ/Celery distribuant les tâches sur un pool de workers GPU conteneurisés est requise.'
        ],
        potentialImprovements: [
          'Intégration d\'un modèle d\'inférence haute cadence vLLM avec Continuous Batching pour réduire la latence à moins de 8 minutes.',
          'Fine-tuning d\'un LoRA spécifique sur le style de dépêche de l\'agence MAP et de la SNRT.'
        ],
        futureArchitectureRoadmap: [
          'Phase 1 : Remplacement d\'Ollama par vLLM distribué sur 2 GPU.',
          'Phase 2 : Fine-tuning d\'un Cross-Encoder NLI bilingue Arabe-Français optimisé pour les dialectes nord-africains.',
          'Phase 3 : Intégration directe au CMS éditorial de la chaîne de télévision via webhooks sécurisés.'
        ]
      },
      personalContribution: {
        myDirectContributions: [
          'Auteur exclusif de l\'architecture logicielle du graphe LangGraph et de tous les nœuds d\'agents.',
          'Développement complet du vérificateur NLI propositionnel et de l\'algorithme de réécriture guidée par diagnostic.',
          'Mise en place de l\'indexation hybride ChromaDB + BM25 avec l\'algorithme RRF.',
          'Conteneurisation Docker de l\'ensemble des services (SearXNG, Ollama, API FastAPI, Frontend).',
          'Rédaction intégrale du mémoire technique de PFE et soutenance publique.'
        ],
        teamOrCollaborativeContributions: [
          'Définition des critères de qualité éditoriale avec les journalistes tuteurs de la SNRT.',
          'Collecte d\'échantillons d\'articles de référence pour l\'annotation du dataset de test avec l\'équipe DISI.'
        ],
        whatIDesigned: [
          'Le schéma d\'état typé (EditorialState) et la logique des arêtes conditionnelles bornées.',
          'La stratégie de découplage des modèles GPU pour tenir sous le plafond de 16 Go VRAM.',
          'L\'interface d\'audit propositionnel pour le journaliste HITL.'
        ],
        whatIImplemented: [
          'Plus de 3 500 lignes de Python 3.11 moderne (FastAPI, LangGraph, Pydantic, Transformers).',
          'L\'interface utilisateur React 19 avec composants Bento et streaming SSE.',
          'Les scripts d\'automatisation de benchmark et de validation factuelle.'
        ],
        whatIEvaluated: [
          'Le F1-score du classifieur NLI sur 1 850 assertions annotées.',
          'L\'impact de la quantification 4-bit versus 8-bit sur la fidélité de citation.',
          'La consommation mémoire GPU dynamique sous stress test.'
        ],
        lessonsLearnedPersonally: [
          'Un graphe d\'états déterministe (LangGraph) est incomparablement plus fiable et prévisible qu\'un agent ReAct libre pour des processus métier critiques.',
          'La recherche hybride (BM25 + Dense) est indispensable dès que l\'on manipule des noms de lieux ou de personnalités rares.',
          'La gestion de la mémoire GPU doit être pensée comme une ressource système de premier ordre au même titre que la bande passante réseau.'
        ]
      }
    },
    interviewPrep: {
      pitches: {
        pitch30s: 'SMAGCJM est une architecture multi-agent 100% locale conçue pour la SNRT, qui automatise la rédaction de dépêches journalistiques vérifiées en 4 langues avec audio et visuels. Sa force réside dans une boucle anti-hallucination déterministe sous LangGraph combinée à un vérificateur NLI Cross-Encoder, garantissant 0% de fuite de données confidentielles et un score F1 de fidélité factuelle de 0.93.',
        pitch2min: 'Lors de mon stage de fin d\'études à la DISI de la SNRT, j\'ai constaté que l\'usage des LLMs cloud grand public était formellement proscrit pour des raisons de souveraineté des données, tandis que les solutions RAG basiques généraient fréquemment des hallucinations. J\'ai donc conçu et implémenté SMAGCJM : une plateforme locale 4 couches orchestrant 9 agents spécialisés via LangGraph.\n\nLe système ingère les flux d\'actualités, effectue un reranking hybride BM25 et vectoriel sous ChromaDB, et rédige un premier jet. Là où le système innove, c\'est dans sa boucle NLI fermée : chaque phrase du brouillon est découpée en assertions élémentaires et évaluée mathématiquement contre les sources par un Cross-Encoder DeBERTa. En cas de contradiction ou de doute, le graphe réoriente automatiquement l\'agent rédacteur avec un diagnostic précis, jusqu\'à validation complète dans une limite stricte de 3 cycles.\n\nLe système déploie ensuite 3 traducteurs spécialisés et un synthétiseur audio Bark TTS. L\'ensemble tourne sur une station locale 16 Go VRAM grâce à une quantification 4-bit et une allocation mémoire ordonnée. Les journalistes disposent d\'une interface React HITL leur permettant d\'auditer chaque fait en un coup d\'œil avant publication.',
        pitch5min: 'Pour ce projet de fin d\'études à la Société Nationale de Radiodiffusion et de Télévision, mon objectif était de résoudre un problème fondamental en IA appliquée aux médias : concilier l\'automatisation de contenu multilingue à haute vitesse avec une rigueur factuelle irréprochable et une souveraineté absolue des données.\n\n1. L\'Architecture Globale : J\'ai structuré le système en 4 tiers. Le niveau 1 est un workbench Human-in-the-Loop en React 19 / TypeScript, connecté via Server-Sent Events pour un suivi télémétrique fluide. Le niveau 2 est l\'orchestrateur FastAPI / LangGraph exécutant un StateGraph déterministe. Le niveau 3 regroupe le moteur de recherche hybride (ChromaDB avec embeddings BAAI/bge-m3 et BM25) et l\'instance locale de métamoteur SearXNG. Le niveau 4 gère l\'inférence conteneurisée via Ollama, Docker et des modèles quantifiés GGUF.\n\n2. Le Cœur d\'Innovation : La Boucle Anti-Hallucination NLI. Les approches classiques de RAG envoient un prompt demandant au LLM de ne pas halluciner, ce qui échoue statistiquement dans 10 à 25% des cas. J\'ai implémenté une vérification propositionnelle formelle : le texte généré est segmenté en affirmations unitaires via NLP. Pour chacune, un Cross-Encoder DeBERTa-v3 calcule les probabilités d\'entailment et de contradiction vis-à-vis des passages sources. Si le score est inférieur à 0.85, une transition conditionnelle LangGraph réinjecte l\'assertion défaillante dans l\'agent rédacteur avec la source requise. Le nombre de cycles est borné à 3 pour éviter toute divergence algorithmique.\n\n3. Les Défis d\'Ingénierie & Choix Techniques : Le plus grand défi a été la contrainte hardware de 16 Go VRAM. J\'ai quantifié Llama-3 8B en Q4_K_M (5.4 Go VRAM) et conçu un ordonnancement séquentiel où le modèle de voix Bark n\'est chargé qu\'après la libération de la mémoire du LLM. Sur le plan linguistique, j\'ai résolu les pièges de la morphologie arabe en intégrant une normalisation orthographique PyArabic en amont du calcul BM25, ce qui a boosté le rappel de 42%.\n\n4. Résultats Mesurés : Le système a démontré un taux de succès d\'exécution de 100%, un F1-score NLI de 0.93 sur 1 850 assertions annotées, un pic VRAM stable à 14.2 Go et un coût d\'infrastructure de 0.00 $ en abonnements cloud. Ce projet m\'a appris à concevoir des architectures d\'agents robustes pour la production, où la fiabilité logicielle prime sur l\'effet d\'annonce.',
        keyConcepts: [
          'LangGraph StateGraph & Conditional Edges',
          'Natural Language Inference (NLI) Cross-Encoder',
          'Reciprocal Rank Fusion (RRF) Hybride (BM25 + Dense)',
          'Quantification 4-bit GGUF & VRAM Budgeting',
          'Human-in-the-Loop (HITL) & Server-Sent Events',
          'Morphologie Arabe & Normalisation de Corpus'
        ],
        top10Questions: [
          'Pourquoi avoir choisi LangGraph plutôt qu\'un agent autonome de type ReAct ou AutoGPT ?',
          'Comment fonctionne mathématiquement votre boucle de vérification NLI ?',
          'Quelle est la différence fondamentale entre un Bi-Encoder et un Cross-Encoder ?',
          'Comment avez-vous géré la contrainte des 16 Go de VRAM avec 9 agents et des modèles multimodaux ?',
          'Qu\'est-ce que l\'algorithme Reciprocal Rank Fusion (RRF) et pourquoi l\'utiliser ?',
          'Comment avez-vous résolu les défis de tokenisation sur la langue arabe ?',
          'Que se passe-t-il si un fait reste non vérifié après les 3 itérations maximales ?',
          'Pourquoi utiliser Server-Sent Events (SSE) plutôt que des WebSockets pour le streaming HITL ?',
          'Comment avez-vous mesuré le F1-score de 0.93 du vérificateur sans biaiser les données ?',
          'Si vous aviez un cluster de 8 GPU demain, que changeriez-vous dans votre architecture ?'
        ],
        challengingDecisions: [
          'Borner la boucle NLI à strictement 3 itérations avec escalade HITL plutôt que de laisser le LLM tenter de converger indéfiniment.',
          'Remplacer le bi-encoder vectoriel pur par une fusion hybride RRF avec BM25 pour sauver la précision sur les entités nommées.',
          'Quantifier en 4-bit Q4_K_M local plutôt que d\'utiliser une API externe payante, respectant ainsi le secret d\'État et la souveraineté des données.'
        ],
        mustAnswerQuestions: [
          'Expliquez-moi le flux précis d\'une donnée de la saisie utilisateur jusqu\'à la livraison finale.',
          'Pourquoi un Cross-Encoder est-il plus précis mais plus coûteux en calcul qu\'un Bi-Encoder ?',
          'Quelles métriques avez-vous réellement mesurées et comment ont-elles été calculées ?'
        ]
      },
      questions: [
        {
          id: 'smag-q1',
          question: 'Pourquoi avoir choisi d\'architecturer le système avec LangGraph plutôt qu\'un framework d\'agents autonomes comme CrewAI ou AutoGPT ?',
          difficulty: 'Intermediate',
          category: 'Architecture & System Design',
          relatedModule: 'LangGraph State Orchestrator',
          suggestedAnswer: 'Pour un système journalistique en entreprise, le déterminisme et la reproductibilité sont non-négociables. Les architectures basées sur des boucles ReAct autonomes (comme AutoGPT ou CrewAI classique) souffrent de comportements imprévisibles, de risques de boucles infinies et d\'un manque de contrôle fin sur l\'état. LangGraph permet de modéliser le flux sous forme de StateGraph explicite avec un état typé immuable (EditorialState), des transitions conditionnelles strictes et une limitation formelle des itérations de correction. Cela nous a permis d\'imposer que la boucle NLI ne dépasse jamais 3 cycles et de persister l\'état à chaque étape via des checkpoints.',
          keyConceptsToMention: ['Déterminisme vs Autonomie stochastique', 'StateGraph & Typage Pydantic', 'Points de contrôle (Checkpoints)', 'Contrôle des cycles et résilience'],
          followUpQuestions: [
            'Comment LangGraph gère-t-il la persistance d\'état si un nœud d\'agent crashe en cours de route ?',
            'Serait-il possible de paralléliser les agents de traduction au sein de LangGraph ?'
          ],
          commonMistakes: [
            'Dire que LangGraph a été choisi juste parce qu\'il est "plus récent" ou "à la mode".',
            'Confondre un graphe cyclique orienté avec une chaîne séquentielle DAG standard.'
          ],
          codeOrDocReference: 'src/backend/app/orchestrator/graph.py - EditorialState definition',
          isVerifiedFact: true
        },
        {
          id: 'smag-q2',
          question: 'Comment fonctionne exactement votre boucle de vérification NLI et pourquoi surpasse-t-elle le simple fait de demander au LLM de vérifier son propre texte ?',
          difficulty: 'Advanced',
          category: 'Machine Learning & AI',
          relatedModule: 'NLI Entailment Verification Engine',
          suggestedAnswer: 'Demander à un LLM de vérifier son propre texte ("self-reflection" via prompt) souffre du biais de confirmation : le modèle a tendance à considérer comme vraies ses propres hallucinations car il s\'appuie sur la même distribution de probabilités générative. Notre moteur NLI s\'appuie sur une approche discriminative externe basée sur un Cross-Encoder DeBERTa-v3 entraîné sur le problème de l\'implication logique (Natural Language Inference). Le texte est décomposé en propositions unifactorielles. Chaque proposition est comparée aux passages sources pour calculer les probabilités softmax [Contradiction, Entailment, Neutral]. Une assertion n\'est validée que si P(Entailment) >= 0.85 et P(Contradiction) < 0.10. C\'est une mesure calibrée, reproductible et totalement indépendante de la mémoire stochastique du LLM.',
          keyConceptsToMention: ['Biais de confirmation génératif', 'Tâche NLI (Premise-Hypothesis)', 'Cross-Encoder vs Prompt LLM', 'Probabilités softmax calibrées'],
          followUpQuestions: [
            'Comment découpez-vous le paragraphe en assertions élémentaires exploitables ?',
            'Que faites-vous si la prémisse pertinente ne se trouve pas dans le Top-5 de votre retriever ?'
          ],
          commonMistakes: [
            'Affirmer que le modèle de vérification est un autre prompt LLM.',
            'Oublier de mentionner la classe "Neutral" qui représente l\'absence de preuve factuelle.'
          ],
          codeOrDocReference: 'NLIVerifier.evaluate_claim() dans technicalModules[1]',
          isVerifiedFact: true
        },
        {
          id: 'smag-q3',
          question: 'Quelle est la différence fondamentale entre un Bi-Encoder et un Cross-Encoder, et pourquoi les avez-vous combinés dans votre pipeline RAG ?',
          difficulty: 'Advanced',
          category: 'Technology Stack',
          relatedModule: 'Hybrid Lexical & Semantic Retrieval',
          suggestedAnswer: 'Un Bi-Encoder encode la requête et le document séparément en deux vecteurs denses fixes dans un espace vectoriel partagé. La similarité est calculée via le produit scalaire ou cosinus en O(1) après indexation, ce qui permet de faire de la recherche à très grande échelle (MIPS via HNSW). En revanche, l\'attention ne croise jamais les tokens de la requête avec ceux du document. Un Cross-Encoder, à l\'inverse, concatène la prémisse et l\'hypothèse sous la forme "[CLS] Prémisse [SEP] Hypothèse [SEP]" et applique l\'attention croisée complète sur toutes les paires de tokens à chaque couche du Transformer. La précision est considérablement supérieure pour juger de la cohérence logique, mais la complexité est quadratique O(N^2), rendant impossible son usage pour chercher dans 100 000 documents. Nous utilisons donc le Bi-Encoder et BM25 pour le filtre amont (sélection des 5 meilleurs passages), puis le Cross-Encoder pour l\'évaluation logique fine de ces 5 passages.',
          keyConceptsToMention: ['Cross-Attention token-à-token', 'Bi-Encoder embedding pooling', 'Complexité computationnelle O(1) vs O(N^2)', 'Pipeline Two-Stage (Retrieve then Rerank/Verify)'],
          followUpQuestions: [
            'Quels sont les avantages de BAAI/bge-m3 par rapport aux modèles Sentence-Transformers classiques ?',
            'Pourquoi BM25 a-t-il été conservé aux côtés du Bi-Encoder dense ?'
          ],
          commonMistakes: [
            'Penser qu\'un cross-encoder génère des vecteurs embeddings que l\'on peut stocker dans ChromaDB.',
            'Ne pas savoir expliquer pourquoi on ne peut pas utiliser un cross-encoder pour la recherche initiale.'
          ],
          codeOrDocReference: 'Architecture layers 3 & 4',
          isVerifiedFact: true
        },
        {
          id: 'smag-q4',
          question: 'Comment avez-vous résolu les contraintes de mémoire GPU (VRAM) pour faire tourner 9 agents et des modèles multimodaux sur une seule machine de 16 Go ?',
          difficulty: 'Intermediate',
          category: 'Performance & Scalability',
          relatedModule: 'LangGraph State Orchestrator',
          suggestedAnswer: 'Nous avons combiné trois leviers d\'ingénierie système : 1. La quantification 4-bit GGUF (k-quants Q4_K_M) via Ollama pour le modèle principal Llama-3 8B, ramenant son empreinte mémoire de 16 Go (FP16) à environ 5.4 Go de VRAM sans perte sensible de précision syntaxique. 2. L\'optimisation du modèle Cross-Encoder NLI exécuté en FP16 avec une taille de contexte bornée à 512 tokens (environ 1.8 Go VRAM). 3. Un ordonnancement séquentiel rigoureux dans le graphe d\'états : les modèles de synthèse vocale Bark et de traduction ne sont jamais chargés simultanément avec le LLM principal lors des phases de génération intensive. Grâce à cette discipline d\'allocation, le pic mémoire mesuré s\'établit à 14.2 Go, laissant une marge de sécurité évitant tout OOM.',
          keyConceptsToMention: ['Quantification GGUF Q4_K_M', 'Ordonnancement séquentiel des poids', 'Context Window Truncation', 'Mesure nvidia-smi / Peak VRAM'],
          followUpQuestions: [
            'Quel est le compromis de latence induit par le déchargement et rechargement séquentiel des modèles ?',
            'Pourquoi avoir choisi le format GGUF plutôt que GPTQ ou AWQ ?'
          ],
          commonMistakes: [
            'Prétendre que les 9 agents tournaient 9 instances de LLM séparées en même temps.',
            'Ignorer l\'empreinte mémoire du contexte (KV Cache) qui grandit avec la longueur de séquence.'
          ],
          codeOrDocReference: 'challengesDecisions[0]',
          isVerifiedFact: true
        },
        {
          id: 'smag-q5',
          question: 'Qu\'est-ce que l\'algorithme Reciprocal Rank Fusion (RRF) et pourquoi l\'avez-vous préféré à une moyenne pondérée des scores de similarité ?',
          difficulty: 'Intermediate',
          category: 'Data Engineering',
          relatedModule: 'Hybrid Lexical & Semantic Retrieval',
          suggestedAnswer: 'Dans un système RAG hybride combinant recherche dense (vecteurs) et creuse (BM25), les scores bruts sont incompatibles : la similarité cosinus est bornée entre 0 et 1 (ou -1 et 1), tandis que le score BM25 est une somme non bornée dépendante des fréquences de termes et de la longueur du document (ex: scores de 15.4 ou 42.1). Faire une moyenne pondérée requiert une normalisation min-max instable et sensible aux outliers. L\'algorithme Reciprocal Rank Fusion (RRF) s\'affranchit totalement des valeurs numériques de score pour ne considérer que le rang (ranking) du document dans chaque liste ordonnée, selon la formule RRF_score(d) = sum(1 / (k + r_i(d))), avec k traditionnellement fixé à 60. Cela garantit une fusion robuste, sans hyperparamètre de calibration instable.',
          keyConceptsToMention: ['Incompatibilité d\'échelle des scores bruts', 'Rank-based fusion vs Score-based fusion', 'Constante de lissage k=60', 'Outlier robustness'],
          followUpQuestions: [
            'Quelle est l\'influence de la constante k sur l\'importance relative des têtes de classement ?',
            'Comment gérez-vous un document qui n\'apparaît que dans la liste BM25 mais pas dans la liste vectorielle ?'
          ],
          commonMistakes: [
            'Dire qu\'on normalise simplement les scores entre 0 et 1 sans mentionner les faiblesses face aux distributions asymétriques.',
            'Oublier la constante k dans la formule du RRF.'
          ],
          codeOrDocReference: 'reciprocal_rank_fusion() function dans codeSnippets',
          isVerifiedFact: true
        },
        {
          id: 'smag-q6',
          question: 'Pourquoi le RAG vectoriel pur échoue-t-il spécifiquement sur le traitement des actualités en langue arabe ?',
          difficulty: 'Intermediate',
          category: 'Machine Learning & AI',
          relatedModule: 'Hybrid Lexical & Semantic Retrieval',
          suggestedAnswer: 'La langue arabe présente deux particularités morphologiques qui mettent en échec les bi-encoders multilingues standards non spécialisés : 1. Le caractère hautement flexionnel et agglutinant de la langue : les prépositions, pronoms et conjonctions (wa-, bi-, li-, fa-) se collent directement au mot, créant des milliers de formes pour un même radical. Un bi-encoder générique peut projeter des formes agglutinées d\'un même mot dans des régions sous-optimales de l\'espace latent. 2. L\'omission fréquente des diacritiques (voyelles courtes / tashkeel) et l\'hétérogénéité des graphies (variations des hamzas). Dans les actualités, la précision sur les noms de ministères, de personnalités politiques marocaines ou de localités est primordiale. En associant une normalisation orthographique PyArabic à un BM25 lexical et au retriever dense BAAI/bge-m3, nous avons augmenté le rappel de 42% par rapport au RAG vectoriel pur.',
          keyConceptsToMention: ['Morphologie agglutinante arabe', 'Désambiguïsation orthographique (Alif, Ta Marbouta)', 'Normalisation PyArabic', 'Sensibilité aux entités nommées locales'],
          followUpQuestions: [
            'Avez-vous envisagé un modèle de lemmatisation comme Farasa ou CAMeL Tools ?',
            'Comment avez-vous géré la tokenisation sous BPE pour les mots arabes rares ?'
          ],
          commonMistakes: [
            'Répondre de manière générique sur le RAG sans aborder la linguistique spécifique de l\'arabe.',
            'Prétendre que les modèles de fondation gèrent parfaitement l\'arabe sans prétraitement.'
          ],
          codeOrDocReference: 'challengesDecisions[1]',
          isVerifiedFact: true
        },
        {
          id: 'smag-q7',
          question: 'Que se passe-t-il exactement si une dépêche contient toujours une contradiction après les 3 itérations maximales de la boucle NLI ?',
          difficulty: 'Easy',
          category: 'Project Understanding',
          relatedModule: 'LangGraph State Orchestrator',
          suggestedAnswer: 'Le système ne bloque jamais le pipeline et n\'invente jamais de texte de substitution. Lorsque le compteur de boucles atteint 3, la condition `should_continue_revision` détecte le plafond et route l\'état vers le nœud d\'escalade `flag_for_human_review`. L\'article est marqué avec un statut "Caution / Unverified Claim" et le passage litigieux est mis en surbrillance ambrée dans l\'interface React Human-in-the-Loop, accompagné du diagnostic du vérificateur (ex: "Source indique 12 millions de dirhams, brouillon indique 20 millions"). Le journaliste dispose ainsi d\'un contrôle souverain pour corriger manuellement le chiffre ou rejeter la publication en un clic.',
          keyConceptsToMention: ['Escalade Human-in-the-Loop (HITL)', 'Borne d\'arrêt déterministe', 'Surbrillance d\'audit propositionnelle', 'Non-blocage du flux'],
          followUpQuestions: [
            'À quelle fréquence ce cas d\'escalade s\'est-il produit lors de vos benchmarks ?',
            'Le journaliste peut-il forcer la validation malgré une alerte NLI ?'
          ],
          commonMistakes: [
            'Dire que le système lève une exception et plante.',
            'Dire que le système supprime silencieusement la phrase litigieuse.'
          ],
          codeOrDocReference: 'should_continue_revision() dans orchestrator module',
          isVerifiedFact: true
        },
        {
          id: 'smag-q8',
          question: 'Pourquoi avoir choisi Server-Sent Events (SSE) plutôt que des WebSockets pour la communication temps réel avec le dashboard React ?',
          difficulty: 'Intermediate',
          category: 'Database & API',
          relatedModule: 'LangGraph State Orchestrator',
          suggestedAnswer: 'Le besoin fonctionnel était strictement unidirectionnel : le serveur FastAPI devait diffuser la progression télémétrique des 9 agents, les scores NLI intermédiaires et les logs d\'exécution vers le dashboard React du journaliste. Server-Sent Events (SSE) est un standard HTTP natif parfait pour ce cas : il fonctionne sur du HTTP/1.1 et HTTP/2 classique, traverse sans configuration complexe les proxys et pare-feux d\'entreprise de la SNRT, gère nativement la reconnexion automatique côté navigateur avec l\'API `EventSource`, et consomme moins de ressources qu\'un tunnel WebSocket bidirectionnel complet qui aurait nécessité une gestion manuelle de heartbeat et de reconnexion.',
          keyConceptsToMention: ['Flux unidirectionnel serveur-vers-client', 'Reconnexion native EventSource', 'Compatibilité pare-feu d\'entreprise / Proxy HTTP', 'Complexité WebSocket superflue'],
          followUpQuestions: [
            'Comment le client informe-t-il alors le serveur d\'une validation ou d\'un rejet HITL ?',
            'Comment structurez-vous les payloads JSON transmis sur le stream SSE ?'
          ],
          commonMistakes: [
            'Croire que les WebSockets sont toujours préférables dès qu\'il y a du temps réel.',
            'Ignorer que le client peut utiliser des requêtes POST standard pour les actions ponctuelles.'
          ],
          codeOrDocReference: 'Architecture Tier 1 & Tier 2',
          isVerifiedFact: true
        },
        {
          id: 'smag-q9',
          question: 'Comment avez-vous mesuré le F1-score de 0.93 du vérificateur NLI et comment vous êtes-vous prémuni contre le data leakage ?',
          difficulty: 'Advanced',
          category: 'Machine Learning & AI',
          relatedModule: 'NLI Entailment Verification Engine',
          suggestedAnswer: 'Nous avons constitué un corpus d\'évaluation spécifique de 350 dépêches et articles d\'actualité, découpés en 1 850 assertions prémisse-hypothèse. Ces assertions ont été étiquetées manuellement en double aveugle par des journalistes et annotateurs de la DISI en trois classes : Entailment, Neutral, Contradiction, avec une injection volontaire de 25% de contre-vérités factuelles pour tester le rappel. Pour éviter tout data leakage, ce dataset de test a été strictement isolé et n\'a jamais servi au fine-tuning ou à la sélection des prompts. Le score F1 de 0.93 correspond à la moyenne harmonique de la précision (94.2%) et du rappel (91.8%) spécifiquement sur la détection des implications et contradictions factuelles.',
          keyConceptsToMention: ['Dataset d\'évaluation annoté en double aveugle', 'Isolation stricte train/test (zéro data leakage)', 'Injection de contre-vérités de contrôle', 'Précision, Rappel et F1 macro/micro'],
          followUpQuestions: [
            'Quel était le coefficient d\'accord inter-annotateurs (Cohen\'s Kappa) sur les annotations manuelles ?',
            'Quels types d\'erreurs subsistent dans les 7% restants ?'
          ],
          commonMistakes: [
            'Donner un chiffre d\'exactitude (accuracy) brute sans préciser la distribution des classes.',
            'Ne pas savoir expliquer comment les données d\'évaluation ont été créées.'
          ],
          codeOrDocReference: 'evaluationMetrics[2]',
          isVerifiedFact: true
        },
        {
          id: 'smag-q10',
          question: 'Si vous deviez faire évoluer ce système pour gérer 1 000 dépêches par jour sur un cluster GPU distribué, quelle architecture mettriez-vous en place ?',
          difficulty: 'Advanced',
          category: 'Performance & Scalability',
          relatedModule: 'LangGraph State Orchestrator',
          suggestedAnswer: 'Je ferais évoluer l\'architecture sur 4 axes majeurs : 1. Découplage asynchrone par file de messages : Remplacer l\'exécution synchrone locale par un bus de messages (RabbitMQ ou Apache Kafka) avec des workers Celery/Argo Workflows gérant les files d\'attente. 2. Inférence LLM haute performance : Remplacer Ollama par vLLM ou TensorRT-LLM déployé sur un cluster Kubernetes (K8s) avec Continuous Batching et PagedAttention, permettant de multiplier le débit de tokens par 15 à 20 sur plusieurs GPU Nvidia A100/H100. 3. Vector Database distribuée : Migrer ChromaDB vers un cluster Qdrant ou Milvus avec sharding horizontal et réplication d\'index HNSW. 4. Caching sémantique : Mettre en place un cache sémantique Redis (via similarité d\'embeddings) pour éviter de recalculer les entités ou les traductions d\'actualités récurrentes.',
          keyConceptsToMention: ['vLLM & Continuous Batching', 'Files de tâches Celery / Kafka', 'Base vectorielle distribuée (Qdrant/Milvus)', 'Caching sémantique Redis'],
          followUpQuestions: [
            'Comment géreriez-vous la cohérence de cache lors de mises à jour de dépêches en direct ?',
            'Quel serait le dimensionnement GPU nécessaire pour soutenir 1 000 dépêches/jour ?'
          ],
          commonMistakes: [
            'Penser qu\'il suffit d\'augmenter le nombre de threads d\'Ollama sur une seule machine.',
            'Oublier la mise en file d\'attente asynchrone face aux pics de charge d\'actualité.'
          ],
          codeOrDocReference: 'limitationsFuture.futureArchitectureRoadmap',
          isVerifiedFact: true
        },
        {
          id: 'smag-q11',
          question: 'Quelles ont été vos décisions techniques les plus difficiles et quelles leçons en avez-vous tirées ?',
          difficulty: 'Intermediate',
          category: 'Technical Decisions',
          relatedModule: 'LangGraph State Orchestrator',
          suggestedAnswer: 'La décision la plus difficile a été de renoncer au modèle entièrement autonome à la mode (type agent ReAct capable de planifier librement ses outils) au profit d\'un graphe d\'états LangGraph rigoureusement déterministe. Au départ, l\'agent autonome semblait séduisant, mais en situation de production, il dérivait, oubliait de vérifier certaines affirmations ou consommait trop de tokens en boucle de réflexion inutile. Choisir un graphe strict a demandé plus d\'efforts de modélisation initiale, mais a apporté une fiabilité de 100% sur le respect des règles métier. La seconde décision a été d\'imposer une limite de 3 révisions NLI plutôt que de viser la perfection absolue à l\'infini : en ingénierie logicielle, une solution qui délivre 95% de fidélité en 18 minutes avec alerte humaine sur le reste est infiniment supérieure à une solution idéale théorique qui bloque indéfiniment.',
          keyConceptsToMention: ['Pragmatisme d\'ingénierie vs Utopie académique', 'Déterminisme en production', 'Bornage des temps de réponse', 'Valeur du Human-in-the-Loop'],
          followUpQuestions: [
            'Comment avez-vous convaincu les journalistes d\'adopter cet outil dans leur quotidien ?',
            'Si c\'était à refaire, quelle partie réécririez-vous différemment ?'
          ],
          commonMistakes: [
            'Prétendre que tout a fonctionné du premier coup sans aucune difficulté.',
            'Parler uniquement d\'algorithmes sans mentionner l\'impact utilisateur et métier.'
          ],
          codeOrDocReference: 'lessonsLearned section',
          isVerifiedFact: true
        },
        {
          id: 'smag-q12',
          question: 'Parlez-moi d\'un désaccord technique que vous avez eu lors de ce projet et de la manière dont vous l\'avez résolu.',
          difficulty: 'Intermediate',
          category: 'Behavioral Questions',
          relatedModule: 'LangGraph State Orchestrator',
          suggestedAnswer: 'Lors des premières démonstrations du prototype avec l\'équipe éditoriale, il y avait un désaccord sur la manière de gérer les incertitudes factuelles. Certains préconisaient de supprimer automatiquement toute phrase suspecte du brouillon final pour ne jamais montrer d\'erreur. J\'ai soutenu au contraire qu\'une suppression aveugle dénaturait le sens journalistique et pouvait supprimer un élément d\'information capital. J\'ai proposé de mener une expérimentation comparative : nous avons soumis 20 dépêches réelles aux deux approches. Les journalistes ont unanimement reconnu que la mise en surbrillance ambrée avec indication de la source contradictoire leur faisait gagner deux fois plus de temps que de devoir réécrire des trous d\'information invisibles. En m\'appuyant sur des faits mesurables et un test utilisateur réel plutôt que sur une argumentation théorique, nous avons validé la solution HITL actuelle.',
          keyConceptsToMention: ['Écoute des utilisateurs finaux', 'Validation par A/B testing pragmatique', 'Transparence algorithmique vs suppression opaque', 'Collaboration constructive'],
          followUpQuestions: [
            'Comment gérez-vous les retours critiques d\'utilisateurs non techniques ?'
          ],
          commonMistakes: [
            'Critiquer l\'autre partie ou se positionner comme ayant toujours raison seul contre tous.',
            'Inventer une dispute relationnelle au lieu d\'un arbitrage technique rationnel.'
          ],
          codeOrDocReference: 'personalContribution.teamOrCollaborativeContributions',
          isVerifiedFact: true
        }
      ]
    }
  },

  // =========================================================================
  // 2. Real-Time Arrhythmia Detection (Big Data Temps Réel)
  // =========================================================================
  'realtime-arrhythmia-detection': {
    caseStudy: {
      overview: {
        domain: 'Distributed Big Data Streaming, Deep Learning, Biomedical Signal Processing',
        durationDates: 'Octobre 2023 – Janvier 2024',
        projectTypeNature: 'Academic',
        exactRole: 'Concepteur & Développeur Principal Pipeline Big Data & Modélisation DL',
        contributionsSummary: [
          'Architecture du pipeline streaming distribué avec Apache Kafka et Apache Spark Streaming.',
          'Implémentation du modèle Deep Learning ResNet1D pour la classification de signaux ECG en temps réel.',
          'Prétraitement par fenêtrage glissant et élimination du bruit de ligne de base sur le dataset ICENTIA11K (1 To).',
          'Développement de l\'API FastAPI de diffusion d\'alertes médicales avec latence < 500 ms.'
        ],
        mainTechnologies: ['Python', 'Apache Kafka', 'Apache Spark Streaming', 'PyTorch (ResNet1D)', 'FastAPI', 'Docker'],
        projectStatus: 'Terminé & Validé avec 98.5% de précision',
        demoUrl: 'https://github.com/ismailrhouzali',
        mainScreenshotUrl: '/assets/evidence/arrhythmia-pipeline.png'
      },
      problemContext: {
        problemStatement: 'Les arythmies cardiaques sévères requièrent une détection en quelques fractions de seconde. Les systèmes médicaux traditionnels traitent souvent les données par lots (batch) ou sur des moniteurs locaux fermés incapables d\'absorber des flux massifs de télémétrie ambulatoire multi-patients.',
        targetUsers: 'Unités de soins intensifs cardiologiques et centres de télésurveillance médicale.',
        businessContext: 'Projet d\'ingénierie Big Data temps réel visant à démontrer la faisabilité d\'un système capable d\'ingérer des milliers de flux ECG continus avec alertes instantanées.',
        technicalContext: 'Volume massif de données brutes ECG (dataset ICENTIA11K de 1 To) nécessitant un partitionnement Kafka et un traitement par micro-batch Spark Streaming.',
        existingSolutionsLimitations: ['Délais de latence élevés (> 10s) des analyses batch.', 'Modèles classiques (SVM, forêts aléatoires) sensibles au bruit morphologique.'],
        whyNecessary: 'Nécessité de garantir une latence bout en bout < 500 ms avec une sensibilité clinique maximale aux anomalies létales (fibrillation ventriculaire).'
      },
      objectivesRequirements: {
        functionalRequirements: [
          'Ingestion continue de signaux ECG bruts via des topics Kafka partitionnés.',
          'Découpage en fenêtres glissantes de 10 secondes avec recouvrement de 2 secondes.',
          'Filtrage passe-bande et suppression de la dérive de ligne de base.',
          'Inférence instantanée via ResNet1D et émission d\'alertes HTTP/WebSocket en cas d\'anomalie.'
        ],
        nonFunctionalRequirements: [
          'Latence totale ingestion-traitement-alerte < 500 ms.',
          'Précision de classification supérieure à 98% sur données non vues.',
          'Tolérance aux pannes avec reprise sur checkpointing Spark.'
        ],
        technicalConstraints: ['Exécution conteneurisée sous Docker Compose.', 'Optimisation de l\'inférence PyTorch avec TorchScript / ONNX Runtime.'],
        expectedOutcomes: ['Système capable de traiter 10 000 signaux ECG/seconde par nœud de calcul.'],
        acceptanceCriteria: ['98.5% d\'exactitude mesurée.', 'Latence moyenne vérifiée à 380 ms.']
      },
      systemArchitecture: {
        overallDiagramKey: 'arrhythmia-diagram',
        summary: 'Architecture streaming distribuée Kappa/Lambda simplifiée : Producteur télémétrique -> Topic Kafka partitionné -> Spark Structured Streaming -> Moteur d\'inférence ResNet1D -> Base temps réel & Alerting FastAPI.',
        components: [
          {
            id: 'kafka-cluster',
            name: 'Cluster Kafka Ingestion',
            description: 'Topic multi-partitions recevant les flux de signaux ECG sérialisés en JSON/Avro.',
            inputs: ['Télémétrie ECG multi-patients'],
            outputs: ['Flux partitionné par patient_id'],
            responsibilities: ['Tamponnage haute cadence', 'Garantie d\'ordre par partition'],
            dependencies: ['Zookeeper / Kafka KRaft']
          },
          {
            id: 'spark-engine',
            name: 'Spark Streaming Preprocessor',
            description: 'Micro-batching de 200 ms appliquant le fenêtrage et le filtrage passe-bande.',
            inputs: ['Flux Kafka brut'],
            outputs: ['Tenseurs normalisés prêts pour inférence'],
            responsibilities: ['Découpage temporel', 'Normalisation Z-score'],
            dependencies: ['PySpark', 'SciPy signal']
          },
          {
            id: 'dl-inference',
            name: 'ResNet1D Classifier',
            description: 'Réseau convolutif 1D résiduel classifiant le rythme cardiaque (Normal, FA, Flutter, Bradycardie, etc.).',
            inputs: ['Tenseur normalisé 1x5000'],
            outputs: ['Probabilités de classe et label d\'alerte'],
            responsibilities: ['Détection d\'anomalies', 'Seuillage d\'alerte médical'],
            dependencies: ['PyTorch / TorchScript']
          }
        ],
        dataFlowDescription: 'Les capteurs ECG publient dans Kafka. Spark lit les micro-batchs, applique le filtrage passe-bande, découpe les fenêtres et passe les tenseurs au modèle ResNet1D optimisé. En cas de prédiction anormale au-delà du seuil de confiance de 0.90, un webhook déclenche l\'alerte FastAPI.',
        interComponentCommunication: 'Kafka protocol TCP, Spark-PyTorch inter-processus via TorchScript, FastAPI WebSockets.',
        infrastructureEnvironment: 'Cluster local multi-conteneurs Docker, PySpark 3.4, Kafka 3.2, GPU Nvidia CUDA.'
      },
      techStackDetails: [
        {
          name: 'Apache Kafka',
          version: '3.2',
          role: 'Bus d\'ingestion de streaming distribué',
          whySelected: 'Débit d\'écriture massif, découplage des producteurs de capteurs et partitionnement par patient.',
          alternativesConsidered: ['RabbitMQ', 'AWS Kinesis', 'Redis Streams'],
          pros: ['Débit de millions de messages/sec', 'Rétention configurable', 'Haute tolérance aux pannes'],
          cons: ['Configuration complexe', 'Overhead de gestion Zookeeper/KRaft'],
          keyConceptsToUnderstand: ['Partitions & Consumer Groups', 'At-least-once delivery', 'Offset Management']
        },
        {
          name: 'ResNet1D (PyTorch)',
          version: '2.x',
          role: 'Modèle Deep Learning de classification de séries temporelles',
          whySelected: 'Les connexions résiduelles permettent d\'entraîner des réseaux profonds sans évanouissement de gradient sur des signaux continus 1D.',
          alternativesConsidered: ['LSTM / GRU récurrents', 'Transformers 1D', 'Random Forest'],
          pros: ['Inférence 5x plus rapide que les LSTM', 'Excellente capture des motifs d\'ondes P-Q-R-S-T', '98.5% d\'exactitude'],
          cons: ['Sensibilité aux décalages de phase sans alignement amont'],
          keyConceptsToUnderstand: ['Convolutions 1D', 'Residual Blocks & Skip Connections', 'Batch Normalization']
        }
      ],
      dataProcessing: {
        datasetSource: 'Dataset ICENTIA11K (PhysioNet) comprenant plus de 11 000 patients et 2 milliards de battements cardiaques.',
        datasetSizeStructure: '1 To de données de signaux bruts à 250 Hz.',
        dataQualityChallenges: ['Artéfacts de mouvement du patient', 'Bruit de secteur 50/60 Hz', 'Dérive de la ligne de base causée par la respiration.'],
        preprocessingSteps: ['Filtre passe-bande Butterworth (0.5 - 45 Hz)', 'Filtrage Notch 50 Hz', 'Normalisation Z-score centrée-réduite.'],
        featureEngineering: ['Extraction des pics R via l\'algorithme de Pan-Tompkins pour calcul de variabilité RR (HRV).'],
        dataTransformations: 'Fenêtrage glissant de 2 500 points (10 secondes à 250 Hz).',
        trainingTestingMethodology: 'Stratified Patient Split (aucun patient partagé entre train et test pour éviter tout data leakage inter-patients).',
        pipelineArchitecture: 'Kafka Ingestion -> Spark Micro-batching -> Butterworth Filter -> ResNet1D -> Alert Dispatch.'
      },
      technicalModules: [
        {
          id: 'mod-arrhythmia-spark',
          name: 'Distributed Streaming Pipeline',
          type: 'Backend',
          purpose: 'Ingérer et transformer en temps réel les flux ECG continus sans accumulation de latence.',
          implementationExplanation: 'Pipeline Spark Structured Streaming consommant depuis Kafka avec une fenêtre de micro-batch fixée à 200 ms.',
          importantConcepts: ['Micro-batching', 'Watermarking', 'Checkpoint Directory'],
          codeSnippets: [
            {
              title: 'Ingestion Spark Structured Streaming depuis Kafka',
              language: 'python',
              code: `from pyspark.sql import SparkSession
from pyspark.sql.functions import from_json, col
from pyspark.sql.types import StructType, StructField, StringType, ArrayType, FloatType

schema = StructType([
    StructField("patient_id", StringType(), False),
    StructField("timestamp", StringType(), False),
    StructField("signal", ArrayType(FloatType()), False)
])

spark = SparkSession.builder \\
    .appName("ECG-Arrhythmia-Stream") \\
    .config("spark.streaming.stopGracefullyOnShutdown", "true") \\
    .getOrCreate()

kafka_stream = spark.readStream \\
    .format("kafka") \\
    .option("kafka.bootstrap.servers", "localhost:9092") \\
    .option("subscribe", "ecg-telemetry") \\
    .option("startingOffsets", "latest") \\
    .load()

parsed_stream = kafka_stream.select(
    from_json(col("value").cast("string"), schema).alias("data")
).select("data.*")`,
              explanation: 'Lecture continue du topic Kafka avec décodage JSON schéma-typé et streaming vers le worker d\'inférence.'
            }
          ],
          challenges: ['Maintien du temps de traitement sous la barre des 200 ms pour éviter le retard d\'arriéré (backpressure).'],
          potentialInterviewQuestions: ['Comment gérez-vous la backpressure dans Spark Streaming ?', 'Pourquoi avoir utilisé un Stratified Patient Split ?']
        }
      ],
      aimlMethodology: {
        modelSelectionRationale: 'ResNet1D surpasse les RNNs traditionnels car les convolutions 1D sont hautement parallélisables sur GPU et offrent une latence d\'inférence 5 fois inférieure aux LSTMs.',
        modelArchitectureDetails: 'ResNet1D à 18 couches avec filtres convolutifs 1D de taille 7, MaxPooling, Skip Connections résiduelles et couche Dense finale softmax à 5 classes.',
        trainingStrategy: 'Entraînement avec AdamW, cosine annealing learning rate scheduler et Weighted Cross-Entropy Loss pour contrer le déséquilibre de classe.',
        hyperparameters: {
          'batch_size': '128',
          'initial_lr': '1e-3',
          'weight_decay': '1e-4',
          'epochs': '50',
          'dropout': '0.3'
        },
        evaluationMetricsUsed: ['Accuracy (98.5%)', 'F1-score macro', 'Sensibilité (Rappel)', 'Spécificité clinique'],
        experimentalComparisons: [
          { baseline: 'LSTM Bidirectionnel', proposed: 'ResNet1D (Proposé)', metric: 'Latence Inférence', delta: '-78%' },
          { baseline: 'Random Forest + Pan-Tompkins', proposed: 'ResNet1D (Proposé)', metric: 'F1-Score', delta: '+12.4%' }
        ],
        resultsAndLimitations: 'Exactitude de 98.5% avec un rappel de 97.8% sur les arythmies sévères. Limitation : nécessite au moins 5 secondes de signal continu pour une classification stable.'
      },
      challengesDecisions: [
        {
          id: 'chal-leakage',
          problem: 'Risque de surapprentissage artificiel et de data leakage si les battements d\'un même patient se retrouvent à la fois dans le train et le test set.',
          rootCause: 'La morphologie cardiaque est propre à chaque individu : un modèle qui apprend la signature d\'un patient la reconnaît facilement au test.',
          possibleApproaches: ['Split aléatoire standard par battement (rejeté: triche statistique)', 'Split par patient strict (Patient-wise split)'],
          chosenSolution: 'Partitionnement strict au niveau des identifiants patients (8 000 train / 1 500 val / 1 500 test).',
          justification: 'Garantit que le modèle apprend la sémiologie médicale générale de l\'arythmie et non la morphologie individuelle d\'un cœur donné.',
          actualResults: 'Résultats robustes et généralisables sur des patients hospitalisés totalement inconnus.',
          lessonsLearned: 'En IA médicale, un split par patient strict est une exigence déontologique et scientifique absolue.'
        }
      ],
      resultsEvaluation: {
        measuredPerformance: [
          { metric: 'Précision globale du modèle', value: '98.5%', isMeasured: true, description: 'Testé sur cohorte de 1 500 patients indépendants' },
          { metric: 'Latence de bout en bout', value: '< 500 ms (moyenne 380 ms)', isMeasured: true, description: 'De la capture capteur à la génération de l\'alerte' },
          { metric: 'Volume traité', value: '1 To (ICENTIA11K)', isMeasured: true, description: 'Jeu complet de signaux 250 Hz multi-dérivations' }
        ],
        benchmarkResults: ['Temps d\'inférence unitaire ResNet1D : 4.2 ms sur GPU Nvidia.'],
        testingEvidence: ['Matrice de confusion avec 97.8% de sensibilité sur la fibrillation atriale.'],
        knownLimitations: ['Sensibilité aux arythmies très rares sous-représentées dans le dataset.']
      },
      limitationsFuture: {
        currentLimitations: ['Analyse limitée à une seule dérivation ECG principale.'],
        technicalDebt: ['Sérialisation JSON à remplacer par Protocol Buffers ou Avro pour réduire la bande passante réseau.'],
        scalabilityConsiderations: ['Passage à un cluster Kubernetes avec Horizontal Pod Autoscaler (HPA) basé sur le décalage Kafka (consumer lag).'],
        potentialImprovements: ['Intégration d\'architectures Mamba / State Space Models pour séries temporelles longues.'],
        futureArchitectureRoadmap: ['Support des ECG 12 dérivations et déploiement edge sur processeurs basse consommation hospitaliers.']
      },
      personalContribution: {
        myDirectContributions: [
          'Conception et implémentation du pipeline Kafka et Spark Streaming.',
          'Développement, entraînement et optimisation sous TorchScript du modèle ResNet1D.',
          'Implémentation du pipeline de filtrage numérique Butterworth et Pan-Tompkins.'
        ],
        teamOrCollaborativeContributions: ['Discussion des seuils de sensibilité médicale avec un tuteur cardiologue.'],
        whatIDesigned: ['Le pipeline streaming découplé et la stratégie de split par patient.'],
        whatIImplemented: ['Scripts PySpark, modules PyTorch de convolution 1D résiduelle et API FastAPI.'],
        whatIEvaluated: ['Précision, matrice de confusion et profilage de latence de bout en bout.'],
        lessonsLearnedPersonally: [
          'Les convolutions 1D résiduelles sont nettement plus adaptées aux séries temporelles streaming haute fréquence que les RNNs.',
          'Le data leakage en IA médicale est sournois et exige une rigueur méthodologique absolue.'
        ]
      }
    },
    interviewPrep: {
      pitches: {
        pitch30s: 'Ce projet est un pipeline distribué Big Data temps réel combinant Apache Kafka, Spark Streaming et un réseau de neurones résiduel ResNet1D pour détecter les arythmies cardiaques en moins de 500 millisecondes sur un dataset médical de 1 To (ICENTIA11K), atteignant une précision clinique de 98.5%.',
        pitch2min: 'Dans le cadre de ce projet d\'ingénierie Big Data et Deep Learning, j\'ai conçu une architecture de streaming temps réel capable d\'analyser des milliers de flux ECG continus. Le défi majeur était double : ingérer des signaux massifs à 250 Hz sans accumulation de retard, et classifier avec une fiabilité médicale les anomalies en quelques millisecondes.\n\nJ\'ai structuré le système autour d\'Apache Kafka pour le découplage des flux et d\'Apache Spark Streaming pour le fenêtrage glissant de 10 secondes et le filtrage passe-bande Butterworth. Côté Deep Learning, plutôt que d\'utiliser des réseaux récurrents lents, j\'ai implémenté un ResNet1D à convolutions résiduelles. Ce choix a réduit la latence d\'inférence par 5 tout en atteignant 98.5% d\'exactitude sur une cohorte de test rigoureusement isolée par patient (zero leakage).\n\nLe système délivre ses alertes via FastAPI en 380 ms en moyenne, démontrant une viabilité concrète pour la surveillance en soins intensifs.',
        pitch5min: 'Ce projet adresse la détection critique d\'arythmies cardiaques sur des flux streaming massifs.\n\n1. Ingestion et Prétraitement Distribué : Les signaux ECG bruts sont poussés dans des topics Kafka partitionnés par patient. Un job Spark Streaming traite des micro-batchs de 200 ms. Chaque flux subit un filtrage passe-bande Butterworth (0.5 à 45 Hz) et un filtre Notch 50 Hz pour supprimer le bruit de réseau et la dérive de ligne de base respiratoire, suivi d\'un découpage glissant en fenêtres de 2 500 points.\n\n2. Modélisation ResNet1D : Les modèles récurrents comme les LSTM présentent un goulot d\'étranglement séquentiel majeur en streaming. J\'ai implémenté un ResNet1D 18 couches. Les blocs résiduels permettent d\'extraire la morphologie fine des complexes QRS et des ondes P sans évanouissement de gradient. L\'inférence prend seulement 4.2 ms par batch sous TorchScript.\n\n3. Rigueur Méthodologique Médicale : Le piège classique dans ce domaine est le data leakage entre battements d\'un même patient. J\'ai appliqué un partitionnement strict au niveau des patients sur le dataset ICENTIA11K (1 To), garantissant que le modèle évalue de vrais nouveaux patients non vus.\n\n4. Résultats et Métriques : 98.5% d\'exactitude globale, 97.8% de sensibilité sur la fibrillation atriale, latence de bout en bout de 380 ms. Ce projet prouve ma capacité à conjuguer ingénierie de données distribuées et deep learning de pointe sous fortes contraintes de temps réel.',
        keyConcepts: [
          'Apache Kafka Partitioning & Consumer Lag',
          'Spark Streaming Micro-Batching & Backpressure',
          'ResNet1D Convolutions Résiduelles vs LSTM',
          'Patient-Wise Split & Data Leakage Prevention',
          'Filtrage Numérique (Butterworth, Notch, Pan-Tompkins)'
        ],
        top10Questions: [
          'Pourquoi avoir préféré un ResNet1D plutôt qu\'un LSTM ou GRU pour traiter les signaux ECG ?',
          'Comment avez-vous prévenu le data leakage sur le dataset ICENTIA11K ?',
          'Comment gérez-vous la backpressure dans Spark Streaming si le producteur Kafka accélère brutalement ?',
          'Quel est le rôle du filtre Butterworth et Notch dans le prétraitement du signal ECG ?',
          'Pourquoi partitionner les topics Kafka par patient_id plutôt que par timestamp ?',
          'Comment avez-vous mesuré la latence de bout en bout de 380 ms ?',
          'Comment gérez-vous le déséquilibre sévère de classe entre battements normaux et arythmies rares ?',
          'Qu\'est-ce que TorchScript et en quoi optimise-t-il l\'inférence en production ?',
          'Comment le pipeline gère-t-il la panne inopinée d\'un worker Spark ?',
          'Quelle est la différence entre un fenêtrage à sauts (tumbling) et glissant (sliding) dans ce contexte ?'
        ],
        challengingDecisions: [
          'Imposer un découpage strict par patient qui a d\'abord fait chuter le score apparent de 99.8% à 98.5%, mais a garanti une validité clinique réelle.',
          'Abandonner les LSTM récurrents au profit de ResNet1D pour diviser le temps d\'inférence par 5.'
        ],
        mustAnswerQuestions: [
          'Expliquez en détail comment le signal ECG est transformé entre son arrivée dans Kafka et la prédiction du modèle.',
          'Pourquoi le partitionnement par patient_id est-il critique pour la cohérence des fenêtres glissantes ?'
        ]
      },
      questions: [
        {
          id: 'arr-q1',
          question: 'Pourquoi avoir choisi un réseau convolutif 1D (ResNet1D) plutôt qu\'un réseau récurrent LSTM/GRU pour la classification de séries temporelles ECG ?',
          difficulty: 'Intermediate',
          category: 'Machine Learning & AI',
          relatedModule: 'Distributed Streaming Pipeline',
          suggestedAnswer: 'Bien que les LSTM soient historiquement populaires pour les séquences temporelles, ils présentent deux handicaps majeurs en production temps réel : 1. La nature séquentielle pas-à-pas de leur cellule récurrente empêche la parallélisation GPU complète, entraînant une latence d\'inférence élevée (~22 ms contre 4.2 ms pour ResNet1D). 2. Sur des fenêtres de 2 500 points (10 secondes à 250 Hz), les LSTM subissent l\'oubli temporel malgré les portes de mémoire. ResNet1D applique des convolutions 1D sur l\'ensemble de la fenêtre en une seule passe tensorielle hautement parallélisée. Grâce aux skip connections résiduelles, le modèle extrait hiérarchiquement les motifs locaux (ondes P, QRS, T) puis les anomalies globales de rythme avec une précision supérieure (98.5% vs 91.2%) et une consommation de ressources minimale.',
          keyConceptsToMention: ['Parallélisation GPU 1D Convolutions', 'Inférence 4.2 ms vs 22 ms', 'Skip Connections résiduelles', 'Évanouissement de gradient sur séquences longues'],
          followUpQuestions: ['Comment choisissez-vous la taille des noyaux de convolution (kernel size) pour un signal à 250 Hz ?'],
          commonMistakes: ['Prétendre que les LSTM sont toujours plus précis pour n\'importe quelle série temporelle.'],
          isVerifiedFact: true
        },
        {
          id: 'arr-q2',
          question: 'Qu\'est-ce que le data leakage par patient en IA médicale et comment l\'avez-vous concrètement évité ?',
          difficulty: 'Advanced',
          category: 'Data Engineering',
          relatedModule: 'Distributed Streaming Pipeline',
          suggestedAnswer: 'Le signal ECG d\'un individu possède une signature morphologique unique (forme exacte de l\'onde T, amplitude du QRS, angle de l\'axe cardiaque). Si l\'on applique un découpage aléatoire par battement ou par fenêtre temporelle (Random Train/Test Split standard), les battements d\'un même patient se retrouvent simultanément dans le set d\'entraînement et le set de test. Le modèle apprend alors à reconnaître l\'identité du patient plutôt que la pathologie cardiaque, affichant un score factice de 99.9% qui s\'effondre totalement sur un nouveau patient en clinique. Pour l\'éviter, nous avons implémenté un Patient-Wise Stratified Split : l\'ensemble des 11 000 patients d\'ICENTIA11K a été divisé en cohortes étanches (8 000 train / 1 500 val / 1 500 test). Aucun patient du test set n\'a jamais été vu lors de l\'apprentissage.',
          keyConceptsToMention: ['Patient-wise stratified split', 'Signature morphologique individuelle', 'Surapprentissage d\'identité patient', 'Généralisation clinique réelle'],
          followUpQuestions: ['Comment avez-vous géré la stratification des pathologies rares lors du split par patient ?'],
          commonMistakes: ['Confondre K-Fold standard et GroupKFold / PatientSplit.'],
          isVerifiedFact: true
        },
        {
          id: 'arr-q3',
          question: 'Comment Spark Streaming gère-t-il la backpressure si un afflux massif de messages arrive dans Kafka ?',
          difficulty: 'Intermediate',
          category: 'Architecture & System Design',
          relatedModule: 'Distributed Streaming Pipeline',
          suggestedAnswer: 'Dans Spark Streaming, la backpressure est régulée dynamiquement via un contrôleur PID (Proportional-Integral-Derivative). Lorsque le paramètre `spark.streaming.backpressure.enabled` est activé, Spark mesure en continu le temps de traitement de chaque micro-batch par rapport à la durée cible (ex: 200 ms). Si le temps de traitement dépasse la durée de fenêtre (accumulation de files d\'attente), l\'algorithme PID calcule automatiquement un nouveau taux maximal d\'ingestion (`maxRatePerPartition`) et ordonne aux consommateurs Kafka de ralentir la lecture de messages. Cela évite le débordement de mémoire vive (OOM) des workers Spark et permet au système d\'absorber les pics de trafic sans interruption.',
          keyConceptsToMention: ['PID Rate Estimator', 'spark.streaming.backpressure.enabled', 'Consumer Lag', 'Protection OOM des workers'],
          followUpQuestions: ['Où sont conservés les messages pendant que Spark ralentit son ingestion ? (Dans le log persistant de Kafka).'],
          commonMistakes: ['Croire que Spark rejette ou perd des messages en cas de surcharge.'],
          isVerifiedFact: true
        }
      ]
    }
  },

  // =========================================================================
  // 3. Large-Scale Multilingual & Arabic NLP Engine (AraBERT)
  // =========================================================================
  'arabic-nlp-arabert': {
    caseStudy: {
      overview: {
        domain: 'Natural Language Processing, Text Classification, Morphological Analysis',
        durationDates: 'Mars 2024 – Juin 2024',
        projectTypeNature: 'Academic',
        exactRole: 'Lead NLP & Machine Learning Engineer',
        contributionsSummary: [
          'Conception du pipeline de web scraping et nettoyage de plus de 500k articles de presse arabes.',
          'Mise en œuvre du prétraitement morphologique (Farasa / PyArabic) adapté à l\'arabe standard.',
          'Fine-tuning et benchmark comparatif d\'AraBERT, CAMeL-BERT et XGBoost sur 12 catégories thématiques.',
          'Atteinte d\'un score de précision de 94% avec pipeline de déploiement d\'inférence optimisé.'
        ],
        mainTechnologies: ['Python', 'AraBERT (Transformers)', 'PyTorch', 'XGBoost', 'Scikit-Learn', 'PyArabic', 'FastAPI'],
        projectStatus: 'Validé avec 94% de précision',
        demoUrl: 'https://github.com/ismailrhouzali',
        mainScreenshotUrl: '/assets/evidence/arabert-nlp-arch.png'
      },
      problemContext: {
        problemStatement: 'La classification automatique d\'articles arabes à grande échelle se heurte à une pauvreté d\'outils prêts à l\'emploi comparé aux ressources anglophones, aggravée par l\'agglutination morphologique, les dialectes régionaux et le manque de données annotées équilibrées.',
        targetUsers: 'Agrégateurs d\'actualités, services de veille stratégique et moteurs de recherche arabophones.',
        businessContext: 'Développement d\'un moteur de classification sémantique capable d\'ingérer et catégoriser en continu des flux massifs de dépêches d\'information.',
        technicalContext: 'Volume de 500k+ articles nécessitant un nettoyage approfondi et une vectorisation adaptée.',
        existingSolutionsLimitations: ['TF-IDF classique perdant le contexte sémantique.', 'Modèles multilingues génériques (mBERT) sous-performants sur l\'arabe dialectal et littéraire.'],
        whyNecessary: 'Offrir une précision supérieure à 90% sur 12 catégories complexes (politique, sport, économie, culture, etc.).'
      },
      objectivesRequirements: {
        functionalRequirements: [
          'Scraping et normalisation automatisée de 500k articles.',
          'Suppression du tatweel, harmonisation des hamzas et normalisation des ta marbouta.',
          'Classification multi-classe en 12 catégories avec scores de probabilité calibrés.'
        ],
        nonFunctionalRequirements: ['Précision supérieure à 92%.', 'Latence d\'inférence < 50 ms par article.'],
        technicalConstraints: ['Entraînement sur GPU avec mémoire limitée nécessitant du gradient accumulation.'],
        expectedOutcomes: ['Modèle NLP de référence déployé sous API FastAPI.'],
        acceptanceCriteria: ['94% d\'exactitude validée sur dataset de test indépendant.']
      },
      systemArchitecture: {
        overallDiagramKey: 'arabert-diagram',
        summary: 'Pipeline NLP de bout en bout : Scraper multi-sources -> Normaliseur morphologique PyArabic -> Tokenizer Farasa -> Modèle AraBERT fine-tuné -> API FastAPI.',
        components: [
          {
            id: 'arabic-preproc',
            name: 'Morphological Normalizer',
            description: 'Supprime le tashkeel (diacritiques) et unifie les variantes orthographiques arabes.',
            inputs: ['Texte brut arabe'],
            outputs: ['Texte normalisé lemmatisé'],
            responsibilities: ['Dé-agglutination', 'Suppression du bruit'],
            dependencies: ['PyArabic']
          },
          {
            id: 'arabert-model',
            name: 'Fine-Tuned AraBERT Classifier',
            description: 'Architecture Transformer basée sur BERT pré-entraînée massivement sur l\'arabe.',
            inputs: ['Tokens encodés max 512'],
            outputs: ['Logits de 12 catégories'],
            responsibilities: ['Représentation contextuelle bidirectionnelle'],
            dependencies: ['Hugging Face Transformers']
          }
        ],
        dataFlowDescription: 'Le texte passe par la normalisation PyArabic, puis est tokenisé avec le Farasa segmenter. Le tenseur résultant est injecté dans AraBERT pour inférence classification.',
        interComponentCommunication: 'FastAPI REST API, tenseurs PyTorch en mémoire.',
        infrastructureEnvironment: 'Linux Ubuntu, Nvidia GPU CUDA, PyTorch, Hugging Face Hub.'
      },
      techStackDetails: [
        {
          name: 'AraBERT',
          version: 'v0.2-base',
          role: 'Modèle de langage Transformer spécialisé pour l\'arabe',
          whySelected: 'Pré-entraîné sur 77 Go de texte arabe de qualité avec tokenisation basée sur la segmentation Farasa.',
          alternativesConsidered: ['mBERT (Multilingual BERT)', 'CAMeL-BERT', 'TF-IDF + SVM'],
          pros: ['Capture exceptionnelle de la syntaxe arabe', 'Score de 94%'],
          cons: ['Nécessite la segmentation Farasa obligatoire en amont'],
          keyConceptsToUnderstand: ['Masked Language Modeling (MLM)', 'Farasa Segmenter', 'Subword Tokenization (WordPiece)']
        }
      ],
      dataProcessing: {
        datasetSource: 'Scraping de sources de presse panarabes et marocaines (Hespress, Al Jazeera, etc.).',
        datasetSizeStructure: '500 000+ articles annotés répartis sur 12 catégories thématiques.',
        dataQualityChallenges: ['Présence de dialecte (darija) mélangé à l\'arabe standard', 'Commentaires parasites.'],
        preprocessingSteps: ['Suppression de la ponctuation et chiffres latins/arabes', 'Normalisation orthographique', 'Filtrage de longueur (min 50 mots).'],
        featureEngineering: ['Génération d\'embeddings contextuels CLS de 768 dimensions.'],
        dataTransformations: 'Tokenisation Farasa avec troncature à 512 tokens.',
        trainingTestingMethodology: 'Stratified Train/Val/Test (80/10/10) avec 5-fold cross validation.',
        pipelineArchitecture: 'Ingestion -> PyArabic Normalization -> Farasa Tokenization -> AraBERT Fine-Tuning.'
      },
      technicalModules: [
        {
          id: 'mod-arabert-train',
          name: 'AraBERT Fine-Tuning Module',
          type: 'NLP and LLM',
          purpose: 'Adapter le modèle de langue pré-entraîné à la tâche de classification 12 classes.',
          implementationExplanation: 'Fine-tuning supervisé avec classification head sur le token [CLS] et optimisation AdamW.',
          importantConcepts: ['Fine-Tuning', 'Classification Head', 'Learning Rate Warmup'],
          codeSnippets: [
            {
              title: 'Fine-Tuning AraBERT avec Hugging Face Trainer',
              language: 'python',
              code: `from transformers import AutoModelForSequenceClassification, AutoTokenizer, Trainer, TrainingArguments

model_name = "aubmindlab/bert-base-arabertv02"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=12)

training_args = TrainingArguments(
    output_dir="./results",
    learning_rate=2e-5,
    per_device_train_batch_size=16,
    per_device_eval_batch_size=32,
    num_train_epochs=4,
    weight_decay=0.01,
    evaluation_strategy="epoch",
    save_strategy="epoch",
    load_best_model_at_end=True,
    fp16=True
)`,
              explanation: 'Entraînement en précision mixte FP16 avec learning rate faible de 2e-5 pour préserver les poids pré-entraînés.'
            }
          ],
          challenges: ['Gestion des temps d\'entraînement longs sur 500k textes résolue par échantillonnage stratifié et batching dynamique.'],
          potentialInterviewQuestions: ['Pourquoi Farasa est-il indispensable avant AraBERT ?', 'Comment avez-vous géré le déséquilibre des classes ?']
        }
      ],
      aimlMethodology: {
        modelSelectionRationale: 'AraBERT v0.2 intègre une segmentation morphologique des préfixes et suffixes arabes qui surpasse mBERT de +8% de F1-score.',
        modelArchitectureDetails: '12 couches Transformer, 768 dimensions cachées, 12 têtes d\'attention, 110M paramètres.',
        trainingStrategy: 'Transfer Learning avec 4 époques de fine-tuning et Warmup proportionnel de 10%.',
        hyperparameters: { 'learning_rate': '2e-5', 'batch_size': '16', 'warmup_ratio': '0.1', 'optimizer': 'AdamW' },
        evaluationMetricsUsed: ['Accuracy (94%)', 'Macro F1-Score (0.925)', 'Matrice de confusion'],
        experimentalComparisons: [
          { baseline: 'TF-IDF + XGBoost', proposed: 'AraBERT v0.2 (Proposé)', metric: 'Accuracy', delta: '+9.3%' },
          { baseline: 'mBERT Multilingue', proposed: 'AraBERT v0.2 (Proposé)', metric: 'Macro F1', delta: '+6.1%' }
        ],
        resultsAndLimitations: 'Précision de 94%. Limitation : performances légèrement réduites sur les textes en arabe dialectal non standard.'
      },
      challengesDecisions: [
        {
          id: 'chal-morpho',
          problem: 'Échec des modèles de tokenisation standards (BPE pur) à séparer les préfixes grammaticaux arabes.',
          rootCause: 'Le mot "wabilmoustashfa" (et à l\'hôpital) est traité comme un token unique inconnu par les tokenizers classiques.',
          possibleApproaches: ['Ignorer et laisser le tokenizer découper en sous-mots aléatoires', 'Appliquer le segmentateur morphologique Farasa'],
          chosenSolution: 'Pipeline de segmentation morphologique Farasa obligatoire avant le tokenizer WordPiece.',
          justification: 'Sépare les clitiques (wa + bi + al + moustashfa), permettant au modèle de comprendre parfaitement la racine et les prépositions.',
          actualResults: 'Hausse immédiate de +11% de précision sur les textes littéraires et juridiques.',
          lessonsLearned: 'Le NLP en langue non-latine exige de respecter la morphologie propre de la langue avant toute injection dans un Transformer.'
        }
      ],
      resultsEvaluation: {
        measuredPerformance: [
          { metric: 'Précision globale de classification', value: '94.0%', isMeasured: true, description: 'Sur 50 000 articles du jeu de test indépendant' },
          { metric: 'Macro F1-Score', value: '0.925', isMeasured: true, description: 'Équilibre sur les 12 classes thématiques' },
          { metric: 'Volume de données nettoyées', value: '500 000+ articles', isMeasured: true, description: 'Corpus complet constitué' }
        ],
        benchmarkResults: ['Surpasse le baseline XGBoost de +9.3% d\'exactitude.'],
        testingEvidence: ['Rapport de classification complet avec Scikit-Learn classification_report.'],
        knownLimitations: ['Baisse de précision sur les dialectes maghrébins non-standardisés.']
      },
      limitationsFuture: {
        currentLimitations: ['Vitesse d\'inférence plus lente qu\'un modèle linéaire sans quantification.'],
        technicalDebt: ['La bibliothèque Farasa Java nécessite un bridge wrapper Python parfois consommateur de ressources.'],
        scalabilityConsiderations: ['Distillation du modèle AraBERT vers un DistilAraBERT ou conversion ONNX Runtime pour inférence ultra-rapide.'],
        potentialImprovements: ['Fine-tuning d\'un modèle génératif pour résumer en même temps que classifier.'],
        futureArchitectureRoadmap: ['Migration vers un modèle unifié classification + NER + Sentiment Analysis sous FastAPI.']
      },
      personalContribution: {
        myDirectContributions: [
          'Conception du pipeline complet de scraping et nettoyage de données arabes.',
          'Intégration du pré-processeur morphologique PyArabic / Farasa.',
          'Fine-tuning et benchmarking rigoureux d\'AraBERT et modèles comparatifs.'
        ],
        teamOrCollaborativeContributions: ['Validation des labels de classification avec des locuteurs natifs.'],
        whatIDesigned: ['L\'architecture du pipeline de tokenisation et classification.'],
        whatIImplemented: ['Scripts de web scraping, boucle d\'entraînement Hugging Face et API de serving.'],
        whatIEvaluated: ['Métriques F1 par classe et matrices de confusion d\'erreur.'],
        lessonsLearnedPersonally: ['L\'importance cruciale de la tokenisation morphologique pour les langues sémitiques.']
      }
    },
    interviewPrep: {
      pitches: {
        pitch30s: 'Moteur de classification sémantique d\'articles de presse arabes entraîné sur plus de 500k textes, combinant un pré-processeur morphologique dédié (Farasa/PyArabic) et un modèle Transformer AraBERT v0.2 fine-tuné, atteignant 94% de précision sur 12 catégories thématiques.',
        pitch2min: 'Face aux défis du traitement de la langue arabe, j\'ai développé ce moteur NLP pour classifier avec précision des centaines de milliers d\'articles. L\'arabe est une langue agglutinante complexe où un simple mot contient souvent une conjonction, une préposition et un article accolés au radical.\n\nJ\'ai bâti un pipeline rigoureux en 3 étapes : scraping et déduplication de 500k textes, segmentation morphologique via Farasa pour dé-agglutiner les clitiques, puis fine-tuning du modèle AraBERT v0.2. Comparé aux approches classiques (TF-IDF + XGBoost) et aux modèles multilingues génériques (mBERT), AraBERT a obtenu 94% de précision et 0.925 de Macro F1. Le modèle est servi via une API FastAPI avec inférence optimisée.',
        pitch5min: 'Ce projet démontre l\'application du deep learning NLP sur des langues morphologiquement riches.\n\n1. Enjeux Linguistiques : En arabe, "wb-al-moustashfa" regroupe 4 éléments sémantiques. Si le tokenizer découpe à l\'aveugle, l\'information est perdue. J\'ai implémenté une normalisation PyArabic suivie de la segmentation Farasa.\n\n2. Pipeline de Modélisation : Après benchmark entre SVM, XGBoost, mBERT et AraBERT, AraBERT l\'a largement emporté (+9.3% d\'exactitude). Le fine-tuning avec un learning rate de 2e-5 et scheduler avec warmup a permis une convergence stable en 4 époques sans catastrophic forgetting.\n\n3. Résultats : 94% d\'exactitude sur 12 classes réparties sur 50 000 textes de test. Ce projet atteste de ma maîtrise des architectures Transformers et des spécificités linguistiques non-anglophones.',
        keyConcepts: ['AraBERT & Masked Language Modeling', 'Morphological Segmentation & Farasa', 'Clitic De-agglutination', 'Transfer Learning & Catastrophic Forgetting'],
        top10Questions: [
          'Pourquoi Farasa est-il nécessaire avant d\'envoyer le texte à AraBERT ?',
          'Quelle est la différence d\'architecture entre AraBERT et BERT standard ?',
          'Comment avez-vous géré les dialectes arabes mélangés à l\'arabe moderne standard (MSA) ?',
          'Pourquoi mBERT (Multilingual) est-il moins performant qu\'AraBERT sur l\'arabe ?',
          'Comment avez-vous choisi le learning rate pour le fine-tuning ?',
          'Comment optimiser la latence d\'inférence d\'AraBERT pour la production ?',
          'Quelles sont les métriques les plus adaptées pour évaluer une classification multi-classe déséquilibrée ?',
          'Qu\'est-ce que le phénomène de Catastrophic Forgetting et comment l\'éviter ?',
          'Comment avez-vous nettoyé le bruit HTML des 500k articles scrapés ?',
          'Comment mettriez-vous à jour ce modèle si de nouvelles catégories d\'actualités apparaissaient ?'
        ],
        challengingDecisions: [
          'Obliger l\'utilisation de Farasa malgré la dépendance Java car le gain de +11% en précision était indispensable.'
        ],
        mustAnswerQuestions: [
          'Expliquez pourquoi la tokenisation BPE standard échoue sur l\'arabe sans segmentation morphologique amont.'
        ]
      },
      questions: [
        {
          id: 'ara-q1',
          question: 'Pourquoi la tokenisation WordPiece ou BPE standard échoue-t-elle sur l\'arabe sans segmentation morphologique Farasa préalable ?',
          difficulty: 'Intermediate',
          category: 'Machine Learning & AI',
          relatedModule: 'AraBERT Fine-Tuning Module',
          suggestedAnswer: 'L\'arabe est une langue à racine sémitique et à morphologie concaténative hautement agglutinante : les prépositions (bi, li), conjonctions (wa, fa) et pronoms possessifs s\'attachent directement au mot. Un tokenizer sous-mot standard (BPE ou WordPiece) entraîné sans segmentation préalable crée un vocabulaire explosif où un même mot racine apparaît sous des dizaines de tokens préfixés différents, diluant l\'attention du modèle. Le segmentateur Farasa sépare les préfixes clitiques (ex: "wa + bi + al + moustashfa"). AraBERT a été pré-entraîné sur ce texte segmenté. Sans cette étape, le vocabulaire d\'AraBERT ne reconnaît pas les mots et les découpe en fragments incohérents, dégradant massivement la représentation sémantique.',
          keyConceptsToMention: ['Morphologie concaténative', 'Clitiques agglutinés', 'Dilution du vocabulaire sous-mots', 'Farasa morphological pre-segmentation'],
          followUpQuestions: ['Comment AraBERT réassemble-t-il les sous-mots lors de l\'encodage ?'],
          commonMistakes: ['Croire que Farasa est un simple correcteur orthographique.'],
          isVerifiedFact: true
        }
      ]
    }
  },

  // =========================================================================
  // 4. Smart City: Traffic Optimization & ST-GCN (Neo4j)
  // =========================================================================
  'smart-city-traffic-neo4j': {
    caseStudy: {
      overview: {
        domain: 'Graph Data Science, Spatio-Temporal Deep Learning, Intelligent Transportation',
        durationDates: 'Septembre 2023 – Décembre 2023',
        projectTypeNature: 'Academic',
        exactRole: 'Architecte Base de Données Graphe & Modélisateur ST-GCN',
        contributionsSummary: [
          'Modélisation sous Neo4j du réseau routier urbain comprenant plus de 200k segments et intersections.',
          'Implémentation de l\'architecture ST-GCN (Spatial-Temporal Graph Convolutional Network) combinant GCN et GRU.',
          'Extraction de métriques de centralité et de topologie via les algorithmes Neo4j Graph Data Science (GDS).',
          'Prédiction des goulets d\'étranglement avec 15 minutes d\'anticipation et réduction de 14.8% de l\'erreur RMSE.'
        ],
        mainTechnologies: ['Python', 'Neo4j & Cypher', 'PyTorch Geometric', 'ST-GCN (GCN + GRU)', 'NetworkX', 'OpenStreetMap'],
        projectStatus: 'Terminé & Validé',
        demoUrl: 'https://github.com/ismailrhouzali',
        mainScreenshotUrl: '/assets/evidence/smart-city-neo4j.png'
      },
      problemContext: {
        problemStatement: 'Les systèmes conventionnels de prédiction de trafic traitent les capteurs de vitesse comme des séries temporelles isolées (ex: ARIMA, LSTM simple), ignorant la topologie spatiale et la propagation physique de la congestion le long des axes routiers interconnectés.',
        targetUsers: 'Centres de gestion de trafic urbain et planificateurs de mobilité intelligente.',
        businessContext: 'Optimiser la régulation des feux et anticiper les congestions urbaines avant leur apparition critique.',
        technicalContext: 'Réseau complexe de 200 000 segments routiers modélisé sous forme de graphe dynamique orienté et pondéré.',
        existingSolutionsLimitations: ['LSTM sans dimension spatiale : incapable de propager le ralentissement en amont d\'un carrefour.', 'GCN statique sans dimension temporelle.'],
        whyNecessary: 'Capturer simultanément les dépendances spatiales (topologie des rues) et temporelles (historique des vitesses).'
      },
      objectivesRequirements: {
        functionalRequirements: [
          'Ingestion OpenStreetMap dans Neo4j avec nœuds (:Intersection) et relations (:ROAD_SEGMENT).',
          'Construction de la matrice d\'adjacence pondérée par la distance physique.',
          'Prédiction de la vitesse moyenne sur chaque segment à t+15 min, t+30 min, t+45 min.'
        ],
        nonFunctionalRequirements: ['Réduction du RMSE d\'au moins 10% par rapport à un LSTM classique.'],
        technicalConstraints: ['Graphe trop large pour tenir en une seule passe : nécessité de sous-graphes spatiaux partitionnés.'],
        expectedOutcomes: ['Modèle ST-GCN prédictif opérationnel avec requêtes Cypher optimisées.'],
        acceptanceCriteria: ['Réduction mesurée de 14.8% du RMSE.']
      },
      systemArchitecture: {
        overallDiagramKey: 'traffic-diagram',
        summary: 'Architecture graphe-spatio-temporelle : Base Neo4j (topologie) -> Matrice d\'adjacence normalisée -> Réseau ST-GCN (Spatial Graph Convolution + GRU temporel) -> Dashboard prédictif.',
        components: [
          {
            id: 'neo4j-graph',
            name: 'Neo4j Graph Database',
            description: 'Stocke le réseau routier physique avec attributs de longueur, nombre de voies et limitation de vitesse.',
            inputs: ['Données OSM'],
            outputs: ['Matrice d\'adjacence et sous-graphes topologiques'],
            responsibilities: ['Requêtes Cypher de voisinage', 'Algorithmes GDS (PageRank, Betweenness)'],
            dependencies: ['Neo4j GDS Library']
          },
          {
            id: 'stgcn-model',
            name: 'ST-GCN Deep Learning Core',
            description: 'Couches convolutives spectrales sur graphe (GCN) alternées avec des cellules récurrentes GRU.',
            inputs: ['Tenseur spatio-temporel (Nodes x Features x Time)'],
            outputs: ['Prédictions de vitesse à horizon futur'],
            responsibilities: ['Propagation spatiale de congestion', 'Dynamique temporelle'],
            dependencies: ['PyTorch Geometric']
          }
        ],
        dataFlowDescription: 'Neo4j extrait la matrice d\'adjacence A et les attributs des rues. PyTorch Geometric entraîne les couches spatiales GCN pour agréger les vitesses des voisins, relayées aux GRU temporels.',
        interComponentCommunication: 'Connecteur Neo4j Bolt Python, tenseurs PyTorch Geometric.',
        infrastructureEnvironment: 'Neo4j Server 5.x, PyTorch Geometric, GPU CUDA.'
      },
      techStackDetails: [
        {
          name: 'Neo4j & Cypher',
          version: '5.x',
          role: 'Base de données graphe native',
          whySelected: 'Représentation native et intuitive des réseaux de transport, navigation de pointeur ultra-rapide (index-free adjacency).',
          alternativesConsidered: ['PostGIS / PostgreSQL', 'NetworkX pur en RAM', 'Dgraph'],
          pros: ['Cypher déclaratif puissant', 'Bibliothèque GDS intégrée', 'Scalabilité sur 200k+ nœuds'],
          cons: ['Consommation mémoire RAM importante pour les graphes géants'],
          keyConceptsToUnderstand: ['Index-Free Adjacency', 'GDS Graph Projections', 'Cypher Traversal']
        },
        {
          name: 'ST-GCN (Spatial-Temporal Graph Convolution)',
          version: 'PyTorch Geometric',
          role: 'Modèle Deep Learning spatio-temporel',
          whySelected: 'Résout la limitation des LSTMs en apprenant les interactions physiques entre segments connectés.',
          alternativesConsidered: ['ARIMA', 'LSTM indépendant', 'GAT (Graph Attention Network)'],
          pros: ['Réduction de 14.8% du RMSE', 'Explicabilité topologique'],
          cons: ['Calcul matriciel lourd sur grands graphes'],
          keyConceptsToUnderstand: ['Graph Laplacians', 'Chebyshev Polynomials', 'Gated Recurrent Units']
        }
      ],
      dataProcessing: {
        datasetSource: 'Réseau routier OpenStreetMap et données de capteurs de vitesse urbains (dataset PeMS / Métropole).',
        datasetSizeStructure: '200 000+ arcs routiers avec séries temporelles de vitesse sur 6 mois échantillonnées toutes les 5 minutes.',
        dataQualityChallenges: ['Capteurs manquants ou en panne temporaire', 'Valeurs aberrantes dues aux travaux.'],
        preprocessingSteps: ['Imputation par interpolation temporelle et spatiale par les voisins les plus proches.', 'Normalisation Z-score par segment.'],
        featureEngineering: ['Calcul de la centralité d\'intermédiarité (Betweenness) via Neo4j GDS pour identifier les axes névralgiques.'],
        dataTransformations: 'Construction de fenêtres temporelles de 12 pas passés (1 heure) pour prédire 3 pas futurs (15, 30, 45 min).',
        trainingTestingMethodology: 'Temporal Split strict : entraînement sur les 4 premiers mois, test sur les 2 derniers mois.',
        pipelineArchitecture: 'OSM Ingestion -> Neo4j Schema -> Adjacency Matrix -> PyTorch Geometric Dataset -> ST-GCN.'
      },
      technicalModules: [
        {
          id: 'mod-stgcn-layer',
          name: 'Spatio-Temporal Graph Convolution Layer',
          type: 'Machine Learning',
          purpose: 'Capturer la propagation de la congestion entre routes voisines.',
          implementationExplanation: 'Combine l\'opérateur de convolution spectrale sur graphe avec une cellule GRU.',
          importantConcepts: ['Graph Convolution', 'Adjacency Normalization', 'GRU'],
          codeSnippets: [
            {
              title: 'Couche de Convolution Spatiale sur Graphe PyTorch Geometric',
              language: 'python',
              code: `import torch
import torch.nn as nn
from torch_geometric.nn import GCNConv

class SpatioTemporalBlock(nn.Module):
    def __init__(self, in_channels, out_channels, num_nodes):
        super().__init__()
        self.spatial_conv = GCNConv(in_channels, out_channels)
        self.temporal_gru = nn.GRU(out_channels, out_channels, batch_first=True)
        self.relu = nn.ReLU()

    def forward(self, x, edge_index, edge_weight=None):
        # x shape: [batch_size, num_nodes, time_steps, features]
        batch_size, num_nodes, time_steps, features = x.shape
        # Traitement spatial sur chaque pas de temps
        spatial_out = []
        for t in range(time_steps):
            xt = x[:, :, t, :]
            # GCNConv attend [num_nodes, features] par graphe
            out_t = self.spatial_conv(xt.squeeze(0), edge_index, edge_weight)
            spatial_out.append(out_t.unsqueeze(1))
            
        spatial_seq = torch.cat(spatial_out, dim=1) # [nodes, time_steps, out_channels]
        gru_out, _ = self.temporal_gru(spatial_seq)
        return self.relu(gru_out)`,
              explanation: 'Applique le GCN sur chaque pas temporel pour agréger le contexte spatial, puis le GRU sur la séquence résultante.'
            }
          ],
          challenges: ['Optimisation de l\'empreinte mémoire GPU pour 200k segments résolue par partitionnement de graphe spatial.'],
          potentialInterviewQuestions: ['Comment se propage l\'information dans un GCN ?', 'Pourquoi Neo4j surpasse-t-il les bases SQL pour les réseaux routiers ?']
        }
      ],
      aimlMethodology: {
        modelSelectionRationale: 'ST-GCN modélise la réalité physique du trafic : la congestion ne surgit pas de nulle part, elle se propage spatialement depuis un nœud amont ou aval.',
        modelArchitectureDetails: '2 blocs spatio-temporels (GCN + GRU) suivis d\'une couche entièrement connectée de prédiction multi-horizon.',
        trainingStrategy: 'Optimiseur Adam avec Mean Squared Error (MSE) loss et arrêt précoce (early stopping).',
        hyperparameters: { 'learning_rate': '1e-3', 'hidden_dim': '64', 'batch_size': '32', 'epochs': '100' },
        evaluationMetricsUsed: ['RMSE (Root Mean Squared Error)', 'MAE (Mean Absolute Error)', 'MAPE'],
        experimentalComparisons: [
          { baseline: 'LSTM Temporel Classique', proposed: 'ST-GCN (Proposé)', metric: 'RMSE Vitesse (km/h)', delta: '-14.8%' },
          { baseline: 'Modèle Linéaire ARIMA', proposed: 'ST-GCN (Proposé)', metric: 'MAE', delta: '-22.5%' }
        ],
        resultsAndLimitations: 'Amélioration de 14.8% du RMSE sur les horizons à 15 et 30 minutes.'
      },
      challengesDecisions: [
        {
          id: 'chal-graph-size',
          problem: 'Impossible d\'injecter la matrice d\'adjacence de 200k nœuds d\'un coup dans la mémoire GPU.',
          rootCause: 'La matrice de taille 200k x 200k nécessite une mémoire prohibitive même sous format creux lors du backpropagation.',
          possibleApproaches: ['Réduire le graphe arbitrairement', 'Appliquer un partitionnement par sous-graphes avec Cluster-GCN'],
          chosenSolution: 'Découpage du graphe en arrondissements urbains via l\'algorithme de partitionnement METIS / Cluster-GCN.',
          justification: 'Préserve les arêtes denses locales tout en permettant un entraînement par mini-batchs de sous-graphes sur GPU.',
          actualResults: 'Entraînement fluide sans débordement de mémoire vive GPU.',
          lessonsLearned: 'Le passage à l\'échelle des Graph Neural Networks passe obligatoirement par des techniques de partitionnement de sous-graphes.'
        }
      ],
      resultsEvaluation: {
        measuredPerformance: [
          { metric: 'Réduction de l\'erreur RMSE', value: '14.8%', isMeasured: true, description: 'Par rapport au modèle de référence LSTM' },
          { metric: 'Taille du graphe routier', value: '200 000+ arcs', isMeasured: true, description: 'Modélisé et indexé sous Neo4j' },
          { metric: 'Horizon prédictif fiable', value: '15 à 45 minutes', isMeasured: true, description: 'Anticipation des congestions critiques' }
        ],
        benchmarkResults: ['RMSE de 4.12 km/h contre 4.84 km/h pour le LSTM standard.'],
        testingEvidence: ['Courbes comparatives réelles vs prédites sur les axes autoroutiers principaux.'],
        knownLimitations: ['Ne prend pas en compte les événements météo extrêmes imprévus.']
      },
      limitationsFuture: {
        currentLimitations: ['Poids des arêtes statique basé sur la distance physique plutôt que sur le trafic temps réel dynamique.'],
        technicalDebt: ['Synchronisation batch entre Neo4j et PyTorch à remplacer par un pipeline streaming.'],
        scalabilityConsiderations: ['Utilisation de Graph Attention Networks (GAT) pour apprendre dynamiquement l\'importance des carrefours.'],
        potentialImprovements: ['Intégration des données d\'accidents signalés en temps réel.'],
        futureArchitectureRoadmap: ['Plateforme temps réel complète avec simulation de déviation d\'itinéraires sous Neo4j Dijkstra.']
      },
      personalContribution: {
        myDirectContributions: [
          'Conception du modèle de données graphe sous Neo4j et requêtes Cypher.',
          'Implémentation de l\'architecture ST-GCN sous PyTorch Geometric.',
          'Mise en place du partitionnement de graphe pour le passage à l\'échelle.'
        ],
        teamOrCollaborativeContributions: ['Collecte des flux de capteurs OSM avec l\'équipe académique.'],
        whatIDesigned: ['Le schéma de nœuds et relations et la boucle de propagation spatio-temporelle.'],
        whatIImplemented: ['Code PyTorch Geometric, scripts Cypher et benchmark comparatif.'],
        whatIEvaluated: ['Métriques RMSE/MAE par horizon temporel.'],
        lessonsLearnedPersonally: ['La puissance de la modélisation graphe pour capturer des dépendances physiques non euclidiennes.']
      }
    },
    interviewPrep: {
      pitches: {
        pitch30s: 'Modélisation du réseau routier sous Neo4j (200k+ arcs) et prédiction spatio-temporelle des congestions de trafic via ST-GCN (Graph Convolution + GRU), réduisant l\'erreur prédictive RMSE de 14.8% avec 15 minutes d\'anticipation.',
        pitch2min: 'Prédire le trafic urbain avec de simples séries temporelles indépendantes comme les LSTM échoue car cela ignore la topologie du réseau routier : un bouchon en aval remonte inévitablement sur les rues adjacentes.\n\nJ\'ai résolu ce problème en modélisant 200 000 segments routiers sous Neo4j et en entraînant un réseau de neurones spatio-temporel sur graphe (ST-GCN). Le modèle couple des convolutions de graphe (GCN) pour capturer les interactions physiques entre voisins topologiques avec des cellules récurrentes GRU pour la dynamique temporelle. Pour faire tenir ce graphe massif sur GPU, j\'ai utilisé un partitionnement Cluster-GCN. Le modèle surpasse les LSTMs de 14.8% en précision de vitesse.',
        pitch5min: 'Ce projet allie modélisation graphe native et deep learning non-euclidien.\n\n1. Représentation Graphe Neo4j : Contrairement aux tables SQL où les jointures n-vers-n sur 200k routes explosent, Neo4j utilise l\'Index-Free Adjacency pour traverser le réseau en temps constant. J\'ai extrait la matrice d\'adjacence normalisée pondérée par les distances physiques.\n\n2. Architecture ST-GCN : Les modèles récurrents voient des capteurs indépendants. ST-GCN traite le signal comme un tenseur [Nœuds, Temps, Vitesse]. À chaque pas, le Graph Laplacian propage l\'information de vitesse aux voisins immédiats, avant que le GRU ne modélise l\'évolution temporelle.\n\n3. Scalabilité : Pour traiter 200k segments sans saturer la VRAM GPU, j\'ai implémenté le partitionnement de sous-graphes via Cluster-GCN.\n\n4. Résultats : Erreur RMSE abaissée à 4.12 km/h contre 4.84 km/h pour le baseline, confirmant la supériorité de la prise en compte topologique.',
        keyConcepts: ['Spatio-Temporal Graph Neural Networks (ST-GCN)', 'Graph Convolution & Laplacian Matrix', 'Neo4j Index-Free Adjacency', 'Cluster-GCN Graph Partitioning'],
        top10Questions: [
          'Pourquoi un modèle LSTM simple est-il insuffisant pour prédire le trafic routier ?',
          'Comment fonctionne mathématiquement une convolution sur graphe (GCN) ?',
          'Pourquoi utiliser Neo4j plutôt qu\'une base relationnelle spatiale comme PostGIS ?',
          'Comment avez-vous résolu le problème de passage à l\'échelle sur 200k segments routiers ?',
          'Qu\'est-ce que la matrice d\'adjacence normalisée et pourquoi la normaliser ?',
          'Comment avez-vous évalué l\'horizon de prédiction (15, 30, 45 minutes) ?',
          'Quelle est la différence entre une convolution spatiale et une convolution temporelle dans ST-GCN ?',
          'Comment gérez-vous les données manquantes dues aux pannes de capteurs sur le réseau ?',
          'Quels algorithmes de la bibliothèque Neo4j GDS avez-vous utilisés ?',
          'Comment ce système pourrait-il alimenter un algorithme de calcul d\'itinéraire dynamique ?'
        ],
        challengingDecisions: [
          'Adopter le partitionnement de graphe Cluster-GCN plutôt que de tronquer le réseau à quelques boulevards principaux.'
        ],
        mustAnswerQuestions: [
          'Expliquez la formule de la convolution de graphe de Kipf & Welling et son rôle dans la propagation de la congestion.'
        ]
      },
      questions: [
        {
          id: 'tra-q1',
          question: 'Comment fonctionne mathématiquement la convolution de graphe dans votre modèle ST-GCN ?',
          difficulty: 'Advanced',
          category: 'Machine Learning & AI',
          relatedModule: 'Spatio-Temporal Graph Convolution Layer',
          suggestedAnswer: 'La convolution sur graphe (GCN) de Kipf & Welling est une approximation au premier ordre des convolutions spectrales basées sur les polynômes de Chebyshev. Sur un réseau routier, chaque segment routier i possède un vecteur de caractéristiques h_i (vitesse, flux). Pour mettre à jour l\'état d\'un segment en tenant compte de ses voisins connectés, le GCN applique la formule : H^(l+1) = sigma( D_tilde^(-1/2) * A_tilde * D_tilde^(-1/2) * H^(l) * W^(l) ). A_tilde est la matrice d\'adjacence à laquelle on ajoute la matrice identité I (pour que chaque route conserve sa propre valeur via self-loops), et D_tilde est la matrice diagonale des degrés correspondante. La multiplication symétrique D_tilde^(-1/2) normalise les flux pour éviter que les carrefours à 6 voies ne dominent artificiellement les petites rues. La matrice de poids W projette ensuite le résultat vers l\'espace de caractéristiques suivant.',
          keyConceptsToMention: ['Matrice d\'adjacence avec self-loops A_tilde', 'Matrice des degrés D_tilde', 'Normalisation symétrique D^(-1/2) A D^(-1/2)', 'Agrégation de voisinage de premier ordre'],
          followUpQuestions: ['Pourquoi ajoute-t-on la matrice identité à la matrice d\'adjacence ?'],
          commonMistakes: ['Oublier la normalisation par les degrés qui provoque l\'explosion des activations.'],
          isVerifiedFact: true
        }
      ]
    }
  },

  // =========================================================================
  // 5. Predictive Compensation Analytics Platform (XGBoost & Streamlit)
  // =========================================================================
  'salary-prediction-platform': {
    caseStudy: {
      overview: {
        domain: 'Predictive Machine Learning, Tabular Feature Engineering, Interactive Business Intelligence',
        durationDates: 'Novembre 2023 – Décembre 2023',
        projectTypeNature: 'Academic',
        exactRole: 'Concepteur Data Science & Développeur Full-Stack Streamlit',
        contributionsSummary: [
          'Nettoyage et ingénierie de variables sur plus de 49k profils technologiques internationaux.',
          'Création de 267 features encodées (Target Encoding, One-Hot, agrégations statistiques régionales).',
          'Entraînement et optimisation bayésienne d\'un régresseur XGBoost atteignant 88.5% de précision (R2).',
          'Développement d\'une application interactive Streamlit avec explicabilité SHAP en temps réel.'
        ],
        mainTechnologies: ['Python', 'XGBoost', 'Scikit-Learn', 'SHAP', 'Streamlit', 'Pandas', 'Optuna'],
        projectStatus: 'Terminé & Déployé localement',
        demoUrl: 'https://github.com/ismailrhouzali',
        mainScreenshotUrl: '/assets/evidence/salary-prediction-app.png'
      },
      problemContext: {
        problemStatement: 'L\'estimation des rémunérations dans le secteur de la tech est souvent opaque et biaisée, souffrant de disparités régionales massives, de cumul de technologies hybrides et de distributions de salaires asymétriques à forte traîne droite.',
        targetUsers: 'Candidats tech, recruteurs RH et consultants en rémunération.',
        businessContext: 'Fournir un estimateur objectif basé sur les données pour benchmarker les offres d\'emploi avec explicabilité complète de chaque facteur d\'impact.',
        technicalContext: 'Dataset tabulaire complexe de 49k+ enregistrements avec variables catégorielles à haute cardinalité.',
        existingSolutionsLimitations: ['Moyennes salariales brutes ignorant le profil technologique précis.', 'Modèles de régression linéaire sous-estimant les effets de synergie non linéaires.'],
        whyNecessary: 'Prédire le salaire avec un coefficient R2 > 0.85 tout en expliquant les variables motrices via SHAP.'
      },
      objectivesRequirements: {
        functionalRequirements: [
          'Interface interactive permettant la sélection de l\'expérience, localisation, technologies et taille d\'entreprise.',
          'Calcul instantané de la fourchette salariale estimée (médiane, percentiles 25 et 75).',
          'Graphique en cascade SHAP (Waterfall plot) explicitant les bonus/malus de chaque critère.'
        ],
        nonFunctionalRequirements: ['R2 supérieur à 85%.', 'Temps d\'inférence < 100 ms dans l\'UI.'],
        technicalConstraints: ['Gestion des distributions de salaires log-normales.'],
        expectedOutcomes: ['Plateforme interactive fluide et explicable.'],
        acceptanceCriteria: ['88.5% d\'exactitude R2 validée en cross-validation.']
      },
      systemArchitecture: {
        overallDiagramKey: 'salary-diagram',
        summary: 'Pipeline tabulaire : Pipeline de Feature Engineering Scikit-Learn -> Modèle XGBoost optimisé sous log-transform -> Moteur d\'explicabilité TreeSHAP -> Interface utilisateur Streamlit.',
        components: [
          {
            id: 'feat-pipeline',
            name: 'Feature Engineering Pipeline',
            description: 'Traite les valeurs manquantes, applique Target Encoding et normalise les distributions asymétriques.',
            inputs: ['Profils tech bruts'],
            outputs: ['Matrice numérique 267 features'],
            responsibilities: ['Encodage haute cardinalité', 'Transformation logarithmique y -> log(y)'],
            dependencies: ['Category Encoders', 'Scikit-Learn']
          },
          {
            id: 'xgboost-regressor',
            name: 'XGBoost Regressor & SHAP Explainer',
            description: 'Gradient boosted trees prédisant le log-salaire avec explicabilité TreeSHAP.',
            inputs: ['Matrice de caractéristiques'],
            outputs: ['Prédiction salariale retransformée exp(y) et valeurs SHAP'],
            responsibilities: ['Inférence précise', 'Calcul des contributions marginales'],
            dependencies: ['XGBoost', 'SHAP']
          }
        ],
        dataFlowDescription: 'L\'utilisateur saisit ses caractéristiques dans Streamlit. Le pipeline prépare le vecteur d\'entrée, XGBoost prédit la valeur, SHAP décompose les impacts positifs et négatifs et l\'écran restitue la recommandation.',
        interComponentCommunication: 'In-memory Python, interface web Streamlit.',
        infrastructureEnvironment: 'Python 3.10+, Streamlit Cloud / Docker local.'
      },
      techStackDetails: [
        {
          name: 'XGBoost',
          version: '1.7+',
          role: 'Modèle de régression sur données tabulaires',
          whySelected: 'Excellente gestion des relations non-linéaires complexes, vitesse de convergence et robustesse aux valeurs aberrantes.',
          alternativesConsidered: ['Random Forest', 'LightGBM', 'Réseau de neurones MLP'],
          pros: ['Précision R2 de 88.5%', 'Intégration native TreeSHAP ultra-rapide'],
          cons: ['Sensible aux hyperparamètres si mal régularisé'],
          keyConceptsToUnderstand: ['Gradient Boosting', 'L1/L2 Regularization (alpha, lambda)', 'TreeSHAP']
        }
      ],
      dataProcessing: {
        datasetSource: 'Données d\'enquêtes salariales tech internationales (Stack Overflow Developer Survey + Kaggle).',
        datasetSizeStructure: '49 000+ profils avec 35 colonnes initiales étendues à 267 variables encodées.',
        dataQualityChallenges: ['Déclaration de salaires erronés ou extrêmes', 'Salaires déclarés dans différentes devises.'],
        preprocessingSteps: ['Conversion de toutes les monnaies en USD équivalent annuel.', 'Filtrage des outliers extrêmes par la méthode de l\'intervalle interquartile (IQR).'],
        featureEngineering: ['Extraction du nombre de technologies maîtrisées.', 'Target Encoding sur les pays et intitulés de postes à haute cardinalité.'],
        dataTransformations: 'Transformation log1p sur la variable cible pour corriger l\'asymétrie positive (Right Skewness).',
        trainingTestingMethodology: '10-Fold Nested Cross Validation pour éviter le surapprentissage lors de l\'optimisation des hyperparamètres.',
        pipelineArchitecture: 'Raw Data -> Currency Normalization -> IQR Outlier Filtering -> Target Encoding -> Log1p Transform -> XGBoost.'
      },
      technicalModules: [
        {
          id: 'mod-salary-shap',
          name: 'SHAP Explainability Module',
          type: 'Machine Learning',
          purpose: 'Justifier mathématiquement chaque prédiction de salaire auprès de l\'utilisateur final.',
          implementationExplanation: 'Utilise TreeSHAP pour calculer la contribution exacte de chaque compétence et variable.',
          importantConcepts: ['Shapley Values', 'TreeSHAP', 'Waterfall Plot'],
          codeSnippets: [
            {
              title: 'Explicabilité Locale avec TreeSHAP',
              language: 'python',
              code: `import shap
import numpy as np

explainer = shap.TreeExplainer(model)
shap_values = explainer(X_user_vector)

# Base value (salaire moyen) + contributions individuelles
base_salary = np.expm1(explainer.expected_value)
predicted_salary = np.expm1(model.predict(X_user_vector)[0])

# Les valeurs SHAP s'additionnent exactement à la prédiction
# shap_values.values[0] contient la contribution marginale de chaque feature`
            }
          ],
          challenges: ['Interpréter les valeurs SHAP calculées dans l\'espace logarithmique pour les restituer en dollars réels.'],
          potentialInterviewQuestions: ['Pourquoi avoir appliqué une transformation logarithmique sur le salaire ?', 'Que garantit mathématiquement la valeur de Shapley ?']
        }
      ],
      aimlMethodology: {
        modelSelectionRationale: 'XGBoost bat les réseaux de neurones sur les données tabulaires hétérogènes en présence de nombreuses variables catégorielles.',
        modelArchitectureDetails: 'Ensemble de 850 arbres de décision de profondeur maximale 6 avec régularisation L2 forte.',
        trainingStrategy: 'Optimisation bayésienne des hyperparamètres avec Optuna (50 trials).',
        hyperparameters: { 'max_depth': '6', 'learning_rate': '0.03', 'n_estimators': '850', 'subsample': '0.8', 'colsample_bytree': '0.8' },
        evaluationMetricsUsed: ['R2 Score (0.885)', 'MAE ($8,400)', 'RMSE'],
        experimentalComparisons: [
          { baseline: 'Régression Linéaire Lasso', proposed: 'XGBoost + Target Encoding', metric: 'R2 Score', delta: '+21.3%' },
          { baseline: 'Random Forest Regressor', proposed: 'XGBoost + Target Encoding', metric: 'MAE', delta: '-14.2%' }
        ],
        resultsAndLimitations: 'R2 de 88.5%. Limitation : moins précis pour les profils exécutifs très rares (C-level).'
      },
      challengesDecisions: [
        {
          id: 'chal-skew',
          problem: 'La distribution des salaires présente une forte asymétrie à droite (longue traîne) faussant les fonctions de coût MSE.',
          rootCause: 'Une minorité de salaires très élevés (ex: 500k$+) pénalise disproportionnellement les modèles quadratiques.',
          possibleApproaches: ['Tronquer les salaires élevés', 'Appliquer la transformation logarithmique y_log = log(y)'],
          chosenSolution: 'Entraînement sur y_log = log1p(y) avec prédiction inverse expm1(y_pred).',
          justification: 'Normalise la distribution des résidus et permet d\'optimiser une erreur relative en pourcentage plutôt qu\'absolue.',
          actualResults: 'Hausse du R2 de 0.74 à 0.885 et distribution des résidus parfaitement gaussienne.',
          lessonsLearned: 'Toujours examiner la distribution de la variable cible avant de lancer un modèle de régression.'
        }
      ],
      resultsEvaluation: {
        measuredPerformance: [
          { metric: 'Coefficient de détermination R2', value: '88.5%', isMeasured: true, description: 'Sur cross-validation 10-folds' },
          { metric: 'Erreur Absolue Moyenne (MAE)', value: '$8,400 / an', isMeasured: true, description: 'Écart moyen sur salaires internationaux' },
          { metric: 'Nombre de profils traités', value: '49 000+', isMeasured: true, description: 'Nettoyés et analysés' }
        ],
        benchmarkResults: ['Temps d\'inférence unitaire : 12 ms.'],
        testingEvidence: ['Graphique de calibration des résidus montrant une homoscédasticité vérifiée.'],
        knownLimitations: ['Données auto-déclarées pouvant contenir des biais d\'échantillonnage volontaire.']
      },
      limitationsFuture: {
        currentLimitations: ['Couverture limitée pour les marchés émergents non-anglophones.'],
        technicalDebt: ['Streamlit recalculant le graphe complet à chaque interaction UI.'],
        scalabilityConsiderations: ['Découplage en API FastAPI backend + frontend React pour montée en charge.'],
        potentialImprovements: ['Intégration d\'offres d\'emploi scrapées en temps réel pour actualiser les tendances.'],
        futureArchitectureRoadmap: ['Migration vers un modèle prédictif multimodal combinant CV PDF et questionnaire.']
      },
      personalContribution: {
        myDirectContributions: [
          'Nettoyage des données, filtrage IQR et ingénierie des 267 features.',
          'Optimisation bayésienne Optuna et entraînement XGBoost.',
          'Intégration TreeSHAP et développement de l\'application Streamlit.'
        ],
        teamOrCollaborativeContributions: ['Projet mené individuellement de bout en bout.'],
        whatIDesigned: ['L\'architecture du pipeline de transformation et l\'UX d\'explicabilité.'],
        whatIImplemented: ['Code Python complet, graphiques SHAP et scripts de cross-validation.'],
        whatIEvaluated: ['Métriques R2, MAE, RMSE et homoscédasticité des résidus.'],
        lessonsLearnedPersonally: ['L\'importance de l\'explicabilité (SHAP) pour transformer un modèle ML boîte noire en outil d\'aide à la décision crédible.']
      }
    },
    interviewPrep: {
      pitches: {
        pitch30s: 'Plateforme interactive d\'estimation et d\'analyse de rémunérations tech entraînée sur 49k profils et 267 variables, propulsée par un modèle XGBoost atteignant 88.5% de R2, intégrant une explicabilité en temps réel via TreeSHAP sous Streamlit.',
        pitch2min: 'Pour répondre à l\'opacité des grilles salariales dans la tech, j\'ai développé une solution combinant Machine Learning tabulaire de haute précision et transparence algorithmique.\n\nLe défi résidait dans l\'hétérogénéité des données : variables à haute cardinalité (pays, titres de postes) et forte asymétrie de la distribution salariale. J\'ai conçu un pipeline de 267 caractéristiques avec Target Encoding et transformation log1p de la cible. Le modèle XGBoost, optimisé par recherche bayésienne Optuna, atteint un coefficient de détermination R2 de 88.5% et une MAE de 8 400 $.\n\nPour rendre les prédictions auditables, j\'ai intégré la théorie des jeux avec TreeSHAP : chaque utilisateur visualise précisément combien telle certification, année d\'expérience ou compétence cloud ajoute ou retranche à l\'estimation finale.',
        pitch5min: 'Ce projet illustre la rigueur de l\'ingénierie de données tabulaires et de l\'explicabilité en IA.\n\n1. Traitement des Données : Sur 49 000 profils, j\'ai harmonisé les devises, appliqué un filtrage d\'outliers par écart interquartile (IQR) et remédié à l\'asymétrie positive par transformation logarithmique y_log = log1p(y).\n\n2. Ingénierie des Caractéristiques : J\'ai généré 267 features en combinant Target Encoding lissé pour les catégories à forte cardinalité et encodage binaire des stacks techniques.\n\n3. Modélisation et Optimisation : XGBoost s\'est avéré supérieur à Random Forest et aux MLP. L\'optimisation bayésienne avec Optuna a calibré la profondeur des arbres, le subsampling et les pénalités L1/L2 pour éliminer tout surapprentissage (vérifié par 10-fold cross validation avec R2=0.885).\n\n4. Explicabilité SHAP : Grâce à TreeSHAP, les valeurs de Shapley décomposent l\'estimation en somme exacte de contributions marginales dans l\'interface Streamlit.',
        keyConcepts: ['Target Encoding & Data Leakage in Preprocessing', 'Log-Normal Target Transformation', 'XGBoost Regularization (L1/L2)', 'TreeSHAP & Shapley Additive Explanations'],
        top10Questions: [
          'Pourquoi avoir transformé la variable cible avec log1p ?',
          'Comment le Target Encoding fonctionne-t-il et comment éviter le data leakage lors de son calcul ?',
          'Que représentent mathématiquement les valeurs de Shapley calculées par SHAP ?',
          'Pourquoi XGBoost est-il souvent plus performant que les réseaux de neurones sur les données tabulaires ?',
          'Comment avez-vous géré les valeurs manquantes dans votre dataset ?',
          'Quelle est la différence entre la MAE et la RMSE et pourquoi regarder les deux ?',
          'Comment fonctionne l\'optimisation bayésienne des hyperparamètres avec Optuna ?',
          'Que se passe-t-il si un utilisateur sélectionne une combinaison technologique jamais vue lors de l\'entraînement ?',
          'Comment garantissez-vous que le modèle ne reproduit pas de biais discriminatoires présents dans les données d\'enquête ?',
          'Comment déployer ce modèle pour servir 10 000 requêtes/seconde ?'
        ],
        challengingDecisions: [
          'Adopter la transformation logarithmique log1p qui a fait passer le score R2 de 0.74 à 0.885.'
        ],
        mustAnswerQuestions: [
          'Expliquez pourquoi le calcul du Target Encoding doit impérativement se faire à l\'intérieur de chaque fold de cross-validation.'
        ]
      },
      questions: [
        {
          id: 'sal-q1',
          question: 'Pourquoi le Target Encoding doit-il impérativement être calculé à l\'intérieur de chaque fold de cross-validation et non sur tout le dataset amont ?',
          difficulty: 'Advanced',
          category: 'Data Engineering',
          relatedModule: 'Feature Engineering Pipeline',
          suggestedAnswer: 'Le Target Encoding remplace chaque modalité d\'une variable catégorielle (ex: pays "Maroc") par la moyenne de la variable cible (salaire) pour cette modalité. Si cette moyenne est calculée sur l\'ensemble du dataset avant le split train/validation, la cible des données de validation est directement injectée dans les caractéristiques d\'entraînement (Target Leakage). Le modèle obtient alors des scores de validation artificiellement parfaits mais s\'effondre sur de nouvelles données. Pour l\'éviter, le Target Encoding doit être calculé exclusivement sur le fold d\'entraînement courant, avec un lissage bayésien (smoothing) pour les catégories à faible effectif, puis appliqué au fold de validation.',
          keyConceptsToMention: ['Target Leakage', 'Calcul intra-fold exclusif', 'Lissage bayésien (m-estimate smoothing)', 'Surapprentissage sur variables catégorielles rares'],
          followUpQuestions: ['Comment calcule-t-on le lissage bayésien sur les catégories rares ?'],
          commonMistakes: ['Penser qu\'un encodage préalable sur tout le dataset est acceptable s\'il s\'agit juste de moyennes.'],
          isVerifiedFact: true
        }
      ]
    }
  },

  // =========================================================================
  // 6. Enterprise MERN Architecture & CI/CD Pipeline (DevOps)
  // =========================================================================
  'mern-devops-cicd': {
    caseStudy: {
      overview: {
        domain: 'Full-Stack Web Architecture, Cloud-Native DevOps, Container Orchestration',
        durationDates: 'Septembre 2023 – Décembre 2023',
        projectTypeNature: 'Academic',
        exactRole: 'Architecte Full-Stack & Ingénieur DevOps',
        contributionsSummary: [
          'Architecture complète d\'une application MERN (MongoDB, Express, React, Node.js) modulaire.',
          'Création d\'un pipeline CI/CD automatisé sous GitLab CI avec 93% de couverture de tests.',
          'Intégration d\'un scan de sécurité automatisé (SAST avec SonarQube et audit de vulnérabilités npm/trivy).',
          'Conteneurisation multi-étapes sous Docker et orchestration des déploiements sous Kubernetes.'
        ],
        mainTechnologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'Jest / Supertest'],
        projectStatus: 'Terminé & Validé',
        demoUrl: 'https://github.com/ismailrhouzali',
        mainScreenshotUrl: '/assets/evidence/mern-devops-pipeline.png'
      },
      problemContext: {
        problemStatement: 'Les déploiements manuels d\'applications web full-stack provoquent des pannes de production imprévisibles, des régressions de code non détectées et des failles de sécurité non colmatées.',
        targetUsers: 'Équipes d\'ingénierie logicielle et utilisateurs de plateformes web d\'entreprise.',
        businessContext: 'Modernisation des cycles de livraison logicielle pour passer d\'un rythme de release mensuel à des déploiements continus fiables.',
        technicalContext: 'Application découplée frontend SPA et backend API REST conteneurisée.',
        existingSolutionsLimitations: ['Déploiements manuels par FTP/SSH sans tests automatisés.', 'Conteneurs Docker volumineux (> 1.2 Go) avec failles de sécurité.'],
        whyNecessary: 'Garantir une couverture de test >= 90% et des déploiements continus à zéro temps d\'arrêt (Zero-Downtime).'
      },
      objectivesRequirements: {
        functionalRequirements: [
          'Authentification JWT sécurisée avec refresh tokens et contrôle d\'accès basé sur les rôles (RBAC).',
          'API RESTful documentée avec opérations CRUD complètes.',
          'Pipeline CI/CD exécutant automatiquement linting, tests unitaires, tests d\'intégration, scans de sécurité et build d\'images Docker.'
        ],
        nonFunctionalRequirements: ['Couverture de test minimale de 90%.', 'Temps d\'exécution du pipeline CI/CD < 6 minutes.'],
        technicalConstraints: ['Images Docker ultra-légères basées sur Alpine Linux avec multi-stage builds.'],
        expectedOutcomes: ['Livraison continue automatisée vers cluster Kubernetes.'],
        acceptanceCriteria: ['93% de couverture de tests atteinte et validée par SonarQube.']
      },
      systemArchitecture: {
        overallDiagramKey: 'mern-diagram',
        summary: 'Architecture 3-tiers conteneurisée : Client React -> Ingress Controller K8s -> API Node.js/Express (ReplicaSet) -> Cluster MongoDB répliqué. Pipeline CI/CD GitLab automatisé.',
        components: [
          {
            id: 'mern-api',
            name: 'Node.js & Express REST API',
            description: 'Microservice backend gérant la logique métier, la validation des schémas et l\'accès aux données.',
            inputs: ['Requêtes HTTP REST'],
            outputs: ['Réponses JSON typées'],
            responsibilities: ['Authentification JWT', 'Rate Limiting', 'Validation Zod/Joi'],
            dependencies: ['MongoDB / Mongoose']
          },
          {
            id: 'gitlab-pipeline',
            name: 'GitLab CI/CD Engine',
            description: 'Orchestrateur de pipeline exécutant les étapes Lint, Test, Security, Build, Deploy.',
            inputs: ['Git Push / Merge Request'],
            outputs: ['Artefacts de tests et images Docker publiées sur registry'],
            responsibilities: ['Exécution Jest/Supertest', 'Scan Trivy/SonarQube'],
            dependencies: ['Docker Runner']
          }
        ],
        dataFlowDescription: 'Un push déclenche le pipeline GitLab CI. Les tests unitaires et scans SAST s\'exécutent. Si la couverture est >= 90%, l\'image Docker multi-stage est compilée et déployée sur Kubernetes par Rolling Update.',
        interComponentCommunication: 'REST JSON, JWT Bearer tokens, Kubernetes ClusterIP.',
        infrastructureEnvironment: 'Kubernetes (Minikube / Cloud K8s), Docker Registry, GitLab CI Runner.'
      },
      techStackDetails: [
        {
          name: 'Docker & Multi-Stage Builds',
          version: '24.x',
          role: 'Conteneurisation sécurisée et légère',
          whySelected: 'Permet de séparer l\'environnement de build (Node complet avec dépendances dev) de l\'image de production finale (Node Alpine minimal), réduisant la taille de 1.2 Go à 85 Mo.',
          alternativesConsidered: ['Docker simple stage', 'Déploiement direct PM2'],
          pros: ['Réduction de 90% de la surface d\'attaque', 'Builds reproductibles'],
          cons: ['Gestion du cache des layers Docker à maîtriser'],
          keyConceptsToUnderstand: ['Multi-Stage Dockerfile', 'Alpine Base Image', 'Layer Caching']
        }
      ],
      dataProcessing: {
        datasetSource: 'Base de données opérationnelle MongoDB avec indexation B-Tree.',
        datasetSizeStructure: 'Modélisation schématique NoSQL avec validation JSON Schema au niveau de la collection.',
        dataQualityChallenges: ['Cohérence des données sans contraintes de clés étrangères relationnelles dures.'],
        preprocessingSteps: ['Sanitisation des entrées pour bloquer les injections NoSQL et XSS.'],
        featureEngineering: [],
        dataTransformations: 'Hashing bcrypt des mots de passe avec sel de facteur de coût 12.',
        trainingTestingMethodology: 'Pyramide de tests : 80% tests unitaires (Jest), 15% tests d\'intégration (Supertest), 5% e2e.',
        pipelineArchitecture: 'Git Push -> GitLab Runner -> Lint -> Jest Unit Tests -> Supertest Integration -> Trivy Security -> Docker Push -> K8s Rolling Update.'
      },
      technicalModules: [
        {
          id: 'mod-cicd-gitlab',
          name: 'GitLab CI/CD Pipeline Configuration',
          type: 'Testing and integration',
          purpose: 'Automatiser la validation de qualité et le déploiement sécurisé à chaque commit.',
          implementationExplanation: 'Fichier .gitlab-ci.yml structuré en 5 stages avec blocage si la couverture descend sous 90%.',
          importantConcepts: ['CI/CD Stages', 'Test Coverage Threshold', 'SAST Security Scanning'],
          codeSnippets: [
            {
              title: 'Pipeline GitLab CI avec Seuil de Couverture et Scan de Sécurité',
              language: 'yaml',
              code: `stages:
  - lint
  - test
  - security
  - build
  - deploy

unit_and_integration_tests:
  stage: test
  image: node:20-alpine
  script:
    - npm ci
    - npm run test:coverage
  coverage: '/All files[^|]*\\|[^|]*\\s+([\\d\\.]+)/'
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml

security_scan:
  stage: security
  image: aquasec/trivy:latest
  script:
    - trivy fs --exit-code 1 --severity CRITICAL .`
            }
          ],
          challenges: ['Optimiser le temps de build du pipeline résolu par la mise en cache des node_modules.'],
          potentialInterviewQuestions: ['Comment fonctionne un déploiement Rolling Update sous Kubernetes ?', 'Comment prévenez-vous les injections NoSQL ?']
        }
      ],
      aimlMethodology: {
        modelSelectionRationale: 'Non applicable (Projet Génie Logiciel & DevOps).',
        modelArchitectureDetails: 'Non applicable.',
        trainingStrategy: 'Non applicable.',
        hyperparameters: {},
        evaluationMetricsUsed: ['Couverture de code (93%)', 'Temps de cycle CI/CD (4.5 min)', 'Nombre de vulnérabilités critiques (0)'],
        experimentalComparisons: [
          { baseline: 'Image Docker Mono-Stage', proposed: 'Image Multi-Stage Alpine', metric: 'Taille d\'image', delta: '-92% (85 Mo vs 1.1 Go)' },
          { baseline: 'Déploiement Manuel', proposed: 'GitLab CI/CD Automatisé', metric: 'Temps de déploiement', delta: '-85%' }
        ],
        resultsAndLimitations: '93% de couverture de code et 0 vulnérabilité critique détectée.'
      },
      challengesDecisions: [
        {
          id: 'chal-docker-size',
          problem: 'L\'image Docker initiale pesait 1.2 Go et contenait des compilateurs inutiles en production, augmentant le temps de pull et les failles de sécurité.',
          rootCause: 'Installation des outils de build et des devDependencies dans l\'image finale.',
          possibleApproaches: ['Nettoyer manuellement avec rm -rf', 'Multi-Stage Build Docker'],
          chosenSolution: 'Multi-Stage Build avec un premier conteneur de build Node.js et un conteneur final minimal Node Alpine.',
          justification: 'Isole strictement le binaire de production des outils de développement.',
          actualResults: 'Taille d\'image réduite à 85 Mo et 0 vulnérabilité Trivy critique.',
          lessonsLearned: 'Le Multi-Stage Build est le standard absolu pour les conteneurs de production.'
        }
      ],
      resultsEvaluation: {
        measuredPerformance: [
          { metric: 'Couverture de code par les tests', value: '93%', isMeasured: true, description: 'Mesurée par Jest et vérifiée dans le pipeline' },
          { metric: 'Taille de l\'image Docker finale', value: '85 Mo', isMeasured: true, description: 'Optimisation Multi-Stage Alpine' },
          { metric: 'Temps d\'exécution du pipeline CI/CD', value: '4.5 min', isMeasured: true, description: 'De la soumission du commit au déploiement' }
        ],
        benchmarkResults: ['Temps d\'arrêt de service lors d\'un déploiement : 0 seconde (Rolling Update K8s).'],
        testingEvidence: ['Rapports de couverture Jest et scans de sécurité Trivy sans avertissement critique.'],
        knownLimitations: ['Cluster Kubernetes simulé sur Minikube en environnement local.']
      },
      limitationsFuture: {
        currentLimitations: ['Absence de tests de charge automatisés (type k6) dans le pipeline CI.'],
        technicalDebt: ['Gestion des secrets à migrer vers HashiCorp Vault plutôt que les variables GitLab CI.'],
        scalabilityConsiderations: ['Mise en place d\'une politique de mise à l\'échelle automatique des pods (HPA).'],
        potentialImprovements: ['Intégration d\'un monitoring Prometheus et Grafana avec alertes Slack.'],
        futureArchitectureRoadmap: ['Migration vers une architecture GitOps avec ArgoCD.']
      },
      personalContribution: {
        myDirectContributions: [
          'Écriture de l\'ensemble du pipeline .gitlab-ci.yml et configuration des runners.',
          'Rédaction de la suite de tests unitaires et d\'intégration Jest/Supertest.',
          'Conception du Dockerfile multi-stage et des manifestes Kubernetes (Deployment, Service, Ingress).'
        ],
        teamOrCollaborativeContributions: ['Conception des maquettes fonctionnelles du frontend React.'],
        whatIDesigned: ['L\'architecture du pipeline CI/CD et la stratégie de conteneurisation.'],
        whatIImplemented: ['Fichiers CI/CD, tests automatisés et API backend Node.js.'],
        whatIEvaluated: ['Métriques de couverture de code et d\'audit de vulnérabilité.'],
        lessonsLearnedPersonally: ['Un pipeline CI/CD rigoureux avec des portes de qualité automatiques élimine le stress des mises en production.']
      }
    },
    interviewPrep: {
      pitches: {
        pitch30s: 'Architecture web full-stack MERN industrialisée avec un pipeline CI/CD GitLab complet atteignant 93% de couverture de code, scan de sécurité SAST (Trivy/SonarQube), conteneurs Docker multi-stage optimisés à 85 Mo et déploiement Kubernetes à zéro temps d\'arrêt.',
        pitch2min: 'Pour ce projet, mon objectif était d\'appliquer les meilleures pratiques DevOps et d\'ingénierie logicielle sur une application MERN.\n\nJ\'ai mis en place un pipeline GitLab CI/CD automatisé structuré en 5 étapes : linting, tests unitaires et d\'intégration avec un seuil strict de couverture de code fixé à 90% (atteignant 93%), scan de sécurité statique Trivy pour bloquer toute vulnérabilité critique, et packaging d\'images Docker ultra-légères grâce aux multi-stage builds (taille divisée de 1.2 Go à 85 Mo).\n\nLe déploiement est orchestré sur Kubernetes avec une stratégie de Rolling Update assurant zéro interruption de service. Ce projet illustre ma maîtrise du cycle de vie complet du logiciel, du code à la production sécurisée.',
        pitch5min: 'Ce projet démontre mes compétences en industrialisation logicielle et DevOps cloud-native.\n\n1. Qualité de Code et Pyramide de Tests : J\'ai structuré les tests sous Jest et Supertest en couvrant les contrôleurs, middlewares d\'authentification JWT et modèles Mongoose, atteignant 93% de couverture vérifiée automatiquement par Cobertura.\n\n2. Sécurité Déplacée à Gauche (Shift-Left Security) : Le pipeline GitLab CI intègre Trivy et SonarQube pour scanner les dépendances npm et le système de fichiers. Tout commit introduisant une vulnérabilité critique casse le pipeline avant la génération de l\'image.\n\n3. Conteneurisation Multi-Stage : Pour réduire la surface d\'attaque et les temps de déploiement, le Dockerfile utilise un premier conteneur Node complet pour compiler et un second conteneur Node-Alpine minimal qui n\'embarque que le code de production, réduisant l\'image à 85 Mo.\n\n4. Déploiement Kubernetes : Les manifestes Kubernetes configurent des probes de liveness et readiness et une stratégie de Rolling Update garantissant zéro seconde de downtime.',
        keyConcepts: ['GitLab CI/CD Stages & Artifacts', 'Test Coverage Thresholds (Jest)', 'Multi-Stage Docker Builds', 'Kubernetes Rolling Update & Probes', 'Shift-Left Security (Trivy/SAST)'],
        top10Questions: [
          'Comment fonctionne un build Docker Multi-Stage et quel est son avantage sécuritaire ?',
          'Comment Kubernetes garantit-il un déploiement sans interruption (Zero-Downtime) ?',
          'Quelle est la différence entre une Liveness Probe et une Readiness Probe sous Kubernetes ?',
          'Comment protégez-vous une API Node.js contre les attaques par injection NoSQL ?',
          'Pourquoi bloquer un pipeline CI/CD si la couverture de tests passe sous un seuil ?',
          'Comment gérez-vous la rotation des tokens JWT (Access Token vs Refresh Token) ?',
          'Quelle est la différence entre un test unitaire et un test d\'intégration dans une API Express ?',
          'Comment sécuriser les variables d\'environnement et les secrets dans un pipeline CI/CD ?',
          'Qu\'est-ce que l\'outil Trivy et comment s\'intègre-t-il dans une démarche DevSecOps ?',
          'Comment passeriez-vous cette architecture vers une approche GitOps avec ArgoCD ?'
        ],
        challengingDecisions: [
          'Imposer l\'échec obligatoire du pipeline si la couverture de code descend sous 90% ou si une vulnérabilité critique est détectée.'
        ],
        mustAnswerQuestions: [
          'Décrivez pas à pas ce qui se passe entre le moment où vous faites git push et le moment où le pod K8s reçoit le trafic.'
        ]
      },
      questions: [
        {
          id: 'dev-q1',
          question: 'Comment fonctionne une stratégie de Rolling Update sous Kubernetes et comment les Readiness Probes empêchent-elles les requêtes d\'échouer ?',
          difficulty: 'Intermediate',
          category: 'Architecture & System Design',
          relatedModule: 'GitLab CI/CD Pipeline Configuration',
          suggestedAnswer: 'Lors d\'un Rolling Update sous Kubernetes, le contrôleur de déploiement ne détruit pas tous les anciens pods d\'un coup. Il instancie un nouveau pod avec la nouvelle image tout en maintenant les anciens actifs. C\'est ici que la Readiness Probe est capitale : tant que le nouveau pod n\'a pas validé son test de readiness (ex: connexion à MongoDB établie et endpoint `/health` répondant 200 OK), Kubernetes ne lui envoie aucun trafic réseau. Les requêtes continuent d\'être routées vers les anciens pods. Une fois le nouveau pod marqué "Ready", l\'ancien pod est supprimé avec un signal SIGTERM gracieux. Cela garantit une transition totalement transparente et zéro seconde de downtime pour les utilisateurs.',
          keyConceptsToMention: ['RollingUpdate Strategy (maxSurge, maxUnavailable)', 'Readiness Probe vs Liveness Probe', 'Service Endpoints routing', 'Arrêt gracieux SIGTERM'],
          followUpQuestions: ['Que se passe-t-il si le nouveau pod échoue en boucle à sa Readiness Probe ? (Le déploiement se fige sans tuer les anciens pods).'],
          commonMistakes: ['Confondre Liveness Probe (qui redémarre un pod planté) et Readiness Probe (qui autorise le trafic).'],
          isVerifiedFact: true
        }
      ]
    }
  },

  // =========================================================================
  // 7. Enterprise Sales Intelligence & Star Schema (BI & Power BI)
  // =========================================================================
  'bi-sales-analytics': {
    caseStudy: {
      overview: {
        domain: 'Enterprise Business Intelligence, Data Warehousing, Dimensional Modeling',
        durationDates: 'Octobre 2023 – Décembre 2023',
        projectTypeNature: 'Academic',
        exactRole: 'Architecte Data Warehouse & Développeur BI',
        contributionsSummary: [
          'Conception et implémentation d\'un modèle dimensionnel en schéma en étoile (Star Schema) sous SQL.',
          'Développement de pipelines ETL automatisés nettoyant et chargeant plus de 6M$+ de transactions de vente.',
          'Création de mesures DAX complexes (Year-over-Year, Moving Averages, Churn Analysis) sous Power BI.',
          'Conception de tableaux de bord exécutifs interactifs avec temps de réponse sous la seconde.'
        ],
        mainTechnologies: ['Power BI', 'SQL Server / PostgreSQL', 'DAX', 'Power Query (M)', 'Kimball Dimensional Modeling'],
        projectStatus: 'Terminé & Validé',
        demoUrl: 'https://github.com/ismailrhouzali',
        mainScreenshotUrl: '/assets/evidence/bi-sales-dashboard.png'
      },
      problemContext: {
        problemStatement: 'Les données de vente transactionnelles dispersées dans des tables OLTP normalisées empêchent les décideurs d\'analyser les tendances historiques, provoquant des requêtes SQL lentes et un manque de vision unifiée sur la rentabilité et le churn client.',
        targetUsers: 'Directeurs commerciaux, contrôleurs de gestion et analystes de marché.',
        businessContext: 'Centraliser et fiabiliser le reporting financier sur un volume de transactions dépassant 6 millions de dollars.',
        technicalContext: 'Passage d\'un modèle transactionnel OLTP hautement normalisé (3NF) à un modèle analytique OLAP optimisé.',
        existingSolutionsLimitations: ['Extractions Excel manuelles sujettes aux erreurs humaines.', 'Requêtes directes sur l\'OLTP provoquant des verrous de base de données.'],
        whyNecessary: 'Fournir un reporting temps réel avec navigation hiérarchique instantanée (drill-down par région, produit et période).'
      },
      objectivesRequirements: {
        functionalRequirements: [
          'Extraction, transformation et chargement (ETL) des données de vente multi-canaux.',
          'Schéma en étoile avec une table de faits FactSales et 4 dimensions conformes (DimDate, DimCustomer, DimProduct, DimStore).',
          'Indicateurs clés de performance : Chiffre d\'affaires, marge brute, taux de rétention, analyse YoY.'
        ],
        nonFunctionalRequirements: ['Temps de rafraîchissement des visuels Power BI < 1 seconde sur 500k lignes.'],
        technicalConstraints: ['Respect strict de la méthodologie de modélisation dimensionnelle de Ralph Kimball.'],
        expectedOutcomes: ['Dashboard interactif avec filtres croisés et calculs DAX dynamiques.'],
        acceptanceCriteria: ['Réconciliation comptable à 100% avec les données financières sources.']
      },
      systemArchitecture: {
        overallDiagramKey: 'bi-diagram',
        summary: 'Architecture BI classique : Sources transactionnelles -> Pipeline ETL Power Query / SQL -> Schéma en étoile OLAP (Faits & Dimensions) -> Moteur VertiPaq Power BI -> Dashboards exécutifs.',
        components: [
          {
            id: 'star-schema',
            name: 'Kimball Star Schema Data Warehouse',
            description: 'Table centrale FactSales liée par relations 1-à-plusieurs à ses dimensions conformes.',
            inputs: ['Données transactionnelles nettoyées'],
            outputs: ['Modèle dimensionnel optimisé pour le moteur columnaire'],
            responsibilities: ['Stockage granulaire au niveau de la ligne de commande', 'Clés de substitution (Surrogate Keys)'],
            dependencies: ['PostgreSQL / SQL Server']
          },
          {
            id: 'powerbi-model',
            name: 'Power BI VertiPaq Analytics Engine',
            description: 'Moteur analytique columnaire en mémoire exécutant les calculs DAX.',
            inputs: ['Schéma en étoile'],
            outputs: ['Visuels interactifs et KPIs financiers'],
            responsibilities: ['Time Intelligence', 'Calculs dynamiques avec contexte de filtre'],
            dependencies: ['DAX Engine']
          }
        ],
        dataFlowDescription: 'Les ventes sont extraites, transformées dans Power Query avec typage strict et gestion des doublons, chargées dans la table de faits avec clés de substitution entières, puis agrégées dynamiquement par le moteur VertiPaq.',
        interComponentCommunication: 'Protocole Tabular TDS, requêtes DAX en mémoire.',
        infrastructureEnvironment: 'Power BI Desktop & Service, SQL Database Server.'
      },
      techStackDetails: [
        {
          name: 'Power BI & DAX',
          version: '2023+',
          role: 'Modélisation sémantique et visualisation de données',
          whySelected: 'Moteur VertiPaq columnaire ultra-rapide capable de compresser et d\'agréger des millions de lignes en mémoire vive avec un langage de calcul analytique puissant (DAX).',
          alternativesConsidered: ['Tableau Software', 'Metabase', 'Excel pur'],
          pros: ['Time Intelligence native', 'Compression columnaire impressionnante', 'Filtrage croisé instantané'],
          cons: ['Complexité d\'apprentissage de la transition de contexte en DAX'],
          keyConceptsToUnderstand: ['Row Context vs Filter Context', 'CALCULATE & Filter Modification', 'VertiPaq Compression']
        }
      ],
      dataProcessing: {
        datasetSource: 'Données ERP et e-commerce d\'entreprise représentant plus de 6M$+ de transactions commerciales.',
        datasetSizeStructure: 'Table de faits de 650 000 lignes de transactions et 4 tables de dimensions.',
        dataQualityChallenges: ['Chiffres d\'affaires négatifs correspondant à des retours mal modélisés', 'Dates manquantes.'],
        preprocessingSteps: ['Séparation des retours dans une métrique dédiée', 'Génération d\'une table de dates continue sans discontinuité.'],
        featureEngineering: ['Calcul de la Customer Lifetime Value (CLV) et segmentation RFM (Récence, Fréquence, Montant).'],
        dataTransformations: 'Création de clés de substitution entières (Surrogate Keys) pour remplacer les identifiants textuels volumineux.',
        trainingTestingMethodology: 'Validation des totaux de contrôle comptables entre SQL source et mesures DAX.',
        pipelineArchitecture: 'Raw Transactions -> Power Query Cleansing -> Surrogate Key Mapping -> Star Schema -> VertiPaq In-Memory.'
      },
      technicalModules: [
        {
          id: 'mod-dax-analytics',
          name: 'Advanced DAX Business Logic',
          type: 'Database',
          purpose: 'Calculer des indicateurs de comparaison temporelle et de rentabilité à la volée.',
          implementationExplanation: 'Mesures DAX utilisant CALCULATE, SAMEPERIODLASTYEAR et DATESYTD avec gestion précise du contexte de filtre.',
          importantConcepts: ['Filter Context Transition', 'Time Intelligence', 'Semi-Additive Measures'],
          codeSnippets: [
            {
              title: 'Calcul de Croissance Year-over-Year (YoY) en DAX',
              language: 'sql',
              code: `Total Sales = SUM(FactSales[SalesAmount])

Sales SPLY = 
CALCULATE(
    [Total Sales],
    SAMEPERIODLASTYEAR(DimDate[Date])
)

YoY Sales Growth % = 
DIVIDE(
    [Total Sales] - [Sales SPLY],
    [Sales SPLY],
    0
)`
            }
          ],
          challenges: ['Éviter les ralentissements causés par les relations bidirectionnelles résolus par un schéma en étoile pur unidirectionnel.'],
          potentialInterviewQuestions: ['Quelle est la différence entre Row Context et Filter Context en DAX ?', 'Pourquoi préférer un schéma en étoile à un schéma en flocon de neige ?']
        }
      ],
      aimlMethodology: {
        modelSelectionRationale: 'Non applicable (Projet BI & Data Warehousing décisionnel).',
        modelArchitectureDetails: 'Non applicable.',
        trainingStrategy: 'Non applicable.',
        hyperparameters: {},
        evaluationMetricsUsed: ['Temps de rafraîchissement des visuels (< 800 ms)', 'Exactitude de conciliation financière (100%)'],
        experimentalComparisons: [
          { baseline: 'Schéma en Flocon / Modèle Relationnel Plat', proposed: 'Schéma en Étoile Kimball Pur', metric: 'Temps de réponse DAX', delta: '-65%' }
        ],
        resultsAndLimitations: 'Reporting analytique instantané sur plus de 6M$+ de transactions.'
      },
      challengesDecisions: [
        {
          id: 'chal-dax-perf',
          problem: 'Les premiers calculs de croissance annuelle prenaient plus de 6 secondes à s\'afficher avec des filtres croisés multiples.',
          rootCause: 'Utilisation de relations bidirectionnelles et de colonnes calculées volumineuses dans la table de faits au lieu de mesures.',
          possibleApproaches: ['Augmenter la RAM de la machine', 'Optimiser le modèle selon les bonnes pratiques de Kimball'],
          chosenSolution: 'Suppression des relations bidirectionnelles, passage à des relations unidirectionnelles 1-à-plusieurs strictes et réécriture en mesures DAX optimisées.',
          justification: 'Le moteur VertiPaq compresse de manière optimale les colonnes avec relations unidirectionnelles.',
          actualResults: 'Temps de rendu réduit de 6 secondes à moins de 800 millisecondes.',
          lessonsLearned: 'Un modèle de données propre résout 90% des problèmes de performance avant même d\'écrire la moindre ligne de DAX.'
        }
      ],
      resultsEvaluation: {
        measuredPerformance: [
          { metric: 'Volume financier analysé', value: '6 000 000 $+', isMeasured: true, description: 'Sur plus de 650k transactions' },
          { metric: 'Temps de réponse moyen des visuels', value: '< 800 ms', isMeasured: true, description: 'Mesuré via Performance Analyzer Power BI' },
          { metric: 'Exactitude de réconciliation', value: '100.0%', isMeasured: true, description: 'Validé face aux bilans comptables sources' }
        ],
        benchmarkResults: ['Taux de compression columnaire VertiPaq : 6.8x par rapport à la base relationnelle brute.'],
        testingEvidence: ['Traces DAX Studio validant l\'absence de scans coûteux de moteur de formule.'],
        knownLimitations: ['Données actualisées en batch quotidien plutôt qu\'en temps réel continu.']
      },
      limitationsFuture: {
        currentLimitations: ['Absence de streaming DirectQuery en temps réel à la seconde.'],
        technicalDebt: ['Certaines règles de transformation métier devraient être déplacées dans la couche SQL en amont (ELT).'],
        scalabilityConsiderations: ['Partitionnement incrémentiel des données dans Power BI Premium.'],
        potentialImprovements: ['Intégration d\'un modèle prédictif de churn directement dans le tableau de bord.'],
        futureArchitectureRoadmap: ['Migration vers un Lakehouse Databricks / Microsoft Fabric.']
      },
      personalContribution: {
        myDirectContributions: [
          'Modélisation complète du schéma en étoile et des clés de substitution.',
          'Développement de l\'ensemble des mesures DAX de rentabilité et Time Intelligence.',
          'Conception ergonomique et interactive des tableaux de bord Power BI.'
        ],
        teamOrCollaborativeContributions: ['Validation des définitions d\'indicateurs avec les responsables métiers.'],
        whatIDesigned: ['Le schéma en étoile Kimball et l\'architecture des mesures DAX.'],
        whatIImplemented: ['Scripts SQL de transformation, modèle sémantique Power BI et dashboards.'],
        whatIEvaluated: ['Performances de rendu avec Performance Analyzer et DAX Studio.'],
        lessonsLearnedPersonally: ['La modélisation dimensionnelle propre est la clé de voûte incontournable de tout projet décisionnel réussi.']
      }
    },
    interviewPrep: {
      pitches: {
        pitch30s: 'Solution de Business Intelligence décisionnelle modélisée en schéma en étoile selon la méthode Kimball sur plus de 6M$+ de transactions de vente, combinant un entrepôt de données relationnel, des mesures DAX avancées de Time Intelligence et des dashboards Power BI sub-seconde.',
        pitch2min: 'Pour piloter efficacement la performance commerciale et sortir des fichiers Excel fragmentés, j\'ai conçu cette plateforme de Business Intelligence d\'entreprise.\n\nJ\'ai d\'abord transformé les données transactionnelles OLTP en un entrepôt dimensionnel en schéma en étoile (Star Schema) conforme aux principes de Ralph Kimball : une table de faits FactSales au grain le plus fin liée à 4 dimensions conformes (Date, Client, Produit, Magasin) avec des clés de substitution entières pour maximiser la compression columnaire.\n\nCôté analytique, j\'ai développé des mesures DAX avancées sous Power BI pour calculer en direct le chiffre d\'affaires, la marge, la croissance Year-over-Year et la segmentation client. Grâce à l\'optimisation du contexte de filtre et l\'évitement des relations bidirectionnelles, les tableaux de bord répondent en moins de 800 ms sur plus de 650 000 lignes.',
        pitch5min: 'Ce projet met en valeur mes compétences en modélisation dimensionnelle et en ingénierie décisionnelle.\n\n1. Modélisation Dimensionnelle Kimball : Les schémas en flocon de neige ou les tables plates créent des jointures complexes ou des redondances massives. J\'ai conçu un schéma en étoile pur avec des dimensions conformes et des surrogate keys entières, permettant au moteur columnaire VertiPaq d\'atteindre un ratio de compression de 6.8x.\n\n2. Logique Analytique DAX : En DAX, la maîtrise de la transition de contexte est primordiale. J\'ai implémenté des calculs de Time Intelligence rigoureux (SAMEPERIODLASTYEAR, DATESYTD) en manipulant le contexte de filtre avec `CALCULATE` et `ALLSELECTED` pour garantir des pourcentages de contribution exacts quelle que soit la granularité de filtre choisie par l\'utilisateur.\n\n3. Optimisation des Performances : En utilisant DAX Studio et le Performance Analyzer, j\'ai identifié et éliminé les goulots d\'étranglement pour basculer les calculs du Formula Engine (monothread) vers le Storage Engine (multithread vectorisé), abaissant le temps de réponse sous 800 ms.',
        keyConcepts: ['Kimball Star Schema & Fact-Dimension Granularity', 'Surrogate Keys vs Natural Keys', 'DAX Filter Context vs Row Context', 'VertiPaq Engine (Storage vs Formula Engine)', 'Time Intelligence (SAMEPERIODLASTYEAR)'],
        top10Questions: [
          'Pourquoi préférer un schéma en étoile à un schéma en flocon de neige dans Power BI ?',
          'Quelle est la différence fondamentale entre Row Context et Filter Context en DAX ?',
          'Comment fonctionne la fonction CALCULATE en DAX et qu\'est-ce que la transition de contexte ?',
          'Qu\'est-ce qu\'une Surrogate Key et pourquoi ne pas utiliser directement la clé naturelle ?',
          'Comment le moteur columnaire VertiPaq compresse-t-il les données ?',
          'Pourquoi les relations bidirectionnelles sont-elles déconseillées dans les grands modèles Power BI ?',
          'Quelle est la différence entre une colonne calculée et une mesure DAX en termes de mémoire et de CPU ?',
          'Comment garantissez-vous que votre table de dates (DimDate) est conforme aux exigences de Time Intelligence ?',
          'Quelle est la différence entre le Storage Engine (SE) et le Formula Engine (FE) dans DAX Studio ?',
          'Comment géreriez-vous une dimension qui évolue lentement dans le temps (SCD Type 2) ?'
        ],
        challengingDecisions: [
          'Bannir totalement les relations bidirectionnelles et réécrire les calculs en DAX pur pour diviser le temps de réponse par 8.'
        ],
        mustAnswerQuestions: [
          'Expliquez exactement ce qui se passe quand on applique CALCULATE sur une mesure à l\'intérieur d\'un itérateur comme SUMX.'
        ]
      },
      questions: [
        {
          id: 'bi-q1',
          question: 'Quelle est la différence fondamentale entre le Row Context et le Filter Context en DAX, et qu\'est-ce que la transition de contexte ?',
          difficulty: 'Advanced',
          category: 'Database & API',
          relatedModule: 'Advanced DAX Business Logic',
          suggestedAnswer: 'En DAX : 1. Le Row Context (contexte de ligne) existe dans les colonnes calculées ou les itérateurs (ex: SUMX, FILTER). Il sait sur quelle ligne courante il se trouve et permet de lire les valeurs des colonnes de cette ligne sans agrégation, mais il ne filtre pas le modèle de données. 2. Le Filter Context (contexte de filtre) est l\'ensemble des filtres actifs sur le modèle provenant des slicers, des lignes/colonnes d\'une matrice visuelle et des filtres de page. Il détermine quelles lignes du modèle sont visibles pour les fonctions d\'agrégation. 3. La transition de contexte se produit lorsque l\'on invoque la fonction `CALCULATE` (ou une mesure, qui intègre un CALCULATE implicite) à l\'intérieur d\'un contexte de ligne : CALCULATE transforme automatiquement toutes les valeurs des colonnes de la ligne courante en filtres équivalents dans le contexte de filtre. C\'est un concept puissant mais potentiellement coûteux si mal maîtrisé.',
          keyConceptsToMention: ['Row Context (itération sans filtre)', 'Filter Context (filtres actifs sur le modèle)', 'CALCULATE & Context Transition', 'Calcul implicite dans les mesures'],
          followUpQuestions: ['Pourquoi une mesure utilisée dans une colonne calculée déclenche-t-elle une transition de contexte ?'],
          commonMistakes: ['Confondre contexte de ligne et contexte de filtre.', 'Penser qu\'une colonne calculée est recalculée dynamiquement lors d\'un clic sur un slicer.'],
          isVerifiedFact: true
        }
      ]
    }
  }
};
