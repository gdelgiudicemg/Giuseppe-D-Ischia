import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50 flex gap-2">
      <button
        onClick={() => setLanguage('it')}
        className={`px-4 py-2 rounded-full font-semibold transition-all ${
          language === 'it'
            ? 'bg-amber-600 text-white shadow-lg'
            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
        }`}
        aria-label="Switch to Italian"
      >
        IT
      </button>
      <button
        onClick={() => setLanguage('de')}
        className={`px-4 py-2 rounded-full font-semibold transition-all ${
          language === 'de'
            ? 'bg-amber-600 text-white shadow-lg'
            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
        }`}
        aria-label="Switch to German"
      >
        DE
      </button>
    </div>
  );
}
