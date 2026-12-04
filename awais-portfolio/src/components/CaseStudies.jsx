import React, { useState, useMemo } from 'react';
import {
  Database,
  Cpu,
  Activity,
  CheckCircle2,
  Wrench,
  Lightbulb,
  TrendingUp,
  Search,
  X
} from 'lucide-react';


// ---------- DATA ----------
const CASE_STUDIES = [
  {
    id: 'safepath-ai',
    badge: 'Multimodal AI',
    title: 'SafePath AI: Multimodal Assistive Navigation System',
    tagline: 'Real-time obstacle awareness and voice guidance for visually impaired users.',
    problem:
      'Visually impaired people face daily risks from obstacles, uneven paths and unfamiliar environments. Traditional aids like canes detect only nearby objects and give no context about what is ahead.',
    dataset:
      'Camera frames and annotated obstacle/scene images were cleaned, resized and normalized. Labels were verified, and augmentation (flip, brightness, blur) was applied to handle varied lighting and outdoor conditions.',
    approach:
      'The system captures live video, detects obstacles and hazards, estimates their position relative to the user, and converts the result into short spoken instructions. Vision and language/voice components are combined into one pipeline.',
    modelArchitecture:
      'A real-time object detection backbone (YOLO-style) identifies obstacles, followed by a scene-understanding layer that prioritizes the closest and most dangerous objects. A text-to-speech module delivers guidance.',
    implementation:
      'Python, OpenCV, PyTorch, a detection model, text-to-speech engine, and a lightweight interface for live camera input.',
    results:
      'The prototype detects common obstacles in real time and produces clear voice guidance. Add your measured detection accuracy and FPS here.',
    evaluation:
      'Tested on held-out images and live walking scenarios, checking detection quality, response delay and clarity of the spoken instructions.',
    futureImprovements:
      'Add depth estimation, GPS-based route planning, on-device optimization for mobile, multilingual voice output and haptic feedback.'
  },
  {
    id: 'autoguard-ai',
    badge: 'Flagship ML Project',
    title: 'AutoGuard AI: Predictive Machinery & Fleet Failure Prevention',
    tagline: 'Predicting machine and vehicle failures before they cause downtime.',
    problem:
      'Unexpected breakdowns in machinery and vehicle fleets cause costly downtime and safety risks. Scheduled maintenance is often too early (waste) or too late (failure).',
    dataset:
      'Sensor and operational data (temperature, vibration, pressure, usage hours). Processing included missing-value handling, outlier treatment, scaling, and handling of class imbalance since failures are rare events.',
    approach:
      'Failure prediction is framed as a classification problem. Engineered features capture wear trends over time, and the model outputs a failure risk so maintenance can be scheduled proactively.',
    modelArchitecture:
      'Ensemble tree-based models (Random Forest / Gradient Boosting) with tuned hyperparameters, plus imbalance handling such as class weights or resampling.',
    implementation:
      'Python, Pandas, NumPy, Scikit-learn, XGBoost, Matplotlib, and a web dashboard for risk visualization.',
    results:
      'The model flags high-risk machines ahead of failure. Add your recall, precision and F1 here.',
    evaluation:
      'Stratified train/test split with cross-validation, focusing on recall for the failure class, confusion matrix and precision-recall analysis.',
    futureImprovements:
      'Real-time sensor streaming, remaining-useful-life regression, anomaly detection and alerting integration.'
  },
  {
    id: 'theatre-moderator',
    badge: 'Content Safety',
    title: 'AI Theatre Content Moderator',
    tagline: 'Automated screening of media content for age-appropriate viewing.',
    problem:
      'Reviewing movie and theatre content manually is slow, subjective and inconsistent. Venues need a fast way to flag sensitive scenes and assign suitable audience ratings.',
    dataset:
      'Frames, text and metadata labeled by sensitivity category (violence, language, adult content). Data was balanced across classes, cleaned and preprocessed for the model.',
    approach:
      'Content is analyzed by category, each category receives a confidence score, and scores are combined into a moderation decision with a recommended audience rating.',
    modelArchitecture:
      'A multi-label classifier over visual and text features, with threshold tuning per category and a rules layer that converts scores into rating decisions.',
    implementation:
      'Python, PyTorch / Transformers, OpenCV, and a simple web interface for uploading and reviewing results.',
    results:
      'The system flags sensitive content automatically and gives a transparent per-category breakdown. Add your accuracy figures here.',
    evaluation:
      'Per-category precision/recall on a held-out set, with manual review of borderline cases to tune thresholds.',
    futureImprovements:
      'Video-level temporal analysis, audio moderation, human-in-the-loop review and multilingual support.'
  },
  {
    id: 'fooddelivery-lora',
    badge: 'LLM Fine-Tuning',
    title: 'FoodDelivery AI: LoRA Classifier',
    tagline: 'Efficiently fine-tuned language model for food-delivery text classification.',
    problem:
      'Food-delivery platforms receive large volumes of reviews, complaints and requests that need sorting by intent or sentiment. Full fine-tuning of large models is expensive.',
    dataset:
      'Customer reviews and support messages labeled by category. Text was cleaned, tokenized and split into train, validation and test sets.',
    approach:
      'A pretrained transformer is adapted with LoRA, which trains only small low-rank adapter matrices. This keeps memory and compute low while keeping strong accuracy.',
    modelArchitecture:
      'Pretrained transformer encoder with LoRA adapters on attention layers and a classification head.',
    implementation:
      'Python, Hugging Face Transformers, PEFT (LoRA), PyTorch, and GPU training in a notebook environment.',
    results:
      'Only a small fraction of parameters were trained while achieving solid classification quality. Add your accuracy and F1 here.',
    evaluation:
      'Validation during training, then test-set accuracy, macro F1 and confusion matrix.',
    futureImprovements:
      'Larger base models, QLoRA, more categories, and deployment as an API.'
  },
  {
    id: 'bzu-assistant',
    badge: 'Conversational AI',
    title: 'BZU AI University Assistant',
    tagline: 'A chatbot that answers student questions about university information.',
    problem:
      'Students often struggle to find admissions, departments, fee, schedule and policy information scattered across different pages and notices.',
    dataset:
      'University documents, FAQs and website content were collected, cleaned, split into chunks and organized for retrieval.',
    approach:
      'A retrieval-augmented pipeline finds the most relevant university content for each question, then a language model generates a grounded answer from it.',
    modelArchitecture:
      'Embedding model + vector store for retrieval, followed by an LLM that answers using only the retrieved context to reduce hallucination.',
    implementation:
      'Python, LangChain or custom RAG pipeline, vector database, an LLM API, and a chat web interface.',
    results:
      'Students get quick, relevant answers grounded in official university information. Add any user-testing feedback here.',
    evaluation:
      'Tested with real student-style questions, checking answer relevance, correctness and handling of out-of-scope queries.',
    futureImprovements:
      'Urdu language support, voice input, automatic data refresh and personalized student services.'
  },
  {
    id: 'house-price-predictor',
    badge: 'Applied Regression',
    title: 'AI House Price Predictor',
    tagline: 'Estimating property prices from location, size and features.',
    problem:
      'Buyers and sellers need fair price estimates, but manual valuation is slow and inconsistent.',
    dataset:
      'Housing data with features such as area, bedrooms, bathrooms, location and age. Processing included missing-value imputation, outlier removal, encoding of categorical features and scaling.',
    approach:
      'Price estimation is treated as a regression task. Several models were compared and the best one was tuned and deployed in a simple prediction interface.',
    modelArchitecture:
      'Linear Regression baseline compared with Random Forest and Gradient Boosting regressors with hyperparameter tuning.',
    implementation:
      'Python, Pandas, Scikit-learn, Matplotlib, and a Flask/Streamlit front end.',
    results:
      'The model gives reasonable price estimates from user inputs. Add your R², MAE and RMSE here.',
    evaluation:
      'Train/test split with cross-validation, comparing R², MAE and RMSE across models.',
    futureImprovements:
      'More location features, live market data, explainability with SHAP and price-trend forecasting.'
  },
  {
    id: 'facial-attendance',
    badge: 'Computer Vision & Cloud',
    title: 'Facial Attendance Recognition System',
    tagline: 'Contactless attendance marking using face recognition.',
    problem:
      'Manual attendance is slow, easy to fake and wastes class time. A contactless automated method improves accuracy and saves time.',
    dataset:
      'Face images of enrolled users captured under varied angles and lighting, then cropped, aligned and converted into face embeddings.',
    approach:
      'Faces are detected from a camera feed, converted to embeddings, matched against stored identities, and attendance is logged with a timestamp.',
    modelArchitecture:
      'Face detector followed by a deep face-embedding network, with similarity matching against a registered database.',
    implementation:
      'Python, OpenCV, face-recognition / deep learning library, a cloud database for records, and a web dashboard.',
    results:
      'Attendance is recorded automatically and stored for reporting. Add your recognition accuracy here.',
    evaluation:
      'Tested with different lighting, distances and angles, checking false accepts and false rejects.',
    futureImprovements:
      'Liveness detection to block photo spoofing, mask handling, mobile app and analytics reports.'
  },
  {
    id: 'cardioai',
    badge: 'Healthcare ML',
    title: 'CardioAI: Heart Disease Prediction',
    tagline: 'Early heart disease risk prediction from patient health data.',
    problem:
      'Early detection of heart disease can save lives, but risk assessment from many clinical factors is difficult to do consistently.',
    dataset:
      'Clinical dataset with age, blood pressure, cholesterol, ECG and related features. Processing included cleaning, encoding, scaling and feature analysis.',
    approach:
      'Binary classification predicts the presence of heart disease risk. Multiple algorithms were compared with emphasis on catching positive cases.',
    modelArchitecture:
      'Logistic Regression, Random Forest and Gradient Boosting compared, with the best model tuned via cross-validation.',
    implementation:
      'Python, Pandas, Scikit-learn, Matplotlib/Seaborn, and a web form for entering patient data.',
    results:
      'The model outputs a risk prediction from patient inputs. Add your accuracy, recall and ROC-AUC here. This is a decision-support demo, not a medical diagnosis.',
    evaluation:
      'Stratified cross-validation, with recall, precision, ROC-AUC and confusion matrix reviewed.',
    futureImprovements:
      'Larger and more diverse data, model explainability, calibrated probabilities and clinician validation.'
  },
  {
    id: 'cinematch',
    badge: 'Recommender Systems',
    title: 'CineMatch: Movie Recommendation System',
    tagline: 'Personalized movie suggestions based on content and user taste.',
    problem:
      'With thousands of movies available, users struggle to find titles they will enjoy.',
    dataset:
      'Movie metadata (genres, cast, keywords, descriptions) and optionally user ratings, cleaned and combined into feature text.',
    approach:
      'Content-based filtering represents each movie as a vector and recommends the most similar titles, optionally blended with collaborative signals.',
    modelArchitecture:
      'TF-IDF / embedding vectors with cosine similarity for content-based recommendations.',
    implementation:
      'Python, Pandas, Scikit-learn, and a Streamlit/Flask interface with movie search.',
    results:
      'Users get relevant similar-movie recommendations instantly. Add any feedback or metrics here.',
    evaluation:
      'Manual relevance checks on sample movies and, if ratings are used, precision@k or RMSE.',
    futureImprovements:
      'Hybrid collaborative filtering, user profiles, poster/trailer integration and cold-start handling.'
  },
  {
    id: 'deepvision-mnist',
    badge: 'Deep Learning API',
    title: 'DeepVision: MNIST Digit Recognition API',
    tagline: 'A deployed API that recognizes handwritten digits.',
    problem:
      'Handwritten digit recognition is a classic task, and turning a trained model into a usable API demonstrates the full path from training to deployment.',
    dataset:
      'MNIST handwritten digits (28x28 grayscale), normalized and reshaped, with augmentation to improve robustness.',
    approach:
      'A CNN is trained for classification, saved, and served through an API that accepts an image and returns the predicted digit with confidence.',
    modelArchitecture:
      'Convolutional Neural Network with Conv + Pooling layers, dropout and dense softmax output.',
    implementation:
      'Python, TensorFlow/Keras or PyTorch, FastAPI/Flask for the API, and optional Docker deployment.',
    results:
      'The API returns fast digit predictions with confidence scores. Add your test accuracy here.',
    evaluation:
      'Held-out MNIST test set accuracy, confusion matrix, and testing with real hand-drawn images.',
    futureImprovements:
      'Better handling of real-world handwriting, batch prediction, model versioning and a drawing-canvas front end.'
  },
  {
    id: 'many-digit-predictor',
    badge: 'Deep Learning',
    title: 'AI-Based Digits Predictor',
    tagline: 'Recognizing multiple handwritten digits in a single image.',
    problem:
      'Single-digit models fail on real numbers written with several digits, such as phone numbers or amounts.',
    dataset:
      'Digit images were segmented and combined into multi-digit samples, then normalized and augmented.',
    approach:
      'The image is split into individual digits using segmentation, each digit is classified, and the results are joined into the final number.',
    modelArchitecture:
      'Image segmentation (contours) followed by a CNN classifier applied to each digit.',
    implementation:
      'Python, OpenCV, TensorFlow/Keras, NumPy, and a simple upload interface.',
    results:
      'The system reads multi-digit numbers from images. Add your sequence-level accuracy here.',
    evaluation:
      'Measured both per-digit accuracy and full-number accuracy on test images.',
    futureImprovements:
      'End-to-end sequence models (CRNN/CTC), better handling of touching digits and noisy backgrounds.'
  },
  {
    id: 'restaurant-auditor',
    badge: 'AI Web Audit',
    title: 'Restaurant Website Auditor',
    tagline: 'Automatically analyzing restaurant websites and suggesting improvements.',
    problem:
      'Many restaurant websites lose customers because of poor speed, weak SEO, missing menus or bad mobile design, and owners rarely know what to fix.',
    dataset:
      'Website content and technical signals (page speed, meta tags, mobile friendliness, menu/contact/booking presence) collected for analysis.',
    approach:
      'The tool scans a website, scores it across categories, and uses an AI model to turn findings into clear, prioritized recommendations.',
    modelArchitecture:
      'Rule-based technical checks combined with an LLM that summarizes issues and generates actionable suggestions.',
    implementation:
      'Python/Node.js, web scraping and performance APIs, an LLM API, and a web dashboard for reports.',
    results:
      'Owners get a readable audit report with scores and fixes. Add example sites or feedback here.',
    evaluation:
      'Tested on multiple real restaurant websites, checking that detected issues were accurate and the advice was useful.',
    futureImprovements:
      'Competitor comparison, automated fix generation, scheduled re-audits and PDF report export.'
  }
];

// ---------- SEARCH STYLES ----------
const SEARCH_CSS = `
.case-search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 560px;
  margin: 0 0 24px;
  padding: 0 16px;
  height: 52px;
  border-radius: 14px;
  background: rgba(15, 18, 45, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.case-search:focus-within {
  border-color: rgba(139, 92, 246, 0.8);
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2);
}

.case-search-icon {
  flex-shrink: 0;
  color: #8b8fb3;
}

.case-search-input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  font-size: 0.95rem;
  font-family: inherit;
}

.case-search-input::placeholder {
  color: #8b8fb3;
}

.case-search-clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  cursor: pointer;
}

.case-search-clear:hover {
  background: rgba(255, 255, 255, 0.18);
}

.case-search-count {
  font-size: 0.8rem;
  color: #8b8fb3;
  white-space: nowrap;
}

.case-no-results {
  padding: 32px;
  text-align: center;
}

.case-search-reset {
  margin-top: 12px;
  padding: 8px 18px;
  border-radius: 10px;
  border: 1px solid rgba(139, 92, 246, 0.6);
  background: transparent;
  color: #fff;
  cursor: pointer;
}

.case-search-reset:hover {
  background: rgba(139, 92, 246, 0.2);
}

@media (max-width: 600px) {
  .case-search {
    max-width: 100%;
  }
}
`;

// ---------- COMPONENT ----------
export default function CaseStudies() {
  const [activeId, setActiveId] = useState(CASE_STUDIES[0]?.id ?? null);
  const [query, setQuery] = useState('');

  // Filter projects by search text (title, badge, tagline and all details)
  const filteredStudies = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CASE_STUDIES;

    return CASE_STUDIES.filter(study =>
      [
        study.title,
        study.badge,
        study.tagline,
        study.problem,
        study.dataset,
        study.approach,
        study.modelArchitecture,
        study.implementation
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  if (!CASE_STUDIES.length) {
    return null;
  }

  const activeStudy =
    filteredStudies.find(study => study.id === activeId) ||
    filteredStudies[0] ||
    null;

  return (
    <section id="case-studies" className="section-shell reveal-on-scroll">
      <style>{SEARCH_CSS}</style>
      <div className="container">

        <div className="section-heading">
          <span className="eyebrow">Engineering Insights</span>
          <h2>Technical Case Studies</h2>
          <p className="section-desc">
            Explore the technical thinking behind my projects, including
            problem analysis, data processing, model architecture,
            implementation, evaluation, and future improvements.
          </p>
        </div>

        {/* Search */}
        <div className="case-search" role="search">
          <Search size={18} className="case-search-icon" aria-hidden="true" />
          <input
            type="text"
            className="case-search-input"
            placeholder="Search projects (e.g. CNN, regression, LoRA, vision)..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search case studies"
          />
          {query && (
            <button
              type="button"
              className="case-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
          <span className="case-search-count">
            {filteredStudies.length} / {CASE_STUDIES.length}
          </span>
        </div>

        {/* Case Study Navigation */}
        <div
          className="case-study-tabs"
          role="tablist"
          aria-label="Case study selector"
        >
          {filteredStudies.map(study => (
            <button
              key={study.id}
              id={`tab-${study.id}`}
              type="button"
              role="tab"
              aria-selected={activeStudy?.id === study.id}
              aria-controls={`panel-${study.id}`}
              className={`case-tab-btn ${activeStudy?.id === study.id ? 'active' : ''
                }`}
              onClick={() => setActiveId(study.id)}
            >
              <span className="case-tab-badge">{study.badge}</span>
              <span className="case-tab-title">
                {study.title.split(':')[0]}
              </span>
            </button>
          ))}
        </div>

        {/* No results */}
        {!activeStudy && (
          <div className="case-no-results glass-panel">
            <p>No projects found for “{query}”.</p>
            <button
              type="button"
              className="case-search-reset"
              onClick={() => setQuery('')}
            >
              Show all projects
            </button>
          </div>
        )}

        {/* Active Case Study */}
        {activeStudy && (
          <article
            id={`panel-${activeStudy.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeStudy.id}`}
            className="case-study-detail glass-panel"
            aria-live="polite"
          >
            <header className="case-study-header">
              <div className="case-header-left">
                <span className="status-pill inline-pill">
                  <span className="status-dot"></span>
                  {activeStudy.badge}
                </span>

                <h3>{activeStudy.title}</h3>
                <p className="case-tagline">{activeStudy.tagline}</p>
              </div>
            </header>

            <div className="case-grid">

              {/* Left Column */}
              <div className="case-col">

                <div className="case-card glass-panel">
                  <div className="case-card-title">
                    <Wrench size={18} className="case-icon accent-purple" />
                    <h4>Problem Statement</h4>
                  </div>
                  <p>{activeStudy.problem}</p>
                </div>

                <div className="case-card glass-panel">
                  <div className="case-card-title">
                    <Database size={18} className="case-icon accent-cyan" />
                    <h4>Dataset &amp; Data Processing</h4>
                  </div>
                  <p>{activeStudy.dataset}</p>
                </div>

                <div className="case-card glass-panel">
                  <div className="case-card-title">
                    <TrendingUp size={18} className="case-icon accent-blue" />
                    <h4>Technical Approach</h4>
                  </div>
                  <p>{activeStudy.approach}</p>
                </div>

              </div>

              {/* Right Column */}
              <div className="case-col">

                <div className="case-card glass-panel highlight-border">
                  <div className="case-card-title">
                    <Cpu size={18} className="case-icon accent-purple" />
                    <h4>Model &amp; Architecture</h4>
                  </div>
                  <p>{activeStudy.modelArchitecture}</p>
                </div>

                <div className="case-card glass-panel">
                  <div className="case-card-title">
                    <Activity size={18} className="case-icon accent-cyan" />
                    <h4>Technology Stack</h4>
                  </div>
                  <p>{activeStudy.implementation}</p>
                </div>

                <div className="case-card glass-panel result-card">
                  <div className="case-card-title">
                    <CheckCircle2 size={18} className="case-icon accent-green" />
                    <h4>Results &amp; Evaluation</h4>
                  </div>

                  <p className="case-results-metric">
                    {activeStudy.results}
                  </p>

                  <div className="case-eval-subtext">
                    <strong>Validation Protocol:</strong>{' '}
                    {activeStudy.evaluation}
                  </div>
                </div>

                <div className="case-card glass-panel">
                  <div className="case-card-title">
                    <Lightbulb size={18} className="case-icon accent-amber" />
                    <h4>Future Improvements</h4>
                  </div>
                  <p>{activeStudy.futureImprovements}</p>
                </div>

              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}