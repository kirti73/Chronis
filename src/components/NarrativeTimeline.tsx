import React, { useState } from 'react';
import type { TimelineEvent, MetricType } from '../types';
import { Calendar, Activity, Zap, Shield, HelpCircle, AlertTriangle, ArrowUpRight, ArrowDownRight, Compass } from 'lucide-react';

interface NarrativeTimelineProps {
  events: TimelineEvent[];
}

export const NarrativeTimeline: React.FC<NarrativeTimelineProps> = ({ events }) => {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(events[events.length - 1]?.id || null);

  const getIcon = (type: MetricType) => {
    switch (type) {
      case 'sleep':
        return <Zap size={16} className="text-sleep" />; // Representing rest energy
      case 'focus':
        return <Compass size={16} className="text-focus" />;
      case 'activity':
        return <Activity size={16} className="text-activity" />;
      case 'stress':
        return <Shield size={16} className="text-stress" />;
      default:
        return <HelpCircle size={16} className="text-secondary" />;
    }
  };

  const getImpactClass = (impact: 'positive' | 'negative' | 'neutral') => {
    switch (impact) {
      case 'positive':
        return 'impact-positive';
      case 'negative':
        return 'impact-negative';
      default:
        return 'impact-neutral';
    }
  };

  const getImpactIcon = (impact: 'positive' | 'negative' | 'neutral') => {
    switch (impact) {
      case 'positive':
        return <ArrowUpRight size={14} className="text-success inline mr-1" />;
      case 'negative':
        return <ArrowDownRight size={14} className="text-error inline mr-1" />;
      default:
        return <span className="inline-block w-2 h-2 rounded-full bg-gray-400 mr-1.5"></span>;
    }
  };

  const selectedEvent = events.find(e => e.id === selectedEventId);

  return (
    <div className="timeline-container card-dark">
      <div className="card-header border-b border-light flex justify-between items-center pb-4 mb-4">
        <div>
          <h3 className="text-lg font-semibold m-0 flex items-center gap-2">
            <Calendar className="text-primary" size={20} />
            Narrative Timeline
          </h3>
          <p className="text-xs text-secondary mt-1">Track how your daily behaviors shape long-term trends</p>
        </div>
      </div>

      {/* Timeline Nav Scrubber */}
      <div className="timeline-scrubber-wrapper">
        <div className="timeline-scrubber-track">
          {events.map((event) => {
            const isSelected = event.id === selectedEventId;
            return (
              <button
                key={event.id}
                onClick={() => setSelectedEventId(event.id)}
                className={`timeline-scrubber-node ${isSelected ? 'active' : ''} ${event.highlight ? 'highlight' : ''}`}
                title={`${event.date} - ${event.title}`}
              >
                <span className="node-dot"></span>
                <span className="node-label">{event.date.replace('Week of ', '')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Left is list, Right is detail */}
      <div className="timeline-grid grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Event List */}
        <div className="md:col-span-2 space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
          {events.slice().reverse().map((event) => {
            const isSelected = event.id === selectedEventId;
            return (
              <div
                key={event.id}
                onClick={() => setSelectedEventId(event.id)}
                className={`timeline-item-card ${isSelected ? 'selected' : ''} ${event.highlight ? 'border-glow' : ''}`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs text-secondary">{event.date}</span>
                  <span className={`impact-badge ${getImpactClass(event.impact)}`}>
                    {getImpactIcon(event.impact)}
                    {event.impact.toUpperCase()}
                  </span>
                </div>
                
                <h4 className="timeline-item-title mt-1.5 flex items-center gap-2">
                  {getIcon(event.category)}
                  {event.title}
                </h4>
                
                <p className="text-xs text-secondary mt-2 line-clamp-2">
                  {event.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Selected Event Details Panel */}
        <div className="md:col-span-1">
          {selectedEvent ? (
            <div className="timeline-detail-panel glassmorphic animate-fade-in">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-semibold text-primary">{selectedEvent.date}</span>
                <span className={`category-tag category-${selectedEvent.category}`}>
                  {selectedEvent.category}
                </span>
              </div>

              <h3 className="text-md font-bold text-white mb-3 flex items-center gap-2">
                {getIcon(selectedEvent.category)}
                {selectedEvent.title}
              </h3>

              <div className="detail-scroll max-h-[200px] overflow-y-auto pr-1">
                <p className="text-xs text-secondary leading-relaxed mb-4">
                  {selectedEvent.description}
                </p>
              </div>

              {selectedEvent.highlight && (
                <div className="highlight-notification bg-primary-dark/20 border border-primary/30 p-3 rounded-md flex gap-2">
                  <AlertTriangle size={16} className="text-primary shrink-0 mt-0.5" />
                  <div className="text-2xs text-secondary">
                    <strong>Critical Pivot Point:</strong> This week marked a statistically significant shift in your overall baseline metrics.
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="timeline-detail-empty flex flex-col items-center justify-center h-full text-secondary text-center p-6 border border-dashed border-light rounded-xl">
              <Calendar size={32} className="mb-2 opacity-50" />
              <p className="text-xs">Select a timeline node or card to explore the weekly deep-dive.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
