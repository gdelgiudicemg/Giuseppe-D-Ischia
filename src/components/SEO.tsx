import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function SEO() {
  const { language } = useLanguage();

  useEffect(() => {
    const titles = {
      it: 'Giuseppe D´Ischia | Cantante Neomelodico Napoletano in Germania',
      de: 'Giuseppe D´Ischia | Neapolitanischer Neomelodischer Sänger in Deutschland',
    };

    const descriptions = {
      it: 'Giuseppe D´Ischia, cantante neomelodico e classico napoletano. Serate, concerti ed eventi in tutta la Germania con impianto audio e luci professionali. Prenota ora!',
      de: 'Giuseppe D´Ischia, neomelodischer und klassischer neapolitanischer Sänger. Events, Konzerte und Feiern in ganz Deutschland mit professioneller Audio- und Lichttechnik. Jetzt buchen!',
    };

    document.title = titles[language];

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', descriptions[language]);

    let metaOgTitle = document.querySelector('meta[property="og:title"]');
    if (!metaOgTitle) {
      metaOgTitle = document.createElement('meta');
      metaOgTitle.setAttribute('property', 'og:title');
      document.head.appendChild(metaOgTitle);
    }
    metaOgTitle.setAttribute('content', titles[language]);

    let metaOgDescription = document.querySelector('meta[property="og:description"]');
    if (!metaOgDescription) {
      metaOgDescription = document.createElement('meta');
      metaOgDescription.setAttribute('property', 'og:description');
      document.head.appendChild(metaOgDescription);
    }
    metaOgDescription.setAttribute('content', descriptions[language]);

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Giuseppe D´Ischia',
      jobTitle: language === 'it' ? 'Cantante Neomelodico' : 'Neomelodischer Sänger',
      description: descriptions[language],
      url: window.location.origin,
      sameAs: [
        'https://facebook.com',
        'https://instagram.com',
        'https://youtube.com',
        'https://tiktok.com',
      ],
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'DE',
      },
      telephone: '+4915147536181',
      performer: {
        '@type': 'PerformingGroup',
        name: 'Giuseppe D´Ischia',
      },
    };

    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredData);
  }, [language]);

  return null;
}
