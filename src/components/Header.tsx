import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Home,
  Briefcase,
  Globe,
  ChevronDown,
  Menu,
  X,
  GraduationCap,
  Layers,
  BookOpen,
  BadgeDollarSign,
  HelpCircle,
  MessageSquareText,
  LifeBuoy,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const { t, i18n } = useTranslation();
  const { hash, pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const desktopLangRef = useRef<HTMLDivElement>(null);
  const mobileLangRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const activeLang = i18n.resolvedLanguage || i18n.language || 'ar';
    const isArabic = activeLang.startsWith('ar');
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = activeLang;
  }, [i18n.resolvedLanguage, i18n.language]);

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const outsideDesktopLang =
        !desktopLangRef.current || !desktopLangRef.current.contains(target);
      const outsideMobileLang =
        !mobileLangRef.current || !mobileLangRef.current.contains(target);

      if (outsideDesktopLang && outsideMobileLang) {
        setLangMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (!next) setLangMenuOpen(false);
      return next;
    });
  };

  // الصف الأول (5 روابط)
  const topRowLinks = [
    { to: '/home', label: t('nav.home'), icon: Home },
    { to: '/teachers', label: t('nav.teachers'), icon: GraduationCap },
    { to: '/levels', label: t('nav.levels'), icon: Layers },
    { to: '/subjects', label: t('nav.subjects'), icon: BookOpen },
    { to: '/fees', label: t('nav.fees'), icon: BadgeDollarSign },
  ];

  // الصف الثاني تحت الأول مباشرة (4 روابط)
  const bottomRowLinks = [
    { to: '/questions', label: t('nav.questions'), icon: HelpCircle },
    { to: '/comments', label: t('nav.comments'), icon: MessageSquareText },
    { to: '/support', label: t('nav.support'), icon: LifeBuoy },
    { to: '/more-services', label: t('nav.services'), icon: Briefcase },
  ];

  const allNavLinks = [...topRowLinks, ...bottomRowLinks];

  const languages = [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'EN' },
    { code: 'ja', label: '日本語' },
  ];

  const currentLang =
    languages.find((lang) => (i18n.resolvedLanguage || i18n.language)?.startsWith(lang.code)) ||
    languages[0];

  const handleSelectLanguage = (code: string, closeMobile = false) => {
    i18n.changeLanguage(code);
    setLangMenuOpen(false);
    if (closeMobile) {
      setMobileMenuOpen(false);
    }
  };

  const renderDesktopLink = (link: (typeof allNavLinks)[number]) => {
    const Icon = link.icon;
    const isActive = pathname === link.to;
    return (
      <Link
        key={link.to}
        to={link.to}
        className={`inline-flex items-center gap-2 whitespace-nowrap px-3 py-2 rounded-xl font-extrabold text-xl xl:text-2xl leading-none transition-all duration-200 group ${isActive
            ? 'bg-[var(--main-color)]/10 text-[var(--main-color)]'
            : 'text-gray-800 hover:bg-white/75 hover:text-[var(--main-color)]'
          }`}
      >
        <span className="inline-flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110">
          <Icon
            size={20}
            className="shrink-0 text-[var(--main-color)] transition-transform duration-300 group-hover:rotate-6"
          />
        </span>
        <span>{link.label}</span>
      </Link>
    );
  };

  return (
    <header
      style={{
        backgroundImage: "url('/imgs/bg.webp')",
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundPosition: 'top left',
      }}
      className=" top-0 z-50 w-full shadow-sm border-b border-gray-200/80"
    >
      <div className="w-full">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-24 lg:h-32 flex items-center justify-between gap-3">
          {/* 1. الشعار الدائري */}
          <Link to="/" className="shrink-0 group">
            <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white shadow-md border-2 border-[var(--yellow-color)]/40 p-1.5 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <img
                src="/imgs/logo.webp"
                alt="Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          </Link>

          {/* أزرار التسجيل والدخول في الموبايل */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-1 max-w-[14.5rem] sm:max-w-[18rem] lg:hidden min-w-0">
            <Link
              to="/register"
              className="flex-1 min-w-0 py-2.5 px-2.5 sm:px-4 rounded-xl bg-[var(--main-color)] hover:opacity-90 text-white font-extrabold text-xs sm:text-base text-center whitespace-nowrap shadow-sm transition-all active:scale-95"
            >
              {t('nav.register')}
            </Link>
            <Link
              to="/login"
              className="flex-1 min-w-0 py-2.5 px-2.5 sm:px-4 rounded-xl bg-[var(--yellow-color)] hover:opacity-90 text-white font-extrabold text-xs sm:text-base text-center whitespace-nowrap shadow-sm transition-all active:scale-95"
            >
              {t('nav.login')}
            </Link>
          </div>

          {/* 2. روابط الديسكتوب موزعة على صفين تحت بعض */}
          <nav className="hidden lg:flex flex-col items-center justify-center gap-2">
            <div className="flex items-center justify-center gap-3 xl:gap-5">
              {topRowLinks.map(renderDesktopLink)}
            </div>
            <div className="flex items-center justify-center gap-3 xl:gap-5">
              {bottomRowLinks.map(renderDesktopLink)}
            </div>
          </nav>

          {/* 3. القسم الجانبي في الديسكتوب */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div className="relative" ref={desktopLangRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                className="group flex items-center gap-2 whitespace-nowrap bg-white/90 hover:bg-gray-100 px-3.5 py-2.5 rounded-xl border border-gray-200 text-base font-extrabold text-gray-800 transition-all cursor-pointer active:scale-95"
              >
                <Globe
                  size={20}
                  className="shrink-0 text-[var(--main-color)] transition-transform duration-500 group-hover:rotate-45"
                />
                <span>{currentLang.label}</span>
                <ChevronDown
                  size={17}
                  className={`shrink-0 text-gray-500 transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {langMenuOpen && (
                <div className="absolute end-0 top-full z-50 mt-2 w-44 rounded-xl bg-white py-1.5 shadow-lg border border-gray-100">
                  {languages.map((lang) => {
                    const isActive = (i18n.resolvedLanguage || i18n.language)?.startsWith(
                      lang.code
                    );
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleSelectLanguage(lang.code)}
                        className={`flex w-full items-center justify-between px-4 py-2.5 text-start text-base font-extrabold transition-colors cursor-pointer ${isActive
                            ? 'bg-[var(--main-color)]/10 text-[var(--main-color)]'
                            : 'text-gray-700 hover:bg-gray-50'
                          }`}
                      >
                        <span>{lang.label}</span>
                        {isActive && (
                          <span className="h-2.5 w-2.5 rounded-full bg-[var(--main-color)]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2 w-36 xl:w-40">
              <Link
                to="/register"
                className="w-full py-2 px-4 rounded-xl bg-[var(--main-color)] hover:opacity-90 text-white font-extrabold text-sm xl:text-base whitespace-nowrap text-center shadow-sm transition-all active:scale-95"
              >
                {t('nav.register')}
              </Link>
              <Link
                to="/login"
                className="w-full py-2 px-4 rounded-xl bg-[var(--yellow-color)] hover:opacity-90 text-white font-extrabold text-sm xl:text-base whitespace-nowrap text-center shadow-sm transition-all active:scale-95"
              >
                {t('nav.login')}
              </Link>
            </div>
          </div>

          {/* زر قائمة الموبايل */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="lg:hidden relative w-11 h-11 flex items-center justify-center rounded-xl text-[var(--main-color)] hover:bg-gray-100/80 transition-colors shrink-0 cursor-pointer active:scale-95"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu
              size={30}
              className={`absolute transition-all duration-300 ${mobileMenuOpen
                  ? 'opacity-0 rotate-90 scale-50'
                  : 'opacity-100 rotate-0 scale-100'
                }`}
            />
            <X
              size={30}
              className={`absolute transition-all duration-300 ${mobileMenuOpen
                  ? 'opacity-100 rotate-0 scale-100'
                  : 'opacity-0 -rotate-90 scale-50'
                }`}
            />
          </button>
        </div>

        {/* قائمة الموبايل المنسدلة */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-[48rem] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="rounded-none bg-white/95 border-t-2 border-b-2 border-gray-200 px-4 py-1 divide-y divide-gray-200">
            {allNavLinks.map((link, index) => {
              const Icon = link.icon;
              const isActive = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ transitionDelay: mobileMenuOpen ? `${index * 35}ms` : '0ms' }}
                  className={`group flex items-center gap-3.5 py-3.5 px-2 font-extrabold text-xl transition-all duration-300 ${isActive ? 'text-[var(--main-color)]' : 'text-gray-800 hover:text-[var(--main-color)]'
                    } ${mobileMenuOpen
                      ? 'translate-x-0 opacity-100'
                      : 'translate-x-2 opacity-0'
                    }`}
                >
                  <Icon
                    size={22}
                    className="shrink-0 text-[var(--main-color)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <div className="py-3.5 px-2" ref={mobileLangRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                className="group flex w-full items-center justify-between text-gray-800 hover:text-[var(--main-color)] font-extrabold text-lg transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3.5">
                  <Globe
                    size={22}
                    className="shrink-0 text-[var(--main-color)] transition-transform duration-500 group-hover:rotate-45"
                  />
                  <span>{currentLang.label}</span>
                </span>
                <ChevronDown
                  size={20}
                  className={`text-gray-500 transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {langMenuOpen && (
                <div className="mt-2.5 bg-gray-50 border-t-2 border-gray-200 divide-y divide-gray-200 overflow-hidden">
                  {languages.map((lang) => {
                    const isActive = (i18n.resolvedLanguage || i18n.language)?.startsWith(
                      lang.code
                    );
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleSelectLanguage(lang.code, true)}
                        className={`flex w-full items-center justify-between px-4 py-3 text-start text-base font-extrabold transition-colors cursor-pointer ${isActive
                            ? 'bg-[var(--main-color)]/10 text-[var(--main-color)]'
                            : 'text-gray-700 hover:bg-white'
                          }`}
                      >
                        <span>{lang.label}</span>
                        {isActive && (
                          <span className="h-2.5 w-2.5 rounded-full bg-[var(--main-color)]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}