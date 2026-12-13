import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";

import img_lisson from "/imgs/Level_div/9bf252b1-f72c-4ab3-b8d4-f9dbd6ba947f.webp";
import img_read from "/imgs/Level_div/f8bcafb4-5b49-4da9-8bb3-92e3f75bce9e.webp";
import img_listen from "/imgs/Level_div/20102b1c-f765-4316-b5ce-f6690c682010.webp";
import img_write from "/imgs/Level_div/621b977e-14ea-4c95-96a0-b4487827a673.webp";
import img_talk from "/imgs/Level_div/a8d31677-60f5-4507-9984-ebdced19d05a.webp";

const COMPACT_LANGS = ["es", "fr", "de"];

const LEVELS_CONFIG = [
  { id: "01", key: "l1" },
  { id: "02", key: "l2" },
  { id: "03", key: "l3" },
  { id: "04", key: "l4" },
];

const SKILLS_CONFIG = [
  { id: "01", key: "s1", image: img_read, reverseOnDesktop: false },
  { id: "02", key: "s2", image: img_write, reverseOnDesktop: true },
  { id: "03", key: "s3", image: img_listen, reverseOnDesktop: false },
  { id: "04", key: "s4", image: img_talk, reverseOnDesktop: true },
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

export default function Levels() {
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
      id="Level_division"
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full text-neutral-800 py-10 sm:py-14 px-4 sm:px-8 lg:px-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* القسم العلوي: المستويات الدراسية */}
        <motion.div
          className="flex flex-col lg:flex-row items-start gap-8 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-full lg:w-7/12">
            <h2 className={`${titleClass} font-bold text-neutral-900 tracking-tight`}>
              {t("levels_section.title")}
            </h2>
            <div className="mt-3 mb-6 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
              <span className="block h-full w-12 rounded-full bg-[var(--main-color)]" />
            </div>

            <p className={`${bodyTextClass} text-justify`}>
              {t("levels_section.intro")}
            </p>
          </div>

          <div className="w-full lg:w-5/12">
            <div className="group overflow-hidden rounded-2xl border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)] shadow-sm">
              <img
                className="w-full h-60 sm:h-72 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                src={img_lisson}
                alt={t("levels_section.title")}
              />
            </div>
          </div>
        </motion.div>

        {/* قائمة تفاصيل المستويات */}
        <motion.ul
          className="flex flex-col gap-8 list-none p-0 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {LEVELS_CONFIG.map((level) => {
            const title = t(`levels_section.items.${level.key}.title`);
            const description = t(`levels_section.items.${level.key}.description`);
            const rawSubLevels = t(`levels_section.items.${level.key}.subLevels`, {
              returnObjects: true,
            });
            const subLevels = Array.isArray(rawSubLevels) ? rawSubLevels : [];

            return (
              <motion.li
                key={level.id}
                variants={itemVariants}
                className="group p-6 md:p-8 rounded-2xl bg-white/90 border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)] shadow-sm"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-xs font-bold tracking-wider text-[var(--main-color)]">
                    {level.id}
                  </span>
                  <span className="h-[1px] w-6 bg-[var(--yellow-color)]" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-5 pb-2 border-b border-neutral-200 inline-block">
                  {title}
                </h3>

                <p className={`${bodyTextClass} text-justify`}>
                  {description}
                </p>

                {subLevels.length > 0 && (
                  <ul className="mt-5 space-y-2 list-none p-0 border-s-2 border-[var(--main-color)] ps-4 sm:ps-5">
                    {subLevels.map((sub, idx) => (
                      <li
                        key={idx}
                        className="text-base md:text-lg font-medium text-neutral-800 flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-[var(--yellow-color)] shrink-0" />
                        <span>{String(sub)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.li>
            );
          })}
        </motion.ul>

        {/* فاصل المهارات */}
        <motion.div
          className="my-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
            <span className="block h-full w-12 rounded-full bg-[var(--yellow-color)]" />
          </div>
          <p className={`${bodyTextClass} text-justify`}>
            {t("levels_section.skills_intro")}
          </p>
        </motion.div>

        {/* قسم المهارات */}
        <motion.ul
          className="flex flex-col gap-8 list-none p-0 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SKILLS_CONFIG.map((skill) => {
            const title = t(`levels_section.skills.${skill.key}.title`);
            const text = t(`levels_section.skills.${skill.key}.text`);

            return (
              <motion.li
                key={skill.id}
                variants={itemVariants}
                className={`group p-6 md:p-8 rounded-2xl bg-white/90 border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)] shadow-sm flex flex-col ${
                  skill.reverseOnDesktop ? "lg:flex-row-reverse" : "lg:flex-row"
                } items-start gap-8`}
              >
                <div className="w-full lg:w-7/12">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-xs font-bold tracking-wider text-[var(--main-color)]">
                      {skill.id}
                    </span>
                    <span className="h-[1px] w-6 bg-[var(--yellow-color)]" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4 pb-2 border-b border-neutral-200 inline-block">
                    {title}
                  </h3>

                  <p className={`${bodyTextClass} text-justify`}>
                    {text}
                  </p>
                </div>

                <div className="w-full lg:w-5/12">
                  <div className="overflow-hidden rounded-2xl border-2 border-neutral-200 transition-colors duration-300 group-hover:border-[var(--main-color)]">
                    <img
                      className="w-full h-56 sm:h-64 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      src={skill.image}
                      alt={title}
                    />
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* الخاتمة */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 md:p-8 rounded-2xl bg-[#123820] text-[var(--text-footer)] border-2 border-[var(--yellow-color)]/70 shadow-sm"
        >
          <p className="text-lg md:text-xl text-justify leading-[1.9]">
            {t("levels_section.outro")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}