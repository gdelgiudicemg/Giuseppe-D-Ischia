import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export default function Hero() {
  const { language } = useLanguage();
  const t = translations.hero;

  return (
    <header className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 animate-fade-in">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 inline-block">
          <div className="w-56 h-56 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 p-1 shadow-2xl">
            <img
              src="/foto_giuseppe.jpg"
              alt="Giuseppe"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-4 font-serif tracking-tight">
          {t.title[language]}
        </h1>

        <p className="text-xl md:text-2xl text-amber-500 mb-4 font-light tracking-wide">
          {t.subtitle[language]}
        </p>

        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          {t.description[language]}
        </p>

        <a
          href="#booking"
          className="inline-block px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
        >
          {t.cta[language]}
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-amber-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </header>
  );
}
