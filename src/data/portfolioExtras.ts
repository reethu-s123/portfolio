import { projects } from './content'

// Public repositories discovered on reethu-s123's GitHub profile (excluding this portfolio).
// Descriptions stay high-level where repository details weren't available from the project metadata.
const repositoryProjects = [
  { title: 'Social Media Sentiment Analysis', description: 'Repository focused on analyzing sentiment in social media data.', tech: ['Python'], url: 'https://github.com/reethu-s123/Social-Media-Sentiment-Analysis' },
  { title: 'FleetOps', description: 'Fleet operations project; see the repository for implementation details.', tech: ['Python'], url: 'https://github.com/reethu-s123/fleetops' },
  { title: 'AqueHealth', description: 'Health-focused application built with a TypeScript-based stack.', tech: ['TypeScript'], url: 'https://github.com/reethu-s123/AqueHealth' },
  { title: 'Aether', description: 'TypeScript application; see the repository for features and implementation details.', tech: ['TypeScript'], url: 'https://github.com/reethu-s123/Aether' },
  { title: 'GraphRAG', description: 'A modular graph-based Retrieval-Augmented Generation (RAG) system.', tech: ['RAG'], url: 'https://github.com/reethu-s123/graphrag' },
  { title: 'Weed Detection', description: 'Computer-vision project for weed detection.', tech: ['HTML'], url: 'https://github.com/reethu-s123/weeddetection' },
  { title: 'Study Assistant', description: 'Study-assistance application; see the repository for capabilities and implementation.', tech: ['Python'], url: 'https://github.com/reethu-s123/study_assistant' },
  { title: 'QuizMatrix', description: 'Quiz and learning project; see the repository for details.', tech: ['HTML'], url: 'https://github.com/reethu-s123/QuizMatrix' },
  { title: 'RAG Chatbot', description: 'Chatbot project using a Retrieval-Augmented Generation approach.', tech: ['HTML'], url: 'https://github.com/reethu-s123/RAG-CHATBOT' },
  { title: 'Multi-Agent IT Service Desk', description: 'IT service desk project built around a multi-agent approach.', tech: ['Python'], url: 'https://github.com/reethu-s123/Multi-Agent-IT-Service-Desk' },
  { title: 'CommBank Server', description: 'Server-side project; see the repository for implementation details.', tech: ['Backend'], url: 'https://github.com/reethu-s123/CommBank-Server' },
  { title: 'Federated ML Healthcare', description: 'Healthcare machine-learning project exploring federated learning.', tech: ['Python', 'Machine Learning'], url: 'https://github.com/reethu-s123/federated-ml-healthcare' },
  { title: 'ResearchGraph AI', description: 'AI research project; see the repository for features and implementation.', tech: ['Python', 'AI'], url: 'https://github.com/reethu-s123/ResearchGraph-AI' },
  { title: 'Credit Card Fraud Detection ML System', description: 'Machine-learning system for credit-card fraud detection.', tech: ['Machine Learning'], url: 'https://github.com/reethu-s123/fraud-detection-ml' },
  { title: 'Voice Authentication System', description: 'Biometric authentication using voice characteristics (MFCC features) for speaker verification.', tech: ['Python', 'Librosa', 'Machine Learning'], url: 'https://github.com/reethu-s123/voice-authentication-system' },
]

export const allProjects = [...projects, ...repositoryProjects]

export const publications = [
  {
    title: 'Cognitive Growth or Cognitive Laziness? AI Tools in Student Education',
    venue: 'International Journal of Scientific Research in Engineering & Management (IJSREM)',
    date: '3/4/2026',
    description: 'Contributed to a peer-reviewed research paper examining the impact of AI-powered educational tools on students’ cognitive development. The work includes a literature review, survey analysis, and frameworks for responsible AI-assisted learning.',
    url: 'https://ijsrem.com/download/cognitive-growth-or-cognitive-laziness-ai-tools-in-student-education',
    linkLabel: 'Read paper',
  },
  {
    title: 'Explainable Fertilizer Recommendation: An XGBoost–SHAP Framework with Semantic Knowledge Retrieval for Precision Agriculture',
    venue: 'International Journal of Novel Research and Development (IJNRD)',
    date: '9/9/2026',
    description: 'An explainable fertilizer recommendation system combining XGBoost, SHAP, and Sentence-Transformer semantic knowledge retrieval. It classifies 11 fertilizer categories from soil and climate parameters and provides feature-level and human-readable explanations. Reported results: 98.39% test accuracy and 99.27% ± 0.27% five-fold cross-validation accuracy.',
    url: 'https://doi.org/10.56975/ijnrd.v11i9.328234',
    linkLabel: 'View DOI',
  },
  {
    title: 'Social Media Behaviour and Perceptions of AI-Assisted Mental Health Monitoring: A Survey-Based Machine Learning Study',
    venue: 'Resbee Publisher',
    date: '10/20/2026',
    description: 'Survey-based study of social media behaviour and attitudes toward AI-assisted mental health detection, based on 132 respondents. Five supervised classifiers were compared using encoded survey data and a 75/25 train-test split; Random Forest achieved the highest accuracy (50.0%).',
    url: 'https://doi.org/10.46253/j.mr.v9i4.a1',
    linkLabel: 'View DOI',
  },
]

export const internship = {
  title: 'SQAE Internship Completion Certificate – Digital Service Book Management System',
  organization: 'Government of India – Ministry of Defence (DGQA), in association with GM University',
  dates: '26 April 2026 – 20 June 2026',
  description: 'Completed the SQAE General Coordination, Planning, Communication & Management Internship Programme. Developed a Digital Service Book Management System with employee registration, service records, leave and promotion management, document archiving, employee search, PDF generation, and secure authentication.',
  tech: ['Python', 'Streamlit', 'MongoDB'],
}
