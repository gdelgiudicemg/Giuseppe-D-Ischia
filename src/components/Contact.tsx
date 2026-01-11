import { Mail, Phone, MessageCircle, Facebook, Instagram, Youtube, Music } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { FormEvent, useState } from 'react';

export default function Contact() {
  const { language } = useLanguage();
  const t = translations.contact;
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');

    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Mail className="w-12 h-12 text-amber-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">
            {t.title[language]}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder={t.namePlaceholder[language]}
                  required
                  className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-600 transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder={t.emailPlaceholder[language]}
                  required
                  className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-600 transition-colors"
                />
              </div>
              <div>
                <textarea
                  rows={5}
                  placeholder={t.messagePlaceholder[language]}
                  required
                  className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-600 transition-colors resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formStatus === 'submitting'
                  ? language === 'it'
                    ? 'Invio...'
                    : 'Wird gesendet...'
                  : formStatus === 'success'
                  ? language === 'it'
                    ? 'Inviato!'
                    : 'Gesendet!'
                  : t.submitButton[language]}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-gray-900 p-8 rounded-lg space-y-6">
              <h3 className="text-2xl font-semibold mb-6">
                {language === 'it' ? 'Contattami Direttamente' : 'Kontaktiere mich direkt'}
              </h3>

              <a
                href="https://wa.me/49015147536181"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-gray-800 hover:bg-green-600 rounded-lg transition-colors group"
              >
                <MessageCircle className="w-6 h-6 text-amber-600 group-hover:text-white" />
                <div>
                  <div className="font-semibold">WhatsApp</div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-200">
                    +49 015147536181
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
                <Phone className="w-6 h-6 text-amber-600" />
                <div>
                  <div className="font-semibold">
                    {language === 'it' ? 'Telefono' : 'Telefon'}
                  </div>
                  <div className="text-sm text-gray-400">+49 015147536181</div>
                </div>
              </div>

              <a
                href="mailto:mgsoundgp@gmail.com"
                className="flex items-center gap-4 p-4 bg-gray-800 hover:bg-amber-600 rounded-lg transition-colors group"
              >
                <Mail className="w-6 h-6 text-amber-600 group-hover:text-white" />
                <div>
                  <div className="font-semibold">
                    {language === 'it' ? 'Email' : 'E-Mail'}
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-200">mgsoundgp@gmail.com</div>
                </div>
              </a>

              <div className="pt-6 border-t border-gray-700">
                <h4 className="text-lg font-semibold mb-4">
                  {language === 'it' ? 'Seguimi sui Social' : 'Folge mir auf Social Media'}
                </h4>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/giuseppedischiareal/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-gray-800 hover:bg-amber-600 rounded-full transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.instagram.com/giuseppedischia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-gray-800 hover:bg-amber-600 rounded-full transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@giuseppedischiaofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-gray-800 hover:bg-amber-600 rounded-full transition-colors"
                    aria-label="TikTok"
                  >
                    <Music className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.youtube.com/@mgsoundrecord449"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-gray-800 hover:bg-amber-600 rounded-full transition-colors"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
