import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";
import img_header from "/imgs/Ai_img/_c44c06cf-5421-4193-b9bb-cd39a86e679f.webp";
import img_what_we_do from "/imgs/imgheader/_dcdcbe88-4c28-4699-bb82-1d2754efe109.webp";
import img_why_we_choos from "/imgs/imgheader/_993a5416-0b18-4ddb-869a-a5b99532ffe5.webp";
import vision_img from "/imgs/imgheader/_fa1d11a6-f7f0-49d6-8ba9-5ea0abd69afe.webp";
import letter_img from "/imgs/imgheader/_9e9b0610-8fca-4c60-8d4d-d734e8182c46.webp";

const COMPACT_LANGS = ["es", "fr", "de"];

interface ListItem {
    title: string;
    desc: string;
}

export default function Home2() {
    const { t, i18n } = useTranslation();
    const activeLang = (i18n.resolvedLanguage || i18n.language || "ar").toLowerCase();

    const isCompactLang = COMPACT_LANGS.some((code) => activeLang.startsWith(code));
    const isArabic = activeLang.startsWith("ar");
    const isJapanese = activeLang.startsWith("ja");

    const titleClass = isCompactLang
        ? "text-2xl md:text-3xl lg:text-4xl"
        : isJapanese
            ? "text-2xl md:text-3xl lg:text-4xl"
            : isArabic
                ? "text-3xl md:text-4xl lg:text-5xl"
                : "text-2xl md:text-4xl";

    const bodyTextClass = isCompactLang
        ? "text-base md:text-lg leading-relaxed text-neutral-700"
        : isJapanese
            ? "text-base md:text-lg leading-[1.9] font-semibold text-neutral-900"
            : isArabic
                ? "text-lg md:text-xl lg:text-2xl leading-[2.1] text-neutral-800"
                : "text-base md:text-lg lg:text-xl leading-relaxed text-neutral-800";

    const cardStyle =
        "p-6 md:p-10 mt-6 mb-10 rounded-2xl bg-white/90 backdrop-blur-sm border border-amber-200/80 shadow-lg text-start relative overflow-hidden z-10";

    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    const fadeInStart: Variants = {
        hidden: { opacity: 0, x: isArabic ? 40 : -40 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    const fadeInEnd: Variants = {
        hidden: { opacity: 0, x: isArabic ? -40 : 40 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const rawWhatWeDo = t("home2.what_we_do.items", { returnObjects: true });
    const whatWeDoItems: ListItem[] = Array.isArray(rawWhatWeDo)
        ? rawWhatWeDo.filter(
            (item): item is ListItem =>
                Boolean(item) && typeof item.title === "string" && typeof item.desc === "string"
        )
        : [];

    const rawWhyChoose = t("home2.why_choose.items", { returnObjects: true });
    const whyChooseItems: ListItem[] = Array.isArray(rawWhyChoose)
        ? rawWhyChoose.filter(
            (item): item is ListItem =>
                Boolean(item) && typeof item.title === "string" && typeof item.desc === "string"
        )
        : [];

    return (
        <div
            dir={isArabic ? "rtl" : "ltr"}
            className="w-full relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-amber-50/60 text-neutral-900 py-10"
        >
            {/* أشكال خلفية ضبابية بألوان الهوية الخضراء والصفراء */}
            <div className="absolute top-0 end-0 w-96 h-96 bg-emerald-200/35 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-1/2 start-0 w-[30rem] h-[30rem] bg-amber-200/35 rounded-full blur-3xl -z-10 -translate-x-1/2" />
            <div className="absolute bottom-0 end-1/4 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl -z-10 translate-y-1/2" />

            <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
                {/* قسم التعريف بالأكاديمية */}
                <motion.div
                    className={cardStyle}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <motion.div variants={fadeInStart}>
                            <div className="mb-6">
                                <h2 className={`${titleClass} font-extrabold text-[var(--main-color,#15803d)]`}>
                                    {t("home2.about.title")}
                                </h2>
                                <div className="mt-3 h-[3px] w-28 bg-amber-100 relative overflow-hidden rounded-full">
                                    <span className="block h-full w-16 rounded-full bg-[var(--main-color,#15803d)]" />
                                </div>
                            </div>
                            <p className={bodyTextClass}>
                                {t("home2.about.p1")}{" "}
                                <span className="font-bold text-amber-600">
                                    {t("home2.academy_name")}
                                </span>
                                {t("home2.about.p2")}{" "}
                                <span className="font-bold text-amber-600">
                                    {t("home2.academy_name")}
                                </span>{" "}
                                {t("home2.about.p3")}
                            </p>
                        </motion.div>

                        <motion.div variants={fadeInEnd}>
                            <img
                                loading="lazy"
                                className="w-full rounded-xl shadow-lg border-b-4 border-amber-400 hover:scale-[1.02] transition-transform duration-500"
                                src={img_header}
                                alt={t("home2.about.image_alt")}
                            />
                        </motion.div>
                    </div>
                </motion.div>

                {/* قسم رؤيتنا */}
                <motion.div
                    className={cardStyle}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <motion.div className="order-2 lg:order-1" variants={fadeInStart}>
                            <img
                                className="w-full rounded-xl shadow-lg border-b-4 border-amber-400 hover:scale-[1.02] transition-transform duration-500"
                                src={vision_img}
                                alt={t("home2.vision.image_alt")}
                                loading="lazy"
                            />
                        </motion.div>

                        <motion.div className="order-1 lg:order-2" variants={fadeInEnd}>
                            <div className="mb-6">
                                <h2 className={`${titleClass} font-extrabold text-[var(--main-color,#15803d)]`}>
                                    {t("home2.vision.title")}
                                </h2>
                                <div className="mt-3 h-[3px] w-28 bg-amber-100 relative overflow-hidden rounded-full">
                                    <span className="block h-full w-16 rounded-full bg-[var(--main-color,#15803d)]" />
                                </div>
                            </div>
                            <p className={bodyTextClass}>
                                {t("home2.vision.p1")}{" "}
                                <span className="font-bold text-amber-600">
                                    {t("home2.academy_name")}
                                </span>{" "}
                                {t("home2.vision.p2")}
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* قسم رسالتنا */}
                <motion.div
                    className={cardStyle}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <motion.div variants={fadeInStart}>
                            <div className="mb-6">
                                <h2 className={`${titleClass} font-extrabold text-[var(--main-color,#15803d)]`}>
                                    {t("home2.mission.title")}
                                </h2>
                                <div className="mt-3 h-[3px] w-28 bg-amber-100 relative overflow-hidden rounded-full">
                                    <span className="block h-full w-16 rounded-full bg-[var(--main-color,#15803d)]" />
                                </div>
                            </div>
                            <p className={bodyTextClass}>
                                {t("home2.mission.p1")}{" "}
                                <span className="font-bold text-amber-600">
                                    {t("home2.academy_name")}
                                </span>{" "}
                                {t("home2.mission.p2")}
                            </p>
                        </motion.div>

                        <motion.div variants={fadeInEnd}>
                            <img
                                loading="lazy"
                                className="w-full rounded-xl shadow-lg border-b-4 border-amber-400 hover:scale-[1.02] transition-transform duration-500"
                                src={letter_img}
                                alt={t("home2.mission.image_alt")}
                            />
                        </motion.div>
                    </div>
                </motion.div>

                {/* قسم ماذا نقدم */}
                <div className="mt-20 relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="mb-8"
                    >
                        <h2 className={`${titleClass} font-extrabold text-[var(--main-color,#15803d)] text-start`}>
                            {t("home2.what_we_do.title")}
                        </h2>
                        <div className="mt-3 h-[3px] w-28 bg-amber-100 relative overflow-hidden rounded-full">
                            <span className="block h-full w-16 rounded-full bg-[var(--main-color,#15803d)]" />
                        </div>
                    </motion.div>

                    <motion.img
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="w-full md:w-3/4 mx-auto flex mb-8 rounded-2xl shadow-md border-4 border-amber-200/80"
                        src={img_what_we_do}
                        alt={t("home2.what_we_do.image_alt")}
                        loading="lazy"
                    />

                    <motion.ul
                        className="flex flex-col gap-6"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        variants={staggerContainer}
                    >
                        {whatWeDoItems.map((item, index) => (
                            <motion.li
                                key={index}
                                variants={fadeInUp}
                                className={`${cardStyle} !my-0 hover:shadow-xl transition-shadow duration-300 border-s-4 border-s-amber-400`}
                            >
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-emerald-900 mb-3">
                                    {item.title}
                                </h3>
                                <p className={bodyTextClass}>{item.desc}</p>
                            </motion.li>
                        ))}
                    </motion.ul>
                </div>

                {/* قسم لماذا تختارنا */}
                <div className="mt-20 mb-10 relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="mb-8"
                    >
                        <h2 className={`${titleClass} font-extrabold text-[var(--main-color,#15803d)] text-start`}>
                            {t("home2.why_choose.title")}
                        </h2>
                        <div className="mt-3 h-[3px] w-28 bg-amber-100 relative overflow-hidden rounded-full">
                            <span className="block h-full w-16 rounded-full bg-[var(--main-color,#15803d)]" />
                        </div>
                    </motion.div>

                    <motion.img
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="w-full md:w-3/4 flex mb-8 rounded-2xl shadow-md border-4 border-amber-200/80 mx-auto"
                        src={img_why_we_choos}
                        alt={t("home2.why_choose.image_alt")}
                        loading="lazy"
                    />

                    <motion.ul
                        className="flex flex-col gap-6"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        variants={staggerContainer}
                    >
                        {whyChooseItems.map((item, index) => (
                            <motion.li
                                key={index}
                                variants={fadeInUp}
                                className={`${cardStyle} !my-0 hover:shadow-xl transition-shadow duration-300 border-s-4 border-s-[var(--main-color,#15803d)]`}
                            >
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-emerald-900 mb-3">
                                    {item.title}
                                </h3>
                                <p className={bodyTextClass}>{item.desc}</p>
                            </motion.li>
                        ))}
                    </motion.ul>
                </div>
            </div>
        </div>
    );
}