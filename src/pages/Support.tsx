import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import img_Supports from "/imgs/Ai_img/f43c3626-6c13-4a8d-82d5-697203e33105.webp";

const COMPACT_LANGS = ["es", "fr", "de"];

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            delay,
            ease: [0.22, 1, 0.36, 1],
        },
    }),
};

export const Supports: React.FC = () => {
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
            ? "text-base md:text-lg leading-[1.9] font-semibold text-neutral-900"
            : isArabic
                ? "text-lg md:text-xl leading-[1.9] text-neutral-700"
                : "text-base md:text-lg leading-relaxed text-neutral-700";

    const rawParagraphs = t("support_section.paragraphs", { returnObjects: true });
    const paragraphs: string[] = Array.isArray(rawParagraphs)
        ? rawParagraphs.filter((p): p is string => typeof p === "string" && p.trim().length > 0)
        : [];

    return (
        <section
            id="Support"
            dir={isArabic ? "rtl" : "ltr"}
            className="w-full text-neutral-800 py-12 sm:py-16 px-4 sm:px-8 lg:px-30 overflow-hidden"
        >
            <div className="mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                    {/* قسم النص والمعلومات */}
                    <motion.div
                        variants={fadeUp as any}
                        initial="hidden"
                        whileInView="visible"
                        custom={0}
                        viewport={{ once: true, amount: 0.25 }}
                        className="flex flex-col justify-center space-y-6"
                    >
                        <div>
                            <h2 className={`${titleClass} font-bold text-neutral-900 tracking-tight`}>
                                {t("support_section.title")}
                            </h2>
                            <div className="mt-3 h-[3px] w-28 bg-amber-100 relative overflow-hidden rounded-full">
                                <span className="block h-full w-16 rounded-full bg-[var(--main-color,#15803d)]" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            {paragraphs.map((text, index) => (
                                <motion.p
                                    key={index}
                                    variants={fadeUp as any}
                                    initial="hidden"
                                    whileInView="visible"
                                    custom={0.08 * (index + 1)}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className={`${bodyTextClass} border-s-4 border-[var(--main-color,#15803d)] ps-5 py-2 bg-amber-50/40 rounded-e-xl text-justify`}
                                >
                                    {text}
                                </motion.p>
                            ))}
                        </div>
                    </motion.div>

                    {/* قسم الصورة */}
                    <motion.div
                        variants={fadeUp as any}
                        initial="hidden"
                        whileInView="visible"
                        custom={0.18}
                        viewport={{ once: true, amount: 0.2 }}
                        className="relative flex justify-center items-center"
                    >
                        <div className="absolute -inset-3 bg-amber-200/40 rounded-3xl -z-10 transform rotate-2" />
                        <div className="group overflow-hidden rounded-2xl shadow-md border-b-4 border-amber-400 w-full max-w-md lg:max-w-full">
                            <img
                             className="w-full h-[400px] object-cover object-[center_10px] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                                src={img_Supports}
                                alt={t("support_section.image_alt")}
                                loading="lazy"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Supports;