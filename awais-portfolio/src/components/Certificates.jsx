import React, { useState, useMemo } from 'react';
import { Search, Award } from 'lucide-react';
import CertificateCard from './CertificateCard';
import CertificateModal from './CertificateModal';

const certificates = [
  {
    id: 'advanced-java-learnquest-coursera',
    title: 'Advanced Java',
    issuer: 'LearnQuest (via Coursera)',
    category: 'Software Engineering',
    date: 'Dec 2, 2026',
    credentialId: 'H8E3XNLQBE2G',
    summary:
      'Completed the online Advanced Java course authorized by LearnQuest and offered through Coursera.',
    skills: ['Java', 'Object-Oriented Programming', 'Software Development'],
    file: '/certificates/Advanced Java.pdf',
    url: 'https://coursera.org/verify/H8E3XNLQBE2G'
  },
  {
    id: 'foundations-of-machine-learning-coursera',
    title: 'Foundations of Machine Learning',
    issuer: 'Coursera',
    category: 'Machine Learning',
    date: 'Dec 2, 2026',
    credentialId: '2CHKTSI1VXXL',
    summary:
      'Completed the online Foundations of Machine Learning course authorized and offered through Coursera.',
    skills: ['Machine Learning', 'Data Science', 'Model Fundamentals'],
    file: '/certificates/foundation of machine learning.pdf',
    url: 'https://coursera.org/verify/2CHKTSI1VXXL'
  },
  {
    id: 'intro-to-ai-microsoft-azure-coursera',
    title: 'Intro to Artificial Intelligence on Microsoft Azure',
    issuer: 'Microsoft (via Coursera)',
    category: 'AI & Cloud',
    date: 'Nov 28, 2026',
    credentialId: 'XSPSFICEE1V5',
    summary:
      'Completed the online course authorized by Microsoft and offered through Coursera covering core AI concepts on Microsoft Azure.',
    skills: ['Microsoft Azure', 'Artificial Intelligence', 'Cloud AI'],
    file: '/certificates/intro to ML with Azure.pdf',
    url: 'https://coursera.org/verify/XSPSFICEE1V5'
  },
  {
    id: 'maximize-productivity-with-ai-tools-google-coursera',
    title: 'Maximize Productivity With AI Tools',
    issuer: 'Google (via Coursera)',
    category: 'Generative AI & Productivity',
    date: 'Nov 27, 2026',
    credentialId: 'FMX2DLRD20CG',
    summary:
      'Completed the online course authorized by Google and offered through Coursera focused on practical productivity workflows with AI tools.',
    skills: ['AI Tools', 'Prompting', 'Productivity'],
    file: '/certificates/Maximize Productivity With AI Tools.pdf',
    url: 'https://coursera.org/verify/FMX2DLRD20CG'
  },
  {
    id: 'titanic-survival-prediction-ml-coursera',
    title: 'Titanic Survival Prediction Using Machine Learning',
    issuer: 'Coursera',
    category: 'Machine Learning',
    date: 'Nov 27, 2026',
    credentialId: '6XTGKBSGVQYT',
    summary:
      'Completed the guided project authorized and offered through Coursera building a machine learning survival prediction model.',
    skills: ['Machine Learning', 'Classification', 'Data Preprocessing'],
    file: '/certificates/Titanic Survival Prediction Using Machine Learning.pdf',
    url: 'https://coursera.org/verify/6XTGKBSGVQYT'
  },
  {
    id: 'ai-for-brainstorming-and-planning-google-coursera',
    title: 'AI for Brainstorming and Planning',
    issuer: 'Google (via Coursera)',
    category: 'Generative AI & Productivity',
    date: 'Nov 27, 2026',
    credentialId: 'ZQH6V6U1AJCX',
    summary:
      'Completed the online course authorized by Google and offered through Coursera on using AI for ideation, brainstorming, and planning.',
    skills: ['Brainstorming', 'Planning', 'Generative AI'],
    file: '/certificates/AI for brainstorming and planning.pdf',
    url: 'https://coursera.org/verify/ZQH6V6U1AJCX'
  },
  {
    id: 'tweet-emotion-recognition-tensorflow-coursera',
    title: 'Tweet Emotion Recognition with TensorFlow',
    issuer: 'Coursera',
    category: 'Deep Learning & NLP',
    date: 'Nov 27, 2026',
    credentialId: 'GRB6NVKUI71Y',
    summary:
      'Completed the guided project authorized and offered through Coursera implementing emotion recognition on text data using TensorFlow.',
    skills: ['TensorFlow', 'NLP', 'Deep Learning'],
    file: '/certificates/tweet emotion recognition for tensorflow.pdf',
    url: 'https://coursera.org/verify/GRB6NVKUI71Y'
  },
  {
    id: 'scikit-learn-ml-classification-coursera',
    title: 'Scikit-Learn For Machine Learning Classification Problems',
    issuer: 'Coursera',
    category: 'Machine Learning',
    date: 'Nov 27, 2026',
    credentialId: 'BZWR13B42LT3',
    summary:
      'Completed the guided project authorized and offered through Coursera applying Scikit-Learn to machine learning classification tasks.',
    skills: ['Scikit-Learn', 'Classification', 'Python'],
    file: '/certificates/Sickent learn for ML.pdf',
    url: 'https://coursera.org/verify/BZWR13B42LT3'
  },
  {
    id: 'deep-learning-pytorch-image-segmentation-coursera',
    title: 'Deep Learning with PyTorch : Image Segmentation',
    issuer: 'Coursera',
    category: 'Computer Vision',
    date: 'Oct 29, 2026',
    credentialId: '1E50X73N21EK',
    summary:
      'Completed the guided project authorized and offered through Coursera performing image segmentation with PyTorch.',
    skills: ['PyTorch', 'Image Segmentation', 'Computer Vision'],
    file: '/certificates/Image Segmentation.pdf',
    url: 'https://coursera.org/verify/1E50X73N21EK'
  },
  {
    id: 'genai-basics-how-llms-work-duke-coursera',
    title: 'GenAI Basics How LLMs Work',
    issuer: 'Duke University (via Coursera)',
    category: 'Generative AI & LLMs',
    date: 'Oct 29, 2026',
    credentialId: '31P43WWBETIZ',
    summary:
      'Completed the guided project authorized by Duke University and offered through Coursera exploring how large language models work.',
    skills: ['LLMs', 'Generative AI', 'AI Fundamentals'],
    file: '/certificates/How LLM works.pdf',
    url: 'https://coursera.org/verify/31P43WWBETIZ'
  },
  {
    id: 'ml-pipelines-azure-ml-studio-coursera',
    title: 'Machine Learning Pipelines with Azure ML Studio',
    issuer: 'Coursera',
    category: 'AI & Cloud',
    date: 'Oct 28, 2026',
    credentialId: 'Z8D9Y5K9V95',
    summary:
      'Completed the guided project authorized and offered through Coursera building end-to-end machine learning pipelines in Azure ML Studio.',
    skills: ['Azure ML Studio', 'ML Pipelines', 'Machine Learning'],
    file: '/certificates/pipeline with Azure ML studio.pdf',
    url: 'https://coursera.org/verify/Z8D9Y5K9V95'
  },
  {
    id: 'supervised-ml-regression-classification-deeplearning-ai-stanford',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford Online (via Coursera)',
    category: 'Machine Learning',
    date: 'Aug 12, 2026',
    credentialId: 'XO0XRHCYJWYT',
    summary:
      'Completed the online course authorized by DeepLearning.AI and Stanford Online and offered through Coursera covering regression and classification.',
    skills: ['Supervised Learning', 'Regression', 'Classification'],
    file: '/certificates/Supervised ML (DeepLearning.AI).pdf',
    url: 'https://coursera.org/verify/XO0XRHCYJWYT'
  },
  {
    id: 'nvidia-fundamentals-of-machine-learning-whizlabs-coursera',
    title: 'NVIDIA: Fundamentals of Machine Learning',
    issuer: 'Whizlabs (via Coursera)',
    category: 'Machine Learning',
    date: 'Jul 11, 2026',
    credentialId: 'TJFHOURJEHVS',
    summary:
      'Completed the online course authorized by Whizlabs and offered through Coursera covering NVIDIA machine learning fundamentals.',
    skills: ['Machine Learning', 'NVIDIA', 'Model Training'],
    file: '/certificates/Fandamentail of ML (NIVIDIA).pdf',
    url: 'https://coursera.org/verify/TJFHOURJEHVS'
  },
  {
    id: 'safex-solutions-machine-learning-internship',
    title: 'Skills Development Internship: Machine Learning',
    issuer: 'SafeX Solutions',
    category: 'Internship',
    date: 'Oct 15, 2026',
    credentialId: '112qRm8@#51!6v^TD$%',
    summary:
      'Completed a remote Skills Development Internship Program in Machine Learning at SafeX Solutions from August 26, 2026 to October 15, 2026.',
    skills: ['Machine Learning', 'Remote Collaboration', 'Applied ML'],
    file: '/certificates/safex solution.pdf',
    url: 'https://www.safexsolutions.com'
  },
  {
    id: 'progree-machine-learning-internship',
    title: 'Machine Learning Internship Certificate of Completion',
    issuer: 'Progree',
    category: 'Internship',
    date: 'Aug 5, 2026',
    credentialId: 'PG-B2-0134',
    summary:
      'Completed a one-month virtual internship in Machine Learning at Progree (Student ID: B2/944) from July 5, 2026 to August 5, 2026.',
    skills: ['Machine Learning', 'Data Analysis', 'Model Development'],
    file: '/certificates/progree completion.pdf',
    url: ''
  },
  {
    id: 'progree-letter-of-recommendation-ml',
    title: 'Letter of Recommendation: Machine Learning Internship',
    issuer: 'Progree',
    category: 'Internship',
    date: 'Aug 5, 2026',
    credentialId: 'B2/944',
    summary:
      'Received an official Letter of Recommendation from Progree recognizing analytical skills, productivity, and teamwork during the one-month Machine Learning Virtual Internship.',
    skills: ['Machine Learning', 'Analytical Skills', 'Team Collaboration'],
    file: '/certificates/progree recommendation.pdf',
    url: ''
  }
];

const categories = ['All', ...new Set(certificates.map((c) => c.category))];

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return certificates.filter((cert) => {
      const matchesCategory = activeCategory === 'All' || cert.category === activeCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.credentialId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (cert.skills && cert.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="certificates" className="section-shell reveal-on-scroll">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Professional Credentials</span>
          <h2>Certified Engineering &amp; AI Competencies</h2>
          <p className="section-desc">
            Verified certificates spanning machine learning specializations, computer vision systems, data science workflows, and AI engineering.
          </p>
        </div>

        {/* Filter and Search Controls */}
        <div className="cert-controls glass-panel">
          <div className="cert-search">
            <Search size={18} className="cert-search-icon" />
            <input
              type="search"
              placeholder="Search by certificate title, issuer, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search certificates"
            />
          </div>

          <div className="cert-filters" role="tablist" aria-label="Certificate categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`project-filter ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        {filtered.length === 0 ? (
          <div className="cert-empty glass-panel">
            <Award size={32} />
            <p>No certificates match &ldquo;{searchQuery}&rdquo; in category &ldquo;{activeCategory}&rdquo;.</p>
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="certificate-grid">
            {filtered.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                onOpen={setSelectedCertificate}
              />
            ))}
          </div>
        )}

        {/* Modal Viewer */}
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      </div>
    </section>
  );
}