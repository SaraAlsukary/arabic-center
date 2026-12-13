import { useState, useEffect } from "react";
import {
  FaChevronUp,
  FaWhatsapp,
  FaEnvelope,
  FaComment,
  FaTimes,
  FaLine, // تم إضافة أيقونة لاين هنا
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function FloatingButtons() {
  const [showUp, setShowUp] = useState(false);
  const [isSocialOpen, setIsSocialOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowUp(true);
      } else {
        setShowUp(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const actionButtonClass =
    "p-3.5 rounded-full bg-[var(--main-color)] border-2 border-[var(--yellow-color)] text-white shadow-lg cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[#256e3f] flex items-center justify-center";

  return (
    <>
      {/* 1. زر الصعود للأعلى (Up Button) */}
      <button
        onClick={scrollToTop}
        aria-label="الصعود للأعلى"
        className={`fixed z-50 bottom-[15vh] border-2 border-[var(--yellow-color)] bg-[var(--main-color)] text-white p-3 rounded-full cursor-pointer shadow-2xl transition-all duration-500 hover:scale-110 hover:bg-[#256e3f] animate-bounce ${
          showUp ? "left-5 opacity-100" : "-left-16 opacity-0"
        }`}
      >
        <FaChevronUp className="text-xl md:text-2xl" />
      </button>

      {/* 2. قائمة السوشال ميديا (Social Media Menu) */}
      <div className="fixed z-50 bottom-[8vh] right-4 flex flex-col-reverse items-center gap-3">
        {/* الزر الرئيسي (أيقونة الرسالة / الإغلاق) */}
        <button
          onClick={() => setIsSocialOpen(!isSocialOpen)}
          aria-label="تواصل معنا"
          className="p-4 rounded-full bg-[#123820] border-2 border-[var(--yellow-color)] text-yellow-400 shadow-xl cursor-pointer transition-all duration-300 hover:scale-110 z-10 flex items-center justify-center"
        >
          {isSocialOpen ? (
            <FaTimes className="text-2xl md:text-3xl text-[var(--text-footer)] transition-transform duration-300 rotate-90" />
          ) : (
            <FaComment className="text-2xl md:text-3xl transition-transform duration-300" />
          )}
        </button>

        {/* الأزرار الفرعية */}
        <div
          className={`flex flex-col gap-3 transition-all duration-500 origin-bottom ${
            isSocialOpen
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-10 scale-50 pointer-events-none"
          }`}
        >
          {/* زر واتساب */}
          <NavLink
            to="https://wa.link/mr0gya"
            target="_blank"
            rel="noreferrer"
            aria-label="واتساب"
            className={actionButtonClass}
          >
            <FaWhatsapp className="text-2xl" />
          </NavLink>

          {/* زر لاين (Line) - تمت إضافته هنا */}
          <NavLink
            to="https://line.me/ti/p/IuAqVt59QV"
            target="_blank"
            rel="noreferrer"
            aria-label="لاين"
            className={actionButtonClass}
          >
            <FaLine className="text-2xl" />
          </NavLink>

          {/* زر البريد الإلكتروني */}
          <NavLink
            to="mailto:contact@sawagroup.jp"
            aria-label="البريد الإلكتروني"
            className={actionButtonClass}
          >
            <FaEnvelope className="text-2xl" />
          </NavLink>
        </div>
      </div>
    </>
  );
}