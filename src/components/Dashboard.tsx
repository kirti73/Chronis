import React, { useState } from 'react';
import type { Persona, Insight } from '../types';
import { ShieldCheck, ArrowUpRight, ArrowDownRight, Activity, Zap, Compass, Shield, ChevronDown, AlertCircle } from 'lucide-react';

interface DashboardProps {
  persona: Persona;
  allPersonas: Persona[];
  onSelectPersona: (id: string) => void;
  onSelectInsight: (insight: Insight) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  persona,
  allPersonas,
  onSelectPersona,
  onSelectInsight
}) => {
  const [showPersonaMenu, setShowPersonaMenu] = useState(false);
  const [showConfidenceDetail, setShowConfidenceDetail] = useState(false);

  const getMetricIcon = (type: string) => {
    switch (type) {
      case 'sleep': return <Zap size={18} className="text-sleep" />;
      case 'focus': return <Compass size={18} className="text-focus" />;
      case 'activity': return <Activity size={18} className="text-activity" />;
      case 'stress': return <Shield size={18} className="text-stress" />;
      default: return null;
    }
  };

  // Helper to draw mini sparkline
  const renderSparkline = (data: number[], colorVar: string) => {
    const w = 120;
    const h = 40;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const points = data.map((val, index) => {
      const x = (index / (data.length - 1)) * w;
      const y = h - ((val - min) / (max - min || 1)) * (h - 8) - 4;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg width={w} height={h} className="sparkline">
        <polyline
          fill="none"
          stroke={`var(${colorVar})`}
          strokeWidth="2"
          points={points}
        />
      </svg>
    );
  };

  // Helper to get status class
  const getStatusClass = (status: 'good' | 'warning' | 'critical') => {
    if (status === 'good') return 'badge-success';
    if (status === 'warning') return 'badge-warning';
    return 'badge-error';
  };

  // Calculate coordinates for circular progress bar
  const radius = 40;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (persona.overallConfidence / 100) * circumference;

  return (
    <div className="dashboard-container">
      {/* Top Header / Persona Switcher */}
      <div className="dashboard-header flex justify-between items-center mb-6">
        <div className="persona-selector-container">
          <button 
            className="persona-btn flex items-center gap-3 glassmorphic"
            onClick={() => setShowPersonaMenu(!showPersonaMenu)}
          >
            <span className="text-2xl">{persona.avatar}</span>
            <div className="text-left">
              <h2 className="persona-name text-md font-bold m-0">{persona.name}</h2>
              <p className="persona-role text-xs text-secondary">{persona.role}</p>
            </div>
            <ChevronDown size={16} className={`ml-2 transition-transform ${showPersonaMenu ? 'rotate-180' : ''}`} />
          </button>
          
          {showPersonaMenu && (
            <div className="persona-dropdown glassmorphic shadow-lg animate-fade-in">
              {allPersonas.map(p => (
                <div 
                  key={p.id}
                  className={`dropdown-item flex items-center gap-3 ${p.id === persona.id ? 'active' : ''}`}
                  onClick={() => {
                    onSelectPersona(p.id);
                    setShowPersonaMenu(false);
                  }}
                >
                  <span className="text-xl">{p.avatar}</span>
                  <div>
                    <div className="font-semibold text-sm">{p.name}</div>
                    <div className="text-xs text-secondary">{p.role}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="text-right hidden sm:block">
          <span className="text-xs text-secondary">Chronis Core Engine v2.4</span>
          <span className="badge badge-success ml-2">Active</span>
        </div>
      </div>

      <p className="persona-desc text-sm text-secondary mb-6 italic">"{persona.description}"</p>

      {/* Main Grid: Left is Key Metrics, Right is Confidence & Recent Changes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Metric Cards Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {persona.metrics.map((metric) => {
            const relatedInsight = persona.insights.find(ins => ins.category === metric.type);
            return (
              <div 
                key={metric.type} 
                className={`metric-card card-dark hover-trigger`}
                onClick={() => relatedInsight && onSelectInsight(relatedInsight)}
                style={{ cursor: relatedInsight ? 'pointer' : 'default' }}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span className="metric-icon-box">{getMetricIcon(metric.type)}</span>
                    <span className="text-xs font-semibold text-secondary">{metric.label}</span>
                  </div>
                  <span className={`badge ${getStatusClass(metric.status)}`}>
                    {metric.status === 'good' ? 'Optimal' : metric.status === 'warning' ? 'Monitor' : 'Critical'}
                  </span>
                </div>

                <div className="metric-value-container flex items-baseline gap-1 mt-4">
                  <span className="metric-value">{metric.value}</span>
                  <span className="metric-unit text-sm text-secondary">{metric.unit}</span>
                </div>

                <div className="flex justify-between items-end mt-2">
                  <div className={`flex items-center text-xs ${metric.isPositive ? 'text-success' : 'text-error'}`}>
                    {metric.isPositive ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
                    {metric.change}
                  </div>
                  <div className="sparkline-wrapper">
                    {renderSparkline(metric.trendData, `--color-${metric.type}`)}
                  </div>
                </div>
                {relatedInsight && (
                  <div className="card-hover-hint text-2xs text-primary font-semibold mt-3 text-right">
                    View detailed insight &rarr;
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Panel: Confidence Index & Recent Changes */}
        <div className="flex flex-col gap-6">
          {/* Confidence Gauge */}
          <div className="card-dark relative">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold m-0 flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-primary" />
                Model Confidence
              </h3>
              <button 
                onClick={() => setShowConfidenceDetail(!showConfidenceDetail)}
                className="text-2xs text-primary font-bold hover:underline"
              >
                {showConfidenceDetail ? 'Hide details' : 'Show details'}
              </button>
            </div>

            <div className="flex items-center gap-4">
              {/* Circular SVG Gauge */}
              <div className="relative w-20 h-20 shrink-0">
                <svg width="80" height="80">
                  <circle
                    stroke="rgba(255,255,255,0.05)"
                    fill="transparent"
                    strokeWidth={stroke}
                    r={normalizedRadius}
                    cx="40"
                    cy="40"
                  />
                  <circle
                    stroke="var(--color-primary)"
                    fill="transparent"
                    strokeWidth={stroke}
                    strokeDasharray={circumference + ' ' + circumference}
                    style={{ strokeDashoffset }}
                    strokeLinecap="round"
                    r={normalizedRadius}
                    cx="40"
                    cy="40"
                    transform="rotate(-90 40 40)"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col justify-center items-center">
                  <span className="text-lg font-bold text-white leading-none">{persona.overallConfidence}%</span>
                  <span className="text-3xs text-secondary mt-0.5">accuracy</span>
                </div>
              </div>

              <div>
                <p className="text-xs text-secondary leading-relaxed">
                  Calculated based on active input streams. Your baseline model is stable.
                </p>
              </div>
            </div>

            {/* Confidence Breakdown Drawer */}
            {showConfidenceDetail && (
              <div className="confidence-details-drawer mt-4 pt-4 border-t border-light space-y-3 animate-fade-in">
                <div className="space-y-1">
                  <div className="flex justify-between text-2xs">
                    <span className="text-secondary">Source Completeness</span>
                    <span className="text-white font-bold">{persona.confidenceBreakdown.sourceCompleteness}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${persona.confidenceBreakdown.sourceCompleteness}%` }}></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-2xs">
                    <span className="text-secondary">Sensor Reliability</span>
                    <span className="text-white font-bold">{persona.confidenceBreakdown.sensorReliability}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${persona.confidenceBreakdown.sensorReliability}%` }}></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-2xs">
                    <span className="text-secondary">Data Recency</span>
                    <span className="text-white font-bold">{persona.confidenceBreakdown.dataRecency}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${persona.confidenceBreakdown.dataRecency}%` }}></div>
                  </div>
                </div>

                <div className="bg-darker p-2.5 rounded-lg border border-light mt-2 flex items-start gap-2">
                  <AlertCircle size={14} className="text-warning shrink-0 mt-0.5" />
                  <p className="text-3xs text-secondary leading-normal m-0">
                    {persona.missingDataNotes}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Recent Changes Stream */}
          <div className="card-dark flex-1">
            <h3 className="text-sm font-semibold mb-4">Recent Behavioral Insights</h3>
            <div className="space-y-3">
              {persona.insights.map((insight) => (
                <div 
                  key={insight.id} 
                  className="recent-change-item hover-trigger flex gap-3 p-2.5 rounded-lg cursor-pointer hover:bg-hover transition-colors"
                  onClick={() => onSelectInsight(insight)}
                >
                  <span className={`change-bullet bullet-${insight.category} shrink-0 mt-1.5`}></span>
                  <div className="flex-1">
                    <h4 className="text-xs font-semibold text-white m-0 line-clamp-1">{insight.title}</h4>
                    <p className="text-3xs text-secondary mt-1 line-clamp-2">{insight.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
