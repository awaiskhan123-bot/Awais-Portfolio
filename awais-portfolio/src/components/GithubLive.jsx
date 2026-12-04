import React, { useEffect, useState } from 'react';
import {
  Star,
  GitFork,
  Users,
  BookOpen,
  Clock,
  AlertTriangle,
  ExternalLink,
  Github,
  Code2
} from 'lucide-react';

import { GITHUB_USER, SOCIALS } from '../data';

const CACHE_KEY = `gh-${GITHUB_USER}-v4`;
const TTL = 10 * 60 * 1000;

const LANG_COLORS = {
  Python: '#3776AB',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  CSS: '#1572B6',
  HTML: '#E34F26',
  Jupyter: '#F37626',
  Shell: '#89E051',
  C: '#555555',
  'C++': '#F34B7D',
};

/* ==========================================================
   PROJECTS — paste your GitHub repo link in every `url`
   Set `pushed` to a date like '2026-11-20T00:00:00Z' to show
   "x days ago", or leave it as null to hide the time.
   ========================================================== */
const PROJECTS = [
  {
    name: 'SafePath AI: Multimodal Assistive Navigation System',
    url: 'https://github.com/awaiskhan123-bot/SafePath-AI-FYP-',
    description:
      'AI-powered multimodal assistive navigation system for visually impaired users, integrating YOLO11 object detection, Flutter, FastAPI, and GPS-based navigation to support safer and more independent mobility.',
    language: 'Dart',
    stars: 0,
    forks: 0,
    pushed: null,
  },
  {
    name: 'AutoGuard AI: Predictive Failure Detection',
    url: 'https://github.com/awaiskhan123-bot/AutoGuard-AI',
    description:
      'Machine learning system that predicts equipment failures before they happen, enabling proactive maintenance.',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushed: null,
  },
  {
    name: 'AI House Price Predictor',
    url: 'https://github.com/awaiskhan123-bot/AI-House-Price-Predictor',
    description:
      'Machine learning model that estimates property prices from features such as location, size and amenities.',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushed: null,
  },
  {
    name: 'CardioAI: Heart Disease Prediction',
    url: 'https://github.com/awaiskhan123-bot/AI-based-Heart_Disease_Predictor',
    description:
      'Machine learning model that predicts heart disease risk from patient health indicators.',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushed: null,
  },
  {
    name: 'Facial Attendance Recognition System',
    url: 'https://github.com/awaiskhan123-bot/Facial-Attendance-Recognition-System',
    description:
      'Computer vision system that recognizes faces to mark attendance automatically.',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushed: null,
  },
  {
    name: 'CineMatch: Movie Recommendation System',
    url: 'https://github.com/awaiskhan123-bot/Movies-Recommender-System',
    description:
      'Recommendation engine that suggests movies based on user preferences and content similarity.',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushed: null,
  },
];

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);

  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;

  return `${Math.floor(days / 365)} years ago`;
}

function summarise(user, repos) {
  const own = repos.filter((r) => !r.fork);
  const langs = {};

  own.forEach((r) => {
    if (r.language) {
      langs[r.language] = (langs[r.language] || 0) + 1;
    }
  });

  const total = Object.values(langs).reduce((a, b) => a + b, 0) || 1;

  return {
    repos: user.public_repos,
    followers: user.followers,
    stars: own.reduce((s, r) => s + r.stargazers_count, 0),
    avatar: user.avatar_url,

    languages: Object.entries(langs)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, n]) => ({
        name,
        pct: Math.round((n / total) * 100),
      })),

    latest: PROJECTS,
  };
}

function StatBadge({ icon: Icon, label, value }) {
  return (
    <div className="gh-stat-badge glass-panel">
      <div className="gh-stat-icon">
        <Icon size={20} />
      </div>

      <div className="gh-stat-info">
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

export default function GithubLive() {
  const [state, setState] = useState({
    status: 'loading',
    data: null,
  });

  useEffect(() => {
    try {
      const cached = JSON.parse(
        sessionStorage.getItem(CACHE_KEY) || 'null'
      );

      if (cached && Date.now() - cached.at < TTL) {
        setState({
          status: 'ready',
          data: { ...cached.data, latest: PROJECTS },
        });
        return undefined;
      }
    } catch {
      // Ignore cache read errors
    }

    const ctrl = new AbortController();

    const get = (url) =>
      fetch(url, { signal: ctrl.signal }).then((r) => {
        if (!r.ok) {
          throw new Error(`GitHub responded ${r.status}`);
        }
        return r.json();
      });

    Promise.all([
      get(`https://api.github.com/users/${GITHUB_USER}`),
      get(
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`
      ),
    ])
      .then(([user, repos]) => {
        const data = summarise(user, repos);

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              at: Date.now(),
              data,
            })
          );
        } catch {
          // Ignore cache write errors
        }

        setState({
          status: 'ready',
          data,
        });
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setState({
            status: 'error',
            data: null,
          });
        }
      });

    return () => ctrl.abort();
  }, []);

  const { status, data } = state;

  return (
    <section
      id="github"
      className="section-shell reveal-on-scroll"
    >
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="eyebrow">Open-Source Activity</span>

          <h2>GitHub Developer Dashboard</h2>

          <p className="section-desc">
            Explore my open-source contributions, programming
            languages, public repositories, and development activity.
          </p>
        </div>

        {/* Main Dashboard */}
        <div className="gh-wrapper glass-panel">

          {/* Profile Header */}
          <div className="gh-head">

            <div className="gh-profile">

              {data?.avatar ? (
                <img
                  src={data.avatar}
                  alt={`${GITHUB_USER} GitHub avatar`}
                  className="gh-avatar"
                />
              ) : (
                <div className="gh-avatar gh-avatar-fallback">
                  <Github size={27} />
                </div>
              )}

              <div className="gh-profile-info">
                <span className="gh-profile-label">
                  Developer Profile
                </span>

                <h3>@{GITHUB_USER}</h3>

                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-profile-link"
                >
                  View GitHub Profile
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            <div className={`gh-status-indicator ${status}`}>
              <span className="status-dot" />

              {status === 'ready'
                ? 'API Connected'
                : status === 'error'
                  ? 'Connection Failed'
                  : 'Syncing Data'}
            </div>

          </div>

          {/* Loading State */}
          {status === 'loading' && (
            <div
              className="gh-loading"
              aria-busy="true"
              aria-label="Loading GitHub data"
            >
              <div className="gh-skeleton" />
              <div className="gh-skeleton short" />
              <div className="gh-skeleton" />
            </div>
          )}

          {/* Error State */}
          {status === 'error' && (
            <div className="gh-error glass-panel">
              <AlertTriangle size={28} />

              <h4>Unable to Load GitHub Data</h4>

              <p>
                GitHub API could not respond. Please check your
                connection or visit my GitHub profile directly.
              </p>

              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button btn-sm"
              >
                Visit GitHub Profile
                <ExternalLink size={14} />
              </a>
            </div>
          )}

          {/* Dashboard Content */}
          {status === 'ready' && data && (
            <div className="gh-dashboard">

              {/* Statistics */}
              <div className="gh-stats-row">

                <StatBadge
                  icon={BookOpen}
                  label="Public Repositories"
                  value={data.repos}
                />

                <StatBadge
                  icon={Users}
                  label="Followers"
                  value={data.followers}
                />

                <StatBadge
                  icon={Star}
                  label="Total Stars"
                  value={data.stars}
                />

              </div>

              {/* Main Grid */}
              <div className="gh-grid">

                {/* Programming Languages */}
                <div className="gh-left">

                  <div className="langs glass-panel">

                    <div className="gh-subheading">
                      <div className="gh-subheading-icon">
                        <Code2 size={17} />
                      </div>

                      <div>
                        <h4>Programming Languages</h4>
                        <p>Repository language distribution</p>
                      </div>
                    </div>

                    {data.languages.length > 0 ? (
                      <>
                        <div
                          className="lang-bar"
                          role="img"
                          aria-label={data.languages
                            .map(
                              (l) => `${l.name} ${l.pct}%`
                            )
                            .join(', ')}
                        >
                          {data.languages.map((l) => (
                            <span
                              key={l.name}
                              style={{
                                flexGrow: l.pct,
                                background:
                                  LANG_COLORS[l.name] ||
                                  'var(--accent-primary)',
                              }}
                              title={`${l.name}: ${l.pct}%`}
                            />
                          ))}
                        </div>

                        <ul className="lang-legend">
                          {data.languages.map((l) => (
                            <li key={l.name}>
                              <span
                                className="lang-dot"
                                style={{
                                  background:
                                    LANG_COLORS[l.name] ||
                                    'var(--accent-primary)',
                                }}
                              />

                              <span className="lang-name">
                                {l.name}
                              </span>

                              <em>{l.pct}%</em>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="gh-empty">
                        No language data available yet.
                      </p>
                    )}

                  </div>
                </div>

                {/* Recent Repositories */}
                <div className="gh-right">

                  <div className="gh-repos-heading">
                    <div>
                      <h4>Recent Repositories</h4>
                      <p>Recently updated projects</p>
                    </div>

                    <Github size={21} />
                  </div>

                  {data.latest.length > 0 ? (
                    <ul className="repo-list">
                      {data.latest.map((r) => (
                        <li
                          key={r.name}
                          className="repo-item glass-panel"
                        >
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="repo-link"
                          >
                            <div className="repo-top">
                              <span className="repo-name">
                                {r.name}
                              </span>

                              <ExternalLink
                                size={14}
                                className="repo-external"
                              />
                            </div>

                            <span className="repo-desc">
                              {r.description ||
                                'No description provided for this repository.'}
                            </span>

                            <div className="repo-footer">

                              <div className="repo-meta">
                                {r.language && (
                                  <span className="repo-lang">
                                    <span
                                      className="lang-dot"
                                      style={{
                                        background:
                                          LANG_COLORS[r.language] ||
                                          'var(--accent-primary)',
                                      }}
                                    />
                                    {r.language}
                                  </span>
                                )}

                                <span>
                                  <Star size={13} />
                                  {r.stars}
                                </span>

                                <span>
                                  <GitFork size={13} />
                                  {r.forks}
                                </span>
                              </div>

                              {r.pushed && (
                                <span className="repo-time">
                                  <Clock size={12} />
                                  {timeAgo(r.pushed)}
                                </span>
                              )}

                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="gh-empty">
                      No public repositories found.
                    </p>
                  )}

                </div>
              </div>

              {/* Dashboard Footer */}
              <div className="gh-dashboard-footer">
                <span>
                  <span className="status-dot" />
                  Live GitHub API Data
                </span>

                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore All Repositories
                  <ExternalLink size={13} />
                </a>
              </div>

            </div>
          )}
        </div>
      </div>
    </section>
  );
}