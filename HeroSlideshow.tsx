import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import { COMPANY_INFO, Language } from '../data/company';
import { HERO_SLIDES } from '../data/content';
import { t } from '../data/i18n';
import { ResilientImage } from './OceanVisuals';

interface HeroSlideshowProps {
  lang: Language;
  onNavigate: (route: string) => void;
  onOpenBooking: (groupId?: string) => void;
}

const BUBBLES = [
  { left: '12%', size: 8, dur: '8s', delay: '0s' },
  { left: '24%', size: 12, dur: '11s', delay: '1.5s' },
  { left: '41%', size: 6, dur: '9s', delay: '3s' },
  { left: '68%', size: 10, dur: '10s', delay: '0.8s' },
  { left: '83%', size: 7, dur: '12s', delay: '2.2s' },
  { left: '91%', size: 9, dur: '9.5s', delay: '4s' },
];

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  lang,
  onNavigate,
  onOpenBooking,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onVis = () => {
      setTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (paused || !tabVisible) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, tabVisible]);

  const goToSlide = (idx: number, userTriggered = false) => {
    const total = HERO_SLIDES.length;
    setActiveIdx(((idx % total) + total) % total);
    if (userTriggered) {
      setPaused(true);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      goToSlide(diff < 0 ? activeIdx + 1 : activeIdx - 1, true);
    }
    touchStartX.current = null;
  };

  const currentSlide = HERO_SLIDES[activeIdx];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#062443] text-white min-h-[540px] md:min-h-[600px] lg:min-h-[640px] flex items-center"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label={lang === 'vi' ? 'Trình chiếu dịch vụ Lặn Nam Dương' : 'Nam Duong Diving Services Showcase'}
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isCurrent = index === activeIdx;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isCurrent ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={!isCurrent}
          >
            <ResilientImage
              src={slide.image}
              alt={lang === 'vi' ? slide.titleVi : slide.titleEn}
              priority={index === 0}
              width={1920}
              height={800}
              className="w-full h-full object-cover object-center"
            />
          </div>
        );
      })}

      {/* Measured Contrast Scrim + Ocean Sunbeams */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#062443]/95 via-[#062443]/78 to-[#034C81]/45"
        aria-hidden="true"
      />
      <div
        className="hidden md:block absolute -top-20 left-1/4 w-56 h-[130%] bg-gradient-to-b from-[#06B6D4]/20 via-[#008DC4]/10 to-transparent blur-xl pointer-events-none z-10 ocean-sunray"
        aria-hidden="true"
      />
      <div
        className="hidden md:block absolute -top-20 left-1/2 w-40 h-[130%] bg-gradient-to-b from-[#EAF6FC]/15 via-[#06B6D4]/10 to-transparent blur-2xl pointer-events-none z-10 ocean-sunray"
        aria-hidden="true"
      />

      {/* Rising Ocean Bubbles */}
      <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none z-10" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="absolute bottom-4 rounded-full border border-[#EAF6FC]/40 bg-[#06B6D4]/15 ocean-bubble"
            style={
              {
                left: b.left,
                width: `${b.size}px`,
                height: `${b.size}px`,
                '--bubble-duration': b.dur,
                '--bubble-delay': b.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Slide Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 w-full">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#06B6D4] mb-3">
            <span className="font-mono-data">
              0{activeIdx + 1} / 0{HERO_SLIDES.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{COMPANY_INFO.brandNameEn}</span>
          </div>

          <h1 className="font-display font-extrabold text-[clamp(1.85rem,3.8vw,3.35rem)] leading-[1.12] tracking-tight text-white">
            {lang === 'vi' ? currentSlide.titleVi : currentSlide.titleEn}
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-[#EAF6FC]/90 leading-relaxed max-w-2xl">
            {lang === 'vi' ? currentSlide.descVi : currentSlide.descEn}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(currentSlide.targetRoute)}
              className="px-5 py-3 rounded-lg bg-[#008DC4] hover:bg-[#06B6D4] text-white text-sm font-semibold shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t(lang, 'viewDetails')}
            </button>
            <button
              type="button"
              onClick={() => onOpenBooking(currentSlide.groupId)}
              className="px-5 py-3 rounded-lg bg-white text-[#062443] hover:bg-[#EAF6FC] text-sm font-semibold shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t(lang, 'bookConsultation')}
            </button>
            <a
              href={COMPANY_INFO.hotlineHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 bg-[#062443]/60 hover:bg-[#034C81] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
              <span>
                {t(lang, 'callNow')}: {COMPANY_INFO.hotline}
              </span>
            </a>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="mt-10 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Chọn slide">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                aria-label={`Slide ${idx + 1}: ${lang === 'vi' ? s.titleVi : s.titleEn}`}
                onClick={() => goToSlide(idx, true)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIdx ? 'w-8 bg-[#06B6D4]' : 'w-2.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/25 bg-[#062443]/70 hover:bg-[#034C81] text-xs font-medium text-white transition-colors cursor-pointer"
              aria-label={paused ? 'Tiếp tục trình chiếu' : 'Tạm dừng trình chiếu'}
            >
              {paused ? <Play className="w-3.5 h-3.5 text-[#06B6D4]" /> : <Pause className="w-3.5 h-3.5 text-[#06B6D4]" />}
              <span>{paused ? (lang === 'vi' ? 'Tiếp tục' : 'Play') : lang === 'vi' ? 'Tạm dừng' : 'Pause'}</span>
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIdx - 1, true)}
              className="w-9 h-9 rounded-lg border border-white/25 bg-[#062443]/70 hover:bg-[#034C81] flex items-center justify-center text-white transition-colors cursor-pointer"
              aria-label={lang === 'vi' ? 'Slide trước' : 'Previous slide'}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIdx + 1, true)}
              className="w-9 h-9 rounded-lg border border-white/25 bg-[#062443]/70 hover:bg-[#034C81] flex items-center justify-center text-white transition-colors cursor-pointer"
              aria-label={lang === 'vi' ? 'Slide tiếp theo' : 'Next slide'}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
