export type MetricType = 'sleep' | 'focus' | 'activity' | 'stress';

export interface MetricSummary {
  type: MetricType;
  label: string;
  value: string;
  unit: string;
  change: string; // e.g. "+12%" or "-1.2 hrs"
  isPositive: boolean; // whether the change is a positive trend
  status: 'good' | 'warning' | 'critical';
  trendData: number[]; // For drawing a mini sparkline
}

export interface ChartPoint {
  label: string; // e.g. "Mon", "Tue" or times
  primary: number; // primary metric value
  secondary?: number; // secondary metric value for correlation
}

export interface Insight {
  id: string;
  title: string;
  category: MetricType;
  summary: string;
  description: string;
  confidence: number; // 0 to 100
  confidenceDetails: string[];
  evidenceTitle: string;
  evidenceLabelX: string;
  evidenceLabelY: string;
  evidenceLabelY2?: string;
  evidenceData: ChartPoint[];
  missingDataDescription: string;
  marginOfError: string;
  actionTaken?: 'agreed' | 'disagreed' | 'snoozed';
}

export interface TimelineEvent {
  id: string;
  date: string; // e.g. "Week of May 12"
  title: string;
  description: string;
  category: MetricType;
  impact: 'positive' | 'negative' | 'neutral';
  highlight: boolean;
}

export interface Persona {
  id: string;
  name: string;
  role: string;
  avatar: string; // emoji or icon name
  description: string;
  overallConfidence: number; // 0 to 100
  confidenceBreakdown: {
    sourceCompleteness: number; // e.g. 95%
    sensorReliability: number; // e.g. 90%
    dataRecency: number; // e.g. 88%
  };
  missingDataNotes: string;
  metrics: MetricSummary[];
  insights: Insight[];
  timeline: TimelineEvent[];
}
