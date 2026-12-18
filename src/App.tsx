import { useState, useEffect, lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import MainLayout from './layouts/MainLayout';


const HomePage = lazy(() => import('./pages/Home'));
const Teachers = lazy(() => import('./pages/Teachers'));
// أضف بقية الصفحات بنفس الطريقة:
const Levels = lazy(() => import('./pages/Levels'));
const Subjects = lazy(() => import('./pages/Subjects'));
const Fees = lazy(() => import('./pages/Fees'));
const Questions = lazy(() => import('./pages/Questions'));
const Comments = lazy(() => import('./pages/Comments'));
const Support = lazy(() => import('./pages/Support'));
const MoreServices = lazy(() => import('./pages/MoreServices'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

function RouteFallback() {
  return (
    <div className="w-full py-24 flex items-center justify-center">
      <div
        className="w-10 h-10 rounded-full border-4 border-neutral-200 animate-spin"
        style={{ borderTopColor: 'var(--main-color)' }}
      />
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<RouteFallback />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: 'home',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: 'login',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Login />
          </Suspense>
        ),
      },
      {
        path: 'register',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Register />
          </Suspense>
        ),
      },
      {
        path: 'teachers',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Teachers />
          </Suspense>
        ),
      },
      // أضف باقي المسارات هنا:
      {
        path: 'levels',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Levels />
          </Suspense>
        ),
      },
      {
        path: 'subjects',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Subjects />
          </Suspense>
        ),
      },
      {
        path: 'fees',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Fees />
          </Suspense>
        ),
      },

      {
        path: 'questions',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Questions />
          </Suspense>
        ),
      },

      {
        path: 'comments',
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Comments />
          </Suspense>
        ),
      }, {
        path: "more-services",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <MoreServices />
          </Suspense>
        ),
      },
      {
        path: "support",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <Support />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

export function App() {
  const { i18n } = useTranslation();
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
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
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

      {!isLoading && <RouterProvider router={router} />}
    </div>
  );
}

export default App;