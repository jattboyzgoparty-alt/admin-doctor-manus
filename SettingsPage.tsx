import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Moon, Type } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { theme, fontSize, setTheme, setFontSize, toggleTheme } = useThemeStore();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <header className="card border-b rounded-none sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-secondary p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Settings
          </h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Theme Settings */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Theme
              </h2>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setTheme('light')}
                className={`px-4 py-2 rounded-lg font-medium ${
                  theme === 'light'
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`px-4 py-2 rounded-lg font-medium ${
                  theme === 'dark'
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Font Size Settings */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <Type className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Font Size
              </h2>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setFontSize('small')}
                className={`px-4 py-2 rounded-lg font-medium text-sm ${
                  fontSize === 'small'
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                Small
              </button>
              <button
                onClick={() => setFontSize('medium')}
                className={`px-4 py-2 rounded-lg font-medium text-base ${
                  fontSize === 'medium'
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                Medium
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-4 py-2 rounded-lg font-medium text-lg ${
                  fontSize === 'large'
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                Large
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
