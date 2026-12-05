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
                    <strong>BSc Computer System Engineering</strong>
                    <span className="resume-item-date"><Calendar size={13} /> 10/2023 – 10/2027</span>
                  </div>
                  <p className="resume-item-sub">Bahauddin Zakariya University Multan, Pakistan</p>
                  <p className="resume-item-desc">
                    Studying computer engineering, software development, machine learning, data analysis, and web technologies, with a focus on building practical solutions and solving real-world technical problems.
                  </p>
                </div>

                <div className="resume-item">
                  <div className="resume-item-top">
                    <strong>FSC Pre Engineering</strong>
                    <span className="resume-item-date"><Calendar size={13} /> 06/2021 – 09/2023</span>
                  </div>
                  <p className="resume-item-sub">Oxford Public College (TSD Darra Kohat), FR Kohat</p>
                  <p className="resume-item-desc">
                    Built a strong foundation in mathematics, physics, and analytical problem-solving skills essential for engineering studies.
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
                    <strong>Programming Languages:</strong>
                    <span>Python, C, C++, JavaScript</span>
                  </div>
                  <div>
                    <strong>Machine Learning:</strong>
                    <span>Supervised Learning, Classification, Regression, Random Forest, Logistic Regression, Model Evaluation</span>
                  </div>
                  <div>
                    <strong>Deep Learning:</strong>
                    <span>TensorFlow, Keras, PyTorch, CNNs</span>
                  </div>
                  <div>
                    <strong>Data Science &amp; Analytics:</strong>
                    <span>NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn</span>
                  </div>
                  <div>
                    <strong>Computer Vision:</strong>
                    <span>OpenCV, YOLO11, Face Recognition, Image Processing</span>
                  </div>
                  <div>
                    <strong>Generative AI:</strong>
                    <span>LLMs, Google Gemini API, LangChain, LangGraph, Ollama, Prompt Engineering</span>
                  </div>
                  <div>
                    <strong>Web Development:</strong>
                    <span>HTML, CSS, JavaScript, React</span>
                  </div>
                  <div>
                    <strong>Backend &amp; Mobile:</strong>
                    <span>Python, FastAPI, Flask, REST APIs, Flutter, Dart</span>
                  </div>
                  <div>
                    <strong>Databases:</strong>
                    <span>Supabase, SQL</span>
                  </div>
                  <div>
                    <strong>Tools &amp; Platforms:</strong>
                    <span>Git, GitHub, VS Code, PyCharm, Antigravity, Streamlit, Jupyter Notebook, Google Colab</span>
                  </div>
                  <div>
                    <strong>Core Skills:</strong>
                    <span>Data Preprocessing, Feature Engineering, Model Training, Model Deployment, Problem Solving, Algorithmic Thinking</span>
                  </div>
                </div>
              </section>

              {/* Languages */}
              <section className="resume-section">
                <h3 className="resume-heading">
                  Languages
                </h3>
                <p className="resume-text">
                  English • Pashto • Urdu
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
                  Motivated Computer Systems Engineering undergraduate specializing in Machine Learning, Artificial Intelligence, Deep Learning, and Computer Vision. Experienced in developing predictive models, CNN-based applications, YOLO11 object detection systems, AI-powered applications, and full-stack web solutions. Skilled in Python, Scikit-learn, TensorFlow/Keras, PyTorch, FastAPI, React, Pandas, NumPy, and Git/GitHub. Passionate about building intelligent, practical solutions and applying emerging AI technologies to real-world challenges.
                </p>
              </section>

              {/* Experience */}
              <section className="resume-section">
                <h3 className="resume-heading">
                  <Briefcase size={18} /> Professional Experience
                </h3>
                <div className="resume-item">
                  <div className="resume-item-top">
                    <strong>Machine Learning, AI &amp; Full-Stack Engineering</strong>
                    <span className="resume-item-date"><Calendar size={13} /> Ongoing</span>
                  </div>
                  <ul className="resume-bullets">
                    <li>
                      <strong>Machine Learning &amp; Deep Learning:</strong> Developed end-to-end Machine Learning and Deep Learning solutions using Python, Scikit-learn, TensorFlow/Keras, Pandas, and NumPy. Implemented Logistic Regression for heart disease prediction, Ridge Regression for house price prediction, Random Forest for predictive maintenance, and CNN architectures for handwritten digit recognition (99.25% MNIST test accuracy). Experienced in data preprocessing, feature engineering, model training, and performance evaluation.
                    </li>
                    <li>
                      <strong>Computer Vision &amp; AI:</strong> Implemented real-time object detection using YOLO11m in SafePath AI for identifying pedestrians, vehicles, and environmental obstacles. Developed facial recognition and attendance tracking using OpenCV, Face Recognition, and NumPy. Experienced in image processing, face encoding, object detection, and AI-powered visual analysis.
                    </li>
                    <li>
                      <strong>Generative AI &amp; AI Agents:</strong> Developed AI-powered applications and intelligent assistants using Google Gemini API, LangChain, LangGraph, and Ollama. Experienced in Large Language Models (LLMs), prompt engineering, conversational AI, and agent-based workflows.
                    </li>
                    <li>
                      <strong>Full-Stack &amp; API Development:</strong> Developed responsive web applications and interactive dashboards using React, JavaScript, HTML, and CSS. Built and integrated REST APIs and machine learning backends using FastAPI and Flask. Experienced in connecting AI/ML models with web and mobile applications.
                    </li>
                    <li>
                      <strong>Tools &amp; Deployment:</strong> Experienced with Git, GitHub, Supabase, Streamlit, Joblib, Render, Netlify, Flutter, and Dart for version control, database integration, application development, and deployment.
                    </li>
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