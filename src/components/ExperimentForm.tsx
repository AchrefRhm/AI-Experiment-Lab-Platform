import { useState } from 'react';
import { Beaker, Plus, Trash2, Play, Loader } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { generatePredictions } from '../lib/ai-predictor';
import type { Experiment } from '../lib/types';

interface ExperimentFormProps {
  onComplete: () => void;
}

const categories = [
  { id: 'physics', name: 'Physics', icon: '⚛️' },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪' },
  { id: 'biology', name: 'Biology', icon: '🧬' },
  { id: 'engineering', name: 'Engineering', icon: '⚙️' },
  { id: 'economics', name: 'Economics', icon: '📈' },
  { id: 'environmental', name: 'Environmental', icon: '🌍' },
];

export default function ExperimentForm({ onComplete }: ExperimentFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('physics');
  const [parameters, setParameters] = useState<Record<string, number>>({
    parameter_1: 50,
    parameter_2: 50,
    parameter_3: 50,
  });
  const [parameterNames, setParameterNames] = useState<Record<string, string>>({
    parameter_1: 'Parameter 1',
    parameter_2: 'Parameter 2',
    parameter_3: 'Parameter 3',
  });
  const [loading, setLoading] = useState(false);

  const addParameter = () => {
    const newKey = `parameter_${Object.keys(parameters).length + 1}`;
    setParameters({ ...parameters, [newKey]: 50 });
    setParameterNames({ ...parameterNames, [newKey]: `Parameter ${Object.keys(parameters).length + 1}` });
  };

  const removeParameter = (key: string) => {
    const newParams = { ...parameters };
    const newNames = { ...parameterNames };
    delete newParams[key];
    delete newNames[key];
    setParameters(newParams);
    setParameterNames(newNames);
  };

  const updateParameterName = (key: string, name: string) => {
    setParameterNames({ ...parameterNames, [key]: name });
  };

  const updateParameterValue = (key: string, value: number) => {
    setParameters({ ...parameters, [key]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      const renamedParams: Record<string, number> = {};
      Object.keys(parameters).forEach(key => {
        const name = parameterNames[key].toLowerCase().replace(/\s+/g, '_');
        renamedParams[name] = parameters[key];
      });

      const { data: experiment, error: expError } = await supabase
        .from('experiments')
        .insert({
          title,
          description,
          category,
          parameters: renamedParams,
          status: 'running',
        })
        .select()
        .single();

      if (expError) throw expError;

      const predictions = await generatePredictions(experiment as Experiment);

      const { error: predError } = await supabase
        .from('predictions')
        .insert(predictions);

      if (predError) throw predError;

      await supabase
        .from('experiments')
        .update({ status: 'completed' })
        .eq('id', experiment.id);

      onComplete();
    } catch (error) {
      console.error('Error creating experiment:', error);
      alert('Failed to create experiment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-8 border border-blue-500/20">
        <div className="flex items-center mb-6">
          <Beaker className="w-8 h-8 text-blue-400 mr-3" />
          <h2 className="text-3xl font-bold text-white">Create New Experiment</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-blue-300 mb-2">
              Experiment Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Quantum Entanglement Study"
              className="w-full px-4 py-3 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-blue-300/40 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-blue-300 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your experiment scenario..."
              rows={3}
              className="w-full px-4 py-3 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-blue-300/40 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-blue-300 mb-3">
              Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-105 ${
                    category === cat.id
                      ? 'border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/30'
                      : 'border-blue-500/20 bg-slate-800/30 hover:border-blue-500/40'
                  }`}
                >
                  <div className="text-3xl mb-2">{cat.icon}</div>
                  <div className="text-sm font-medium text-white">{cat.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-blue-300">
                Parameters
              </label>
              <button
                type="button"
                onClick={addParameter}
                className="flex items-center space-x-1 px-3 py-1 rounded-lg bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 transition-all text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Parameter</span>
              </button>
            </div>

            <div className="space-y-4">
              {Object.keys(parameters).map((key) => (
                <div
                  key={key}
                  className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={parameterNames[key]}
                        onChange={(e) => updateParameterName(key, e.target.value)}
                        className="w-full px-3 py-2 bg-slate-900/50 border border-blue-500/30 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                      />
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={parameters[key]}
                          onChange={(e) => updateParameterValue(key, parseInt(e.target.value))}
                          className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:cursor-pointer hover:[&::-webkit-slider-thumb]:bg-blue-400 transition-all"
                        />
                        <span className="text-white font-semibold w-12 text-right">
                          {parameters[key]}
                        </span>
                      </div>
                    </div>
                    {Object.keys(parameters).length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeParameter(key)}
                        className="p-2 text-red-400 hover:bg-red-500/20 rounded transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !title.trim()}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/30"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                <span>Running Predictions...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                <span>Run Experiment</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
