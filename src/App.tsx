import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import SEO from './components/SEO';
import LanguageSwitcher from './components/LanguageSwitcher';
import Hero from './components/Hero';
import About from './components/About';
import Music from './components/Music';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import NewsSection from './components/NewsSection';
import { Settings, FileText } from 'lucide-react';

const MainSite = () => {
  return (
    <>
      <SEO />
      <div className="min-h-screen bg-black text-white">
        <LanguageSwitcher />
        <Hero />
        <About />
        <Music />
        <NewsSection />
        <Booking />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl font-bold text-white">Pannello Admin</h1>
            <Link
              to="/"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Vai al Sito
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveSection('dashboard')}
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
                onClick={() => setActiveSection('news')}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors ${
                  activeSection === 'news'
                    ? 'bg-amber-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4 inline mr-2" />
                News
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
                <h2 className="text-2xl font-bold text-white mb-6">Gestione News</h2>
                <NewsSection isAdmin={true} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/admin" element={<AdminPanel onSectionChange={() => {}} />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/" element={<MainSite />} />
          </Routes>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
