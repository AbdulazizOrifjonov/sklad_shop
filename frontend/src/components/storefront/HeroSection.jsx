import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import api from '../../services/api';

const STORE_NAME = import.meta.env.VITE_STORE_NAME || 'UstaShop';

export const HERO_SIDE_CARDS = [
  {
    to: '/shop?tag=new',
    badge: 'Yangi kelganlar',
    title: 'Elektr asboblar va ustaxona jihozlari',
    desc: 'Drel, bolgarka, perforator va yangi kelgan professional asboblarni ko‘zdan kechiring.',
    cta: 'Katalogga o‘tish',
    brandLabel: STORE_NAME,
    gradient: 'from-slate-950 via-[#2a1204] to-slate-900 hover:from-slate-950 hover:to-[#3b0c08]',
    border: 'border-[#fdd001]/35 hover:border-[#fdd001]/80',
    badgeClass: 'text-[#fdd001] bg-[#fdd001]/15 border-[#fdd001]/40',
    dividerClass: 'border-[#fdd001]/20',
    ctaClass: 'text-white group-hover:text-[#fdd001]',
    brandClass: 'text-[#fdd001]',
  },
  {
    to: '/shop?tag=sale',
    badge: 'Aksiyalar & Chegirmalar',
    title: 'Qo‘l asboblari va maxsus chegirmalar',
    desc: 'Kalitlar to‘plami, bo‘yoq jihozlari va xo‘jalik mollariga qulay narxlarda buyurtma bering.',
    cta: 'Batafsil ko‘rish',
    brandLabel: '100% Sifat',
    gradient: 'from-slate-950 via-[#280707] to-slate-900 hover:from-slate-950 hover:to-[#3a0a08]',
    border: 'border-slate-700/80 hover:border-[#dc0201]/70',
    badgeClass: 'text-red-300 bg-[#dc0201]/25 border-[#dc0201]/50',
    dividerClass: 'border-[#dc0201]/25',
    ctaClass: 'text-[#fdd001] group-hover:underline',
    brandClass: 'text-red-400',
  },
];

export function HeroSideCard({ card }) {
  return (
    <Link
      to={card.to}
      className={`group relative rounded-2xl p-4 sm:p-6 bg-gradient-to-br ${card.gradient} border-2 ${card.border} shadow-md flex flex-col justify-between hover:-translate-y-0.5 transition-all`}
    >
      <div>
        <span className={`inline-block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${card.badgeClass}`}>
          {card.badge}
        </span>
        <h3 className="mt-2 text-base sm:text-[19px] font-black tracking-tight text-white leading-snug">
          {card.title}
        </h3>
        <p className="mt-1 text-[12px] text-slate-300 line-clamp-2">
          {card.desc}
        </p>
      </div>
      <div className={`mt-3 sm:mt-4 pt-3 border-t ${card.dividerClass} flex items-center justify-between`}>
        <span className={`text-[12px] sm:text-[13px] font-bold inline-flex items-center gap-1 transition-colors ${card.ctaClass}`}>
          {card.cta} <ArrowRight className="w-3.5 h-3.5 text-brand-400" />
        </span>
        <span className={`text-[12px] sm:text-[13px] font-black ${card.brandClass}`}>
          {card.brandLabel}
        </span>
      </div>
    </Link>
  );
}

export default function HeroSection() {
  const { t, lang } = useLanguage();
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const [adminSlides, setAdminSlides] = useState([]);

  useEffect(() => {
    let active = true;
    api
      .get('/banners')
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res.data?.banners) ? res.data.banners : [];
        const heroOnes = list
          .filter((b) => b && b.active !== false && (!b.type || b.type === 'hero'))
          .map((b, i) => ({
            id: b._id || b.id || `admin-banner-${i}`,
            badge: b.badge || `${STORE_NAME} — AKSIYA`,
            title: b.title || STORE_NAME,
            desc: b.subtitle || 'Professional asbob-uskunalar va qurilish mollari to‘plami.',
            btnPrimaryText: t('hero.btnCatalog', 'Katalogga o‘tish'),
            btnPrimaryLink: b.link || '/shop',
            btnSecondaryText: t('hero.btnDeals', 'Aksiyalar'),
            btnSecondaryLink: '/shop?tag=sale',
            image: b.image || (i % 2 === 0 ? '/hero-slide-1.jpg' : '/hero-slide-2.jpg'),
            gradient: 'from-slate-950 via-[#2a0606] to-[#1a1204]'
          }));
        setAdminSlides(heroOnes);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const defaultSlides = [
    {
      id: 'main-showcase',
      image: '/hero-slide-1.jpg',
      badge: {
        uz: `${STORE_NAME} — ASBOB-USKUNA DO‘KONI`,
        ru: `${STORE_NAME} — МАГАЗИН ИНСТРУМЕНТОВ`,
        en: `${STORE_NAME} — HARDWARE & TOOLS STORE`
      },
      title: {
        uz: 'Har qanday ish uchun ishonchli asboblar',
        ru: 'Надёжные инструменты для любых задач',
        en: 'Reliable Tools for Every Job'
      },
      desc: {
        uz: 'Elektr asboblar, qo‘l asboblari, bo‘yoq va qurilish jihozlarini tanlang hamda tezkor yetkazib berish bilan buyurtma qiling.',
        ru: 'Выбирайте электроинструменты, ручной инструмент, краски и стройматериалы с быстрой доставкой.',
        en: 'Explore power tools, hand tools, paint supplies, and hardware with fast nationwide delivery.'
      },
      btnPrimaryText: {
        uz: 'Katalogga o‘tish',
        ru: 'В каталог',
        en: 'Browse Catalog'
      },
      btnPrimaryLink: '/shop',
      btnSecondaryText: {
        uz: 'Aksiyalar',
        ru: 'Акции',
        en: 'Deals'
      },
      btnSecondaryLink: '/shop?tag=sale',
      gradient: 'from-slate-950 via-[#2a0606] to-[#1a1204]'
    },
    {
      id: 'new-arrivals',
      image: '/hero-slide-2.jpg',
      badge: {
        uz: 'USTALAR TANLOVI',
        ru: 'ВЫБОР МАСТЕРОВ',
        en: 'PRO CHOICE'
      },
      title: {
        uz: 'Ta’mir va qurilish uchun zamonaviy jihozlar',
        ru: 'Современное оснащение для ремонта и стройки',
        en: 'Modern Gear for Repair & Construction'
      },
      desc: {
        uz: 'Generator, svarka apparatlari, nasos va professional uskunalar katalogi — qulay narxlar va sifat kafolati.',
        ru: 'Генераторы, сварочные аппараты, насосы и профессиональное оснащение с гарантией качества.',
        en: 'Generators, welding inverters, water pumps, and pro equipment with trusted warranty.'
      },
      btnPrimaryText: {
        uz: 'Yangiliklarni ko‘rish',
        ru: 'Смотреть новинки',
        en: 'View New'
      },
      btnPrimaryLink: '/shop?tag=new',
      btnSecondaryText: {
        uz: 'Ommabop tovarlar',
        ru: 'Популярные',
        en: 'Popular'
      },
      btnSecondaryLink: '/shop?tag=bestseller',
      gradient: 'from-[#220704] via-slate-950 to-[#2b1f04]'
    }
  ];

  const slides = adminSlides.length > 0 ? [...adminSlides, ...defaultSlides] : defaultSlides;
  const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]];
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [slideKey, setSlideKey] = useState(0);

  useEffect(() => {
    setIsTransitioning(false);
    setCurrentIndex(1);
    const id = setTimeout(() => setIsTransitioning(true), 50);
    return () => clearTimeout(id);
  }, [slides.length]);

  const realIndex = (currentIndex - 1 + slides.length) % slides.length;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, currentIndex]);

  const handleNext = () => {
    if (currentIndex >= slides.length + 1) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
    setSlideKey((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex <= 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
    setSlideKey((prev) => prev + 1);
  };

  const goToSlide = (targetRealIndex) => {
    setIsTransitioning(true);
    setCurrentIndex(targetRealIndex + 1);
    setSlideKey((prev) => prev + 1);
  };

  const handleTransitionEnd = () => {
    if (currentIndex >= slides.length + 1) {
      setIsTransitioning(false);
      setCurrentIndex(1);
      setTimeout(() => setIsTransitioning(true), 50);
    } else if (currentIndex <= 0) {
      setIsTransitioning(false);
      setCurrentIndex(slides.length);
      setTimeout(() => setIsTransitioning(true), 50);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) handleNext();
    else if (diff < -50) handlePrev();
  };

  const getLoc = (obj) => (typeof obj === 'object' ? obj[lang] || obj.uz : obj);

  return (
    <section className="max-w-[1820px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-10 pt-3 sm:pt-4 md:pt-6 pb-3 sm:pb-6">
      <div className="grid lg:grid-cols-[2fr_1fr] gap-3 sm:gap-3.5 lg:h-[540px]">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-2xl overflow-hidden shadow-lg select-none group min-h-[300px] sm:min-h-[400px] lg:min-h-0 h-full flex flex-col justify-between bg-slate-900"
        >
          <div
            className={`flex h-full w-full will-change-transform ${
              isTransitioning
                ? 'transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]'
                : 'transition-none'
            }`}
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedSlides.map((s, idx) => (
              <div
                key={`${s.id}-${idx}`}
                className="relative min-w-full w-full h-full shrink-0 flex flex-col justify-between overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient}`} />
                {s.image && (
                  <img
                    src={s.image}
                    alt={getLoc(s.title) || STORE_NAME}
                    className="absolute inset-0 w-full h-full object-cover object-right sm:object-center opacity-90"
                    loading="eager"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/95 via-[#09090b]/70 sm:via-[#09090b]/55 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 sm:hidden" />
                <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_top_right,_rgba(253,208,1,0.18),_transparent_50%),radial-gradient(circle_at_bottom_left,_rgba(220,2,1,0.28),_transparent_55%)]" />

                <div className="relative z-10 px-5 pt-6 pb-12 sm:px-10 sm:py-10 lg:px-12 lg:py-12 flex flex-col justify-between h-full">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-xl text-[10px] sm:text-xs font-black tracking-wider uppercase bg-black/50 backdrop-blur-md text-white border border-white/25 shadow-sm w-fit">
                      <Sparkles className="w-3.5 h-3.5 text-[#fdd001]" />
                      {getLoc(s.badge)}
                    </span>
                  </div>

                  <div className="my-auto max-w-2xl py-3 sm:py-6">
                    <h1 className="text-[22px] xs:text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.12] tracking-tight">
                      {getLoc(s.title)}
                    </h1>
                    <p className="mt-2.5 sm:mt-4 text-xs sm:text-sm lg:text-base text-slate-200/90 max-w-xl leading-relaxed font-medium line-clamp-3">
                      {getLoc(s.desc)}
                    </p>

                    <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <Link
                        to={s.btnPrimaryLink}
                        className="px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs sm:text-sm tracking-wide transition-all shadow-lg shadow-brand-500/30 inline-flex items-center gap-1.5 sm:gap-2 group/btn cursor-pointer active:scale-95"
                      >
                        {getLoc(s.btnPrimaryText)}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </Link>

                      <Link
                        to={s.btnSecondaryLink}
                        className="px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-xl bg-black/55 hover:bg-black/75 backdrop-blur-md text-white font-bold text-xs sm:text-sm tracking-wide transition-all border border-white/35 shadow-sm cursor-pointer active:scale-95"
                      >
                        {getLoc(s.btnSecondaryText)}
                      </Link>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-4 sm:gap-6 text-[11px] sm:text-xs font-semibold text-slate-200">
                    <div className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-emerald-300" />
                      <span>{t('hero.fastDelivery', 'Tezkor yetkazish')}</span>
                    </div>
                    <span className="text-white/40">•</span>
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#fdd001]" />
                      <span>{t('hero.original', '100% Sifat')}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Oldingi slayd"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/75 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 cursor-pointer active:scale-90"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Keyingi slayd"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/75 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 cursor-pointer active:scale-90"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 right-5 sm:bottom-5 sm:right-8 z-20 flex items-center gap-2">
            {slides.map((_, i) => {
              const isActive = i === realIndex;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => goToSlide(i)}
                  className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    isActive ? 'w-10 bg-white/30' : 'w-2 bg-white/40 hover:bg-white/80'
                  }`}
                  aria-label={`Slayd ${i + 1}`}
                >
                  {isActive && (
                    <span
                      key={`progress-${realIndex}-${slideKey}`}
                      className="absolute inset-y-0 left-0 bg-white rounded-full animate-slide-progress"
                      style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:grid lg:grid-cols-1 gap-3.5 h-full">
          {HERO_SIDE_CARDS.map((card, idx) => (
            <HeroSideCard key={idx} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
