import { useState, useEffect, useCallback } from 'react';

interface SlideItem {
    src: string;
    alt: string;
    objectClass?: string;
}

const SLIDES: SlideItem[] = [
    { src: '/imgs/main/1.webp', alt: 'Slide 1', objectClass: 'object-center' },
    { src: '/imgs/main/2.webp', alt: 'Slide 2', objectClass: 'object-center' },
    { src: '/imgs/main/3.webp', alt: 'Slide 3', objectClass: 'object-center' },
    { src: '/imgs/main/4.webp', alt: 'Slide 4', objectClass: 'object-center' },
];

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, []);

    useEffect(() => {
        if (isPaused || SLIDES.length <= 1) return;
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [isPaused, nextSlide]);

    return (
        <section
            id="home"
            aria-label="Hero Gallery"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative w-full h-[180px] sm:h-[320px] md:h-[460px] lg:h-[580px] overflow-hidden select-none bg-black"
        >
            {SLIDES.map((slide, index) => {
                const isActive = index === currentIndex;
                return (
                    <div
                        key={slide.src + index}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-1000 ease-in-out ${
                            isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                    >
                        <img
                            src={slide.src}
                            alt={slide.alt}
                            loading="eager"
                            className={`w-full h-full object-cover sm:object-cover ${
                                slide.objectClass || 'object-center'
                            } block transition-transform duration-[6000ms] ease-out ${
                                isActive ? 'scale-105' : 'scale-100'
                            }`}
                        />

                        {/* شفة سواد ناعمة */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/30"
                        />
                    </div>
                );
            })}

            {SLIDES.length > 1 && (
                <div className="absolute bottom-3 sm:bottom-4 inset-x-0 z-20 flex items-center justify-center gap-2">
                    {SLIDES.map((_, index) => {
                        const active = index === currentIndex;
                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Go to slide ${index + 1}`}
                                className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                    active
                                        ? 'w-6 sm:w-8 bg-[var(--main-color)] shadow-sm'
                                        : 'w-2 sm:w-2.5 bg-white/80 hover:bg-white'
                                }`}
                            />
                        );
                    })}
                </div>
            )}
        </section>
    );
}