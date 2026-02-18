import { useState, useEffect } from 'react';
import { Activity, TrendingUp, AlertTriangle, CheckCircle, Loader } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { ExperimentWithPredictions } from '../lib/types';

export default function Dashboard() {
  const [experiments, setExperiments] = useState<ExperimentWithPredictions[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    highRisk: 0,
    avgConfidence: 0,
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    setLoading(true);
    try {
      const { data: exps, error: expError } = await supabase
        .from('experiments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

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

      const completed = experimentsWithPredictions.filter(e => e.status === 'completed').length;
      const highRisk = (preds || []).filter(p => p.risk_level === 'high' || p.risk_level === 'critical').length;
      const avgConf = preds && preds.length > 0
        ? preds.reduce((sum, p) => sum + Number(p.confidence), 0) / preds.length
        : 0;

      setStats({
        total: experimentsWithPredictions.length,
        completed,
        highRisk,
        avgConfidence: Math.round(avgConf),
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  }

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader className="w-12 h-12 text-blue-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-300/60 text-sm font-medium">Total Experiments</p>
              <p className="text-3xl font-bold text-white mt-2">{stats.total}</p>
            </div>
            <Activity className="w-10 h-10 text-blue-400" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-300/60 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold text-white mt-2">{stats.completed}</p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-300/60 text-sm font-medium">High Risk</p>
              <p className="text-3xl font-bold text-white mt-2">{stats.highRisk}</p>
            </div>
            <AlertTriangle className="w-10 h-10 text-orange-400" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-cyan-300/60 text-sm font-medium">Avg Confidence</p>
              <p className="text-3xl font-bold text-white mt-2">{stats.avgConfidence}%</p>
            </div>
            <TrendingUp className="w-10 h-10 text-cyan-400" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <Activity className="w-6 h-6 mr-2 text-blue-400" />
          Recent Experiments
        </h2>

        {experiments.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-blue-300/60">No experiments yet. Create your first experiment to get started!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {experiments.map((exp, idx) => (
              <div
                key={exp.id}
                className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/10 hover:border-blue-500/30 transition-all duration-300"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
                    <p className="text-blue-300/60 text-sm mt-1">{exp.description}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        {exp.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        exp.status === 'completed' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                        exp.status === 'running' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                        'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                      }`}>
                        {exp.status}
                      </span>
                    </div>
                  </div>

                  {exp.predictions && exp.predictions.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 sm:ml-4">
                      {exp.predictions.map((pred) => (
                        <div key={pred.id} className="text-center">
                          <div className={`px-2 py-1 rounded text-xs font-medium ${getRiskColor(pred.risk_level)}`}>
                            {pred.risk_level}
                          </div>
                          <div className="text-xs text-blue-300 mt-1">{pred.probability}%</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
