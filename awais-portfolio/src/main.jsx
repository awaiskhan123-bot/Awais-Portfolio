import React from 'react';
import ReactDOM from 'react-dom/client';

// Global styles are imported once, here (removed from App.jsx)
import './styles.css';
import App from './App';

// Apply the saved theme before the first paint to avoid a dark/light flash
try {
  const saved = localStorage.getItem('portfolio-theme');
  document.documentElement.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');
} catch {
  document.documentElement.setAttribute('data-theme', 'dark');
}

// Last-resort safety net: if the whole app crashes, show a readable message instead of a blank page
class RootErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Portfolio crashed:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="section-error glass-panel" role="alert" style={{ marginTop: '20vh' }}>
        <h2>Something went wrong</h2>
        <p>The portfolio could not be displayed. Reloading the page usually fixes this.</p>
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
          Reload page
        </button>
      </div>
    );
  }
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root was not found. Check that index.html contains <div id="root"></div>.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </React.StrictMode>
);