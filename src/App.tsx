import { useState } from 'react';
import { mockPersonas } from './data/mockData';
import { Dashboard } from './components/Dashboard';
import { NarrativeTimeline } from './components/NarrativeTimeline';
import { InsightExplorer } from './components/InsightExplorer';
import type { Insight } from './types';
import { Activity, LayoutDashboard, Calendar, Compass } from 'lucide-react';
import './App.css';

function App() {
  const [personas, setPersonas] = useState(mockPersonas);
  const [currentPersonaId, setCurrentPersonaId] = useState<string>('alex');
  const [selectedInsightId, setSelectedInsightId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'insights' | 'timeline'>('dashboard');

  const currentPersona = personas.find(p => p.id === currentPersonaId) || personas[0];
  const selectedInsight = currentPersona?.insights.find(insight => insight.id === selectedInsightId) || currentPersona?.insights[0] || null;

  const handleSelectInsight = (insight: Insight) => {
    setSelectedInsightId(insight.id);
    setActiveTab('insights');
  };

  const handleAction = (insightId: string, action: 'agreed' | 'disagreed' | 'snoozed') => {
    console.log(`Action taken on insight ${insightId}: ${action}`);

    setPersonas(previousPersonas =>
      previousPersonas.map(persona => ({
        ...persona,
        insights: persona.insights.map(insight =>
          insight.id === insightId ? { ...insight, actionTaken: action } : insight
        )
      }))
    );
  };

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <header className="app-header glassmorphic">
        <div className="header-brand">
          <Activity className="brand-logo text-primary" size={24} />
          <span className="brand-name font-black tracking-widest text-lg">CHRONIS</span>
          <span className="brand-tagline text-3xs font-semibold ml-2 opacity-50 uppercase tracking-widest hidden sm:inline">
            Behavioral Intelligence Lab
          </span>
        </div>

        {/* Tab Navigation */}
        <nav className="header-nav">
          <button 
            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </button>
          <button 
            className={`nav-tab ${activeTab === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveTab('insights')}
          >
            <Compass size={16} />
            <span>Insight Explorer</span>
          </button>
          <button 
            className={`nav-tab ${activeTab === 'timeline' ? 'active' : ''}`}
            onClick={() => setActiveTab('timeline')}
          >
            <Calendar size={16} />
            <span>Timeline</span>
          </button>
        </nav>

        <div className="header-actions">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="github-link"
            aria-label="GitHub Repository"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="app-main">
        {activeTab === 'dashboard' && (
          <Dashboard 
            persona={currentPersona}
            allPersonas={personas}
            onSelectPersona={setCurrentPersonaId}
            onSelectInsight={handleSelectInsight}
          />
        )}

        {activeTab === 'insights' && selectedInsight && (
          <InsightExplorer 
            persona={currentPersona}
            selectedInsight={selectedInsight}
            onSelectInsight={handleSelectInsight}
            onAction={handleAction}
          />
        )}

        {activeTab === 'timeline' && (
          <NarrativeTimeline events={currentPersona.timeline} />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p className="text-3xs text-secondary text-center">
          © {new Date().getFullYear()} Chronis Corp. Built for Product & App Engineer Hiring Assessment.
        </p>
      </footer>

    </div>
  );
}

export default App;
