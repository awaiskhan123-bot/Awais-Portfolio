import React from 'react';
import { Download, Printer, MapPin, Mail, Phone, ExternalLink, Calendar, GraduationCap, Briefcase, Code, Award } from 'lucide-react';
import { PROFILE, SOCIALS, PROJECTS } from '../data';

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="section-shell reveal-on-scroll">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Curriculum Vitae</span>
          <h2>Resume &amp; Professional Profile</h2>
          <p className="section-desc">
            A comprehensive overview of my academic background, practical engineering experience, core competencies, and project portfolio.
          </p>
        </div>

        {/* Action Controls */}
        <div className="resume-actions-bar">
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
            download
          >
            <Download size={18} /> Download Official PDF
          </a>
          <button
            type="button"
            className="secondary-button"
            onClick={handlePrint}
          >
            <Printer size={18} /> Print Friendly Version
          </button>
        </div>

        {/* Printable / Interactive Resume Document Card */}
        <div className="resume-sheet glass-panel">
          {/* Header */}
          <div className="resume-header">
            <div>
              <h1 className="resume-name">{PROFILE.name}</h1>
              <h2 className="resume-role">{PROFILE.title}</h2>
            </div>
            <div className="resume-contact-row">
              <span><MapPin size={14} /> {PROFILE.location}</span>
              <a href={`mailto:${PROFILE.email}`}><Mail size={14} /> {PROFILE.email}</a>
              <a href={`tel:${PROFILE.phone}`}><Phone size={14} /> {PROFILE.phone}</a>
              <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /> GitHub</a>
              <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /> LinkedIn</a>
            </div>
          </div>

          <hr className="resume-divider" />

          <div className="resume-body">
            {/* ============ LEFT COLUMN ============ */}
            <aside className="resume-col resume-col-side">
              {/* Education */}
              <section className="resume-section">
                <h3 className="resume-heading">
                  <GraduationCap size={18} /> Education
                </h3>
                <div className="resume-item">
                  <div className="resume-item-top">
                    <strong>BSc in Computer Engineering</strong>
                    <span className="resume-item-date"><Calendar size={13} /> 2023 – 2027</span>
                  </div>
                  <p className="resume-item-sub">Bahauddin Zakariya University (BZU), Multan, Pakistan</p>
                  <p className="resume-item-desc">
                    Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Machine Learning Fundamentals, Database Systems, Linear Algebra, Probability &amp; Statistics, Discrete Mathematics.
                  </p>
                </div>

                <div className="resume-item">
                  <div className="resume-item-top">
                    <strong>FSc Pre-Engineering</strong>
                    <span className="resume-item-date"><Calendar size={13} /> 2021 – 2023</span>
                  </div>
                  <p className="resume-item-sub">Oxford Public College</p>
                  <p className="resume-item-desc">
                    Rigorous grounding in higher mathematics, physics, and analytical problem-solving.
                  </p>
                </div>
              </section>

              {/* Technical Skills */}
              <section className="resume-section">
                <h3 className="resume-heading">
                  <Award size={18} /> Technical Skills
                </h3>
                <div className="resume-skills-grid">
                  <div>
                    <strong>Machine Learning &amp; AI:</strong>
                    <span>Scikit-learn, TensorFlow, Keras, CNNs, Feature Engineering, Hyperparameter Tuning, Supervised/Unsupervised Learning.</span>
                  </div>
                  <div>
                    <strong>Computer Vision:</strong>
                    <span>OpenCV, Face Recognition, Image Filtering, Contour Segmentation, Object Detection pipelines.</span>
                  </div>
                  <div>
                    <strong>Backend &amp; APIs:</strong>
                    <span>Python, FastAPI, Flask, RESTful APIs, Pydantic, Joblib, Supabase, SQL.</span>
                  </div>
                  <div>
                    <strong>Frontend &amp; UI:</strong>
                    <span>React 18, JavaScript (ES6+), HTML5, CSS3, Responsive Design, Vite, Glassmorphism, UI/UX Design.</span>
                  </div>
                  <div>
                    <strong>Tools &amp; Workflow:</strong>
                    <span>Git, GitHub, VS Code, Jupyter Notebooks, Google Colab, Figma, Canva.</span>
                  </div>
                </div>
              </section>

              {/* Languages */}
              <section className="resume-section">
                <h3 className="resume-heading">
                  Languages
                </h3>
                <p className="resume-text">
                  English (Professional Working) • Urdu (Native) • Pashto (Native) • Turkish (Conversational)
                </p>
              </section>
            </aside>

            {/* ============ RIGHT COLUMN ============ */}
            <div className="resume-col resume-col-main">
              {/* Professional Summary */}
              <section className="resume-section">
                <h3 className="resume-heading">
                  <Code size={18} /> Professional Summary
                </h3>
                <p className="resume-text">
                  Computer Engineering undergraduate at Bahauddin Zakariya University (2023–2027) with a dedicated focus on Machine Learning, Deep Learning, Computer Vision, and full-stack software development. Proven track record of architecting end-to-end predictive systems, multi-sensor failure forecasting pipelines, and computer vision attendance applications. Passionate about translating complex data into reliable, scalable, and human-centric software.
                </p>
              </section>

              {/* Experience */}
              <section className="resume-section">
                <h3 className="resume-heading">
                  <Briefcase size={18} /> Experience &amp; Practical Projects
                </h3>
                <div className="resume-item">
                  <div className="resume-item-top">
                    <strong>Machine Learning &amp; AI Developer (Independent)</strong>
                    <span className="resume-item-date"><Calendar size={13} /> Ongoing</span>
                  </div>
                  <ul className="resume-bullets">
                    <li>Designed and deployed AutoGuard AI, achieving 94.6% failure prediction accuracy on multi-sensor telemetry using Random Forest and FastAPI.</li>
                    <li>Created real-time biometric attendance application with OpenCV and Supabase cloud synchronization for instant student verification.</li>
                    <li>Engineered regularized housing price prediction model (Ridge regression) yielding an R² score of 0.887 on cross-validation splits.</li>
                    <li>Trained deep CNN model for multi-digit handwritten sequence recognition achieving 99.1% test classification accuracy.</li>
                  </ul>
                </div>
              </section>

              {/* Notable Projects Shortlist */}
              <section className="resume-section">
                <h3 className="resume-heading">
                  <Code size={18} /> Key Featured Projects
                </h3>
                <div className="resume-projects-compact">
                  {PROJECTS.slice(0, 4).map(proj => (
                    <div key={proj.slug} className="resume-proj-compact">
                      <div className="resume-proj-head">
                        <strong>{proj.title}</strong>
                        <a href={proj.github} target="_blank" rel="noopener noreferrer" className="resume-proj-link">
                          Source <ExternalLink size={12} />
                        </a>
                      </div>
                      <p>{proj.summary}</p>
                      <span className="resume-proj-stack">{proj.tags.join(' • ')}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}