import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';

function App() {
  const { t, i18n } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const activeLang = i18n.resolvedLanguage || i18n.language || 'en';
    const isArabic = activeLang.startsWith('ar');
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = activeLang;
  }, [i18n.resolvedLanguage, i18n.language]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200); // مدة ظهور شاشة التحميل بالملي ثانية

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* شاشة التحميل */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center "
          >
            <motion.div
              initial={{ opacity: 0.5, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1.05 }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
              className="text-center"
            >
              <img
                src="/imgs/logo.webp"
                alt="Logo"
                className="w-40 h-40 sm:w-56 sm:h-56 object-contain mx-auto"
              />
              <div
                className="w-16 h-[2px] mx-auto mt-3 rounded-full"
                style={{ backgroundColor: 'var(--main-color)' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* إخفاء الهيدر ومحتوى الصفحة أثناء التحميل */}
      {!isLoading && (
        <>
          <Header />

          <main className="flex-1">
            <section id="home" className="w-full">
              <Hero />
            </section>

            <section id="about" className="w-full">
              <About />
            </section>

            <section id="our-services" className="min-h-screen py-16 px-4 max-w-7xl mx-auto">
              <Services />
            </section>

            <section id="contact" className="min-h-screen py-16 px-4 max-w-7xl mx-auto">
              <h2 className="text-2xl font-bold">{t('nav.contact')}</h2>
            </section>
          </main>
        </>
      )}
    </div>
  );
}

export default App;