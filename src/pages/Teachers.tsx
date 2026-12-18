import { useState } from "react";
import Teacher_1 from "/imgs/Teacher/OIP.webp";
import Teacher_2 from "/imgs/Teacher/photo_2024-10-30_14-24-02.webp";
import Teacher_3 from "/imgs/Teacher/photo_2024-11-03_14-14-22.webp";
import Our_Teachers_img from "/imgs/Teacher/_d0260767-0c90-4923-9381-3f0fb9b206d2.webp";
import ReadMore from "../components/ReadMore";
import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";

const COMPACT_LANGS = ["es", "fr", "de"];
const DEFAULT_LEAD_MAX_CHARS = 220;

const TEACHERS_MEDIA = [
  { id: 1, key: "t1", image: Teacher_1, leadMaxChars: DEFAULT_LEAD_MAX_CHARS },
  { id: 2, key: "t2", image: Teacher_2, leadMaxChars: DEFAULT_LEAD_MAX_CHARS },
  { id: 3, key: "t3", image: Teacher_3, leadMaxChars: DEFAULT_LEAD_MAX_CHARS },
  { id: 4, key: "t4", image: Teacher_1, leadMaxChars: DEFAULT_LEAD_MAX_CHARS },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

function truncateText(text: string, maxChars: number): { text: string; truncated: boolean } {
  const clean = text.trim();
  if (!maxChars || clean.length <= maxChars) {
    return { text: clean, truncated: false };
  }
  return { text: `${clean.slice(0, maxChars).trimEnd()}...`, truncated: true };
}

export default function Teachers() {
  const { t, i18n } = useTranslation();
  const [expandedTeachers, setExpandedTeachers] = useState<Record<number, boolean>>({});

  const activeLang = (i18n.resolvedLanguage || i18n.language || "ar").toLowerCase();

  const isCompactLang = COMPACT_LANGS.some((code) => activeLang.startsWith(code));
  const isArabic = activeLang.startsWith("ar");
  const isJapanese = activeLang.startsWith("ja");

  const titleClass = isCompactLang
    ? "text-2xl md:text-4xl"
    : isJapanese
      ? "text-2xl md:text-4xl"
      : isArabic
        ? "text-3xl md:text-5xl"
        : "text-2xl md:text-4xl";

  const bodyTextClass = isCompactLang
    ? "text-lg md:text-2xl leading-relaxed text-neutral-700"
    : isJapanese
      ? "text-lg md:text-2xl leading-[1.9] font-bold text-neutral-950"
      : isArabic
        ? "text-lg md:text-2xl leading-[1.9] text-neutral-700"
        : "text-lg md:text-2xl leading-relaxed text-neutral-700";

  const moreLabel = t("read_more.more", {
    defaultValue: isJapanese ? "続きを読む" : isArabic ? "قراءة المزيد" : "Read more",
  });

  const lessLabel = t("read_more.less", {
    defaultValue: isJapanese ? "閉じる" : isArabic ? "قراءة أقل" : "Read less",
  });

  const toggleTeacher = (id: number) => {
    setExpandedTeachers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="Teachers"
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full text-neutral-800 py-10 sm:py-14 px-4 sm:px-8 lg:px-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* الترويسة والقسم التعريفي العلوي */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className={`${titleClass} font-bold text-neutral-900 tracking-tight`}>
            {t("teachers_section.title")}
          </h2>
          <div className="mt-3 mb-6 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
            <span className="block h-full w-12 rounded-full bg-[var(--main-color)]" />
          </div>

          <div className={`${bodyTextClass} text-justify`}>
            <ReadMore maxChars={320}>{t("teachers_section.intro")}</ReadMore>
          </div>
        </motion.div>

        <div className="flex flex-col gap-10">
          {/* صورة الهيئة التدريسية المجمعة */}
          <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="group overflow-hidden border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)] shadow-sm">
              <img
                className="w-full h-56 sm:h-72 md:h-[26rem] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                src={Our_Teachers_img}
                alt={t("teachers_section.group_alt")}
              />
            </div>
          </motion.div>

          {/* قائمة المعلمين */}
          <motion.ul
            className="flex flex-col gap-8 p-0 list-none"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {TEACHERS_MEDIA.map((teacher) => {
              const name = t(`teachers_section.members.${teacher.key}.name`);
              const lead = String(t(`teachers_section.members.${teacher.key}.lead`) || "");
              const rawDetails = t(`teachers_section.members.${teacher.key}.details`, {
                returnObjects: true,
              });
              const details = Array.isArray(rawDetails) ? rawDetails : [];

              const isExpanded = !!expandedTeachers[teacher.id];
              const { text: shortLead, truncated: leadTruncated } = truncateText(
                lead,
                teacher.leadMaxChars
              );
              const hasToggleButton = leadTruncated || details.length > 0;

              return (
                <motion.li
                  key={teacher.id}
                  variants={itemVariants}
                  className="group p-6 md:p-8 border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)]"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-xs font-bold tracking-wider text-[var(--main-color)]">
                      {String(teacher.id).padStart(2, "0")}
                    </span>
                    <span className="h-[1px] w-6 bg-[var(--main-color)]/60" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-5 pb-2 border-b border-neutral-200 inline-block">
                    {name}
                  </h3>

                  <div className="flex flex-col-reverse md:flex-row justify-between items-center md:items-start gap-6">
                    <div className={`flex-1 ${bodyTextClass} text-justify whitespace-pre-line`}>
                      <p>{isExpanded ? lead : shortLead}</p>
                    </div>

                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      className="w-28 h-28 md:w-44 md:h-44 rounded-full object-cover border-2 border-[var(--main-color)] shadow-sm shrink-0"
                      src={teacher.image}
                      alt={name}
                    />
                  </div>

                  {isExpanded && details.length > 0 && (
                    <div
                      className={`mt-5 space-y-3.5 ${bodyTextClass} text-justify border-s-2 border-[var(--main-color)] ps-4 sm:ps-5`}
                    >
                      {details.map((paragraph, idx) => (
                        <p key={idx} className="whitespace-pre-line">
                          {String(paragraph)}
                        </p>
                      ))}
                    </div>
                  )}

                  {hasToggleButton && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => toggleTeacher(teacher.id)}
                        className="inline-flex items-center font-bold text-[var(--main-color)] underline underline-offset-4 decoration-[var(--main-color)]/50 hover:decoration-[var(--main-color)] hover:opacity-85 transition-all duration-200 cursor-pointer focus:outline-none"
                      >
                        {isExpanded ? lessLabel : moreLabel}
                      </button>
                    </div>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
