import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn, LogOut, Settings, FileText, Plus, Edit } from 'lucide-react';

interface AdminPanelProps {
  onSectionChange: (section: string) => void;
}

const AdminPanel = ({ onSectionChange }: AdminPanelProps) => {
  const { isAuthenticated, login, logout } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(password);
    if (!success) {
      setError('Password errata');
    }
  };

  const handleLogout = () => {
    logout();
    setPassword('');
  };

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    onSectionChange(section);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
              Admin Login
            </h2>
            <p className="mt-2 text-center text-sm text-gray-400">
              Inserisci la password per accedere al pannello di amministrazione
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-amber-500 focus:border-amber-500 focus:z-10 sm:text-sm"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Accedi
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header Admin */}
      <div className="bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl font-bold text-white">Pannello Admin</h1>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <nav className="space-y-2">
              <button
                onClick={() => handleSectionChange('dashboard')}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors ${
                  activeSection === 'dashboard'
                    ? 'bg-amber-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <Settings className="w-4 h-4 inline mr-2" />
                Dashboard
              </button>
              <button
                onClick={() => handleSectionChange('news')}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors ${
                  activeSection === 'news'
                    ? 'bg-amber-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4 inline mr-2" />
                News
              </button>
              <button
                onClick={() => handleSectionChange('pages')}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors ${
                  activeSection === 'pages'
                    ? 'bg-amber-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <Edit className="w-4 h-4 inline mr-2" />
                Pagine
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {activeSection === 'dashboard' && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Dashboard</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-white mb-2">News</h3>
                    <p className="text-gray-400">Gestisci le notizie del sito</p>
                  </div>
                  <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-white mb-2">Pagine</h3>
                    <p className="text-gray-400">Modifica contenuti delle pagine</p>
                  </div>
                  <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-white mb-2">Impostazioni</h3>
                    <p className="text-gray-400">Configurazioni generali</p>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'news' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Gestione News</h2>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500">
                    <Plus className="w-4 h-4 mr-2" />
                    Nuova News
                  </button>
                </div>
                <div className="bg-gray-800 rounded-lg p-6">
                  <p className="text-gray-400">Sezione news in costruzione...</p>
                </div>
              </div>
            )}

            {activeSection === 'pages' && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Gestione Pagine</h2>
                <div className="bg-gray-800 rounded-lg p-6">
                  <p className="text-gray-400">Sezione gestione pagine in costruzione...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;