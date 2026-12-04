
import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Github,
  X,
  Activity,
  Cpu
} from 'lucide-react';

import { PROJECTS } from '../data';
import { useDialog } from '../hooks';
import Img from './Img';

export default function ProjectModal({ slug, onClose, onNavigate }) {
  const ref = useDialog(onClose);

  const index = PROJECTS.findIndex(
    project => project.slug === slug
  );

  const project = PROJECTS[index];

  const safeIndex = Math.max(index, 0);

  const prev =
    PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length];

  const next =
    PROJECTS[(safeIndex + 1) % PROJECTS.length];

  // Keyboard navigation
  useEffect(() => {
    if (!project || !PROJECTS.length) return;

    const handleKeyDown = (e) => {
      if (
        e.target.closest &&
        e.target.closest('input, textarea, select')
      ) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigate(prev.slug);
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigate(next.slug);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, prev?.slug, next?.slug, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >

      <div
        className="modal glass-panel"
        ref={ref}
      >

        {/* Close Button */}
        <button
          className="icon-btn modal-close"
          onClick={onClose}
          aria-label="Close project details"
          autoFocus
        >
          <X size={20} />
        </button>

        {/* Project Image */}
        <div className="modal-media-header">

          <Img
            key={project.slug}
            className="modal-img"
            src={project.image}
            alt={`${project.title} project preview`}
            fallback={project.title?.slice(0, 1) || 'P'}
          />

          <div className="modal-media-overlay">
            <span className="modal-label">
              {project.label || 'Featured Project'}
            </span>
          </div>

        </div>

        {/* Project Information */}
        <div
          className="modal-body"
          key={`${project.slug}-body`}
        >

          <div className="modal-title-row">
            <div>
              <h3 id="modal-title">
                {project.title}
              </h3>

              <p className="modal-summary">
                {project.summary}
              </p>
            </div>
          </div>

          {/* Performance Metrics */}
          {project.metrics && (
            <div className="modal-metrics-badge glass-panel">

              <Activity
                size={18}
                className="metric-icon"
              />

              <div>
                <strong>Performance &amp; Results</strong>
                <span>{project.metrics}</span>
              </div>

            </div>
          )}

          {/* Architecture */}
          {project.architecture && (
            <div className="modal-arch-badge glass-panel">

              <Cpu
                size={16}
                className="metric-icon"
              />

              <div>
                <strong>System Architecture</strong>
                <span>{project.architecture}</span>
              </div>

            </div>
          )}

          {/* Problem & Solution */}
          <div className="modal-breakdown-grid">

            <div className="modal-breakdown-card">
              <h4>The Problem</h4>
              <p>
                {project.problem}
              </p>
            </div>

            <div className="modal-breakdown-card">
              <h4>My Solution</h4>
              <p>
                {project.solution}
              </p>
            </div>

          </div>

          {/* Features */}
          {project.features?.length > 0 && (
            <div className="modal-features-section">

              <h4>Key Features &amp; Capabilities</h4>

              <ul className="modal-feature-list">
                {project.features.map((feature, idx) => (
                  <li key={`${project.slug}-feature-${idx}`}>

                    <CheckCircle2
                      size={16}
                      className="feature-check-icon"
                      aria-hidden="true"
                    />

                    <span>{feature}</span>

                  </li>
                ))}
              </ul>

            </div>
          )}

          {/* Technology Stack */}
          {project.tags?.length > 0 && (
            <div className="modal-tech-section">

              <h4>Technology Stack</h4>

              <div className="modal-chips">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="chip"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          )}

          {/* Project Links */}
          <div className="modal-actions">

            <div className="modal-action-links">

              {project.github && (
                <a
                  className="primary-button"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={18} />
                  View Source Code
                </a>
              )}

              {project.demo && (
                <a
                  className="secondary-button"
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demonstration
                </a>
              )}

            </div>

            {/* Previous / Next Navigation */}
            <div className="modal-nav">

              <button
                className="icon-btn"
                onClick={() => onNavigate(prev.slug)}
                aria-label={`Previous project: ${prev.title}`}
                disabled={PROJECTS.length < 2}
              >
                <ArrowLeft size={18} />
              </button>

              <span className="modal-nav-counter">
                {index + 1} / {PROJECTS.length}
              </span>

              <button
                className="icon-btn"
                onClick={() => onNavigate(next.slug)}
                aria-label={`Next project: ${next.title}`}
                disabled={PROJECTS.length < 2}
              >
                <ArrowRight size={18} />
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
