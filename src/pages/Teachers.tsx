import Teacher_1 from "/imgs/Teacher/OIP.webp";
import Teacher_2 from "/imgs/Teacher/photo_2024-10-30_14-24-02.webp";
import Teacher_3 from "/imgs/Teacher/photo_2024-11-03_14-14-22.webp";
import Our_Teachers_img from "/imgs/Teacher/_d0260767-0c90-4923-9381-3f0fb9b206d2.webp";
import ReadMore from "../components/ReadMore";
import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";

const COMPACT_LANGS = ["es", "fr", "de"];

const TEACHERS_MEDIA = [
  { id: 1, key: "t1", image: Teacher_1, leadMaxWords: 190 },
  { id: 2, key: "t2", image: Teacher_2, leadMaxWords: 190 },
  { id: 3, key: "t3", image: Teacher_3, leadMaxWords: 100 },
  { id: 4, key: "t4", image: Teacher_1, leadMaxWords: 0 },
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

export default function Teachers() {
  const { t, i18n } = useTranslation();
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
    ? "text-lg md:text-lg leading-relaxed text-neutral-700"
    : isJapanese
      ? "text-base md:text-lg leading-[1.9] font-bold text-neutral-950"
      : isArabic
        ? "text-lg md:text-xl leading-[1.9] text-neutral-700"
        : "text-base md:text-lg leading-relaxed text-neutral-700";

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
            <ReadMore maxWords={190}>{t("teachers_section.intro")}</ReadMore>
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
              const lead = t(`teachers_section.members.${teacher.key}.lead`);
              const rawDetails = t(`teachers_section.members.${teacher.key}.details`, {
                returnObjects: true,
              });
              const details = Array.isArray(rawDetails) ? rawDetails : [];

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
                      {teacher.leadMaxWords > 0 ? (
                        <ReadMore maxWords={teacher.leadMaxWords}>{lead}</ReadMore>
                      ) : (
                        <p>{lead}</p>
                      )}
                    </div>

                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      className="w-28 h-28 md:w-44 md:h-44 rounded-full object-cover border-2 border-[var(--main-color)] shadow-sm shrink-0"
                      src={teacher.image}
                      alt={name}
                    />
                  </div>

                  {details.length > 0 && (
                    <div
                      className={`mt-5 space-y-3.5 ${bodyTextClass} text-justify border-s-2 border-[var(--main-color)] ps-4 sm:ps-5`}
                    >
                      {details.map((paragraph, idx) => (
                        <p key={idx}>{String(paragraph)}</p>
                      ))}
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