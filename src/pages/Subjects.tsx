import React from "react";
import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";
import img_material from "/imgs/Ai_img/_6f2f27d9-4995-4117-aa80-149abadfed41.jpg";

const COMPACT_LANGS = ["es", "fr", "de"];

const MATERIALS_CONFIG = [
  { id: "01", key: "m1" },
  { id: "02", key: "m2" },
  { id: "03", key: "m3" },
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

const Subjects: React.FC = () => {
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
    ? "text-base md:text-lg leading-relaxed text-neutral-700"
    : isJapanese
      ? "text-base md:text-lg leading-[1.9] font-bold text-neutral-950"
      : isArabic
        ? "text-lg md:text-xl leading-[1.9] text-neutral-700"
        : "text-base md:text-lg leading-relaxed text-neutral-700";

  return (
    <section
      id="Study_materials"
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full text-neutral-800 py-10 sm:py-14 px-4 sm:px-8 lg:px-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* العنوان */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className={`${titleClass} font-bold text-neutral-900 tracking-tight`}>
            {t("subjects_section.title")}
          </h2>
          <div className="mt-3 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
            <span className="block h-full w-12 rounded-full bg-[var(--main-color)]" />
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col lg:flex-row gap-10 items-start"
        >
          {/* قسم الصورة */}
          <motion.div variants={itemVariants} className="w-full lg:w-5/12 relative group">
            <div className="overflow-hidden rounded-2xl border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)] shadow-sm bg-white/90">
              <img
                className="w-full h-64 sm:h-80 lg:h-[26rem] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                src={img_material}
                alt={t("subjects_section.image_alt")}
              />
            </div>
          </motion.div>

          {/* قسم القائمة */}
          <motion.div variants={itemVariants} className="w-full lg:w-7/12">
            <ul className="p-0 space-y-6 m-0 list-none">
              {MATERIALS_CONFIG.map((item) => {
                const title = t(`subjects_section.items.${item.key}.title`);
                const desc = t(`subjects_section.items.${item.key}.desc`);

                return (
                  <motion.li
                    key={item.id}
                    variants={itemVariants}
                    className="group p-6 md:p-7 rounded-2xl bg-white/90 border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)] shadow-sm"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xs font-bold tracking-wider text-[var(--main-color)]">
                        {item.id}
                      </span>
                      <span className="h-[1px] w-6 bg-[var(--yellow-color)]" />
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-3 pb-2 border-b border-neutral-200 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--main-color)] inline-block shrink-0" />
                      <span>{title}</span>
                    </h3>

                    <p className={`${bodyTextClass} text-justify border-s-2 border-[var(--yellow-color)] ps-4`}>
                      {desc}
                    </p>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Subjects;