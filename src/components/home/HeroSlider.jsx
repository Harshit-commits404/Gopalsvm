import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import SafeImage from "../common/SafeImage";
import { SCHOOL_INFO } from "../../data/schoolInfo";
import { DISCLOSURE_INFRASTRUCTURE } from "../../data/downloads";

const SLIDE_VARIANTS = {
  enter: (dir) => ({
    x: dir >= 0 ? "100%" : "-100%",
    opacity: 0.35,
  }),
  center: {
    x: "0%",
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir >= 0 ? "-100%" : "100%",
    opacity: 0.35,
  }),
};

export default function HeroSlider({ autoplayIntervalMs = 3500 }) {
  const slides = SCHOOL_INFO.heroBanners;
  const [[index, direction], setSlide] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(null);

  const total = slides.length;
  const activeSlide = slides[index] || slides[0];
  const isCompactNative = activeSlide.width < 680;

  const goNext = useCallback(() => {
    setSlide(([prev]) => [(prev + 1) % total, 1]);
  }, [total]);

  const goPrev = useCallback(() => {
    setSlide(([prev]) => [(prev - 1 + total) % total, -1]);
  }, [total]);

  const goTo = useCallback((targetIdx) => {
    setSlide(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  }, []);

  // Preload all hero images for crisp instant sliding
  useEffect(() => {
    slides.forEach((s) => {
      const img = new window.Image();
      img.src = s.src;
    });
  }, [slides]);

  // Autoplay
  useEffect(() => {
    if (isPaused || isHovered || total <= 1) return;
    const timer = setInterval(goNext, autoplayIntervalMs);
    return () => clearInterval(timer);
  }, [isPaused, isHovered, total, autoplayIntervalMs, goNext]);

  // Keyboard arrows
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const counterText = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Gopal Saraswati Vidya Mandir Flagship Highlights"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#2c0e0a] via-[#3e140e] to-[#561d12] text-white focus:outline-none"
    >
      {/* Full-Section Horizontal Sliding Stage */}
      <div className="relative mx-auto max-w-7xl pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={activeSlide.id}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: {
                type: "tween",
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              },
              opacity: { duration: 0.25 },
            }}
            className="grid w-full grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8"
          >
            {/* Right Luminous Photography Window (Appears FIRST on mobile <lg) */}
            <div className="order-1 min-w-0 space-y-4 lg:order-2 lg:col-span-6">
              <div
                style={{
                  aspectRatio: `${activeSlide.width} / ${activeSlide.height}`,
                }}
                className={
                  isCompactNative
                    ? "relative mx-auto w-full max-w-[500px] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15"
                    : "relative w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15"
                }
              >
                <SafeImage
                  src={activeSlide.src}
                  srcSet={`${activeSlide.src} ${activeSlide.width}w`}
                  sizes={
                    isCompactNative
                      ? "(max-width: 1023px) 100vw, 500px"
                      : "(max-width: 1023px) 100vw, 660px"
                  }
                  width={activeSlide.width}
                  height={activeSlide.height}
                  alt={activeSlide.caption}
                  eager
                  fetchPriority="high"
                  style={{
                    objectPosition:
                      activeSlide.objectPosition || "center center",
                  }}
                  className="h-full w-full object-cover"
                />
              </div>

              {isCompactNative && (
                <div className="mx-auto grid max-w-[500px] grid-cols-3 gap-2 text-center">
                  {DISCLOSURE_INFRASTRUCTURE.slice(0, 3).map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-white/10 px-2.5 py-2 backdrop-blur-sm"
                    >
                      <p className="text-[11px] font-bold text-[#fbbf24]">
                        {stat.value}
                      </p>
                      <p className="truncate text-[10px] text-[#eedcc6]/80">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Left Monumental Statement Column (Slides together with image) */}
            <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
              <p className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#fbbf24] uppercase">
                {activeSlide.indexLabel} · {activeSlide.eyebrow}
              </p>

              <h1 className="font-display mt-4 text-4xl leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.35rem]">
                {activeSlide.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#eedcc6] sm:text-lg">
                {activeSlide.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to={activeSlide.ctaPrimary.to}
                  className="inline-flex items-center gap-2 rounded-full bg-[#d9530f] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#b43f09]"
                >
                  <span>{activeSlide.ctaPrimary.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={activeSlide.ctaSecondary.to}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <span>{activeSlide.ctaSecondary.label}</span>
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-6">
                <div>
                  <div className="font-display text-2xl font-extrabold text-white">
                    {SCHOOL_INFO.foundedYear}
                  </div>
                  <div className="text-xs text-[#eedcc6]/75">Founded</div>
                </div>
                <div className="h-8 w-px bg-white/15" />
                <div>
                  <div className="font-display text-2xl font-extrabold text-[#fbbf24]">
                    100%
                  </div>
                  <div className="text-xs text-[#eedcc6]/75">Class X Legacy</div>
                </div>
                <div className="h-8 w-px bg-white/15" />
                <div>
                  <div className="font-display text-2xl font-extrabold text-white">
                    97.0%
                  </div>
                  <div className="text-xs text-[#eedcc6]/75">2026 Merit</div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Translucent Story Chapter Dock */}
      <div className="border-t border-white/10 bg-[#220a07]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Choose slide"
            className="flex flex-1 items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {slides.map((s, idx) => {
              const isSelected = idx === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Slide ${idx + 1}: ${s.caption}`}
                  onClick={() => goTo(idx)}
                  className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? "bg-[#d9530f] text-white"
                      : "bg-white/5 text-[#eedcc6]/75 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <span className="font-mono-tech text-[10px] font-bold text-[#fbbf24]">
                    {s.indexLabel}
                  </span>
                  <span className="hidden sm:inline">
                    {idx === 0
                      ? "Campus Gate"
                      : idx === 1
                        ? "15 August Stage"
                        : idx === 2
                          ? "Vigyan Mela"
                          : idx === 3
                            ? "NCC & GHOSH"
                            : "Basant Panchami"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span
              aria-live="polite"
              className="hidden font-mono-tech text-xs font-bold text-[#eedcc6] tabular-nums sm:inline"
            >
              {counterText}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-[#fbbf24] transition hover:bg-white/15"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/15"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#d9530f] text-white transition hover:bg-[#b43f09]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
