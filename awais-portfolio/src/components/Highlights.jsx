import React from 'react';

export default function Highlights() {
    return (
        <section id="achievements" className="about">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Professional Highlights</span>
                    <h2 className="section-title">What I Build</h2>
                </div>
                <div className="skills-grid">
                    <div className="skill-category">
                        <div className="category-icon"><i className="fas fa-chart-line"></i></div>
                        <h3>Predictive AI</h3>
                        <p>End-to-end prediction systems for healthcare, housing, and other real-world datasets.</p>
                    </div>
                    <div className="skill-category">
                        <div className="category-icon"><i className="fas fa-microchip"></i></div>
                        <h3>Deep Learning</h3>
                        <p>CNN-based solutions for classification, recognition, and intelligent pattern detection.</p>
                    </div>
                    <div className="skill-category">
                        <div className="category-icon"><i className="fas fa-camera"></i></div>
                        <h3>Computer Vision</h3>
                        <p>Practical vision applications including digit recognition and face-based attendance.</p>
                    </div>
                    <div className="skill-category">
                        <div className="category-icon"><i className="fas fa-server"></i></div>
                        <h3>AI Web Applications</h3>
                        <p>Connecting trained ML models with FastAPI, Flask, Streamlit, and modern frontend interfaces.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}