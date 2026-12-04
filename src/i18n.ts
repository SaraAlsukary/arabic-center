import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import ar from './locales/ar.json';
import en from './locales/en.json';
import ja from './locales/ja.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ar: { translation: ar },
      en: { translation: en },
      ja: { translation: ja },
    },
    supportedLngs: ['ar', 'en', 'ja'],
    nonExplicitSupportedLngs: true, // يحوّل ar-SY إلى ar و en-US إلى en تلقائياً
    fallbackLng: 'en',
    detection: {
      // ترتيب فحص اللغة: أولاً اختيار المستخدم المحفوظ، ثم لغة المتصفح
      order: ['localStorage', 'cookie', 'navigator', 'htmlTag'],
      // حفظ اللغة المختارة في localStorage و cookie
      caches: ['localStorage', 'cookie'],
      lookupLocalStorage: 'i18nextLng',
      lookupCookie: 'i18nextLng',
    },
    interpolation: {
      escapeValue: false, // React تحمي تلقائياً من XSS
    },
  });

export default i18n;