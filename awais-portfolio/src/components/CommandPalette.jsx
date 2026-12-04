import React, { useEffect, useMemo, useState } from 'react';
import { Search, FolderGit2, Award, Compass, Sun, Moon, Download, Mail, ExternalLink, X } from 'lucide-react';
import { PROJECTS, SOCIALS, PROFILE } from '../data';
import { certificates } from '../data/certificates';

const navigation = [
  { id: 'home', label: 'Home / Hero', category: 'Section' },
  { id: 'about', label: 'About Me', category: 'Section' },
  { id: 'skills', label: 'Technical Skills', category: 'Section' },
  { id: 'experience', label: 'Experience & Education', category: 'Section' },
  { id: 'projects', label: 'Featured Projects', category: 'Section' },
  { id: 'case-studies', label: 'Technical Case Studies', category: 'Section' },
  { id: 'ai-showcase', label: 'AI & Agent Architecture', category: 'Section' },
  { id: 'certificates', label: 'Professional Certificates', category: 'Section' },
  { id: 'github', label: 'GitHub Dashboard', category: 'Section' },
  { id: 'lab', label: 'ML Interactive Playground', category: 'Section' },
  { id: 'resume', label: 'Resume & Profile', category: 'Section' },
  { id: 'contact', label: 'Contact', category: 'Section' },
];

export default function CommandPalette({ activeSection, isOpen, onClose, onThemeToggle, theme }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  const items = useMemo(() => {
    const list = [
      ...navigation.map(n => ({
        ...n,
        type: 'navigation',
        icon: Compass,
        action: () => {
          const target = document.getElementById(n.id);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          onClose();
        }
      })),
      ...PROJECTS.map(p => ({
        id: `proj-${p.slug}`,
        label: p.title,
        category: `Project (${p.label})`,
        type: 'project',
        icon: FolderGit2,
        action: () => {
          const target = document.getElementById('projects');
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          onClose();
        }
      })),
      ...certificates.map(c => ({
        id: `cert-${c.id}`,
        label: `${c.title} — ${c.issuer}`,
        category: `Certificate (${c.category})`,
        type: 'certificate',
        icon: Award,
        action: () => {
          const target = document.getElementById('certificates');
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          onClose();
        }
      })),
      {
        id: 'action-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        category: 'Action',
        type: 'action',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          if (onThemeToggle) onThemeToggle();
          onClose();
        }
      },
      {
        id: 'action-resume',
        label: 'Download Resume (PDF)',
        category: 'Action',
        type: 'action',
        icon: Download,
        action: () => {
          window.open(PROFILE.resume, '_blank');
          onClose();
        }
      },
      {
        id: 'action-github',
        label: 'View GitHub Profile (@awaiskhan123-bot)',
        category: 'Action',
        type: 'action',
        icon: ExternalLink,
        action: () => {
          window.open(SOCIALS.github, '_blank');
          onClose();
        }
      },
      {
        id: 'action-email',
        label: `Email Awais (${PROFILE.email})`,
        category: 'Action',
        type: 'action',
        icon: Mail,
        action: () => {
          window.location.href = `mailto:${PROFILE.email}`;
          onClose();
        }
      }
    ];

    if (!query.trim()) return list;
    const term = query.toLowerCase();
    return list.filter(item =>
      item.label.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term) ||
      (item.id && item.id.toLowerCase().includes(term))
    );
  }, [query, onClose, onThemeToggle, theme]);

  if (!isOpen) return null;

  return (
    <div className="command-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Global search command palette">
      <div className="command-panel glass-panel" onClick={(event) => event.stopPropagation()}>
        <div className="command-input-wrap">
          <Search size={18} className="command-search-icon" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type to search sections, projects, certificates, or actions..."
            autoFocus
            aria-label="Search prompt"
          />
          <button type="button" className="command-close-btn" onClick={onClose} aria-label="Close command palette">
            <X size={16} />
          </button>
        </div>

        <div className="command-list">
          {items.length === 0 ? (
            <div className="command-empty">No results found for &ldquo;{query}&rdquo;</div>
          ) : (
            items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`command-item ${activeSection === item.id ? 'active' : ''}`}
                  onClick={item.action}
                >
                  <div className="command-item-left">
                    <Icon size={16} className="command-item-icon" />
                    <span>{item.label}</span>
                  </div>
                  <span className="command-kbd">{item.category}</span>
                </button>
              );
            })
          )}
        </div>

        <footer className="command-footer">
          <span><kbd>Esc</kbd> to close</span>
          <span><kbd>Ctrl+K</kbd> to toggle</span>
        </footer>
      </div>
    </div>
  );
}
