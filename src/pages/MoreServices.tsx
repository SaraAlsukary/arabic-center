import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import img_services from "/imgs/imgheader/OIP.jpg";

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

interface ServiceItem {
    title: string;
    description: string;
}

export default function MoreServices() {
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

    const itemTitleClass = isCompactLang
        ? "text-lg md:text-xl"
        : isJapanese
            ? "text-lg md:text-2xl font-bold"
            : isArabic
                ? "text-xl md:text-2xl font-bold"
                : "text-lg md:text-2xl font-bold";

    const itemTextClass = isCompactLang
        ? "text-base md:text-lg leading-relaxed text-neutral-700"
        : isJapanese
            ? "text-base md:text-lg leading-[1.9] font-semibold text-neutral-900"
            : isArabic
                ? "text-lg md:text-xl leading-[1.9] text-neutral-700"
                : "text-base md:text-lg leading-relaxed text-neutral-700";

    const rawItems = t("more_services_section.items", { returnObjects: true });
    const items: ServiceItem[] = Array.isArray(rawItems)
        ? rawItems.filter(
            (item): item is ServiceItem =>
                Boolean(item) &&
                typeof item.title === "string" &&
                typeof item.description === "string"
        )
        : [];

    return (
        <section
            id="More_services"
            dir={isArabic ? "rtl" : "ltr"}
            className="w-full text-neutral-800 py-12 sm:py-16 px-4 sm:px-8 lg:px-30 overflow-hidden"
        >
            <div className="mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                    {/* قسم النصوص */}
                    <motion.div
                        variants={fadeUp as any}
                        initial="hidden"
                        whileInView="visible"
                        custom={0}
                        viewport={{ once: true, amount: 0.25 }}
                        className="flex flex-col"
                    >
                        <div className="mb-8 sm:mb-10">
                            <h2 className={`${titleClass} font-bold text-neutral-900 tracking-tight`}>
                                {t("more_services_section.title")}
                            </h2>
                            <div className="mt-3 h-[3px] w-28 bg-amber-100 relative overflow-hidden rounded-full">
                                <span className="block h-full w-16 rounded-full bg-[var(--main-color,#15803d)]" />
                            </div>
                        </div>

                        <ul className="space-y-6 sm:space-y-8">
                            {items.map((service, index) => (
                                <motion.li
                                    key={index}
                                    variants={fadeUp as any}
                                    initial="hidden"
                                    whileInView="visible"
                                    custom={0.08 * (index + 1)}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="border-s-4 border-[var(--main-color,#15803d)] ps-5 py-1 bg-amber-50/40 rounded-e-xl"
                                >
                                    <h5 className={`${itemTitleClass} text-emerald-900 mb-2`}>
                                        {service.title}
                                    </h5>
                                    <p className={`${itemTextClass} text-justify`}>
                                        {service.description}
                                    </p>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* قسم الصورة */}
                    <motion.div
                        variants={fadeUp as any}
                        initial="hidden"
                        whileInView="visible"
                        custom={0.18}
                        viewport={{ once: true, amount: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute -inset-3 bg-amber-200/40 rounded-3xl -z-10 transform rotate-2" />
                        <div className="group overflow-hidden rounded-2xl shadow-md border-b-4 border-amber-400">
                            <img
                                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                                src={img_services}
                                alt={t("more_services_section.image_alt")}
                                loading="lazy"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}