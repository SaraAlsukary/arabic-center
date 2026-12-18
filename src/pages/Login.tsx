import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaEyeSlash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import LoginImg from "/imgs/Login/snapedit_1739098994814-removebg-preview.png";

// --- الربط مع الباكند (معلّق مؤقتاً) ---
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { useLogin } from "../hooks/useAuthQueries";
// import { useQueryClient } from "@tanstack/react-query";
// import { useAuth } from "../context/AuthContext";

const COMPACT_LANGS = ["es", "fr", "de"];

export default function LoginUser() {
  const { t, i18n } = useTranslation();
  const activeLang = (i18n.resolvedLanguage || i18n.language || "ar").toLowerCase();

  const isCompactLang = COMPACT_LANGS.some((code) => activeLang.startsWith(code));
  const isArabic = activeLang.startsWith("ar");
  const isJapanese = activeLang.startsWith("ja");

  const titleClass = isCompactLang
    ? "text-2xl md:text-3xl"
    : isJapanese
      ? "text-2xl md:text-3xl"
      : isArabic
        ? "text-3xl md:text-4xl"
        : "text-2xl md:text-3xl";

  const labelClass = isCompactLang
    ? "text-base md:text-lg"
    : isJapanese
      ? "text-base md:text-lg"
      : "text-lg md:text-xl";

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [direction, setDirection] = useState<"rtl" | "ltr">("ltr");
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // --- الربط مع الباكند (معلّق مؤقتاً) ---
  // const queryClient = useQueryClient();
  // const navigate = useNavigate();
  // const { setIsAuthenticated } = useAuth();
  // const loginMutation = useLogin();

  const errorRef = useRef<HTMLParagraphElement>(null);

  // تحميل البيانات المحفوظة في localStorage عند بدء التشغيل
  useEffect(() => {
    const savedEmail = localStorage.getItem("savedEmail");
    const savedPassword = localStorage.getItem("savedPassword");
    const savedRememberMe = localStorage.getItem("rememberMe") === "true";

    if (savedEmail && savedPassword && savedRememberMe) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true);
    }
  }, []);

  // التمرير التلقائي لعنصر الخطأ عند ظهوره
  useEffect(() => {
    if (error && errorRef.current) {
      setTimeout(() => {
        errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  }, [error]);

  const handleInputChange = (value: string) => {
    setDirection(/[\u0600-\u06FF]/.test(value) ? "rtl" : "ltr");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError(t("login_page.errors.required"));
      return;
    }

    // حفظ/مسح بيانات "تذكرني" محلياً
    if (rememberMe) {
      localStorage.setItem("savedEmail", email);
      localStorage.setItem("savedPassword", password);
      localStorage.setItem("rememberMe", "true");
    } else {
      localStorage.removeItem("savedEmail");
      localStorage.removeItem("savedPassword");
      localStorage.removeItem("rememberMe");
    }

    // --- محاكاة مؤقتة لتجربة الواجهة بدون باكند ---
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
    }, 600);

    /*
    // --- كود الربط مع الباكند (معلّق مؤقتاً) ---
    loginMutation.mutate(
      { email, password },
      {
        onSuccess: (data: any) => {
          toast.success(t("login_page.success_toast"));

          if (data?.token) {
            localStorage.setItem("token", data.token);
            if (setIsAuthenticated) setIsAuthenticated(true);
            queryClient.invalidateQueries(["profile"] as any);
            navigate("/home");
          }
        },
        onError: (err: any) => {
          const errorMsg =
            err?.response?.data?.message || t("login_page.errors.invalid_credentials");
          setError(errorMsg);
        },
      }
    );
    */
  };

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50/60 via-white to-amber-50/60 py-12 px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-xl w-full space-y-6 bg-white p-6 sm:p-8 rounded-2xl shadow-lg border-t-4 border-[var(--main-color,#15803d)] ring-1 ring-amber-200/70 text-neutral-900"
      >
        {/* الشعار والعنوان */}
        <div className="text-center">
          {LoginImg && (
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.12, duration: 0.3 }}
              src={LoginImg}
              alt={t("login_page.logo_alt")}
              className="h-28 mx-auto object-contain mb-3"
            />
          )}
          <h1 className={`${titleClass} font-extrabold text-[var(--main-color,#15803d)]`}>
            {t("login_page.title")}
          </h1>
          <div className="mt-3 mx-auto h-[3px] w-24 bg-amber-100 relative overflow-hidden rounded-full">
            <span className="block h-full w-12 mx-auto rounded-full bg-[var(--main-color,#15803d)]" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* البريد الإلكتروني */}
          <div className="space-y-2">
            <label className={`block ${labelClass} font-bold text-neutral-900 text-start`}>
              {t("login_page.email_label")}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                handleInputChange(e.target.value);
              }}
              required
              style={{ direction }}
              placeholder={t("login_page.email_placeholder")}
              className="w-full h-12 px-4 text-lg rounded-xl border border-emerald-200 bg-white focus:outline-none focus:border-[var(--main-color,#15803d)] focus:ring-2 focus:ring-amber-300/60 transition-all text-neutral-900"
            />
          </div>

          {/* كلمة المرور */}
          <div className="space-y-2" dir="ltr">
            <label className={`block ${labelClass} font-bold text-neutral-900 text-start`}>
              {t("login_page.password_label")}
            </label>
            <div className="relative">
              <input
                type={passwordVisible ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ direction }}
                placeholder={t("login_page.password_placeholder")}
                className="w-full h-12 px-4 pe-12 text-lg rounded-xl border border-emerald-200 bg-white focus:outline-none focus:border-[var(--main-color,#15803d)] focus:ring-2 focus:ring-amber-300/60 transition-all text-neutral-900"
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                aria-label={
                  passwordVisible
                    ? t("login_page.hide_password")
                    : t("login_page.show_password")
                }
                className="absolute end-3 top-1/2 -translate-y-1/2 text-emerald-700/70 hover:text-amber-600 focus:outline-none p-1 transition-colors cursor-pointer"
              >
                {passwordVisible ? <FaEyeSlash size={20} /> : <IoEyeSharp size={20} />}
              </button>
            </div>
          </div>

          {/* حفظ البيانات */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2.5 cursor-pointer font-bold text-neutral-800 select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="w-4 h-4 rounded border-emerald-300 text-[var(--main-color,#15803d)] focus:ring-amber-400 accent-[var(--main-color,#15803d)] cursor-pointer"
              />
              <span className="text-base sm:text-lg">{t("login_page.remember_me")}</span>
            </label>
          </div>

          {/* رسالة الخطأ */}
          <AnimatePresence>
            {error && (
              <motion.p
                ref={errorRef}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-red-700 font-bold text-sm sm:text-base text-center bg-red-50 p-3 rounded-xl border border-red-200"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {/* زر تسجيل الدخول */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting /* || loginMutation.isPending */}
            className="w-full h-12 cursor-pointer bg-[var(--main-color,#15803d)] hover:bg-emerald-800 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 flex items-center justify-center text-xl sm:text-2xl"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                {t("login_page.submitting")}
              </span>
            ) : (
              t("login_page.submit_button")
            )}
          </motion.button>

          {/* نسيت كلمة المرور */}
          <div className="text-center pt-1">
            <Link
              to="/home/Reset_Password"
              className="text-base sm:text-lg font-bold text-emerald-900 hover:text-amber-600 transition-colors inline-block"
            >
              {t("login_page.forgot_password")}
            </Link>
          </div>

          {/* فاصل */}
          <div className="relative flex items-center justify-center my-6">
            <div className="border-t border-amber-200 w-full" />
            <span className="bg-white px-3 text-base sm:text-lg font-bold text-amber-600 absolute">
              {t("login_page.or")}
            </span>
          </div>

          {/* إنشاء حساب جديد */}
          <div className="text-center">
            <Link to="/home/Register_account">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="w-full cursor-pointer h-12 border-2 border-amber-500 text-amber-700 hover:bg-amber-500 hover:text-white font-bold rounded-xl transition-all duration-200 text-xl sm:text-2xl"
              >
                {t("login_page.create_account")}
              </motion.button>
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}