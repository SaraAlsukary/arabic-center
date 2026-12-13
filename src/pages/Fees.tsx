import { Link, useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Check, Pin } from "lucide-react";

// استيراد الصور
import img_fees from "/imgs/Ai_img/73a4c5e5-2e9c-40f3-8260-f94d1fb42248.webp";
import pay1 from "/imgs/pay/bank-icon-removebg-preview.png";
import pay2 from "/imgs/pay/R-removebg-preview.png";
import pay3 from "/imgs/pay/R.png";
import pay4 from "/imgs/pay/R (1).png";
import pay5 from "/imgs/pay/R (3).png";

const COMPACT_LANGS = ["es", "fr", "de"];

const PACKAGES_CONFIG = [
    { id: "01", key: "j1", isBundle: false },
    { id: "02", key: "j2", isBundle: false },
    { id: "03", key: "j16", isBundle: false },
    { id: "04", key: "pro_bundle", isBundle: true },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.14,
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

export default function Fees() {
    const navigate = useNavigate();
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

    const handleRedirect = () => {
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/Dash_users/:userId");
        } else {
            navigate("/Login_users");
        }
    };

    const paymentMethods = [pay1, pay2, pay3, pay4, pay5];

    const rawIntroParagraphs = t("fees_section.intro_paragraphs", {
        returnObjects: true,
    });
    const introParagraphs = Array.isArray(rawIntroParagraphs) ? rawIntroParagraphs : [];

    const rawNotes = t("fees_section.notes.items", {
        returnObjects: true,
    });
    const notes = Array.isArray(rawNotes) ? rawNotes : [];

    return (
        <section
            id="Fees"
            dir={isArabic ? "rtl" : "ltr"}
            className="w-full text-neutral-800 py-10 sm:py-14 px-4 sm:px-8 lg:px-20 overflow-hidden"
        >
            <div className="mx-auto max-w-6xl">
                {/* ================= قسم المقدمة والتعريف بالرسوم ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-14 rounded-2xl p-6 md:p-10 bg-white/90 border-2 border-neutral-300 shadow-sm"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-6 space-y-4">
                            <h2 className={`${titleClass} font-bold text-neutral-900 tracking-tight`}>
                                {t("fees_section.title")}
                            </h2>
                            <div className="mt-3 mb-4 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
                                <span className="block h-full w-12 rounded-full bg-[var(--main-color)]" />
                            </div>
                            <p className={`${bodyTextClass} text-justify`}>
                                {t("fees_section.lead")}
                            </p>
                        </div>

                        <div className="lg:col-span-6 flex justify-center">
                            <div className="group overflow-hidden rounded-2xl border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)] shadow-sm w-full">
                                <img
                                    className="w-full h-64 sm:h-80 lg:h-[360px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                    src={img_fees}
                                    alt={t("fees_section.image_alt")}
                                />
                            </div>
                        </div>
                    </div>

                    {introParagraphs.length > 0 && (
                        <div
                            className={`mt-8 space-y-4 border-t border-neutral-200 pt-6 ${bodyTextClass} text-justify border-s-2 border-s-[var(--yellow-color)] ps-4 sm:ps-5`}
                        >
                            {introParagraphs.map((paragraph, index) => (
                                <p key={index}>{String(paragraph)}</p>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* ================= قائمة المستويات والباقات (Grid) ================= */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {PACKAGES_CONFIG.map((pkg) => {
                        const title = t(`fees_section.packages.${pkg.key}.title`);
                        const badge = pkg.isBundle ? t(`fees_section.packages.${pkg.key}.badge`) : "";
                        const description = t(`fees_section.packages.${pkg.key}.description`);
                        const goalsTitle = t(`fees_section.packages.${pkg.key}.goals_title`);
                        const rawGoals = t(`fees_section.packages.${pkg.key}.goals`, {
                            returnObjects: true,
                        });
                        const goals = Array.isArray(rawGoals) ? rawGoals : [];
                        const hours = t(`fees_section.packages.${pkg.key}.hours`);
                        const classSize = pkg.isBundle
                            ? ""
                            : t(`fees_section.packages.${pkg.key}.class_size`);
                        const fee = t(`fees_section.packages.${pkg.key}.fee`);
                        const registerLabel = t(`fees_section.packages.${pkg.key}.register_label`);

                        return (
                            <motion.div
                                key={pkg.id}
                                variants={itemVariants}
                                className={`group rounded-2xl p-6 md:p-8 border-2 transition-colors duration-300 shadow-sm flex flex-col justify-between ${pkg.isBundle
                                        ? "bg-[#f3fbf6] border-[var(--main-color)]"
                                        : "bg-white/90 border-neutral-300 hover:border-[var(--main-color)]"
                                    }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2.5">
                                            <span className="text-xs font-bold tracking-wider text-[var(--main-color)]">
                                                {pkg.id}
                                            </span>
                                            <span className="h-[1px] w-6 bg-[var(--yellow-color)]" />
                                        </div>

                                        {pkg.isBundle && badge && (
                                            <span className="bg-[var(--main-color)] text-white text-xs md:text-sm px-3 py-1 rounded-full font-bold">
                                                {badge}
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-4 pb-2 border-b border-neutral-200">
                                        {title}
                                    </h3>

                                    <p className={`${bodyTextClass} text-justify mb-4`}>
                                        {description}
                                    </p>

                                    {goals.length > 0 && (
                                        <div className="mt-4 mb-5">
                                            <span className="block font-bold text-[var(--main-color)] mb-2.5 border-s-2 border-[var(--yellow-color)] ps-2.5 text-base md:text-lg">
                                                {goalsTitle}
                                            </span>
                                            <ul className="space-y-2 list-none p-0 m-0">
                                                {goals.map((goal, idx) => (
                                                    <li
                                                        key={idx}
                                                        className="flex items-start gap-2.5 text-neutral-800 text-base md:text-lg leading-relaxed"
                                                    >
                                                        <Check className="w-5 h-5 text-[var(--main-color)] shrink-0 mt-1" />
                                                        <span>{String(goal)}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    <div className="mt-5 pt-4 border-t border-neutral-200/80 space-y-2 text-base md:text-lg text-neutral-800">
                                        <p>
                                            <strong className="text-[var(--main-color)]">
                                                {t("fees_section.labels.hours")}:
                                            </strong>{" "}
                                            {hours}
                                        </p>
                                        {classSize && (
                                            <p>
                                                <strong className="text-[var(--main-color)]">
                                                    {t("fees_section.labels.class_size")}:
                                                </strong>{" "}
                                                {classSize}
                                            </p>
                                        )}
                                        <p>
                                            <strong className="text-[var(--main-color)]">
                                                {t("fees_section.labels.fee")}:
                                            </strong>{" "}
                                            {fee}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 pt-4 border-t border-neutral-200 text-base md:text-lg">
                                    <strong className="text-neutral-900">{registerLabel}:</strong>{" "}
                                    {t("fees_section.labels.register_prefix")}{" "}
                                    <Link
                                        to="/Register_account"
                                        className="text-[var(--main-color)] hover:text-[var(--yellow-color)] font-bold underline transition-colors"
                                    >
                                        {t("fees_section.labels.register_link")}
                                    </Link>{" "}
                                    {t("fees_section.labels.register_suffix")}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* ================= قسم وسائل الدفع ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-16 mb-14 text-center"
                >
                    <h2 className="text-2xl md:text-4xl font-bold text-neutral-900 inline-block">
                        {t("fees_section.payment_title")}
                    </h2>
                    <div className="mx-auto mt-3 mb-8 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
                        <span className="block h-full w-12 rounded-full bg-[var(--yellow-color)]" />
                    </div>

                    <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
                        {paymentMethods.map((imgSrc, index) => (
                            <button
                                type="button"
                                key={index}
                                onClick={handleRedirect}
                                aria-label={`${t("fees_section.payment_title")} ${index + 1}`}
                                className="w-36 h-16 md:w-44 md:h-20 bg-white rounded-2xl shadow-sm border-2 border-neutral-300 bg-contain bg-center bg-no-repeat cursor-pointer hover:shadow-md hover:-translate-y-1 hover:border-[var(--main-color)] transition-all duration-300"
                                style={{ backgroundImage: `url('${imgSrc}')` }}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* ================= قسم الملاحظات ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-10 rounded-2xl bg-white/95 border-2 border-neutral-300 shadow-sm overflow-hidden"
                >
                    <div className="bg-[#123820] px-6 py-4 border-b-2 border-[var(--yellow-color)]">
                        <h3 className="text-xl md:text-3xl font-bold text-[var(--text-footer)] flex items-center gap-2.5">
                            <Pin className="w-6 h-6 text-[var(--yellow-color)] shrink-0" />
                            <span>{t("fees_section.notes.title")}</span>
                        </h3>
                    </div>

                    <ul className="p-6 md:p-8 space-y-4 list-none m-0">
                        {notes.map((note, idx) => (
                            <li
                                key={idx}
                                className={`flex items-start gap-3 bg-[#f7fbf8] p-4 rounded-xl border border-neutral-200 ${bodyTextClass}`}
                            >
                                <span className="mt-2.5 w-2 h-2 rounded-full bg-[var(--yellow-color)] shrink-0" />
                                <span>{String(note)}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}