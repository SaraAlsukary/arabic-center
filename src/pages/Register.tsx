import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Choices from "choices.js";
import "choices.js/public/assets/styles/choices.min.css";
import "flag-icons/css/flag-icons.min.css";
import Register_header from "../components/RegisterHeader";
import { FaEyeSlash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { toast } from "react-toastify";
import { isValidPhoneNumber, type CountryCode } from "libphonenumber-js";
import { useTranslation } from "react-i18next";

// --- الربط مع الباكند (معلّق مؤقتاً) ---
// import { useNavigate } from "react-router-dom";
// import { useRegister, useVerifyOtp, useResendOtp } from "../hooks/useAuthQueries";
// import { parseApiError } from "../utils/handleApiError";
// import { useAuth } from "../context/AuthContext";
import { countries } from "../utils/PhoneCode";

export default function Register_account() {
    const { t, i18n } = useTranslation();
    const activeLang = (i18n.resolvedLanguage || i18n.language || "ar").toLowerCase();
    const isArabic = activeLang.startsWith("ar");

    // --- الربط مع الباكند (معلّق مؤقتاً) ---
    // const registerMutation = useRegister();
    // const verifyOtpMutation = useVerifyOtp();
    // const resendOtpMutation = useResendOtp();
    // const navigate = useNavigate();
    // const { setIsAuthenticated } = useAuth();

    const [isRegisterPending, setIsRegisterPending] = useState(false);
    const [isVerifyPending, setIsVerifyPending] = useState(false);
    const [isResendPending, setIsResendPending] = useState(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        country: "",
        age: "",
        gender: "",
        dial: "",
        educationLevel: "",
        japaneseLevel: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [verificationCode, setVerificationCode] = useState("");
    const [showVerificationField, setShowVerificationField] = useState(false);
    const [passwordError, setPasswordError] = useState("");
    const [phoneError, setPhoneError] = useState("");
    const [passwordCriteria, setPasswordCriteria] = useState({
        length: false,
        uppercase: false,
        lowercase: false,
        number: false,
        specialChar: false,
    });

    const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
    const ageSelectRef = useRef<HTMLSelectElement | null>(null);
    const countrySelectRef = useRef<HTMLSelectElement | null>(null);
    const countrySelectDialRef = useRef<HTMLSelectElement | null>(null);
    const genderSelectRef = useRef<HTMLSelectElement | null>(null);
    const educationSelectRef = useRef<HTMLSelectElement | null>(null);
    const japaneseLevelSelectRef = useRef<HTMLSelectElement | null>(null);

    const [selectedCountry, setSelectedCountry] = useState("");
    const [selectedCountryDial, setSelectedCountryDial] = useState("");
    const [errorCountry, setErrorCountry] = useState(false);
    const [confirmEmail, setConfirmEmail] = useState("");
    const [errorEmail, setErrorEmail] = useState("");

    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

    console.log(fieldErrors);

    const handleCountryChange = (countryCode: string) => {
        const country = countries.find((c) => c.code === countryCode.toLowerCase());
        const countryName = country?.name || "";
        setSelectedCountry(countryCode);
        setErrorCountry(false);
        setFormData((prev) => ({ ...prev, country: countryName }));
    };

    const handleCountryDial = (countryDial: string) => {
        const country = countries.find((c) => c.dial === countryDial);
        if (country) {
            setSelectedCountryDial(country.dial);
            setErrorCountry(false);
            setFormData((prev) => ({ ...prev, dial: country.dial }));
        }
    };

    useEffect(() => {
        const instances: Choices[] = [];
        const cleanups: (() => void)[] = [];

        // 1. تهيئة اختيار الدولة مع الأعلام برمجياً
        if (countrySelectRef.current) {
            const countryInstance = new Choices(countrySelectRef.current, {
                searchEnabled: true,
                removeItemButton: true,
                allowHTML: true,
                placeholder: true,
                placeholderValue: t("register_page.country_placeholder"),
                itemSelectText: "",
                shouldSort: false,
            });

            countryInstance.setChoices(
                countries.map((c) => ({
                    value: c.code,
                    label: `<span class="fi fi-${c.code} me-2 text-xl md:text-[20px]"></span> ${c.name}`,
                    selected: c.code === selectedCountry,
                })),
                "value",
                "label",
                true
            );

            const handleDOMChange = (e: Event) => {
                const target = e.target as HTMLSelectElement;
                handleCountryChange(target.value);
            };

            countrySelectRef.current.addEventListener("change", handleDOMChange);
            cleanups.push(() => countrySelectRef.current?.removeEventListener("change", handleDOMChange));
            instances.push(countryInstance);
        }

        // 2. تهيئة اختيار رمز الدولة مع الأعلام برمجياً
        if (countrySelectDialRef.current) {
            const dialInstance = new Choices(countrySelectDialRef.current, {
                searchEnabled: true,
                removeItemButton: true,
                allowHTML: true,
                placeholder: true,
                placeholderValue: t("register_page.dial_placeholder"),
                itemSelectText: "",
                shouldSort: false,
            });

            dialInstance.setChoices(
                countries.map((c) => ({
                    value: c.dial,
                    label: `<div dir="ltr" class="flex items-center gap-1.5 text-base font-medium">
                        <span class="fi fi-${c.code}"></span>
                        <span>${c.name}</span>
                        <span class="text-neutral-500">(${c.dial})</span>
                    </div>`,
                    selected: c.dial === selectedCountryDial,
                })),
                "value",
                "label",
                true
            );

            const handleDOMChange = (e: Event) => {
                const target = e.target as HTMLSelectElement;
                handleCountryDial(target.value);
            };

            countrySelectDialRef.current.addEventListener("change", handleDOMChange);
            cleanups.push(() => countrySelectDialRef.current?.removeEventListener("change", handleDOMChange));
            instances.push(dialInstance);
        }

        const setupChoice = (
            ref: React.RefObject<HTMLSelectElement | null>,
            onSelectChange?: (val: string) => void,
            searchEnabled = false
        ) => {
            if (ref.current) {
                const instance = new Choices(ref.current, {
                    searchEnabled,
                    removeItemButton: true,
                    allowHTML: true,
                    shouldSort: false,
                });
                instances.push(instance);

                if (onSelectChange) {
                    const handleDOMChange = (e: Event) => {
                        const target = e.target as HTMLSelectElement;
                        onSelectChange(target.value);
                    };
                    ref.current.addEventListener("change", handleDOMChange);
                    cleanups.push(() => ref.current?.removeEventListener("change", handleDOMChange));
                }
            }
        };

        setupChoice(ageSelectRef, (val) => setFormData((prev) => ({ ...prev, age: val })), true);
        setupChoice(genderSelectRef, (val) => setFormData((prev) => ({ ...prev, gender: val })), false);
        setupChoice(educationSelectRef, (val) => setFormData((prev) => ({ ...prev, educationLevel: val })), false);
        setupChoice(japaneseLevelSelectRef, (val) => setFormData((prev) => ({ ...prev, japaneseLevel: val })), false);

        return () => {
            cleanups.forEach((cleanup) => cleanup());
            instances.forEach((instance) => instance.destroy());
        };
    }, [activeLang, t]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (name === "password") validatePassword(value);
    };

    const validatePassword = (password: string) => {
        setPasswordCriteria({
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /\d/.test(password),
            specialChar: /[!@#$%^&*~\-_.]/.test(password),
        });
    };

    // 1. دالة التحقق من الكود OTP (الربط مع الباكند معلّق مؤقتاً)
    const handleVerification = (e: React.FormEvent) => {
        e.preventDefault();

        setIsVerifyPending(true);
        setTimeout(() => {
            setIsVerifyPending(false);
            toast.success(t("register_page.otp.verified_toast"));
        }, 500);

        /*
        verifyOtpMutation.mutate(
            { email: formData.email, otp: verificationCode },
            {
                onSuccess: (data) => {
                    toast.success(t("register_page.otp.verified_toast"));
                    if (data?.token) localStorage.setItem("token", data.token);
                    if (setIsAuthenticated) setIsAuthenticated(true);
                    navigate("/home");
                },
                onError: (error) => {
                    const parsed = parseApiError(error);
                    if (parsed.isValidation) {
                        setFieldErrors(parsed.errors);
                        toast.error(parsed.message);
                    } else {
                        toast.error(parsed.message);
                    }
                },
            }
        );
        */
    };

    // 2. دالة إعادة إرسال الكود OTP (الربط مع الباكند معلّق مؤقتاً)
    const handleResetVerification = (e: React.FormEvent) => {
        e.preventDefault();

        setIsResendPending(true);
        setTimeout(() => {
            setIsResendPending(false);
            toast.success(t("register_page.otp.resent_toast"));
        }, 500);

        /*
        resendOtpMutation.mutate(
            { email: formData.email },
            {
                onSuccess: () => {
                    toast.success(t("register_page.otp.resent_toast"));
                },
                onError: (error) => {
                    const parsed = parseApiError(error);
                    if (parsed.isValidation) {
                        setFieldErrors(parsed.errors);
                        toast.error(parsed.message);
                    } else {
                        toast.error(parsed.message);
                    }
                },
            }
        );
        */
    };

    // 3. دالة إرسال نموذج التسجيل (الربط مع الباكند معلّق مؤقتاً)
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.email !== confirmEmail) {
            setErrorEmail(t("register_page.errors.email_mismatch"));
            return;
        } else {
            setErrorEmail("");
        }

        if (!selectedCountry) {
            setErrorCountry(true);
            return;
        }

        if (formData.phone && selectedCountry) {
            const fullPhoneNumber = `${formData.dial}${formData.phone}`;
            const valid = isValidPhoneNumber(fullPhoneNumber, selectedCountry.toUpperCase() as CountryCode);
            if (!valid) {
                setPhoneError(t("register_page.errors.invalid_phone"));
                return;
            }
        }
        setPhoneError("");

        if (formData.password !== formData.confirmPassword) {
            toast.warning(t("register_page.errors.password_mismatch"));
            return;
        }

        if (!Object.values(passwordCriteria).every(Boolean)) {
            setPasswordError(t("register_page.errors.password_criteria"));
            return;
        } else {
            setPasswordError("");
        }

        setFieldErrors({});
        setIsRegisterPending(true);
        setTimeout(() => {
            setIsRegisterPending(false);
            toast.success(t("register_page.registered_toast"));
            setShowVerificationField(true);
        }, 500);

        /*
        const payload = {
            first_name: formData.firstName,
            last_name: formData.lastName,
            age: Number(formData.age),
            country: formData.country,
            gender: formData.gender,
            education_level: formData.educationLevel,
            japanese_level: formData.japaneseLevel,
            phone: `${formData.dial}${formData.phone}`,
            email: formData.email,
            password: formData.password,
            password_confirmation: formData.confirmPassword,
        };

        registerMutation.mutate(payload, {
            onSuccess: () => {
                toast.success(t("register_page.registered_toast"));
                setShowVerificationField(true);
            },
            onError: (error) => {
                const parsed = parseApiError(error);
                if (parsed.isValidation) {
                    setFieldErrors(parsed.errors);
                    toast.error(parsed.message);
                } else {
                    toast.error(parsed.message);
                }
            },
        });
        */
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        toast.warning(t("register_page.errors.paste_disabled"));
    };

    const togglePasswordVisibility = () => setPasswordVisible((prev) => !prev);
    const toggleConfirmPasswordVisibility = () => setConfirmPasswordVisible((prev) => !prev);

    const inputClasses =
        "w-full px-3 h-[46px] box-border bg-white border-2 border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300/70 focus:border-[var(--main-color,#15803d)] rounded-xl text-lg md:text-xl text-neutral-900 transition-all";
    const labelClasses = "block mb-2 font-bold text-lg md:text-xl text-emerald-950";
    const requiredStar = <span className="text-amber-600">*</span>;

    useEffect(() => {
        if (showVerificationField === true) {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    }, [showVerificationField]);

    return (
        <div
            dir={isArabic ? "rtl" : "ltr"}
            className="my-4 mb-8 mx-3 xl:mx-20 [&_.choices__inner]:bg-emerald-50/50 [&_.choices__inner]:border-amber-400 [&_.choices__inner]:border-2 [&_.choices__inner]:rounded-xl [&_.choices__inner]:text-lg [&_.choices__inner]:text-emerald-900 [&_.choices__item]:text-emerald-900 [&_.choices__list--single_.choices__item.choices__placeholder]:text-emerald-800/80"
        >
            <div className="flex flex-col lg:flex-row-reverse rounded-2xl overflow-hidden shadow-lg ring-1 ring-amber-200/80 bg-white">
                {/* القسم الجانبي / Header */}
                <div className="w-full lg:w-1/2 bg-gradient-to-br from-[var(--main-color,#15803d)] to-emerald-900 p-4 border-b-4 lg:border-b-0 lg:border-s-4 border-amber-400 max-lg:flex max-lg:items-center max-lg:justify-center max-lg:flex-wrap">
                    <Register_header />
                </div>

                {/* القسم الرئيسي / Form */}
                <div className="w-full lg:w-1/2 bg-gradient-to-b from-emerald-50/40 via-white to-amber-50/40">
                    {!showVerificationField ? (
                        <form className="max-w-[600px] mx-auto p-4 md:p-6" onSubmit={handleSubmit}>
                            <h1 className="font-extrabold text-[var(--main-color,#15803d)] text-center mb-2 mt-2 text-2xl md:text-4xl">
                                {t("register_page.title")}
                            </h1>
                            <div className="mt-2 mb-6 mx-auto h-[3px] w-24 bg-amber-100 rounded-full overflow-hidden">
                                <span className="block h-full w-14 mx-auto bg-[var(--main-color,#15803d)] rounded-full" />
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.first_name")}</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    required
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className={inputClasses}
                                />
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.last_name")}</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    required
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className={inputClasses}
                                />
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.country")}</label>
                                <select ref={countrySelectRef} className={`${inputClasses} w-full`} />
                                {errorCountry && (
                                    <span className="text-red-700 font-semibold text-sm mt-1 block">
                                        {t("register_page.errors.country_required")}
                                    </span>
                                )}
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.age")}</label>
                                <select
                                    ref={ageSelectRef}
                                    name="age"
                                    required
                                    onChange={handleChange}
                                    className={`${inputClasses} w-full`}
                                >
                                    <option value="" disabled selected hidden>
                                        {t("register_page.age_placeholder")}
                                    </option>
                                    {Array.from({ length: 100 }, (_, i) => i + 1).map((value) => (
                                        <option key={value} value={value}>
                                            {value}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.gender")}</label>
                                <select
                                    ref={genderSelectRef}
                                    name="gender"
                                    required
                                    onChange={handleChange}
                                    className={`${inputClasses} w-full`}
                                >
                                    <option value="" disabled selected hidden>
                                        {t("register_page.gender_placeholder")}
                                    </option>
                                    <option value="male">{t("register_page.gender_male")}</option>
                                    <option value="female">{t("register_page.gender_female")}</option>
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.education_level")}</label>
                                <select
                                    ref={educationSelectRef}
                                    name="educationLevel"
                                    required
                                    onChange={handleChange}
                                    className={`${inputClasses} w-full`}
                                >
                                    <option value="" disabled selected hidden>
                                        {t("register_page.education_placeholder")}
                                    </option>
                                    <option value="elementary">{t("register_page.education_options.elementary")}</option>
                                    <option value="middle">{t("register_page.education_options.middle")}</option>
                                    <option value="high">{t("register_page.education_options.high")}</option>
                                    <option value="university">{t("register_page.education_options.university")}</option>
                                    <option value="institute">{t("register_page.education_options.institute")}</option>
                                    <option value="master">{t("register_page.education_options.master")}</option>
                                    <option value="phd">{t("register_page.education_options.phd")}</option>
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.japanese_level")}</label>
                                <select
                                    ref={japaneseLevelSelectRef}
                                    name="japaneseLevel"
                                    required
                                    onChange={handleChange}
                                    className={`${inputClasses} w-full`}
                                >
                                    <option value="" disabled selected hidden>
                                        {t("register_page.japanese_level_placeholder")}
                                    </option>
                                    {Array.from({ length: 16 }, (_, index) => `J${index + 1}`).map((value) => (
                                        <option key={value} value={value}>
                                            {value}
                                        </option>
                                    ))}
                                </select>
                                <h5 className="mt-2 text-sm sm:text-base text-neutral-700">
                                    {t("register_page.level_hint_before")}{" "}
                                    <Link
                                        to="/Level_division"
                                        className="text-[var(--main-color,#15803d)] font-bold hover:text-amber-600 hover:underline"
                                    >
                                        {t("register_page.level_hint_link")}
                                    </Link>{" "}
                                    {t("register_page.level_hint_after")}
                                </h5>
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{t("register_page.phone")}</label>
                                <div className="flex flex-row items-start gap-2 w-full">
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        dir="ltr"
                                        className={`${inputClasses} flex-1 min-w-0 h-[52px]`}
                                    />
                                    <div className="w-[140px] sm:min-w-[170px] shrink-0 [&_.choices__inner]:!min-h-[52px] [&_.choices__inner]:!text-sm sm:[&_.choices__inner]:!text-base [&_.choices__item]:!text-sm sm:[&_.choices__item]:!text-base">
                                        <select ref={countrySelectDialRef} dir="ltr" className={`${inputClasses} w-full`} />
                                    </div>
                                </div>
                                {phoneError && (
                                    <span className="text-red-700 font-semibold text-sm mt-1 block">{phoneError}</span>
                                )}
                            </div>
                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.email")}</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    dir="ltr"
                                    className={inputClasses}
                                />
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.confirm_email")}</label>
                                <input
                                    type="email"
                                    required
                                    value={confirmEmail}
                                    onPaste={handlePaste}
                                    onChange={(e) => setConfirmEmail(e.target.value)}
                                    dir="ltr"
                                    className={inputClasses}
                                />
                                {errorEmail && (
                                    <span className="block text-red-700 font-semibold text-sm mt-1">{errorEmail}</span>
                                )}
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.password")}</label>
                                <div className="relative">
                                    <input
                                        type={passwordVisible ? "text" : "password"}
                                        name="password"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        onPaste={handlePaste}
                                        dir="ltr"
                                        className={`${inputClasses} pe-12`}
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                        aria-label={passwordVisible ? t("register_page.hide_password") : t("register_page.show_password")}
                                        className="absolute inset-y-0 start-2 my-auto h-9 w-9 flex items-center justify-center rounded-lg text-emerald-800 bg-emerald-50/90 hover:bg-amber-100 hover:text-amber-700 transition-colors cursor-pointer"
                                    >
                                        {passwordVisible ? <FaEyeSlash size={20} /> : <IoEyeSharp size={20} />}
                                    </button>
                                </div>
                                {passwordError && <p className="text-red-700 font-semibold mt-1">{passwordError}</p>}

                                <ul className="mt-2.5 space-y-1 text-base md:text-lg">
                                    <li className={passwordCriteria.length ? "text-emerald-700 font-semibold" : "text-amber-800"}>
                                        {passwordCriteria.length ? t("register_page.criteria.length_ok") : t("register_page.criteria.length")}
                                    </li>
                                    <li className={passwordCriteria.uppercase ? "text-emerald-700 font-semibold" : "text-amber-800"}>
                                        {passwordCriteria.uppercase ? t("register_page.criteria.upper_ok") : t("register_page.criteria.upper")}
                                    </li>
                                    <li className={passwordCriteria.lowercase ? "text-emerald-700 font-semibold" : "text-amber-800"}>
                                        {passwordCriteria.lowercase ? t("register_page.criteria.lower_ok") : t("register_page.criteria.lower")}
                                    </li>
                                    <li className={passwordCriteria.number ? "text-emerald-700 font-semibold" : "text-amber-800"}>
                                        {passwordCriteria.number ? t("register_page.criteria.number_ok") : t("register_page.criteria.number")}
                                    </li>
                                    <li className={passwordCriteria.specialChar ? "text-emerald-700 font-semibold" : "text-amber-800"}>
                                        {passwordCriteria.specialChar ? t("register_page.criteria.special_ok") : t("register_page.criteria.special")}
                                    </li>
                                </ul>
                            </div>

                            <div className="mb-4">
                                <label className={labelClasses}>{requiredStar} {t("register_page.confirm_password")}</label>
                                <div className="relative">
                                    <input
                                        type={confirmPasswordVisible ? "text" : "password"}
                                        name="confirmPassword"
                                        required
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        onPaste={handlePaste}
                                        dir="ltr"
                                        className={`${inputClasses} pe-12`}
                                    />
                                    <button
                                        type="button"
                                        onClick={toggleConfirmPasswordVisibility}
                                        aria-label={confirmPasswordVisible ? t("register_page.hide_password") : t("register_page.show_password")}
                                        className="absolute inset-y-0 !start-2 my-auto h-9 w-9 flex items-center justify-center rounded-lg text-emerald-800 bg-emerald-50/90 hover:bg-amber-100 hover:text-amber-700 transition-colors cursor-pointer"
                                    >
                                        {confirmPasswordVisible ? <FaEyeSlash size={20} /> : <IoEyeSharp size={20} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isRegisterPending}
                                className="w-full h-[50px] bg-[var(--main-color,#15803d)] hover:bg-emerald-800 text-white font-bold text-xl rounded-xl mt-4 shadow-md transition-colors disabled:bg-neutral-400 cursor-pointer"
                            >
                                {isRegisterPending ? t("register_page.submitting") : t("register_page.submit_button")}
                            </button>
                        </form>
                    ) : (
                        <form className="max-w-[500px] mx-auto p-6 mt-10" onSubmit={handleVerification}>
                            <h2 className="font-extrabold text-[var(--main-color,#15803d)] text-center mb-4 text-2xl md:text-3xl">
                                {t("register_page.otp.title")}
                            </h2>
                            <p className="text-center mb-6 text-lg text-neutral-700">
                                {t("register_page.otp.sent_to")}{" "}
                                <strong className="text-amber-700">{formData.email}</strong>
                            </p>

                            <div className="mb-4">
                                <label className={labelClasses}>{t("register_page.otp.label")}</label>
                                <input
                                    type="text"
                                    required
                                    value={verificationCode}
                                    onChange={(e) => setVerificationCode(e.target.value)}
                                    className={`${inputClasses} text-center tracking-widest text-2xl`}
                                    maxLength={6}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isVerifyPending}
                                className="w-full h-[50px] bg-[var(--main-color,#15803d)] hover:bg-emerald-800 text-white font-bold text-xl rounded-xl mt-2 shadow-md transition-colors disabled:bg-neutral-400 cursor-pointer"
                            >
                                {isVerifyPending ? t("register_page.otp.verifying") : t("register_page.otp.verify_button")}
                            </button>

                            <button
                                type="button"
                                disabled={isResendPending}
                                onClick={handleResetVerification}
                                className="w-full text-center text-amber-700 hover:text-[var(--main-color,#15803d)] font-bold mt-4 hover:underline block disabled:text-neutral-400 cursor-pointer"
                            >
                                {isResendPending ? t("register_page.otp.resending") : t("register_page.otp.resend_button")}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}