import { useTranslation } from "react-i18next";

interface StepItem {
    id: number;
    title: string;
    desc: string;
}

const COMPACT_LANGS = ["es", "fr", "de"];

export default function Register_header() {
    const { t, i18n } = useTranslation();
    const activeLang = (i18n.resolvedLanguage || i18n.language || "ar").toLowerCase();

    const isCompactLang = COMPACT_LANGS.some((code) => activeLang.startsWith(code));
    const isArabic = activeLang.startsWith("ar");
    const isJapanese = activeLang.startsWith("ja");

    const titleClass = isCompactLang
        ? "text-2xl md:text-3xl"
        : isJapanese
            ? "text-2xl md:text-3xl"
            : isArabic
                ? "text-3xl md:text-4xl"
                : "text-2xl md:text-4xl";

    const subtitleClass = isCompactLang
        ? "text-base md:text-lg"
        : isJapanese
            ? "text-base md:text-lg leading-[1.85]"
            : "text-lg md:text-xl leading-relaxed";

    const rawSteps = t("register_header.steps", { returnObjects: true });
    const steps: StepItem[] = Array.isArray(rawSteps)
        ? rawSteps.filter(
              (item): item is StepItem =>
                  Boolean(item) &&
                  typeof item.title === "string" &&
                  typeof item.desc === "string"
          )
        : [];

    return (
        <div
            dir={isArabic ? "rtl" : "ltr"}
            className="w-full p-4 sm:p-6 text-white"
        >
            {/* قسم العنوان */}
            <div className="flex flex-col items-start mb-6">
                <h2 className={`${titleClass} font-extrabold mt-2 text-amber-300`}>
                    {t("register_header.title")}
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-emerald-950/60 rounded-full overflow-hidden">
                    <span className="block h-full w-14 bg-amber-400 rounded-full" />
                </div>
                <p className={`mt-3 text-emerald-50/95 ${subtitleClass}`}>
                    {t("register_header.subtitle")}
                </p>
            </div>

            {/* قائمة الخطوات */}
            <ul className="mt-8 flex flex-col gap-7 p-0 list-none">
                {steps.map((step, index) => {
                    const stepNumber = step.id ?? index + 1;

                    return (
                        <li
                            key={stepNumber}
                            className="relative w-full p-4 md:p-5 rounded-2xl border-2 border-amber-400/90 bg-emerald-950/55 backdrop-blur-sm shadow-md transition-all hover:border-amber-200 hover:bg-emerald-950/75"
                        >
                            {/* شارة رقم الخطوة باللون الأصفر مع تباين داكن */}
                            <div className="absolute -top-3.5 -start-3.5 w-10 h-10 rounded-full bg-amber-400 text-emerald-950 font-extrabold text-lg flex items-center justify-center shadow-lg border-2 border-emerald-900">
                                {stepNumber}
                            </div>

                            {/* عنوان الخطوة */}
                            <h3 className="text-amber-300 font-bold text-lg md:text-2xl mb-2 ps-3">
                                {step.title}
                            </h3>

                            {/* تفاصيل الخطوة */}
                            <p className="text-emerald-50 leading-relaxed text-base md:text-xl ps-3">
                                {step.desc}
                            </p>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}