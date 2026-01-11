import { Calendar, CreditCard } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export default function Booking() {
  const { language } = useLanguage();
  const t = translations.booking;

  const handlePayment = () => {
    alert(
      language === 'it'
        ? 'Il sistema di pagamento sarà integrato a breve. Contattami via WhatsApp per procedere.'
        : 'Das Zahlungssystem wird bald integriert. Kontaktiere mich über WhatsApp, um fortzufahren.'
    );
  };

  return (
    <section id="booking" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Calendar className="w-12 h-12 text-amber-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">
            {t.title[language]}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t.description[language]}
          </p>
        </div>

        <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-lg overflow-hidden">
            <iframe
              src="https://calendly.com/dxbeetz/calendario?back=1&month=2026-01"
              className="w-full"
              height="700"
              frameBorder="0"
            ></iframe>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handlePayment}
            className="inline-flex items-center gap-3 px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-xl"
          >
            <CreditCard className="w-5 h-5" />
            {t.payButton[language]}
          </button>
          <p className="mt-4 text-gray-400 text-sm">
            {language === 'it'
              ? 'Pagamento sicuro tramite Stripe'
              : 'Sichere Zahlung über Stripe'}
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">1</div>
            <p className="text-gray-300">
              {language === 'it' ? 'Scegli la data' : 'Wähle das Datum'}
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">2</div>
            <p className="text-gray-300">
              {language === 'it' ? 'Conferma dettagli' : 'Bestätige Details'}
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">3</div>
            <p className="text-gray-300">
              {language === 'it' ? 'Paga acconto' : 'Bezahle Anzahlung'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
