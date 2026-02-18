import { useState, useEffect } from 'react';
import { History, Calendar, TrendingUp, AlertCircle, Loader, ChevronDown, ChevronUp } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { ExperimentWithPredictions } from '../lib/types';

export default function HistoryView() {
  const [experiments, setExperiments] = useState<ExperimentWithPredictions[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    setLoading(true);
    try {
      const { data: exps, error: expError } = await supabase
        .from('experiments')
        .select('*')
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
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  }

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'high':
        return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'critical':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader className="w-12 h-12 text-blue-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
        <div className="flex items-center mb-6">
          <History className="w-8 h-8 text-blue-400 mr-3" />
          <h2 className="text-3xl font-bold text-white">Experiment History</h2>
        </div>

        {experiments.length === 0 ? (
          <div className="text-center py-16">
            <History className="w-16 h-16 text-blue-300/40 mx-auto mb-4" />
            <p className="text-blue-300/60 text-lg">No experiments in history yet.</p>
            <p className="text-blue-300/40 text-sm mt-2">Create your first experiment to get started!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {experiments.map((exp, idx) => (
              <div
                key={exp.id}
                className="bg-slate-800/50 rounded-lg border border-blue-500/10 overflow-hidden hover:border-blue-500/30 transition-all duration-300"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div
                  className="p-5 cursor-pointer"
                  onClick={() => toggleExpand(exp.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          {exp.category}
                        </span>
                      </div>
                      <p className="text-blue-300/60 text-sm mb-3">{exp.description || 'No description provided'}</p>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <div className="flex items-center text-blue-300/60">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(exp.created_at)}
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          exp.status === 'completed' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                          exp.status === 'running' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                          'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                        }`}>
                          {exp.status}
                        </span>
                        {exp.predictions && exp.predictions.length > 0 && (
                          <div className="flex items-center text-blue-300/60">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            {exp.predictions.length} predictions
                          </div>
                        )}
                      </div>
                    </div>
                    <button className="text-blue-400 hover:text-blue-300 transition-colors ml-4">
                      {expandedId === exp.id ? (
                        <ChevronUp className="w-6 h-6" />
                      ) : (
                        <ChevronDown className="w-6 h-6" />
                      )}
                    </button>
                  </div>
                </div>

                {expandedId === exp.id && (
                  <div className="border-t border-blue-500/10 p-5 bg-slate-900/30">
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-blue-300 mb-3 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Parameters
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {Object.entries(exp.parameters as Record<string, number>).map(([key, value]) => (
                          <div key={key} className="bg-slate-800/50 rounded-lg p-3 border border-blue-500/10">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-blue-300 capitalize">{key.replace(/_/g, ' ')}</span>
                              <span className="text-sm font-bold text-white">{value}</span>
                            </div>
                            <div className="w-full bg-slate-700 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${value}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {exp.predictions && exp.predictions.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-blue-300 mb-3 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Predictions
                        </h4>
                        <div className="space-y-3">
                          {exp.predictions.map((pred) => (
                            <div
                              key={pred.id}
                              className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/10"
                            >
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                  <p className="text-white font-medium">{pred.outcome}</p>
                                </div>
                                <div className="flex flex-col items-end gap-2 ml-4">
                                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRiskColor(pred.risk_level)}`}>
                                    {pred.risk_level}
                                  </span>
                                  <span className="text-xs text-blue-300">
                                    {pred.timeline}
                                  </span>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-3 mt-3">
                                <div className="bg-slate-900/50 rounded p-2">
                                  <div className="text-xs text-blue-300/60 mb-1">Probability</div>
                                  <div className="text-lg font-bold text-white">{pred.probability}%</div>
                                </div>
                                <div className="bg-slate-900/50 rounded p-2">
                                  <div className="text-xs text-blue-300/60 mb-1">Confidence</div>
                                  <div className="text-lg font-bold text-white">{pred.confidence}%</div>
                                </div>
                              </div>
                              {pred.factors && pred.factors.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-blue-500/10">
                                  <div className="text-xs text-blue-300/60 mb-2">Key Factors</div>
                                  <div className="space-y-1">
                                    {pred.factors.slice(0, 3).map((factor, idx) => (
                                      <div key={idx} className="text-xs text-blue-300/80">
                                        • {factor.name}: {factor.impact}% impact
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
