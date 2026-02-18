import { useState, useEffect } from 'react';
import { Beaker, LayoutDashboard, History, GitCompare, Sparkles } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ExperimentForm from './components/ExperimentForm';
import HistoryView from './components/HistoryView';
import ComparisonView from './components/ComparisonView';

type View = 'dashboard' | 'create' | 'history' | 'compare';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'create':
        return <ExperimentForm onComplete={() => setCurrentView('dashboard')} />;
      case 'history':
        return <HistoryView />;
      case 'compare':
        return <ComparisonView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div
        className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      >
        <nav className="bg-slate-800/50 backdrop-blur-md border-b border-blue-500/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Sparkles className="w-8 h-8 text-blue-400 animate-pulse" />
                  <div className="absolute inset-0 bg-blue-400 blur-xl opacity-20 animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    AI Experiment Lab
                  </h1>
                  <p className="text-xs text-blue-300/60 hidden sm:block">Predict. Analyze. Discover.</p>
                </div>
              </div>

              <div className="flex space-x-1 sm:space-x-2">
                {[
                  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                  { id: 'create', icon: Beaker, label: 'Create' },
                  { id: 'history', icon: History, label: 'History' },
                  { id: 'compare', icon: GitCompare, label: 'Compare' },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentView(item.id as View)}
                      className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                        isActive
                          ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                          : 'text-blue-300 hover:bg-slate-700/50 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="hidden sm:inline text-sm font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderView()}
        </main>

        <footer className="bg-slate-800/30 backdrop-blur-sm border-t border-blue-500/10 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
              <p className="text-blue-300/60 text-sm">
                Created by <span className="text-blue-400 font-semibold">Achref Rhouma</span>
              </p>
              <p className="text-blue-300/40 text-xs">
                Open Source • MIT License • Made with React & Supabase
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
