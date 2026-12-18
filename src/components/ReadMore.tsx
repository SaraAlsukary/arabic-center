import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ReadMore({
    children,
    maxWords = 45,
    maxChars,
}: {
    children: React.ReactNode;
    maxWords?: number;
    maxChars?: number;
}) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { t, i18n } = useTranslation();

    const activeLang = (i18n.resolvedLanguage || i18n.language || "ar").toLowerCase();
    const isJapanese = activeLang.startsWith("ja");

    const getText = (node: any): string => {
        if (typeof node === "string" || typeof node === "number") return String(node);
        if (Array.isArray(node)) return node.map(getText).join(" ");
        if (node?.props?.children) return getText(node.props.children);
        return "";
    };

    const fullText = getText(children).trim();
    if (!fullText) return null;

    const words = fullText.split(/\s+/).filter(Boolean);
    const effectiveMaxChars = maxChars ?? (isJapanese ? 140 : undefined);

    const isLong = effectiveMaxChars
        ? fullText.length > effectiveMaxChars
        : maxWords > 0 && words.length > maxWords;

    const shortText = effectiveMaxChars
        ? fullText.slice(0, effectiveMaxChars).trimEnd()
        : words.slice(0, maxWords).join(" ");

    const textStyleClass = isJapanese
        ? "font-bold text-neutral-950 leading-[1.9]"
        : "text-neutral-700 leading-[1.9]";

    const moreLabel = t("read_more.more", {
        defaultValue: isJapanese
            ? "続きを読む"
            : activeLang.startsWith("ar")
                ? "قراءة المزيد"
                : "Read more",
    });

    const lessLabel = t("read_more.less", {
        defaultValue: isJapanese
            ? "閉じる"
            : activeLang.startsWith("ar")
                ? "قراءة أقل"
                : "Read less",
    });

    return (
        <div className={`inline text-justify whitespace-pre-line ${textStyleClass}`}>
            {isExpanded || !isLong ? children : <span>{shortText}... </span>}

            {isLong && (
                <button
                    type="button"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    className="inline-flex items-center  ms-2 font-bold text-[var(--main-color)] underline underline-offset-4 decoration-[var(--main-color)]/50 hover:decoration-[var(--main-color)] hover:opacity-85 transition-all duration-200 cursor-pointer focus:outline-none"
                >
                    {isExpanded ? lessLabel : moreLabel}
                </button>
            )}
        </div>
    );
}
