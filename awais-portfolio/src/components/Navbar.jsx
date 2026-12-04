import React, { useState, useEffect } from 'react';
import { Sun, Moon, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'github', label: 'GitHub' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

// Must match the max-width media query in styles.css where the drawer replaces the desktop menu
const DESKTOP_MIN_WIDTH = 901;

export default function Navbar({ activeSection, theme, onThemeToggle }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the drawer when the window grows to desktop width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_MIN_WIDTH) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close the drawer with Escape
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMenuOpen]);

  // Prevent background scrolling when the drawer is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleNavClick = (id) => {
    setIsMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
      <div className="nav-container">
        {/* Brand Logo */}
        <a href="#home" className="logo" aria-label="Muhammad Awais Portfolio Home">
          <span className="logo-text">Awais</span>
          <span className="logo-accent">.ai</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="nav-menu desktop-menu">
          {links.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                aria-current={activeSection === item.id ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
                {activeSection === item.id && <span className="nav-active-dot" aria-hidden="true"></span>}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Action Buttons */}
        <div className="nav-actions">
          <a
            className="primary-button nav-cv"
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            download
            aria-label="Download CV / Resume"
          >
            <Download size={15} />
            <span>Resume</span>
          </a>

          <button
            className="nav-theme icon-btn"
            type="button"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Hamburger (shown below the desktop breakpoint) */}
          <button
            type="button"
            className="hamburger icon-btn"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-drawer ${isMenuOpen ? 'open' : ''}`} aria-hidden={!isMenuOpen}>
        <div className="mobile-nav-inner">
          <ul className="mobile-menu-list">
            {links.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  <span>{item.label}</span>
                  {activeSection === item.id && <span className="mobile-active-pill">Active</span>}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-footer">
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button full-width"
              download
            >
              <Download size={16} /> Download Resume PDF
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}