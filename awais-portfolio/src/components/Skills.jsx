
import React, { useState } from 'react';
import {
  Brain,
  Network,
  Eye,
  Bot,
  Server,
  Layout,
  Database,
  Wrench
} from 'lucide-react';

const skillGroups = [
  {
    id: 'ai-ml',
    title: 'Machine Learning & AI',
    icon: Brain,
    category: 'AI & ML',
    description:
      'Developing machine learning solutions using data preprocessing, feature engineering, classification, regression and model evaluation.',
    tags: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Data Preprocessing',
      'Feature Engineering',
      'Model Training',
      'Model Evaluation'
    ]
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning & Neural Networks',
    icon: Network,
    category: 'AI & ML',
    description:
      'Exploring neural network architectures, deep learning techniques and model development for intelligent applications.',
    tags: [
      'TensorFlow',
      'Keras',
      'Neural Networks',
      'CNN',
      'Deep Learning',
      'Transfer Learning',
      'Model Optimization'
    ]
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    icon: Eye,
    category: 'Vision',
    description:
      'Building vision-based applications involving face recognition, image processing, object detection and real-time camera analysis.',
    tags: [
      'OpenCV',
      'Face Recognition',
      'Object Detection',
      'YOLO',
      'DeepFace',
      'LBPH',
      'Image Processing',
      'Real-Time Detection'
    ]
  },
  {
    id: 'agentic-ai',
    title: 'Generative & Agentic AI',
    icon: Bot,
    category: 'Agentic AI',
    description:
      'Exploring large language models, prompt engineering, AI-powered automation and intelligent workflows for practical applications.',
    tags: [
      'LLMs',
      'Prompt Engineering',
      'Google Gemini API',
      'Generative AI',
      'LangChain',
      'AI Workflows',
      'Ollama',
      'Agentic AI'
    ]
  },
  {
    id: 'python-backend',
    title: 'Python & Backend Development',
    icon: Server,
    category: 'Backend',
    description:
      'Developing backend applications and integrating machine learning models through APIs and server-side technologies.',
    tags: [
      'Python',
      'FastAPI',
      'Flask',
      'REST APIs',
      'API Integration',
      'JSON',
      'Backend Development'
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: Layout,
    category: 'Frontend',
    description:
      'Creating responsive, interactive and user-friendly web interfaces with modern frontend technologies.',
    tags: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React',
      'Vite',
      'Lucide React',
      'Responsive Design',
      'Interactive UI'
    ]
  },
  {
    id: 'data-science',
    title: 'Data Science & Databases',
    icon: Database,
    category: 'Data',
    description:
      'Working with structured datasets, exploratory data analysis, data visualization, database operations and data preparation.',
    tags: [
      'Pandas',
      'NumPy',
      'SQL',
      'Supabase',
      'Data Cleaning',
      'EDA',
      'Data Visualization',
      'Feature Scaling'
    ]
  },
  {
    id: 'dev-tools',
    title: 'Development Tools & Technologies',
    icon: Wrench,
    category: 'Tools',
    description:
      'Using modern development tools for programming, experimentation, version control, mobile development and project management.',
    tags: [
      'Git',
      'GitHub',
      'VS Code',
      'PyCharm',
      'Jupyter Notebook',
      'Google Colab',
      'Anaconda',
      'AntiGravity IDE',
      'Android Studio'
    ]
  }
];

const categories = [
  'All',
  'AI & ML',
  'Vision',
  'Agentic AI',
  'Backend',
  'Frontend',
  'Data',
  'Tools'
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? skillGroups
      : skillGroups.filter(
        group => group.category === activeCategory
      );

  return (
    <section id="skills" className="section-shell reveal-on-scroll">
      <div className="container">

        <div className="section-heading">
          <span className="eyebrow">Technical Expertise</span>

          <h2>
            Technologies &amp; Engineering Skills
          </h2>

          <p className="section-desc">
            A collection of technologies, tools and technical
            concepts I use to explore Artificial Intelligence,
            develop intelligent applications and build modern
            software solutions.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className="skill-filters"
          role="group"
          aria-label="Filter skills by category"
        >
          {categories.map(category => (
            <button
              key={category}
              type="button"
              className={`skill-filter ${activeCategory === category ? 'active' : ''
                }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filtered.map(group => {
            const Icon = group.icon;

            return (
              <article
                key={group.id}
                className="skill-card glass-panel"
              >
                <div className="skill-card-top">
                  <div className="skill-icon-wrapper">
                    <Icon
                      size={22}
                      className="skill-svg-icon"
                    />
                  </div>

                  <span className="skill-category-badge">
                    {group.category}
                  </span>
                </div>

                <h3>{group.title}</h3>

                <p className="skill-group-desc">
                  {group.description}
                </p>

                <div className="skill-tags">
                  {group.tags.map(tag => (
                    <span
                      key={tag}
                      className="skill-tag"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
