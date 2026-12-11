import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const COMPACT_LANGS = ['es', 'fr', 'de'];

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

export default function About() {
    const { t, i18n } = useTranslation();
    const activeLang = (i18n.resolvedLanguage || i18n.language || 'ar').toLowerCase();

    const isCompactLang = COMPACT_LANGS.some((code) => activeLang.startsWith(code));
    const isArabic = activeLang.startsWith('ar');
    const isJapanese = activeLang.startsWith('ja');

    const titleClass = isCompactLang
        ? 'text-2xl md:text-4xl'
        : isJapanese
            ? 'text-2xl md:text-4xl'
            : isArabic
                ? 'text-3xl md:text-5xl'
                : 'text-2xl md:text-4xl';

    const textClass = isCompactLang
        ? 'text-lg md:text-lg leading-relaxed text-neutral-700'
        : isJapanese
            ? 'text-lg md:text-xl leading-[1.9] font-bold text-neutral-950'
            : isArabic
                ? 'text-xl md:text-2xl leading-[1.95] text-neutral-700'
                : 'text-lg md:text-xl leading-relaxed text-neutral-700';

    return (
        <section
            id="about"
            dir={isArabic ? 'rtl' : 'ltr'}
            className="w-full text-neutral-800 py-10 sm:py-14 px-4 sm:px-8 lg:px-30"
        >
            <div className="mx-auto max-w-6xl">
                {/* الترويسة */}
                <motion.div
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0}
                    viewport={{ once: true, amount: 0.25 }}
                    className="mb-8 sm:mb-10"
                >
                    <h2 className={`${titleClass} font-bold text-neutral-900 tracking-tight`}>
                        {t('about_section.title')}
                    </h2>
                    <div className="mt-3 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
                        <span className="block h-full w-12 rounded-full bg-[var(--main-color)]" />
                    </div>
                </motion.div>

                {/* الفقرة الأولى */}
                <motion.p
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0.08}
                    viewport={{ once: true, amount: 0.25 }}
                    className={`${textClass} text-justify mb-8 sm:mb-10`}
                >
                    {t('about_section.p1')}
                </motion.p>

                {/* الصورة بعد نهاية الفقرة الأولى */}
                <motion.div
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0.14}
                    viewport={{ once: true, amount: 0.2 }}
                    className="my-8 sm:my-10"
                >
                    <div className="group relative overflow-hidden shadow-sm">
                        <div className="overflow-hidden">
                            <img
                                src="/imgs/about.webp"
                                alt={t('about_section.title')}
                                className="w-full h-56 sm:h-72 md:h-[26rem] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* الفقرة الثانية */}
                <motion.div
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0.2}
                    viewport={{ once: true, amount: 0.2 }}
                    className="border-s-2 border-[var(--main-color)] ps-4 sm:ps-6"
                >
                    <p className={`${textClass} text-justify`}>
                        {t('about_section.p2')}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}