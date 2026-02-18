import type { Experiment, Prediction } from './types';

interface PredictionConfig {
  baseRisk: number;
  volatility: number;
  confidenceFactors: string[];
}

const categoryConfigs: Record<string, PredictionConfig> = {
  physics: {
    baseRisk: 30,
    volatility: 0.15,
    confidenceFactors: ['energy_level', 'pressure', 'temperature', 'velocity'],
  },
  chemistry: {
    baseRisk: 45,
    volatility: 0.25,
    confidenceFactors: ['concentration', 'temperature', 'catalyst_amount', 'ph_level'],
  },
  biology: {
    baseRisk: 35,
    volatility: 0.3,
    confidenceFactors: ['cell_count', 'temperature', 'nutrients', 'time'],
  },
  engineering: {
    baseRisk: 25,
    volatility: 0.12,
    confidenceFactors: ['load', 'stress', 'material_strength', 'safety_margin'],
  },
  economics: {
    baseRisk: 50,
    volatility: 0.35,
    confidenceFactors: ['investment', 'market_demand', 'competition', 'innovation'],
  },
  environmental: {
    baseRisk: 40,
    volatility: 0.28,
    confidenceFactors: ['pollution_level', 'biodiversity', 'climate_factor', 'human_impact'],
  },
};

function calculateRiskLevel(riskScore: number): 'low' | 'medium' | 'high' | 'critical' {
  if (riskScore < 25) return 'low';
  if (riskScore < 50) return 'medium';
  if (riskScore < 75) return 'high';
  return 'critical';
}

function generateOutcome(
  category: string,
  parameters: Record<string, number>,
  scenario: 'optimistic' | 'realistic' | 'pessimistic'
): string {
  const outcomes: Record<string, Record<string, string>> = {
    physics: {
      optimistic: 'System achieves stable equilibrium with optimal energy efficiency',
      realistic: 'System operates within expected parameters with minor fluctuations',
      pessimistic: 'System experiences instability requiring intervention',
    },
    chemistry: {
      optimistic: 'Reaction proceeds with high yield and minimal byproducts',
      realistic: 'Reaction completes with standard yield and expected byproducts',
      pessimistic: 'Reaction produces lower yield with increased unwanted compounds',
    },
    biology: {
      optimistic: 'Biological system thrives with accelerated growth rates',
      realistic: 'Organism development follows typical growth patterns',
      pessimistic: 'Stress factors inhibit normal biological processes',
    },
    engineering: {
      optimistic: 'Structure exceeds design specifications with safety margin',
      realistic: 'Design performs as expected under standard conditions',
      pessimistic: 'Material stress approaches critical threshold levels',
    },
    economics: {
      optimistic: 'Investment yields exceptional returns above projections',
      realistic: 'Market conditions provide moderate expected returns',
      pessimistic: 'Economic factors create challenging return environment',
    },
    environmental: {
      optimistic: 'Ecosystem shows significant improvement and recovery',
      realistic: 'Environmental metrics stabilize at current levels',
      pessimistic: 'Degradation continues despite mitigation efforts',
    },
  };

  return outcomes[category]?.[scenario] || 'Outcome analysis pending further data';
}

function analyzeFactors(
  parameters: Record<string, number>,
  category: string
): Array<{ name: string; impact: number; description: string }> {
  const config = categoryConfigs[category] || categoryConfigs.physics;
  const factors = [];

  for (const [key, value] of Object.entries(parameters)) {
    const normalizedValue = value / 100;
    const impact = Math.round(normalizedValue * 100);

    let description = '';
    if (impact > 70) {
      description = `High ${key.replace(/_/g, ' ')} significantly influences outcome`;
    } else if (impact > 40) {
      description = `Moderate ${key.replace(/_/g, ' ')} has measurable effect`;
    } else {
      description = `Low ${key.replace(/_/g, ' ')} has minimal impact`;
    }

    factors.push({
      name: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      impact,
      description,
    });
  }

  return factors.sort((a, b) => b.impact - a.impact);
}

function calculateConfidence(parameters: Record<string, number>, category: string): number {
  const config = categoryConfigs[category] || categoryConfigs.physics;
  const paramCount = Object.keys(parameters).length;

  const baseConfidence = 60;
  const paramBonus = Math.min(paramCount * 5, 30);

  const avgValue = Object.values(parameters).reduce((a, b) => a + b, 0) / paramCount;
  const consistencyBonus = avgValue > 30 && avgValue < 70 ? 10 : 0;

  return Math.min(baseConfidence + paramBonus + consistencyBonus, 95);
}

export async function generatePredictions(experiment: Experiment): Promise<Omit<Prediction, 'id' | 'created_at'>[]> {
  await new Promise(resolve => setTimeout(resolve, 800));

  const config = categoryConfigs[experiment.category] || categoryConfigs.physics;
  const parameters = experiment.parameters;
  const avgParam = Object.values(parameters).reduce((a, b) => a + b, 0) / Object.keys(parameters).length;

  const baseRisk = config.baseRisk;
  const riskVariation = config.volatility * 100;

  const predictions: Omit<Prediction, 'id' | 'created_at'>[] = [
    {
      experiment_id: experiment.id,
      outcome: generateOutcome(experiment.category, parameters, 'optimistic'),
      probability: Math.min(Math.max(70 - avgParam * 0.3 + Math.random() * 15, 15), 45),
      risk_level: calculateRiskLevel(baseRisk - riskVariation),
      confidence: calculateConfidence(parameters, experiment.category),
      factors: analyzeFactors(parameters, experiment.category),
      timeline: 'short-term (1-3 months)',
    },
    {
      experiment_id: experiment.id,
      outcome: generateOutcome(experiment.category, parameters, 'realistic'),
      probability: Math.min(Math.max(45 + Math.random() * 15, 40), 65),
      risk_level: calculateRiskLevel(baseRisk + avgParam * 0.2),
      confidence: calculateConfidence(parameters, experiment.category),
      factors: analyzeFactors(parameters, experiment.category),
      timeline: 'medium-term (3-6 months)',
    },
    {
      experiment_id: experiment.id,
      outcome: generateOutcome(experiment.category, parameters, 'pessimistic'),
      probability: Math.min(Math.max(25 - Math.random() * 10, 10), 30),
      risk_level: calculateRiskLevel(baseRisk + riskVariation + avgParam * 0.4),
      confidence: calculateConfidence(parameters, experiment.category) - 10,
      factors: analyzeFactors(parameters, experiment.category),
      timeline: 'long-term (6-12 months)',
    },
  ];

  const totalProb = predictions.reduce((sum, p) => sum + p.probability, 0);
  predictions.forEach(p => {
    p.probability = Math.round((p.probability / totalProb) * 100);
  });

  return predictions;
}
