
import React from 'react';
import {
    Eye,
    Brain,
    Bot,
    Server,
    LayoutDashboard,
    Database,
    ArrowRight,
    Check
} from 'lucide-react';

const SERVICES = [
    {
        icon: Eye,
        title: 'Advanced Computer Vision Systems',
        description:
            'Engineering intelligent visual perception systems that interpret real-world environments through deep learning, image analysis, and real-time visual recognition.',
        points: [
            'Real-time object detection and tracking',
            'Face recognition and biometric identification',
            'Deep learning-based visual intelligence systems'
        ],
        tags: ['Python', 'OpenCV', 'YOLO', 'CNN', 'LBPH']
    },
    {
        icon: Brain,
        title: 'Machine Learning & Predictive AI',
        description:
            'Developing data-driven intelligence systems that discover complex patterns, generate predictive insights, and automate decision-making using machine learning algorithms.',
        points: [
            'Predictive modeling and risk classification',
            'Advanced feature engineering and optimization',
            'Model evaluation, validation and performance tuning'
        ],
        tags: ['Scikit-learn', 'TensorFlow', 'Keras', 'Pandas', 'NumPy']
    },
    {
        icon: Bot,
        title: 'Agentic AI & LLM Engineering',
        description:
            'Building intelligent AI agents and context-aware systems that combine large language models, retrieval mechanisms, and automated reasoning to solve complex tasks.',
        points: [
            'Autonomous AI agents and intelligent assistants',
            'LLM integration, RAG pipelines and knowledge retrieval',
            'Multi-step AI workflows and prompt engineering'
        ],
        tags: ['Google Gemini', 'LangChain', 'Ollama', 'RAG', 'LLMs']
    },
    {
        icon: Server,
        title: 'AI Backend & Model Deployment',
        description:
            'Architecting scalable backend infrastructures that transform trained machine learning models into production-ready services through optimized APIs and deployment pipelines.',
        points: [
            'High-performance REST API architecture',
            'ML model serving and inference integration',
            'Backend optimization, validation and API security'
        ],
        tags: ['FastAPI', 'Python', 'REST APIs', 'Pydantic', 'Uvicorn']
    },
    {
        icon: LayoutDashboard,
        title: 'Full-Stack AI Web Applications',
        description:
            'Designing and engineering modern, responsive web applications with intelligent frontend experiences, real-time data integration, and AI-powered functionality.',
        points: [
            'Advanced React interfaces and dashboard engineering',
            'Full-stack application architecture and integration',
            'Interactive data visualization and responsive UI'
        ],
        tags: ['React', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs']
    },
    {
        icon: Database,
        title: 'Data Engineering & Intelligent Analytics',
        description:
            'Transforming raw datasets into structured, analysis-ready information through systematic preprocessing, statistical exploration, and intelligent data visualization.',
        points: [
            'End-to-end data cleaning and preprocessing pipelines',
            'Exploratory data analysis and statistical insights',
            'Feature extraction and data-driven reporting'
        ],
        tags: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL']
    }
];

export default function Services() {
    return (
        <section id="services" className="services">
            <div className="container">

                {/* Section Heading */}
                <div className="section-heading reveal-on-scroll">
                    <span className="section-subtitle">What I Engineer</span>

                    <h2 className="section-title">
                        My Technical <span>Expertise</span>
                    </h2>

                    <p className="section-description">
                        Engineering intelligent digital solutions by combining
                        Artificial Intelligence, Machine Learning, Computer Vision,
                        and Full-Stack Development to transform complex challenges
                        into scalable, production-oriented applications.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="services-grid">
                    {SERVICES.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <article
                                className="service-card glass-panel"
                                key={service.title}
                            >
                                <div className="service-top">
                                    <div className="service-icon" aria-hidden="true">
                                        <Icon size={24} />
                                    </div>

                                    <span className="service-index" aria-hidden="true">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <h3>{service.title}</h3>

                                <p className="service-desc">
                                    {service.description}
                                </p>

                                <ul className="service-points">
                                    {service.points.map(point => (
                                        <li key={point}>
                                            <Check size={15} aria-hidden="true" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="service-tags">
                                    {service.tags.map(tag => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Contact CTA */}
                <div className="services-cta glass-panel">
                    <div>
                        <h3>Let's Engineer Something Intelligent.</h3>
                        <p>
                            Have a challenging idea or an innovative project?
                            Let's combine AI, intelligent automation, and modern
                            software engineering to build something impactful.
                        </p>
                    </div>

                    <a className="primary-button" href="#contact">
                        Let's Connect <ArrowRight size={18} />
                    </a>
                </div>

            </div>
        </section>
    );
}
