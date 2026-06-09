import React, { useEffect, useState } from 'react';
import type { Insight, Persona } from '../types';
import { AlertTriangle, AlertCircle, Calendar, Check, CornerDownRight, ShieldCheck } from 'lucide-react';

interface InsightExplorerProps {
  persona: Persona;
  selectedInsight: Insight | null;
  onSelectInsight: (insight: Insight) => void;
  onAction: (insightId: string, action: 'agreed' | 'disagreed' | 'snoozed') => void;
}

export const InsightExplorer: React.FC<InsightExplorerProps> = ({
  persona,
  selectedInsight,
  onSelectInsight,
  onAction
}) => {
  const [userFeedback, setUserFeedback] = useState<'agreed' | 'disagreed' | 'snoozed' | null>(selectedInsight?.actionTaken || null);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [showLogForm, setShowLogForm] = useState(false);
  const [logHours, setLogHours] = useState('restless');
  const [logNotes, setLogNotes] = useState('');
  const [logSuccess, setLogSuccess] = useState(false);

  const insight = selectedInsight ?? persona.insights[0] ?? null;

  useEffect(() => {
    setUserFeedback(insight?.actionTaken || null);
    setHoveredPoint(null);
    setShowLogForm(false);
    setLogSuccess(false);
    setLogNotes('');
    setLogHours('restless');
  }, [insight?.id]);

  if (!insight) {
    return (
      <div className="insight-explorer-empty card-dark animate-fade-in">
        <h2 className="text-lg font-semibold">Insight Explorer</h2>
        <p className="text-secondary text-sm mt-2">No insights are available for this persona.</p>
      </div>
    );
  }

  const width = 560;
  const height = 280;
  const padding = 42;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const chartRange = Math.max(insight.evidenceData.length - 1, 1);
  const maxPrimary = Math.max(...insight.evidenceData.map(point => point.primary), 1);
  const minPrimary = Math.min(0, ...insight.evidenceData.map(point => point.primary));
  const valueRange = maxPrimary - minPrimary || 1;

  const getPointPosition = (index: number, value: number) => {
    const x = padding + (index / chartRange) * chartWidth;
    const y = padding + chartHeight * (1 - (value - minPrimary) / valueRange);
    return { x, y };
  };

  const handleFeedback = (action: 'agreed' | 'disagreed' | 'snoozed') => {
    setUserFeedback(action);
    onAction(insight.id, action);
  };

  const handleManualLog = (event: React.FormEvent) => {
    event.preventDefault();
    setLogSuccess(true);
  };

  const chartPath = insight.evidenceData
    .map((point, index) => {
      const { x, y } = getPointPosition(index, point.primary);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <section className="insight-explorer-page animate-fade-in">
      <div className="insight-explorer-header">
        <div>
          <p className="section-kicker">Insight Explorer</p>
          <h1 className="insight-explorer-title">{persona.name}</h1>
          <p className="insight-explorer-subtitle">Browse active insights, inspect supporting evidence, and resolve uncertainty without leaving the page.</p>
        </div>

        <div className="insight-persona-chip card-dark">
          <span className="text-2xl">{persona.avatar}</span>
          <div>
            <p className="text-sm font-semibold m-0">{persona.role}</p>
            <p className="text-3xs text-secondary m-0 mt-0.5">{persona.insights.length} active insights</p>
          </div>
        </div>
      </div>

      <div className="insight-explorer-shell">
        <aside className="insight-list-panel card-dark">
          <div className="insight-list-panel-header">
            <h2 className="text-sm font-semibold m-0">Active insights</h2>
            <span className="badge badge-success">{persona.insights.length}</span>
          </div>

          <div className="insight-list">
            {persona.insights.map(item => {
              const isSelected = item.id === insight.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`insight-list-item ${isSelected ? 'active' : ''}`}
                  onClick={() => onSelectInsight(item)}
                >
                  <div className="insight-list-item-top">
                    <span className={`badge badge-${item.category}`}>{item.category.toUpperCase()}</span>
                    <span className="insight-confidence">
                      <ShieldCheck size={12} />
                      {item.confidence}%
                    </span>
                  </div>

                  <h3 className="insight-list-title">{item.title}</h3>
                  <p className="insight-list-summary">{item.summary}</p>

                  <div className="insight-list-footer">
                    <span className="text-3xs text-secondary">{item.evidenceData.length} evidence points</span>
                    {item.actionTaken ? <span className="badge badge-success">Feedback recorded</span> : <span className="text-3xs text-primary">Open detail</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <article className="insight-detail-panel card-dark">
          <div className="insight-detail-header">
            <div className="insight-detail-meta-row">
              <span className={`badge badge-${insight.category}`}>{insight.category.toUpperCase()}</span>
              <span className="insight-confidence">
                <ShieldCheck size={12} />
                {insight.confidence}% confidence
              </span>
            </div>

            <div>
              <h2 className="insight-detail-title">{insight.title}</h2>
              <p className="insight-detail-summary">{insight.summary}</p>
            </div>
          </div>

          <div className="insight-detail-grid">
            <section className="detail-section detail-section-wide">
              <h3 className="detail-section-title">Explanation</h3>
              <p className="detail-body">{insight.description}</p>
            </section>

            <section className="detail-section">
              <h3 className="detail-section-title">Signal quality</h3>
              <ul className="detail-list">
                {insight.confidenceDetails.map(detail => (
                  <li key={detail} className="detail-list-item">
                    <CornerDownRight size={12} className="text-primary" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="detail-section evidence-section">
            <div className="detail-section-header">
              <h3 className="detail-section-title">{insight.evidenceTitle}</h3>
              <span className="text-3xs text-secondary">Interactive SVG chart</span>
            </div>

            <div className="chart-container chart-container-wide">
              <svg viewBox={`0 0 ${width} ${height}`} className="svg-chart">
                {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
                  const y = padding + chartHeight * (1 - ratio);
                  return (
                    <g key={index}>
                      <line
                        x1={padding}
                        y1={y}
                        x2={width - padding}
                        y2={y}
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={padding - 10}
                        y={y + 4}
                        textAnchor="end"
                        className="chart-axis-text"
                      >
                        {Math.round(minPrimary + ratio * valueRange)}
                      </text>
                    </g>
                  );
                })}

                {insight.evidenceData.map((point, index) => {
                  const { x } = getPointPosition(index, point.primary);
                  return (
                    <text
                      key={point.label}
                      x={x}
                      y={height - padding + 20}
                      textAnchor="middle"
                      className="chart-axis-text"
                    >
                      {point.label}
                    </text>
                  );
                })}

                <path
                  d={chartPath}
                  fill="none"
                  stroke={`var(--color-${insight.category})`}
                  strokeWidth="3"
                  className="chart-line"
                />

                {insight.evidenceData.map((point, index) => {
                  const { x, y } = getPointPosition(index, point.primary);
                  const isHovered = hoveredPoint === index;

                  return (
                    <g
                      key={point.label}
                      onMouseEnter={() => setHoveredPoint(index)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isHovered ? 8 : 5}
                        fill={`var(--color-${insight.category})`}
                        stroke="white"
                        strokeWidth={isHovered ? 3 : 1.5}
                        className="chart-dot"
                      />
                      {isHovered && (
                        <g>
                          <rect
                            x={x - 52}
                            y={y - 38}
                            width="104"
                            height="28"
                            rx="5"
                            fill="rgba(0, 0, 0, 0.88)"
                            stroke="rgba(255,255,255,0.15)"
                          />
                          <text
                            x={x}
                            y={y - 20}
                            textAnchor="middle"
                            fill="white"
                            fontSize="11px"
                            fontWeight="bold"
                          >
                            {point.primary} {insight.category === 'sleep' ? 'mins' : 'pts'}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="chart-caption text-center text-xs text-secondary">{insight.evidenceLabelX}</p>
          </section>

          <div className="insight-detail-grid">
            <section className="detail-section detail-section-wide uncertainty-card">
              <div className="detail-section-header">
                <h3 className="detail-section-title text-warning flex items-center gap-2">
                  <AlertTriangle size={14} />
                  Data uncertainty and missing windows
                </h3>
                <span className="text-3xs text-secondary">{insight.marginOfError}</span>
              </div>

              <p className="detail-body text-secondary">{insight.missingDataDescription}</p>

              <button
                type="button"
                className="btn btn-outline btn-sm mt-4"
                onClick={() => setShowLogForm(previous => !previous)}
              >
                <Calendar size={14} className="mr-1" />
                {showLogForm ? 'Hide data correction form' : 'Correct data gaps / log manually'}
              </button>

              {showLogForm && (
                <form className="manual-log-card" onSubmit={handleManualLog}>
                  {logSuccess ? (
                    <div className="manual-log-success">
                      <Check size={32} className="text-success" />
                      <h4 className="text-success font-semibold m-0">Data logged successfully</h4>
                      <p className="text-3xs text-secondary m-0 mt-1">Recomputing the confidence baseline for this insight.</p>
                    </div>
                  ) : (
                    <>
                      <p className="text-3xs text-secondary m-0">
                        Fill in the missing window so the model can reduce uncertainty without interrupting the dashboard flow.
                      </p>

                      <div className="form-group">
                        <label className="label-text">Estimated state during gap</label>
                        <select className="select-input" value={logHours} onChange={event => setLogHours(event.target.value)}>
                          <option value="restless">Restless sleep</option>
                          <option value="sound">Sound sleep</option>
                          <option value="awake">Awake / working</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="label-text">Additional context</label>
                        <textarea
                          className="text-input"
                          rows={3}
                          placeholder="Optional notes about the missing window"
                          value={logNotes}
                          onChange={event => setLogNotes(event.target.value)}
                        />
                      </div>

                      <button type="submit" className="btn btn-primary btn-sm">Save correction</button>
                    </>
                  )}
                </form>
              )}
            </section>

            <section className="detail-section">
              <h3 className="detail-section-title">Supporting signals</h3>
              <ul className="detail-list">
                {insight.confidenceDetails.map(detail => (
                  <li key={detail} className="detail-list-item">
                    <AlertCircle size={12} className="text-primary" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="feedback-panel card-dark">
            <div>
              <h3 className="detail-section-title m-0">User feedback</h3>
              <p className="text-3xs text-secondary mt-1">Does this match your experience?</p>
            </div>

            <div className="feedback-buttons">
              <button
                type="button"
                className={`btn btn-sm flex-1 ${userFeedback === 'agreed' ? 'btn-success' : 'btn-ghost'}`}
                onClick={() => handleFeedback('agreed')}
              >
                <Check size={14} className="mr-1" /> Accurate
              </button>
              <button
                type="button"
                className={`btn btn-sm flex-1 ${userFeedback === 'disagreed' ? 'btn-error' : 'btn-ghost'}`}
                onClick={() => handleFeedback('disagreed')}
              >
                Disagree
              </button>
              <button
                type="button"
                className={`btn btn-sm flex-1 ${userFeedback === 'snoozed' ? 'btn-warning' : 'btn-ghost'}`}
                onClick={() => handleFeedback('snoozed')}
              >
                Snooze 7d
              </button>
            </div>

            {userFeedback && (
              <p className="text-center text-xs text-success m-0 mt-3 animate-fade-in">
                Feedback recorded and will refine the baseline.
              </p>
            )}
          </section>
        </article>
      </div>
    </section>
  );
};
