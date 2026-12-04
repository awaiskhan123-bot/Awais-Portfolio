/* =========================================================
   ALL PORTFOLIO CONTENT LIVES HERE.
   Edit this file to update text, links, projects and skills.
   ========================================================= */

export const PROFILE = {
  name: 'Muhammad Awais',
  title: 'Machine Learning Engineer | AI Developer | Agentic AI Enthusiast',
  email: 'awaisafridi810@gmail.com',
  phone: '+92-334-5054925',
  location: 'Multan, Pakistan',
  timezone: 'Asia/Karachi',
  languages: ['English', 'Urdu', 'Pashto', 'Turkish'],
  resume: '/resume.pdf',
};

export const SOCIALS = {
  github: 'https://github.com/awaiskhan123-bot',
  linkedin: 'https://www.linkedin.com/in/awais-arifdi-50b015398',
  facebook: 'https://www.facebook.com/share/1A6fo1ZdtT/',
};

export const GITHUB_USER = 'awaiskhan123-bot';

export const STATS = [
  { value: 13, label: 'Projects & Prototypes', suffix: '' },
  { value: 2, label: 'Years Experience', suffix: '+' },
  { value: 15, label: 'Tools & Technologies', suffix: '+' },
];

export const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'deep-learning', label: 'Deep Learning' },
  { id: 'computer-vision', label: 'Computer Vision' },
  { id: 'ai-app', label: 'AI Applications' },
  { id: 'full-stack', label: 'Full-Stack' },
];

export const PROJECTS = [
  {
    slug: 'safepath-ai',
    title: 'SafePath AI: Multimodal Assistive Navigation System',
    categories: ['computer-vision', 'deep-learning', 'ai-app', 'full-stack'],
    label: 'Final Year Project · In Progress',
    image: '/pro_imgs/safepathai.jpg',
    github: 'https://github.com/awaiskhan123-bot/SafePath-AI-FYP-',
    demo: null,
    tags: ['Flutter', 'Python', 'FastAPI', 'YOLO11', 'Computer Vision', 'GPS'],
    summary: 'A smartphone-based assistive navigation project designed to help visually impaired users understand nearby surroundings and navigate more independently through AI-based object detection and location-aware assistance.',
    problem: 'People with visual impairments can face difficulty identifying obstacles and understanding their surroundings, particularly in unfamiliar or crowded environments. A conventional white cane provides important physical feedback but does not describe objects or provide route context.',
    solution: 'The project combines a Flutter mobile application with a Python FastAPI detection backend. The current detection workflow uses a YOLO11 model to process camera images and return detected objects. GPS-based navigation and additional multimodal assistance are part of the broader system design.',
    features: [
      'Flutter mobile application with camera-based object detection',
      'FastAPI backend serving YOLO11 detection results',
      'Detection response includes object labels and image information',
      'GPS and route-guidance capabilities planned for navigation'
    ],
    metrics: 'YOLO11 detection API operational | Live detection and navigation integration in progress',
    architecture: 'Flutter Mobile App → FastAPI Detection API → YOLO11 Model; GPS and routing components are being integrated',
  },

  {
    slug: 'autoguard-ai',
    title: 'AutoGuard AI: Predictive Failure Detection',
    categories: ['ml', 'ai-app', 'full-stack'],
    label: 'Predictive Maintenance',
    image: '/pro_imgs/auto.jpg',
    github: 'https://github.com/awaiskhan123-bot/AutoGuard-AI',
    demo: null,
    tags: ['Python', 'Scikit-learn', 'Random Forest', 'Machine Learning'],
    summary: 'A machine learning project that predicts equipment or vehicle failure risk from operational data, supporting earlier maintenance decisions and reducing the impact of unexpected breakdowns.',
    problem: 'Unexpected failures in machinery and vehicle fleets can lead to unplanned downtime, repair costs and operational safety concerns. Predictive models can help identify patterns associated with higher failure risk.',
    solution: 'Developed a Random Forest-based classification workflow for failure prediction and evaluated its performance using classification metrics. The project includes a web-based interface.',
    features: [
      'Random Forest classification for failure prediction',
      'Machine learning workflow for operational data',
      'Risk prediction presented through an application interface',
      'Model evaluation using classification metrics'
    ],
    metrics: 'Random Forest: 98% accuracy | ROC-AUC: 0.9692 | PR-AUC: 0.7732',
    architecture: 'Operational Data → Data Preprocessing → Random Forest Classifier → Prediction Interface',
  },

  {
    slug: 'house-price',
    title: 'AI House Price Predictor',
    categories: ['ml', 'ai-app', 'full-stack'],
    label: 'Regression System',
    image: '/pro_imgs/house.jpg',
    github: 'https://github.com/awaiskhan123-bot/AI-House-Price-Predictor',
    demo: null,
    tags: ['Python', 'Scikit-learn', 'Ridge Regression', 'Pandas'],
    summary: 'A regression-based machine learning application that estimates house prices from property-related features using a trained Ridge Regression model.',
    problem: 'Estimating property prices consistently can be difficult because prices depend on several property characteristics. A regression model can learn relationships between available housing features and observed prices.',
    solution: 'Prepared housing data and developed a Ridge Regression model. The recorded evaluation includes R², RMSE and MAE on the test data.',
    features: [
      'Housing data preprocessing and feature preparation',
      'Ridge Regression model for price estimation',
      'Evaluation using R², RMSE and MAE',
      'Prediction workflow for property feature inputs'
    ],
    metrics: 'R²: 0.6257 | RMSE: $70,038 | MAE: $50,708',
    architecture: 'Housing Dataset → Preprocessing → Ridge Regression → Price Prediction',
  },

  {
    slug: 'heart-disease',
    title: 'CardioAI: Heart Disease Prediction',
    categories: ['ml', 'ai-app', 'full-stack'],
    label: 'Healthcare Machine Learning',
    image: '/pro_imgs/heartt.jpg',
    github: 'https://github.com/awaiskhan123-bot/AI-based-Heart_Disease_Predictor',
    demo: null,
    tags: ['Python', 'Scikit-learn', 'Logistic Regression', 'SMOTE', 'FastAPI'],
    summary: 'A machine learning classification project that estimates heart disease risk from structured health-related features. It is an educational decision-support prototype and is not a substitute for professional medical diagnosis.',
    problem: 'Assessing heart disease risk involves considering multiple health indicators. This project explores how supervised machine learning can use structured clinical features to support risk classification.',
    solution: 'Prepared a dataset containing 302 records and 14 features, addressed class imbalance using SMOTE, and evaluated a Logistic Regression model using cross-validation and a held-out test set.',
    features: [
      'Data preprocessing and class-imbalance handling with SMOTE',
      'Logistic Regression classification',
      'Cross-validation and held-out test evaluation',
      'API-based prediction workflow'
    ],
    metrics: '302 records × 14 features | SMOTE: 131 / 131 | ROC-AUC: 0.9171 CV, 0.8799 test | Accuracy: 0.8197 | Recall: 0.8182',
    architecture: 'Clinical Dataset → Preprocessing and SMOTE → Logistic Regression → Prediction API',
  },

  {
    slug: 'facial-attendance',
    title: 'Facial Attendance Recognition System',
    categories: ['computer-vision', 'deep-learning', 'ai-app'],
    label: 'Computer Vision',
    image: '/pro_imgs/facial.jpg',
    github: 'https://github.com/awaiskhan123-bot/Facial-Attendance-Recognition-System',
    demo: null,
    tags: ['Python', 'OpenCV', 'Face Recognition', 'Computer Vision'],
    summary: 'A computer vision application designed to identify registered faces and support automated attendance recording.',
    problem: 'Manual attendance taking can consume class time and may be vulnerable to proxy attendance. Face recognition offers a way to associate a camera observation with a registered identity.',
    solution: 'Implemented a face-recognition workflow using Python and computer vision techniques to detect and compare faces against registered users.',
    features: [
      'Camera-based face detection and recognition',
      'Comparison against registered face data',
      'Attendance-recording workflow',
      'Computer vision processing with OpenCV'
    ],
    metrics: 'Face recognition attendance workflow implemented; no verified numerical accuracy recorded',
    architecture: 'Camera Input → Face Detection and Recognition → Identity Matching → Attendance Record',
  },

  {
    slug: 'many-digit-predictor',
    title: 'AI-Based Digits Predictor',
    categories: ['deep-learning', 'computer-vision'],
    label: 'Deep Learning',
    image: '/pro_imgs/digits.jpg',
    github: 'https://github.com/awaiskhan123-bot/AI-Based-Digits-Predictor',
    demo: null,
    tags: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNN'],
    summary: 'A computer vision project that processes images containing handwritten multi-digit numbers and uses digit classification to produce a predicted sequence.',
    problem: 'A single-digit classifier is not sufficient when an image contains a complete multi-digit number. The image must first be processed so individual digits can be recognized in sequence.',
    solution: 'Used image-processing and digit-classification steps to separate handwritten digits and classify them using a CNN-based model.',
    features: [
      'Image preprocessing with OpenCV',
      'Digit-region segmentation',
      'CNN-based handwritten digit classification',
      'Combining individual predictions into a digit sequence'
    ],
    metrics: 'Multi-digit recognition prototype; no verified sequence-level accuracy recorded',
    architecture: 'Input Image → OpenCV Preprocessing and Segmentation → CNN Digit Classification → Predicted Sequence',
  },

  {
    slug: 'movie-recommender',
    title: 'CineMatch: Movie Recommendation System',
    categories: ['ml', 'ai-app'],
    label: 'Recommender Systems',
    image: '/pro_imgs/mov.jpg',
    github: 'https://github.com/awaiskhan123-bot/Movies-Recommender-System',
    demo: null,
    tags: ['Python', 'Pandas', 'Scikit-learn', 'TF-IDF', 'Cosine Similarity'],
    summary: 'A content-based movie recommendation system that represents movie information as numerical text features and recommends similar titles using cosine similarity.',
    problem: 'With a large catalogue of movies, users may find it difficult to discover titles related to their interests. Similarity-based recommendations can help users explore relevant movies.',
    solution: 'Combined movie metadata into text features, transformed the features using TF-IDF and calculated cosine similarity to identify related movies.',
    features: [
      'Movie metadata processing and feature preparation',
      'TF-IDF text vectorization',
      'Cosine similarity-based recommendations',
      'Movie search and similar-title suggestions'
    ],
    metrics: 'Dataset: 9,742 movies | 610 users | 100,836 ratings | TF-IDF feature matrix: 9,742 × 1,677',
    architecture: 'Movie Metadata → Text Feature Preparation → TF-IDF Vectorization → Cosine Similarity → Recommendations',
  },

  {
    slug: 'theatre-moderator',
    title: 'AI Theatre Content Moderator',
    categories: ['ml', 'ai-app', 'full-stack'],
    label: 'NLP · Content Moderation',
    image: '/pro_imgs/content_moderatorr.jpg',
    github: 'https://github.com/awaiskhan123-bot/AI-theatre-content-moderator',
    demo: null,
    tags: ['Python', 'LangChain', 'Ollama', 'Qwen2.5', 'FastAPI', 'React'],
    summary: 'A theatre customer-message analysis application that classifies incoming messages, analyzes sentiment, screens content and assigns priority for human review.',
    problem: 'Theatre teams receive different types of customer messages, including ticketing questions, feedback, event enquiries, complaints and promotions. Manually sorting every message can slow down responses.',
    solution: 'Built a LangChain-based pipeline using the local Qwen2.5:3b model through Ollama. The workflow classifies message type, sentiment and moderation status, and provides priority and confidence information.',
    features: [
      'Six message categories including Ticketing and Complaint',
      'Positive, negative, neutral and mixed sentiment labels',
      'Safe, inappropriate, threatening and spam moderation labels',
      'Priority, confidence and human-review indicators'
    ],
    metrics: 'FastAPI health endpoint verified | Local model: Qwen2.5:3b via Ollama',
    architecture: 'React/Vite Interface → FastAPI Backend → LangChain → Ollama Qwen2.5:3b',
  },

  {
    slug: 'bzu-assistant',
    title: 'BZU AI University Assistant',
    categories: ['ai-app', 'full-stack'],
    label: 'Conversational AI',
    image: '/pro_imgs/bzuai.jpg',
    github: 'https://github.com/awaiskhan123-bot/BZU',
    demo: 'https://bzu-agent.netlify.app',
    tags: ['React', 'Vite', 'Gemini API', 'Netlify Functions', 'JavaScript'],
    summary: 'A university-focused conversational web assistant intended to help students find information and get answers to common university-related questions.',
    problem: 'University information such as admissions, departments, fees, schedules and policies can be spread across different web pages and notices, making it difficult for students to locate relevant information.',
    solution: 'Developed a web-based university assistant using a React/Vite frontend and a Gemini API integration configured through environment variables and Netlify Functions.',
    features: [
      'Conversational university information interface',
      'React and Vite frontend',
      'Gemini API configuration through environment variables',
      'Netlify Functions deployment integration'
    ],
    metrics: 'Web application project | Deployment and backend integration require ongoing verification',
    architecture: 'React/Vite Frontend → Netlify Functions → Gemini API',
  },

  {
    slug: 'restaurant-website-auditor',
    title: 'AI-Assisted Restaurant Website Auditor',
    categories: ['ai-app', 'full-stack'],
    label: 'AI Web Quality Audit · Internship',
    image: '/pro_imgs/food.jpg',
    github: 'https://github.com/awaiskhan123-bot/Restaurant-Website-Auditor',
    demo: null,
    tags: ['AI', 'Website Auditing', 'Web Quality', 'LangChain'],
    summary: 'An internship project focused on assessing food and beverage business websites and presenting website-quality findings in a useful audit format.',
    problem: 'Food and beverage businesses may need help identifying website-quality issues that affect usability and the customer experience.',
    solution: 'Designed an AI-assisted website quality auditing workflow for reviewing website characteristics and organizing findings into an understandable report. Specific measured audit results are not recorded here.',
    features: [
      'Website quality review workflow',
      'Food and beverage website focus',
      'Structured findings and recommendations',
      'AI-assisted audit concept'
    ],
    metrics: 'Internship project scope documented; no verified benchmark figures recorded',
    architecture: 'Website Under Review → Website Quality Checks → AI-Assisted Findings → Audit Report',
  },

  {
    slug: 'realestate-meeting-intelligence',
    title: 'AI Meeting Notes & Intelligence Assistant',
    categories: ['ai-app', 'full-stack'],
    label: 'Agentic AI · Internship',
    image: '/pro_imgs/meeting.jpg',
    github: null,
    demo: null,
    tags: ['Python', 'LangChain', 'LLMs', 'Text Processing'],
    summary: 'An AI meeting-assistance project for a real estate agency, focused on turning meeting transcripts into structured notes and follow-up information.',
    problem: 'Important decisions, responsibilities and follow-up tasks can be difficult to track when meeting discussions are stored only as lengthy transcripts or informal notes.',
    solution: 'Planned and developed a LangChain-oriented workflow to summarize meeting discussions and extract useful structured information such as decisions and action items.',
    features: [
      'Meeting transcript summarization',
      'Decision and key-point extraction',
      'Action-item identification',
      'Structured meeting-note output'
    ],
    metrics: 'Internship project; no verified quantitative evaluation recorded',
    architecture: 'Meeting Transcript → LangChain Processing → Summary and Action Items',
  },
];