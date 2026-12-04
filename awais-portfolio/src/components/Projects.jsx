
import React, { useState, useRef } from 'react';
import { PROJECTS, FILTERS } from '../data';
import ProjectModal from './ProjectModal';

import {
  ArrowRight,
  Github,
  CheckCircle2,
  Activity,
  ExternalLink
} from 'lucide-react';


function ProjectCard({ project, activeFilter, onOpen }) {
  const cardRef = useRef(null);

  const show =
    activeFilter === 'all' ||
    project.categories?.includes(activeFilter);

  // Interactive 3D card effect
  const handleMouseMove = (e) => {
    if (
      window.innerWidth < 900 ||
      !cardRef.current
    ) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -5;
    const rotateY = ((x / rect.width) - 0.5) * 5;

    cardRef.current.style.transform =
      `translateY(-8px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  if (!show) return null;

  return (
    <article
      className="project-card glass-panel"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >

      {/* Project Image */}
      <div className="project-image">

        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.visibility = 'hidden';
          }}
        />

        <div className="project-overlay">

          <span className="project-category-label">
            {project.label || 'Featured Project'}
          </span>

          {project.github && (
            <a
              href={project.github}
              className="project-github-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={18} />
            </a>
          )}

        </div>
      </div>

      {/* Project Content */}
      <div className="project-content">

        {/* Technology Tags */}
        <div className="project-tags">
          {(project.tags || [])
            .slice(0, 4)
            .map((tag) => (
              <span
                key={tag}
                className="project-tag"
              >
                {tag}
              </span>
            ))}
        </div>

        {/* Project Title */}
        <h3>{project.title}</h3>

        {/* Project Description */}
        <p className="project-desc">
          {project.summary}
        </p>

        {/* Performance Metrics */}
        {project.metrics && (
          <div className="project-metric-pill">
            <Activity size={13} />

            <span>
              {project.metrics.split('|')[0].trim()}
            </span>
          </div>
        )}

        {/* Key Features */}
        {project.features?.length > 0 && (
          <div className="project-features">
            {project.features.slice(0, 2).map((feature, index) => (
              <span key={`${project.slug}-feature-${index}`}>
                <CheckCircle2
                  size={14}
                  className="feature-check-icon"
                />
                {feature}
              </span>
            ))}
          </div>
        )}

        {/* Project Actions */}
        <div className="project-card-footer">

          <button
            type="button"
            className="project-details-btn"
            onClick={() => onOpen(project.slug)}
          >
            Explore Project
            <ArrowRight size={15} />
          </button>

          <div className="project-card-links">

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link icon-btn"
                aria-label={`GitHub source: ${project.title}`}
              >
                <Github size={16} />
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link icon-btn"
                aria-label={`Live demo: ${project.title}`}
              >
                <ExternalLink size={16} />
              </a>
            )}

          </div>
        </div>

      </div>
    </article>
  );
}


export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [modalSlug, setModalSlug] = useState(null);

  // Filter projects
  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter(project =>
        project.categories?.includes(activeFilter)
      );

  return (
    <section
      id="projects"
      className="section-shell reveal-on-scroll"
    >

      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">

          <span className="eyebrow">
            My Work &amp; Projects
          </span>

          <h2>
            Featured Projects &amp; Applications
          </h2>

          <p className="section-desc">
            Exploring Artificial Intelligence, Machine Learning,
            Computer Vision and Full-Stack Development through
            practical projects designed to solve real-world
            challenges.
          </p>

        </div>

        {/* Category Filters */}
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects by category"
        >

          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`project-filter ${activeFilter === filter.id ? 'active' : ''
                }`}
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={activeFilter === filter.id}
            >
              {filter.label}
            </button>
          ))}

        </div>

        {/* Projects Grid */}
        <div className="projects-grid">

          {filteredProjects.length > 0 ? (

            filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                activeFilter={activeFilter}
                onOpen={setModalSlug}
              />
            ))

          ) : (

            <div className="projects-empty">
              <h3>No Projects Found</h3>
              <p>
                No projects are currently available in this category.
              </p>

              <button
                type="button"
                className="secondary-button"
                onClick={() => setActiveFilter('all')}
              >
                View All Projects
              </button>
            </div>

          )}

        </div>

      </div>

      {/* Project Details Modal */}
      {modalSlug && (
        <ProjectModal
          slug={modalSlug}
          onClose={() => setModalSlug(null)}
          onNavigate={setModalSlug}
        />
      )}

    </section>
  );
}
