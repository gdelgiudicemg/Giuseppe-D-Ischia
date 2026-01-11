import { Youtube, Music4 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export default function Music() {
  const { language } = useLanguage();
  const t = translations.music;

  return (
    <section id="music" className="py-20 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-serif">
          {t.title[language]}
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <Music4 className="w-8 h-8 text-amber-600" />
              <h3 className="text-2xl font-semibold">Spotify</h3>
            </div>
            <div className="bg-gray-900 rounded-lg p-2 shadow-2xl">
              <iframe
                className="w-full rounded-lg"
                height="352"
                src="https://open.spotify.com/embed/track/2IaCh4QtGBVyYZtqFFKZhw?utm_source=generator"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              ></iframe>
            </div>
            <p className="text-gray-400 text-sm text-center">
              {language === 'it'
                ? 'Ascolta la mia ultima canzone su Spotify'
                : 'Höre meinen neuesten Song auf Spotify'}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <Youtube className="w-8 h-8 text-amber-600" />
              <h3 className="text-2xl font-semibold">YouTube</h3>
            </div>
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
              <iframe
                className="w-full aspect-video"
                src="https://www.youtube.com/embed/xvUrsxonKiw"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
            <p className="text-gray-400 text-sm text-center">
              {language === 'it'
                ? 'Guarda il mio video live "Marruzzella" su YouTube'
                : 'Schaue mein Live-Video "Marruzzella" auf YouTube'}
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-6">
            {language === 'it'
              ? 'Seguimi anche sui social'
              : 'Folge mir auch auf Social Media'}
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gray-800 hover:bg-amber-600 rounded-full transition-colors font-semibold"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gray-800 hover:bg-amber-600 rounded-full transition-colors font-semibold"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gray-800 hover:bg-amber-600 rounded-full transition-colors font-semibold"
            >
              TikTok
            </a>
            <a
              href="https://open.spotify.com/intl-it/track/2IaCh4QtGBVyYZtqFFKZhw?si=4b6ed7827bdb47c5"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gray-800 hover:bg-green-600 rounded-full transition-colors font-semibold"
            >
              Spotify
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
