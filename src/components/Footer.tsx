import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Smartphone, Mail } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Footer() {
    const { t, i18n } = useTranslation();
    const activeLang = (i18n.resolvedLanguage || i18n.language || 'ar').toLowerCase();

    const isArabic = activeLang.startsWith('ar');
    const isJapanese = activeLang.startsWith('ja');

    const bodyTextClass = isJapanese
        ? 'text-sm md:text-base leading-[1.85] font-bold text-neutral-100'
        : isArabic
            ? 'text-base md:text-lg leading-relaxed text-neutral-200'
            : 'text-sm md:text-base leading-relaxed text-neutral-200';

    const officePhone = t('footer.office_phone');
    const mobilePhone = t('footer.mobile');
    const email = t('footer.email');

    return (
        <footer
            dir={isArabic ? 'rtl' : 'ltr'}
            className="w-full border-t border-white/15 bg-[#000000d1] text-neutral-100"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-20 pt-12 pb-8">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15"
                >
                    {/* العمود الأول: اللوغو واسم المركز */}
                    <div className="md:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-start">
                        <NavLink to="#" className="inline-flex items-center gap-3 group mb-4">
                            <img
                                src="/imgs/logo.webp"
                                alt={t('footer.center_name')}
                                className="h-40 sm:h-70 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                        </NavLink>
                    </div>

                    {/* العمود الثاني: روابط سريعة */}
                    <div className="md:col-span-3">
                        <h4 className="text-base sm:text-lg font-bold text-center md:text-start text-white mb-2">
                            {t('footer.quick_links')}
                        </h4>
                        <div className="mb-4 h-[2px] w-12 mx-auto md:mx-0 rounded-full bg-[var(--main-color)]" />

                        <ul className="space-y-2.5">
                            <li>
                                <NavLink
                                    to="#about"
                                    className={`${bodyTextClass} inline-flex items-center gap-2 transition-colors hover:text-[var(--main-color)]`}
                                >
                                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--main-color)]" />
                                    <span>{t('footer.nav.about')}</span>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="#services"
                                    className={`${bodyTextClass} inline-flex items-center gap-2 transition-colors hover:text-[var(--main-color)]`}
                                >
                                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--main-color)]" />
                                    <span>{t('footer.nav.services')}</span>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                    {/* العمود الثالث: العنوان وأرقام التواصل */}
                    <div className="md:col-span-5">
                        <h4 className="text-base sm:text-lg text-center md:text-start font-bold text-white mb-2">
                            {t('footer.contact_title')}
                        </h4>
                        <div className="mb-4 h-[2px]  mx-auto md:mx-0  w-12 rounded-full bg-[var(--main-color)]" />

                        <ul className="space-y-3.5">
                            {/* العنوان */}
                            <li className="flex items-start gap-3">
                                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[var(--main-color)]">
                                    <MapPin className="h-4 w-4" />
                                </span>
                                <span className={bodyTextClass}>
                                    {t('footer.address')}
                                </span>
                            </li>

                            {/* رقم المكتب */}
                            <li className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[var(--main-color)]">
                                    <Phone className="h-4 w-4" />
                                </span>
                                <div className={`${bodyTextClass} flex flex-wrap items-center gap-1.5`}>
                                    <span>{t('footer.office_phone_label')}:</span>
                                    <NavLink
                                        to={`tel:${officePhone.replace(/[^+\d]/g, '')}`}
                                        dir="ltr"
                                        className="font-semibold hover:text-[var(--main-color)] transition-colors"
                                    >
                                        {officePhone}
                                    </NavLink>
                                </div>
                            </li>

                            {/* المحمول */}
                            <li className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[var(--main-color)]">
                                    <Smartphone className="h-4 w-4" />
                                </span>
                                <div className={`${bodyTextClass} flex flex-wrap items-center gap-1.5`}>
                                    <span>{t('footer.mobile_label')}:</span>
                                    <NavLink
                                        to={`tel:${mobilePhone.replace(/[^+\d]/g, '')}`}
                                        dir="ltr"
                                        className="font-semibold hover:text-[var(--main-color)] transition-colors"
                                    >
                                        {mobilePhone}
                                    </NavLink>
                                </div>
                            </li>

                            {/* البريد الإلكتروني */}
                            <li className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[var(--main-color)]">
                                    <Mail className="h-4 w-4" />
                                </span>
                                <NavLink
                                    to={`mailto:${email}`}
                                    dir="ltr"
                                    className={`${bodyTextClass} font-semibold hover:text-[var(--main-color)] transition-colors`}
                                >
                                    {email}
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </motion.div>

                {/* شريط حقوق النشر */}
                <div className="bg-[#00000033] pt-6 flex flex-col sm:flex-row items-center justify-center text-center">
                    <p dir="ltr" className="text-md sm:text-md text-neutral-400">
                        {t('footer.copyright')}
                    </p>
                </div>
            </div>
        </footer>
    );
}