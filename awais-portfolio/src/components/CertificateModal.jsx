import React, { useEffect, useRef } from 'react';
import { Award, Calendar, Hash, ExternalLink, X, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useDialog } from '../hooks';

export default function CertificateModal({ certificate, onClose }) {
  const ref = useDialog(onClose);

  if (!certificate) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card certificate-modal glass-panel"
        ref={ref}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close icon-btn"
          onClick={onClose}
          aria-label="Close certificate preview"
          autoFocus
        >
          <X size={20} />
        </button>

        {/* Certificate Decorative Header */}
        <div className="cert-modal-top">
          <div className="cert-modal-badge-row">
            <span className="certificate-badge">{certificate.category}</span>
            <span className="cert-verified-pill">
              <ShieldCheck size={14} /> Verified Credential
            </span>
          </div>
          <h3 id="cert-modal-title">{certificate.title}</h3>
          <p className="cert-issuer-line">{certificate.issuer}</p>
        </div>

        {/* Certificate Display Mock Sheet */}
        <div className="certificate-preview-box glass-panel">
          <div className="cert-frame-inner">
            <div className="cert-frame-seal">
              <Award size={36} />
            </div>
            <p className="cert-frame-subtitle">Certificate of Completion &amp; Competency</p>
            <h4 className="cert-frame-title">{certificate.title}</h4>
            <p className="cert-frame-recipient">Awarded to <strong>Muhammad Awais</strong></p>
            <div className="certificate-detail-grid">
              <div>
                <strong>Issuing Organization</strong>
                <span>{certificate.issuer}</span>
              </div>
              <div>
                <strong>Issue Date</strong>
                <span>{certificate.date}</span>
              </div>
              <div>
                <strong>Credential ID</strong>
                <span>{certificate.credentialId}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="cert-modal-body">
          <h4>Competencies &amp; Course Summary</h4>
          <p>{certificate.summary}</p>

          {certificate.skills && (
            <div className="cert-modal-skills">
              <strong>Demonstrated Skills:</strong>
              <div className="modal-chips">
                {certificate.skills.map((skill) => (
                  <span key={skill} className="chip">{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="cert-modal-actions">
          {certificate.url && certificate.url !== '#' ? (
            <a
              className="primary-button"
              href={certificate.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={16} /> Verify Credential Online
            </a>
          ) : (
            <button type="button" className="secondary-button" onClick={onClose}>
              Verified by Awais
            </button>
          )}
          <button type="button" className="secondary-button" onClick={onClose}>
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
