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

const SERVICES_MEDIA = [
    { id: 1, key: 's1', image: '/imgs/services/1.webp' },
    { id: 2, key: 's2', image: '/imgs/services/2.webp' },
    { id: 3, key: 's3', image: '/imgs/services/3.webp' },
    { id: 4, key: 's4', image: '/imgs/services/4.webp' },
    { id: 5, key: 's5', image: '/imgs/services/5.webp' },
    { id: 6, key: 's6', image: '/imgs/services/6.webp' },
];

export default function Services() {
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

    const introTextClass = isCompactLang
        ? 'text-lg md:text-lg leading-relaxed text-neutral-700'
        : isJapanese
            ? 'text-lg md:text-xl leading-[1.9] font-bold text-neutral-950'
            : isArabic
                ? 'text-xl md:text-2xl leading-[1.95] text-neutral-700'
                : 'text-lg md:text-xl leading-relaxed text-neutral-700';

    const cardDescClass = isJapanese
        ? 'text-sm md:text-base leading-[1.85] font-bold text-neutral-900'
        : isArabic
            ? 'text-base md:text-lg leading-[1.85] text-neutral-600'
            : 'text-sm md:text-base leading-relaxed text-neutral-600';

    return (
        <section
            id="services"
            dir={isArabic ? 'rtl' : 'ltr'}
            className="w-full text-neutral-800 py-10 sm:py-14 px-4 sm:px-8 lg:px-20"
        >
            <div className="mx-auto max-w-8xl">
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
                        {t('services_section.title')}
                    </h2>
                    <div className="mt-3 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
                        <span className="block h-full w-12 rounded-full bg-[var(--main-color)]" />
                    </div>
                </motion.div>

                {/* النص التمهيدي */}
                <motion.p
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0.08}
                    viewport={{ once: true, amount: 0.25 }}
                    className={`${introTextClass} text-justify mb-10 sm:mb-12`}
                >
                    {t('services_section.intro')}
                </motion.p>

                {/* شبكة الخدمات الـ 6 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {SERVICES_MEDIA.map((service, index) => {
                        const itemDesc = t(`services_section.items.${service.key}.desc`);

                        return (
                            <motion.div
                                key={service.id}
                                variants={fadeUp as any}
                                initial="hidden"
                                whileInView="visible"
                                custom={0.1 + index * 0.06}
                                viewport={{ once: true, amount: 0.15 }}
                                className="group flex flex-col overflow-hidden border-2 border-neutral-300 transition-colors duration-300 hover:border-[var(--main-color)]"
                            >
                                {/* صورة الخدمة كاملة بدون قص */}
                                <div className="relative overflow-hidden h-56 sm:h-64 p-3 flex items-center justify-center">
                                    <img
                                        src={service.image}
                                        alt={itemDesc}
                                        className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                                    />
                                </div>

                                {/* نص الخدمة تحت الصورة */}
                                <div className="flex-1 p-5 sm:p-6 flex flex-col border-t border-neutral-200">
                                    <div className="flex items-center gap-2.5 mb-3">
                                        <span className="text-xs font-bold tracking-wider text-[var(--main-color)]">
                                            {String(service.id).padStart(2, '0')}
                                        </span>
                                        <span className="h-[1px] w-5 bg-[var(--main-color)]/60" />
                                    </div>

                                    <p className={`${cardDescClass} text-justify`}>
                                        {itemDesc}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}