export interface Database {
  public: {
    Tables: {
      experiments: {
        Row: Experiment;
        Insert: Omit<Experiment, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Experiment, 'id' | 'created_at'>>;
      };
      predictions: {
        Row: Prediction;
        Insert: Omit<Prediction, 'id' | 'created_at'>;
        Update: Partial<Omit<Prediction, 'id' | 'created_at'>>;
      };
      comparisons: {
        Row: Comparison;
        Insert: Omit<Comparison, 'id' | 'created_at'>;
        Update: Partial<Omit<Comparison, 'id' | 'created_at'>>;
      };
    };
  };
}

export interface Experiment {
  id: string;
  user_id: string | null;
  title: string;
  description: string;
  category: string;
  parameters: Record<string, number>;
  status: 'draft' | 'running' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface Prediction {
  id: string;
  experiment_id: string;
  outcome: string;
  probability: number;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  factors: Array<{ name: string; impact: number; description: string }>;
  timeline: string;
  created_at: string;
}

export interface Comparison {
  id: string;
  user_id: string | null;
  name: string;
  experiment_ids: string[];
  notes: string;
  created_at: string;
}

export interface ExperimentWithPredictions extends Experiment {
  predictions?: Prediction[];
}
