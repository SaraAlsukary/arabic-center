import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Hero from './components/Hero';

function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const activeLang = i18n.resolvedLanguage || i18n.language || 'en';
    const isArabic = activeLang.startsWith('ar');
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = activeLang;
  }, [i18n.resolvedLanguage, i18n.language]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section id="home" className="w-full">
          <Hero />
        </section>
        <section id="about" className="min-h-screen py-16 px-4 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold">{t('nav.about')}</h2>
        </section>
        <section id="our-services" className="min-h-screen py-16 px-4 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold">{t('nav.services')}</h2>
        </section>
        <section id="contact" className="min-h-screen py-16 px-4 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold">{t('nav.contact')}</h2>
        </section>
      </main>
    </div>
  );
}

export default App;