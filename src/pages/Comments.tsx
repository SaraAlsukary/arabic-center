import { useState, useEffect } from "react";
// import axios from "axios";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import comment_img from "/imgs/_c41fd9c8-37b4-4ced-a109-30ba1dde9350.jpg";

const COMPACT_LANGS = ["es", "fr", "de"];

interface CommentItem {
    id: number;
    name: string;
    country: string;
    comment: string;
}

const mockComments: CommentItem[] = [
    {
        id: 1,
        name: "佐藤 健太",
        country: "日本・東京",
        comment: "先生の説明がとても分かりやすく、アラビア語の文字や発音をゼロから楽しく学べました。",
    },
    {
        id: 2,
        name: "高橋 美咲",
        country: "日本・大阪",
        comment: "オンライン授業でも会話練習の時間がたっぷりあり、少しずつ自信がついています。",
    },
    {
        id: 3,
        name: "鈴木 翔太",
        country: "日本・京都",
        comment: "文化やマナーの背景まで丁寧に教えてくれるので、ニュースやドラマの理解が深まりました。",
    },
    {
        id: 4,
        name: "伊藤 結衣",
        country: "日本・横浜",
        comment: "仕事終わりの時間帯でも柔軟に受講でき、無理なく続けられるカリキュラムに満足しています。",
    },
];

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

export default function Comments() {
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

    const quoteClass = isCompactLang
        ? "text-base md:text-lg leading-relaxed text-neutral-700"
        : isJapanese
            ? "text-base md:text-lg leading-[1.9] font-semibold text-neutral-900"
            : isArabic
                ? "text-lg md:text-xl leading-[1.9] text-neutral-700"
                : "text-base md:text-lg leading-relaxed text-neutral-700";

    const [comments, setComments] = useState<CommentItem[]>(mockComments);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(3);
    const [isPaused, setIsPaused] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        // axios
        //     .get("https://api.japaneseacademy.jp/allcomments")
        //     .then((response: any) => {
        //         if (Array.isArray(response.data) && response.data.length > 0) {
        //             setComments(response.data);
        //         } else {
        //             setComments(mockComments);
        //         }
        //     })
        //     .catch((error: any) => {
        //         console.error("Error fetching comments, using fallback mock data:", error);
        //         setComments(mockComments);
        //     })
        //     .finally(() => {
        //         setLoading(false);
        //     });
        setComments(mockComments);
        setLoading(false);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) setItemsPerPage(1);
            else if (window.innerWidth < 1024) setItemsPerPage(2);
            else setItemsPerPage(3);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const maxIndex = Math.max(0, comments.length - itemsPerPage);

    useEffect(() => {
        if (currentIndex > maxIndex && maxIndex >= 0) {
            setCurrentIndex(maxIndex);
        }
    }, [maxIndex, currentIndex]);

    useEffect(() => {
        if (isPaused || maxIndex <= 0) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
        }, 3000);
        return () => clearInterval(timer);
    }, [maxIndex, isPaused]);

    const handleNext = () => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    const handlePrev = () => setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

    const slideOffset = isArabic
        ? `calc(${currentIndex} * (100% + 24px) / ${itemsPerPage})`
        : `calc(-${currentIndex} * (100% + 24px) / ${itemsPerPage})`;

    return (
        <section
            id="Comments"
            dir={isArabic ? "rtl" : "ltr"}
            className="w-full text-neutral-800 py-12 sm:py-16 px-4 sm:px-8 lg:px-30 overflow-hidden"
        >
            <div className="mx-auto max-w-6xl">
                {/* الترويسة بالهوية الخضراء والصفراء */}
                <motion.div
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0}
                    viewport={{ once: true, amount: 0.25 }}
                    className="mb-8 sm:mb-10"
                >
                    <h2 className={`${titleClass} font-bold text-neutral-900 tracking-tight`}>
                        {t("comments_section.title")}
                    </h2>
                    <div className="mt-3 h-[3px] w-28 bg-amber-100 relative overflow-hidden rounded-full">
                        <span className="block h-full w-16 rounded-full bg-[var(--main-color,#15803d)]" />
                    </div>
                </motion.div>

                {/* الصورة التوضيحية */}
                <motion.div
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0.08}
                    viewport={{ once: true, amount: 0.2 }}
                    className="w-full max-w-2xl mx-auto mb-10"
                >
                    <div className="group relative overflow-hidden rounded-2xl shadow-sm border-b-4 border-amber-400">
                        <img
                            className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                            src={comment_img}
                            alt={t("comments_section.image_alt")}
                        />
                    </div>
                </motion.div>

                {/* سلايدر الآراء */}
                <motion.div
                    variants={fadeUp as any}
                    initial="hidden"
                    whileInView="visible"
                    custom={0.14}
                    viewport={{ once: true, amount: 0.15 }}
                    className="relative w-full pb-14 pt-4 px-2"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* زر السابق */}
                    <button
                        type="button"
                        onClick={handlePrev}
                        className={`absolute top-1/2 -translate-y-1/2 ${isArabic ? "-right-3 md:-right-6" : "-left-3 md:-left-6"
                            } z-10 text-emerald-800 hover:text-amber-600 hover:scale-110 transition-all bg-amber-50 rounded-full shadow-md p-2 border border-amber-300`}
                        aria-label={t("comments_section.prev")}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            {isArabic ? (
                                <polyline points="9 18 15 12 9 6" />
                            ) : (
                                <polyline points="15 18 9 12 15 6" />
                            )}
                        </svg>
                    </button>

                    {/* زر التالي */}
                    <button
                        type="button"
                        onClick={handleNext}
                        className={`absolute top-1/2 -translate-y-1/2 ${isArabic ? "-left-3 md:-left-6" : "-right-3 md:-right-6"
                            } z-10 text-emerald-800 hover:text-amber-600 hover:scale-110 transition-all bg-amber-50 rounded-full shadow-md p-2 border border-amber-300`}
                        aria-label={t("comments_section.next")}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            {isArabic ? (
                                <polyline points="15 18 9 12 15 6" />
                            ) : (
                                <polyline points="9 18 15 12 9 6" />
                            )}
                        </svg>
                    </button>

                    {/* حاوية الكروت */}
                    <div className="overflow-hidden w-full py-2">
                        <motion.div
                            className="flex gap-6 w-full"
                            animate={{ x: slideOffset }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                            {loading ? (
                                <div className="w-full text-center py-8 text-xl font-bold text-emerald-800">
                                    {t("comments_section.loading")}
                                </div>
                            ) : (
                                comments.map((comment) => (
                                    <div
                                        key={comment.id}
                                        className="flex-shrink-0"
                                        style={{ width: `calc((100% - ${24 * (itemsPerPage - 1)}px) / ${itemsPerPage})` }}
                                    >
                                        <div className="bg-white rounded-2xl p-6 shadow-sm border-t-4 border-[var(--main-color,#15803d)] ring-1 ring-amber-200/70 flex flex-col justify-between h-full hover:shadow-lg transition-shadow duration-300">
                                            <p className={`${quoteClass} mb-6 italic min-h-[90px]`}>
                                                "{comment.comment}"
                                            </p>
                                            <div className="border-t border-amber-200/80 pt-4 mt-auto">
                                                <p className="text-emerald-800 font-bold text-lg sm:text-xl mb-1">
                                                    {comment.name}
                                                </p>
                                                <p className="text-amber-700 text-sm sm:text-base font-medium">
                                                    {comment.country}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </motion.div>
                    </div>

                    {/* نقاط التنقل السفلية */}
                    <div className="flex justify-center gap-2 mt-6 absolute bottom-0 left-0 right-0">
                        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setCurrentIndex(index)}
                                aria-label={t("comments_section.go_to_slide", { index: index + 1 })}
                                className={`h-[10px] rounded-full transition-all duration-300 ${currentIndex === index
                                        ? "bg-amber-500 ring-2 ring-emerald-700/40 w-7"
                                        : "bg-emerald-200 w-[10px] hover:bg-amber-300"
                                    }`}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}