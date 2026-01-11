import { Award, Music2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export default function About() {
  const { language } = useLanguage();
  const t = translations.about;

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 font-serif">
          {t.title[language]}
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-6 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors">
            <Music2 className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              {language === 'it' ? 'Musica Autentica' : 'Authentische Musik'}
            </h3>
            <p className="text-gray-400">
              {language === 'it'
                ? 'Tradizione napoletana genuina'
                : 'Echte neapolitanische Tradition'}
            </p>
          </div>

          <div className="text-center p-6 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors">
            <Sparkles className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              {language === 'it' ? 'Audio & Luci Pro' : 'Profi Audio & Licht'}
            </h3>
            <p className="text-gray-400">
              {language === 'it'
                ? 'Impianto professionale incluso'
                : 'Professionelle Anlage inklusive'}
            </p>
          </div>

          <div className="text-center p-6 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors">
            <Award className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              {language === 'it' ? 'Esperienza' : 'Erfahrung'}
            </h3>
            <p className="text-gray-400">
              {language === 'it'
                ? 'Eventi in tutta la Germania'
                : 'Events in ganz Deutschland'}
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-lg text-gray-300 leading-relaxed">
            {t.text1[language]}
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t.text2[language]}
          </p>
        </div>
      </div>
    </section>
  );
}
