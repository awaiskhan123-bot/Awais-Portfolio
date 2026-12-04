
import React from 'react';
import {
  Award,
  Calendar,
  Hash,
  ExternalLink,
  ArrowRight,
  FileText
} from 'lucide-react';

export default function CertificateCard({ certificate, onOpen }) {
  const handleCardKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen?.(certificate);
    }
  };

  return (
    <article
      className="certificate-card glass-panel"
      onClick={() => onOpen?.(certificate)}
      onKeyDown={handleCardKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View certificate: ${certificate.title}`}
    >
      {/* Card Header */}
      <div className="cert-card-top">
        <div className="cert-icon-wrap">
          <Award size={20} className="cert-icon" />
        </div>

        <span className="certificate-badge">
          {certificate.category}
        </span>
      </div>

      {/* Certificate Information */}
      <h3 className="cert-card-title">
        {certificate.title}
      </h3>

      <p className="certificate-meta">
        {certificate.issuer}
      </p>

      {/* Date and Credential ID */}
      <div className="certificate-row">
        {certificate.date && (
          <span>
            <Calendar size={13} />
            {certificate.date}
          </span>
        )}

        {certificate.credentialId && (
          <span>
            <Hash size={13} />
            {certificate.credentialId}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="certificate-summary">
        {certificate.summary}
      </p>

      {/* Skills */}
      {certificate.skills?.length > 0 && (
        <div className="cert-skills-chips">
          {certificate.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="cert-chip">
              {skill}
            </span>
          ))}

          {certificate.skills.length > 3 && (
            <span className="cert-chip-more">
              +{certificate.skills.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Card Footer */}
      <div className="cert-card-footer">

        {certificate.file ? (
          <a
            href={certificate.file}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-view-btn"
            onClick={(e) => e.stopPropagation()}
          >
            <FileText size={15} />
            View Certificate
            <ExternalLink size={14} />
          </a>
        ) : (
          <span className="cert-view-btn">
            View Details
            <ArrowRight size={14} />
          </span>
        )}

      </div>
    </article>
  );
}
