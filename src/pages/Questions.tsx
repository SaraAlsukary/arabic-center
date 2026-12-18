import React, { useMemo, useState } from 'react';
import { GoChevronDown } from 'react-icons/go';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import question_img from '/imgs/questions.jpg';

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

interface AccordionItem {
    title: string;
    content: string;
}

function normalizeLangKey(rawLang: string): 'ar' | 'en' | 'ja' {
    const code = rawLang.toLowerCase();
    if (code.startsWith('ja')) return 'ja';
    if (code.startsWith('en')) return 'en';
    return 'ar';
}

export const Questions: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const { t, i18n } = useTranslation();

    const activeLang = (i18n.resolvedLanguage || i18n.language || 'ar').toLowerCase();
    const langKey = normalizeLangKey(activeLang);

    const isCompactLang = COMPACT_LANGS.some((code) => activeLang.startsWith(code));
    const isArabic = langKey === 'ar';
    const isJapanese = langKey === 'ja';

    const titleClass = isCompactLang
        ? 'text-2xl md:text-4xl'
        : isJapanese
            ? 'text-2xl md:text-4xl'
            : isArabic
                ? 'text-3xl md:text-5xl'
                : 'text-2xl md:text-4xl';

    const questionTitleClass = isCompactLang
        ? 'text-base md:text-lg'
        : isJapanese
            ? 'text-base md:text-xl font-bold'
            : isArabic
                ? 'text-lg md:text-2xl font-semibold'
                : 'text-base md:text-xl font-semibold';

    const answerTextClass = isCompactLang
        ? 'text-sm md:text-base leading-relaxed text-neutral-700'
        : isJapanese
            ? 'text-sm md:text-base leading-[1.9] font-bold text-neutral-950'
            : isArabic
                ? 'text-base md:text-xl leading-[1.9] text-neutral-700'
                : 'text-sm md:text-lg leading-relaxed text-neutral-700';

    const sectionTitle = t('faq_section.title');

    const list: AccordionItem[] = useMemo(() => {
        const raw = t('faq_section.items', { returnObjects: true });
        if (!Array.isArray(raw)) return [];

        return raw.filter(
            (item): item is AccordionItem =>
                Boolean(item) &&
                typeof item.title === 'string' &&
                typeof item.content === 'string'
        );
    }, [t, activeLang]);

    const toggleAccordion = (index: number): void => {
        setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
    };

    return (
        <section
            id="faq"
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
                        {sectionTitle}
                    </h2>
                    <div className="mt-3 h-[3px] w-24 bg-neutral-200 relative overflow-hidden rounded-full">
                        <span className="block h-full w-12 rounded-full bg-[var(--main-color)]" />
                    </div>
                </motion.div>

                {/* الصورة بنفس معالجة About */}
                <motion.div
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0.08}
                    viewport={{ once: true, amount: 0.2 }}
                    className="my-8 sm:my-10"
                >
                    <div className="group relative overflow-hidden shadow-sm">
                        <div className="overflow-hidden">
                            <img
                                src={question_img}
                                alt={sectionTitle}
                                className="w-full  object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* قائمة الأسئلة */}
                <motion.div
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0.14}
                    viewport={{ once: true, amount: 0.15 }}
                    className="space-y-3 sm:space-y-4"
                >
                    {list.map((item, index) => {
                        const isOpen = activeIndex === index;
                        return (
                            <div
                                key={`${langKey}-${index}`}
                                className={`border-s-2 transition-colors duration-300 bg-white shadow-sm ${isOpen ? 'border-[var(--main-color)]' : 'border-neutral-200 hover:border-[var(--main-color)]'
                                    }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleAccordion(index)}
                                    aria-expanded={isOpen}
                                    aria-controls={`accordion-content-${index}`}
                                    id={`accordion-header-${index}`}
                                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-4 text-start transition-colors duration-200 focus:outline-none hover:bg-neutral-50"
                                >
                                    <span
                                        className={`${questionTitleClass} transition-colors duration-200 ${isOpen ? 'text-[var(--main-color)]' : 'text-neutral-900'
                                            }`}
                                    >
                                        {item.title}
                                    </span>
                                    <GoChevronDown
                                        className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[var(--main-color)]' : 'text-neutral-500'
                                            }`}
                                    />
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={`accordion-content-${index}`}
                                            role="region"
                                            aria-labelledby={`accordion-header-${index}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-neutral-100">
                                                <p className={`${answerTextClass} text-justify`}>
                                                    {item.content}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default Questions;