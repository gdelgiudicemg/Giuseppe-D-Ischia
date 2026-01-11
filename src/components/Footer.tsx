import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

export default function Footer() {
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <span>
              {language === 'it' ? 'Fatto con' : 'Gemacht mit'}
            </span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>
              {language === 'it' ? 'in Germania' : 'in Deutschland'}
            </span>
          </div>
          <p className="text-gray-500 text-sm">
            © {currentYear} Giuseppe D´Ischia - All Rights Reserved
          </p>
          <p className="text-gray-600 text-xs">
            {language === 'it'
              ? 'Cantante Neomelodico Napoletano | Eventi e Concerti in Germania'
              : 'Neapolitanischer Neomelodischer Sänger | Events und Konzerte in Deutschland'}
          </p>
          <div className="mt-4">
            <Link
              to="/admin"
              className="inline-flex items-center text-gray-500 hover:text-gray-300 text-xs transition-colors"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
