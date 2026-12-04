import React, { useMemo, useRef, useState } from 'react';
import { Shuffle, RotateCcw, Trash2, Info, Sparkles } from 'lucide-react';

/* Ridge Regression Playground: in-browser live mathematical modeling */

const W = 640;
const H = 380;
const PAD = { l: 48, r: 16, t: 16, b: 42 };
const PLOT_W = W - PAD.l - PAD.r;
const PLOT_H = H - PAD.t - PAD.b;
const sx = (x) => PAD.l + (x / 100) * PLOT_W;
const sy = (y) => H - PAD.b - (y / 100) * PLOT_H;

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let uid = 0;
function makeData(seed) {
  const rand = mulberry32(seed);
  const slope = 0.45 + rand() * 0.7;
  const intercept = 6 + rand() * 18;
  return Array.from({ length: 14 }, () => {
    const x = 6 + rand() * 88;
    const y = slope * x + intercept + (rand() - 0.5) * 26;
    return { id: ++uid, x, y: Math.min(Math.max(y, 3), 97) };
  });
}

function fit(points, lambda) {
  const n = points.length;
  if (n < 2) return null;
  const mx = points.reduce((s, p) => s + p.x, 0) / n;
  const my = points.reduce((s, p) => s + p.y, 0) / n;
  let sxx = 0;
  let sxy = 0;
  points.forEach((p) => {
    sxx += (p.x - mx) ** 2;
    sxy += (p.x - mx) * (p.y - my);
  });
  if (sxx === 0) return null;
  const slope = sxy / (sxx + lambda); // Ridge penalty shrinks slope toward 0
  const b = my - slope * mx;
  let ssRes = 0;
  let ssTot = 0;
  points.forEach((p) => {
    ssRes += (p.y - (slope * p.x + b)) ** 2;
    ssTot += (p.y - my) ** 2;
  });
  return {
    slope,
    b,
    r2: ssTot === 0 ? 1 : 1 - ssRes / ssTot,
    rmse: Math.sqrt(ssRes / n)
  };
}

export default function Playground() {
  const [points, setPoints] = useState(() => makeData(7));
  const [lambda, setLambda] = useState(0);
  const [showResiduals, setShowResiduals] = useState(true);
  const [probe, setProbe] = useState(60);
  const seed = useRef(7);
  const svg = useRef(null);

  const model = useMemo(() => fit(points, lambda), [points, lambda]);
  const predict = (x) => (model ? model.slope * x + model.b : null);

  const addPoint = (e) => {
    if (!svg.current) return;
    const r = svg.current.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const py = ((e.clientY - r.top) / r.height) * H;
    const x = ((px - PAD.l) / PLOT_W) * 100;
    const y = ((H - PAD.b - py) / PLOT_H) * 100;
    if (x < 0 || x > 100 || y < 0 || y > 100) return;
    setPoints((ps) => [...ps, { id: ++uid, x, y }]);
  };

  const removePoint = (id) => setPoints((ps) => ps.filter((p) => p.id !== id));

  const shuffle = () => {
    seed.current += 1;
    setPoints(makeData(seed.current * 13));
  };

  const resetAll = () => {
    seed.current = 7;
    setPoints(makeData(7));
    setLambda(0);
    setProbe(60);
    setShowResiduals(true);
  };

  const yHat = predict(probe);

  return (
    <section id="lab" className="section-shell reveal-on-scroll">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Interactive Machine Learning</span>
          <h2>Ridge Regression Live Laboratory</h2>
          <p className="section-desc">
            Explore regularization mathematics in real time. Click anywhere on the coordinate plane to plot data points, drag the L2 penalty slider (λ), and observe how regularization shrinks the slope toward zero to avoid overfitting.
          </p>
        </div>

        <div className="lab glass-panel">
          {/* Interactive SVG Plot */}
          <div className="lab-visual-wrap">
            <svg
              ref={svg}
              className="lab-plot"
              viewBox={`0 0 ${W} ${H}`}
              role="group"
              aria-label="Scatter plot. Click to add a data point."
              onClick={addPoint}
            >
              <defs>
                <clipPath id="plot-clip">
                  <rect x={PAD.l} y={PAD.t} width={PLOT_W} height={PLOT_H} />
                </clipPath>
              </defs>

              {/* Grid Lines and Axis Markers */}
              {[0, 25, 50, 75, 100].map((t) => (
                <g key={t} className="lab-grid">
                  <line x1={sx(0)} x2={sx(100)} y1={sy(t)} y2={sy(t)} />
                  <line x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(100)} />
                  <text x={PAD.l - 8} y={sy(t) + 4} textAnchor="end">{t}</text>
                  <text x={sx(t)} y={H - PAD.b + 18} textAnchor="middle">{t}</text>
                </g>
              ))}
              <text className="lab-axis" x={PAD.l + PLOT_W / 2} y={H - 6} textAnchor="middle">Feature Size (x)</text>
              <text className="lab-axis" transform={`translate(14 ${PAD.t + PLOT_H / 2}) rotate(-90)`} textAnchor="middle">Target Value (y)</text>

              {/* Residual Lines & Regression Line */}
              <g clipPath="url(#plot-clip)">
                {model && showResiduals &&
                  points.map((p) => (
                    <line key={p.id} className="lab-resid" x1={sx(p.x)} x2={sx(p.x)} y1={sy(p.y)} y2={sy(predict(p.x))} />
                  ))}
                {model && (
                  <>
                    <line className="lab-line" x1={sx(0)} y1={sy(predict(0))} x2={sx(100)} y2={sy(predict(100))} />
                    <line className="lab-probe" x1={sx(probe)} x2={sx(probe)} y1={sy(0)} y2={sy(100)} />
                    <circle className="lab-probe-dot" cx={sx(probe)} cy={sy(yHat)} r="6" />
                  </>
                )}
              </g>

              {/* Data Points */}
              {points.map((p) => (
                <circle
                  key={p.id}
                  className="lab-point"
                  cx={sx(p.x)}
                  cy={sy(p.y)}
                  r="5.5"
                  tabIndex={0}
                  role="button"
                  aria-label={`Remove point at ${p.x.toFixed(0)}, ${p.y.toFixed(0)}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    removePoint(p.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Delete' || e.key === 'Backspace') {
                      e.preventDefault();
                      removePoint(p.id);
                    }
                  }}
                />
              ))}
            </svg>
            <div className="lab-plot-hint">
              <span><Sparkles size={13} /> Click plot to add points • Click any point to remove it</span>
            </div>
          </div>

          {/* Controls & Statistics Panel */}
          <div className="lab-panel">
            <dl className="lab-stats" aria-live="polite">
              <div className="lab-stat-item">
                <dt>Fitted Equation</dt>
                <dd>
                  {model
                    ? `y = ${model.slope.toFixed(2)}x ${model.b < 0 ? '−' : '+'} ${Math.abs(model.b).toFixed(1)}`
                    : 'Add ≥ 2 points'}
                </dd>
              </div>
              <div className="lab-stat-item">
                <dt>R² Score</dt>
                <dd>{model ? model.r2.toFixed(3) : '—'}</dd>
              </div>
              <div className="lab-stat-item">
                <dt>RMSE</dt>
                <dd>{model ? model.rmse.toFixed(2) : '—'}</dd>
              </div>
              <div className="lab-stat-item">
                <dt>Samples (N)</dt>
                <dd>{points.length}</dd>
              </div>
            </dl>

            <div className="lab-controls">
              <label className="range">
                <div className="range-label">
                  <span>Regularization Penalty (λ):</span>
                  <strong>{lambda.toLocaleString()}</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20000"
                  step="250"
                  value={lambda}
                  onChange={(e) => setLambda(Number(e.target.value))}
                  aria-label="Regularization lambda"
                />
              </label>

              <label className="range">
                <div className="range-label">
                  <span>Probe Value (x):</span>
                  <strong>{probe} {yHat !== null ? `→ ŷ = ${yHat.toFixed(1)}` : ''}</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={probe}
                  onChange={(e) => setProbe(Number(e.target.value))}
                  aria-label="Probe size value"
                />
              </label>

              <label className="check">
                <input
                  type="checkbox"
                  checked={showResiduals}
                  onChange={(e) => setShowResiduals(e.target.checked)}
                />
                <span>Display Residual Error Lines (y − ŷ)</span>
              </label>
            </div>

            <div className="lab-actions">
              <button type="button" className="secondary-button btn-sm" onClick={shuffle}>
                <Shuffle size={14} /> New Random Dataset
              </button>
              <button type="button" className="secondary-button btn-sm" onClick={resetAll}>
                <RotateCcw size={14} /> Reset Defaults
              </button>
              <button type="button" className="secondary-button btn-sm btn-danger" onClick={() => setPoints([])}>
                <Trash2 size={14} /> Clear Plot
              </button>
            </div>

            <div className="lab-theory-card">
              <div className="theory-head">
                <Info size={14} />
                <span>How Ridge Regularization Works</span>
              </div>
              <p>
                Ridge adds an L2 loss penalty: <code>Loss = MSE + λ ∑ w²</code>. As λ increases, the effective slope is shrunk towards zero, smoothing predictions and reducing variance on noisy real-world data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
