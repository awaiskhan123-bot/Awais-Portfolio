
import React, { useCallback, useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
// import AIAgentShowcase from './components/AIAgentShowcase';
import Certificates from './components/Certificates';
import GithubLive from './components/GithubLive';
// import Playground from './components/Playground';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatAgent from './components/ChatAgent';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import CommandPalette from './components/CommandPalette';

const THEME_KEY = 'portfolio-theme';

const REVEAL_SELECTOR =
  '.reveal-on-scroll, .glass-panel, .project-card, .certificate-card, .timeline-item, .contact-item, .stat-card, .case-study-detail';

// Safe localStorage read
function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);


    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }

  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState('home');
  const [commandOpen, setCommandOpen] = useState(false);

  const closeCommand = useCallback(() => {
    setCommandOpen(false);
  }, []);

  // Apply and persist theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (event) => {
      const key =
        typeof event.key === 'string'
          ? event.key.toLowerCase()
          : '';

      if ((event.ctrlKey || event.metaKey) && key === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (key === 'escape') {
        setCommandOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Lock scrolling only while command palette is open
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;

    if (!commandOpen) {
      body.style.overflow = '';
      html.style.overflow = '';
      return;
    }

    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;

    body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';

    return () => {
      body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
    };
  }, [commandOpen]);

  // Track active section
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-45% 0px -50% 0px',
        threshold: 0
      }
    );

    document
      .querySelectorAll('main section[id]')
      .forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  // Simplified scroll reveal: make elements visible immediately
  // Temporary diagnostic change to test the blinking issue
  useEffect(() => {
    const revealElements = document.querySelectorAll(REVEAL_SELECTOR);

    revealElements.forEach((element) => {
      element.classList.add('is-visible');
    });
  }, []);

  // Theme toggle
  const toggleTheme = useCallback(() => {
    setTheme((prev) =>
      prev === 'dark' ? 'light' : 'dark'
    );
  }, []);

  return (
    <>
      <ScrollProgress />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main className="page-shell">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <CaseStudies />
        {/* <AIAgentShowcase /> */}
        <Certificates />
        <GithubLive />
        <Resume />
        <Contact />
      </main>

      <Footer />

      <BackToTop />

      <CommandPalette
        activeSection={activeSection}
        isOpen={commandOpen}
        onClose={closeCommand}
        onThemeToggle={toggleTheme}
        theme={theme}
      />

      <ChatAgent />
    </>
  );
}
