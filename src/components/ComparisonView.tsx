import { useState, useEffect } from 'react';
import { GitCompare, Loader, Plus, X, BarChart3 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { ExperimentWithPredictions } from '../lib/types';

export default function ComparisonView() {
  const [experiments, setExperiments] = useState<ExperimentWithPredictions[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExperiments();
  }, []);

  async function loadExperiments() {
    setLoading(true);
    try {
      const { data: exps, error: expError } = await supabase
        .from('experiments')
        .select('*')
        .eq('status', 'completed')
        .order('created_at', { ascending: false });

      if (expError) throw expError;

      const { data: preds, error: predError } = await supabase
        .from('predictions')
        .select('*');

      if (predError) throw predError;

      const experimentsWithPredictions: ExperimentWithPredictions[] = (exps || []).map(exp => ({
        ...exp,
        predictions: (preds || []).filter(p => p.experiment_id === exp.id),
      }));

      setExperiments(experimentsWithPredictions);
    } catch (error) {
      console.error('Error loading experiments:', error);
    } finally {
      setLoading(false);
    }
  }

  const toggleSelection = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedExperiments = experiments.filter(exp => selectedIds.includes(exp.id));

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-green-400 bg-green-500/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/20';
      case 'high':
        return 'text-orange-400 bg-orange-500/20';
      case 'critical':
        return 'text-red-400 bg-red-500/20';
      default:
        return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getAvgRisk = (exp: ExperimentWithPredictions) => {
    if (!exp.predictions || exp.predictions.length === 0) return 0;
    const riskValues = { low: 25, medium: 50, high: 75, critical: 100 };
    const total = exp.predictions.reduce((sum, p) => sum + (riskValues[p.risk_level] || 0), 0);
    return Math.round(total / exp.predictions.length);
  };

  const getAvgConfidence = (exp: ExperimentWithPredictions) => {
    if (!exp.predictions || exp.predictions.length === 0) return 0;
    const total = exp.predictions.reduce((sum, p) => sum + Number(p.confidence), 0);
    return Math.round(total / exp.predictions.length);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader className="w-12 h-12 text-blue-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
        <div className="flex items-center mb-6">
          <GitCompare className="w-8 h-8 text-blue-400 mr-3" />
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white">Compare Experiments</h2>
            <p className="text-blue-300/60 text-sm mt-1">Select up to 3 experiments to compare</p>
          </div>
        </div>

        {experiments.length === 0 ? (
          <div className="text-center py-16">
            <GitCompare className="w-16 h-16 text-blue-300/40 mx-auto mb-4" />
            <p className="text-blue-300/60 text-lg">No completed experiments available for comparison.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {experiments.map((exp) => {
              const isSelected = selectedIds.includes(exp.id);
              return (
                <button
                  key={exp.id}
                  onClick={() => toggleSelection(exp.id)}
                  disabled={!isSelected && selectedIds.length >= 3}
                  className={`text-left p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-105 ${
                    isSelected
                      ? 'border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/30'
                      : 'border-blue-500/20 bg-slate-800/30 hover:border-blue-500/40'
                  } disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white flex-1">{exp.title}</h3>
                    {isSelected && (
                      <div className="bg-blue-500 rounded-full p-1">
                        <Plus className="w-4 h-4 text-white rotate-45" />
                      </div>
                    )}
                  </div>
                  <p className="text-blue-300/60 text-sm mb-3 line-clamp-2">{exp.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 rounded text-xs font-medium bg-blue-500/20 text-blue-300">
                      {exp.category}
                    </span>
                    {exp.predictions && exp.predictions.length > 0 && (
                      <span className="px-2 py-1 rounded text-xs font-medium bg-cyan-500/20 text-cyan-300">
                        {exp.predictions.length} predictions
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selectedExperiments.length > 0 && (
        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <BarChart3 className="w-6 h-6 text-blue-400 mr-2" />
              <h3 className="text-2xl font-bold text-white">Comparison Results</h3>
            </div>
            <button
              onClick={() => setSelectedIds([])}
              className="text-red-400 hover:text-red-300 transition-colors text-sm flex items-center"
            >
              <X className="w-4 h-4 mr-1" />
              Clear Selection
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {selectedExperiments.map((exp) => (
              <div key={exp.id} className="bg-slate-800/50 rounded-lg p-5 border border-blue-500/10">
                <h4 className="text-lg font-bold text-white mb-2">{exp.title}</h4>
                <p className="text-blue-300/60 text-sm mb-4 line-clamp-2">{exp.description}</p>

                <div className="space-y-3">
                  <div className="bg-slate-900/50 rounded p-3">
                    <div className="text-xs text-blue-300/60 mb-1">Category</div>
                    <div className="text-sm font-semibold text-white capitalize">{exp.category}</div>
                  </div>

                  <div className="bg-slate-900/50 rounded p-3">
                    <div className="text-xs text-blue-300/60 mb-1">Avg Risk Level</div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-white">{getAvgRisk(exp)}%</div>
                      <div className="w-full max-w-[100px] bg-slate-700 rounded-full h-2 ml-2">
                        <div
                          className="bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 h-2 rounded-full"
                          style={{ width: `${getAvgRisk(exp)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 rounded p-3">
                    <div className="text-xs text-blue-300/60 mb-1">Avg Confidence</div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-white">{getAvgConfidence(exp)}%</div>
                      <div className="w-full max-w-[100px] bg-slate-700 rounded-full h-2 ml-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                          style={{ width: `${getAvgConfidence(exp)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 rounded p-3">
                    <div className="text-xs text-blue-300/60 mb-1">Parameters</div>
                    <div className="text-sm font-semibold text-white">
                      {Object.keys(exp.parameters as Record<string, number>).length} configured
                    </div>
                  </div>

                  {exp.predictions && exp.predictions.length > 0 && (
                    <div className="bg-slate-900/50 rounded p-3">
                      <div className="text-xs text-blue-300/60 mb-2">Risk Distribution</div>
                      <div className="flex gap-1">
                        {exp.predictions.map((pred, idx) => (
                          <div
                            key={idx}
                            className={`flex-1 h-8 rounded ${getRiskColor(pred.risk_level)} flex items-center justify-center text-xs font-medium`}
                          >
                            {pred.probability}%
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-800/50 rounded-lg p-5 border border-blue-500/10">
            <h4 className="text-lg font-bold text-white mb-4">Key Insights</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/50 rounded p-4">
                <div className="text-sm text-blue-300/60 mb-2">Highest Confidence</div>
                <div className="text-lg font-bold text-white">
                  {selectedExperiments.reduce((max, exp) => {
                    const conf = getAvgConfidence(exp);
                    return conf > getAvgConfidence(max) ? exp : max;
                  }).title}
                </div>
                <div className="text-sm text-cyan-400 mt-1">
                  {getAvgConfidence(selectedExperiments.reduce((max, exp) => {
                    const conf = getAvgConfidence(exp);
                    return conf > getAvgConfidence(max) ? exp : max;
                  }))}% average confidence
                </div>
              </div>

              <div className="bg-slate-900/50 rounded p-4">
                <div className="text-sm text-blue-300/60 mb-2">Lowest Risk</div>
                <div className="text-lg font-bold text-white">
                  {selectedExperiments.reduce((min, exp) => {
                    const risk = getAvgRisk(exp);
                    return risk < getAvgRisk(min) ? exp : min;
                  }).title}
                </div>
                <div className="text-sm text-green-400 mt-1">
                  {getAvgRisk(selectedExperiments.reduce((min, exp) => {
                    const risk = getAvgRisk(exp);
                    return risk < getAvgRisk(min) ? exp : min;
                  }))}% average risk
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
