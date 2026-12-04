
import React from 'react';
import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Code2
} from 'lucide-react';

import { PROFILE, SOCIALS } from '../data';

const quickLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'case-studies', label: 'Case Studies' },
  // { id: 'ai-showcase', label: 'AI Architecture' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'github', label: 'GitHub' },
  // { id: 'lab', label: 'ML Lab' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-shell">

          {/* Brand Section */}
          <div className="footer-brand">

            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">
                <Code2 size={19} />
              </span>

              <span>
                Awais<span className="logo-accent">.ai</span>
              </span>
            </a>

            <p className="footer-bio">
              Machine Learning Engineer & AI Developer
              specializing in computer vision, deep learning,
              and production-ready full-stack applications.
            </p>

            <div className="status-pill inline-pill">
              <span className="status-dot"></span>
              Open to AI & ML Opportunities
            </div>

          </div>

          {/* Navigation Section */}
          <div className="footer-nav">

            <h4 className="footer-heading">
              Explore
            </h4>

            <div className="footer-links-grid">
              {quickLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="footer-nav-link"
                >
                  {link.label}
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>

          </div>

          {/* Contact Section */}
          <div className="footer-contact-col">

            <h4 className="footer-heading">
              Let's Connect
            </h4>

            <p className="footer-contact-desc">
              Have a project, opportunity, or collaboration
              in mind? Feel free to reach out.
            </p>

            <div className="footer-social-links">

              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} />
                <span>GitHub Profile</span>
                <ArrowUpRight size={13} className="footer-link-arrow" />
              </a>

              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} />
                <span>LinkedIn Network</span>
                <ArrowUpRight size={13} className="footer-link-arrow" />
              </a>

              <a href={`mailto:${PROFILE.email}`}>
                <Mail size={17} />
                <span>{PROFILE.email}</span>
                <ArrowUpRight size={13} className="footer-link-arrow" />
              </a>

            </div>

            <button
              type="button"
              className="footer-top-btn"
              onClick={scrollToTop}
            >
              <ArrowUp size={16} />
              Back to Top
            </button>

          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom">

          <div className="footer-copy">
            <span>
              © {year} Muhammad Awais.
              All rights reserved.
            </span>
          </div>

          <div className="footer-meta">
            <Code2 size={15} />
            {/* <span>Built with React 18 & Vite 5</span> */}
          </div>

        </div>

      </div>
    </footer>
  );
}
