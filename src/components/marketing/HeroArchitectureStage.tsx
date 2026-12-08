import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Globe,
  Layers,
  Smartphone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

interface TrackSpec {
  id: 'systems' | 'mobile' | 'web' | 'products';
  labelAr: string;
  labelEn: string;
  shortAr: string;
  shortEn: string;
  inputAr: string;
  inputEn: string;
  modulesAr: string[];
  modulesEn: string[];
  outputAr: string;
  outputEn: string;
  link: string;
  icon: typeof Calculator;
}

const TRACKS: TrackSpec[] = [
  {
    id: 'systems',
    labelAr: 'أنظمة ERP والمحاسبة',
    labelEn: 'ERP & Accounting',
    shortAr: 'أنظمة',
    shortEn: 'Systems',
    inputAr: 'توحيد الفواتير والمخزون والعمليات المالية',
    inputEn: 'Unifying invoicing, inventory, and financial operations',
    modulesAr: ['تحليل الدورة المالية', 'صلاحيات RBAC', 'شاشات الكاشير POS'],
    modulesEn: ['Financial cycle', 'RBAC permissions', 'POS workflows'],
    outputAr: 'نظام محاسبي وتشغيلي موحد قابل للتوسع',
    outputEn: 'Unified, scalable accounting and operations platform',
    link: '/services/accounting-erp',
    icon: Calculator,
  },
  {
    id: 'mobile',
    labelAr: 'تطبيقات Android',
    labelEn: 'Android Apps',
    shortAr: 'تطبيقات',
    shortEn: 'Apps',
    inputAr: 'تطبيقات أعمال وعملاء متصلة بأنظمتك مباشرة',
    inputEn: 'Customer and workforce apps connected live to your systems',
    modulesAr: ['واجهات Android أصيلة', 'بوابة API آمنة', 'لوحة متابعة فورية'],
    modulesEn: ['Native Android UX', 'Secure API layer', 'Live control panel'],
    outputAr: 'تطبيق عملي متكامل مع خادم ولوحة إدارة',
    outputEn: 'Production Android app synced with backend services',
    link: '/services/android-apps',
    icon: Smartphone,
  },
  {
    id: 'web',
    labelAr: 'المتاجر والمواقع',
    labelEn: 'Web & Stores',
    shortAr: 'متاجر',
    shortEn: 'Commerce',
    inputAr: 'منصات ويب ومتاجر سريعة بهوية عربية RTL أصيلة',
    inputEn: 'Fast web portals and storefronts built with native RTL',
    modulesAr: ['هوية بصرية مخصصة', 'إدارة محتوى CMS', 'فهرسة SEO تقنية'],
    modulesEn: ['Custom design system', 'Modular CMS', 'Technical SEO'],
    outputAr: 'حضور رقمي احترافي يُدار بالكامل دون تعديل الكود',
    outputEn: 'High-speed web platform managed seamlessly via CMS',
    link: '/services/web-design-development',
    icon: Globe,
  },
  {
    id: 'products',
    labelAr: 'منصات BasmaSoft',
    labelEn: 'BasmaSoft Platforms',
    shortAr: 'منصات',
    shortEn: 'Platforms',
    inputAr: 'منتجات رقمية مستقلة مطورة ومستضافة على نطاقاتها',
    inputEn: 'Dedicated software products running on official domains',
    modulesAr: ['CardBox لكروت الشبكات', 'Mister Smart للمحاسبة', 'تحديث وتطوير مستمر'],
    modulesEn: ['CardBox Platform', 'Mister Smart POS', 'Continuous evolution'],
    outputAr: 'محفظة منتجات رقمية جاهزة للاستكشاف والربط',
    outputEn: 'Independent product ecosystem ready for exploration',
    link: '/products',
    icon: Layers,
  },
];

export function HeroArchitectureStage() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState<TrackSpec['id']>('systems');
  const [userInteracted, setUserInteracted] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 180, damping: 24 });

  useEffect(() => {
    if (userInteracted) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const interval = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = TRACKS.findIndex((item) => item.id === prev);
        return TRACKS[(idx + 1) % TRACKS.length].id;
      });
    }, 4800);
    return () => window.clearInterval(interval);
  }, [userInteracted]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const active = TRACKS.find((item) => item.id === activeId) || TRACKS[0];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const topTracks = TRACKS.slice(0, 2);
  const bottomTracks = TRACKS.slice(2, 4);

  const paths: Record<TrackSpec['id'], string> = {
    systems: 'M 110 22 Q 110 74 200 132',
    mobile: 'M 290 22 Q 290 74 200 132',
    web: 'M 110 242 Q 110 190 200 132',
    products: 'M 290 242 Q 290 190 200 132',
  };

  const renderNodeButton = (track: TrackSpec) => {
    const Icon = track.icon;
    const isSelected = track.id === active.id;
    return (
      <motion.button
        key={track.id}
        role="tab"
        type="button"
        aria-selected={isSelected}
        whileHover={{ scale: 1.025, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          setUserInteracted(true);
          setActiveId(track.id);
        }}
        className={`relative w-full px-3.5 py-3 rounded-2xl border text-start transition-all cursor-pointer ${
          isSelected
            ? 'bg-white/95 dark:bg-[var(--bg-surface)] border-[var(--brand)] shadow-[0_12px_30px_-10px_rgba(29,78,216,0.34)] dark:shadow-[0_10px_28px_-10px_rgba(29,78,216,0.45)]'
            : 'bg-white/70 dark:bg-[var(--bg-canvas)]/92 backdrop-blur-md border-[var(--glass-border)] hover:border-[var(--brand)]/60 hover:bg-white/92 dark:hover:bg-[var(--bg-surface)]'
        }`}
      >
        {isSelected && (
          <motion.div
            layoutId="hero-active-ring"
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="absolute -inset-px rounded-2xl border-2 border-[var(--brand)] pointer-events-none"
          />
        )}
        <div className="relative z-10 flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors ${
              isSelected
                ? 'bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-white shadow-md shadow-[var(--brand)]/35'
                : 'bg-[var(--bg-elevated)] text-[var(--brand)]'
            }`}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-[var(--text-primary)] truncate">
              {lang === 'ar' ? track.shortAr : track.shortEn}
            </div>
            <div className="text-[11px] text-[var(--text-secondary)] truncate">
              {lang === 'ar' ? track.labelAr : track.labelEn}
            </div>
          </div>
        </div>
      </motion.button>
    );
  };

  return (
    <div style={{ perspective: '1200px' }} className="w-full">
      <motion.div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="relative rounded-3xl border glass-panel-strong p-5 sm:p-6 lg:p-7 flex flex-col justify-between w-full overflow-hidden"
      >
        {/* Top luminous gradient wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 inset-x-8 h-40 rounded-full bg-gradient-to-r from-[var(--brand)]/24 via-[var(--accent)]/18 to-[var(--indigo)]/24 blur-3xl"
        />

        {/* Top Bar inside Stage */}
        <div className="relative z-10 flex items-center justify-between gap-4 pb-3.5 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rotate-45 bg-gradient-to-tr from-[var(--brand)] to-[var(--accent)] shrink-0" />
            <span className="text-xs font-bold text-[var(--text-primary)] truncate">
              {t('نواة الهندسة التفاعلية — اضغط أي وحدة لاستعراض الترابط', 'Interactive Architecture Core — Select a node')}
            </span>
          </div>
          <span className="font-mono-tabular text-xs font-bold text-[var(--brand)] shrink-0">
            0{TRACKS.findIndex((x) => x.id === active.id) + 1} / 04
          </span>
        </div>

        {/* Non-overlapping 3-Tier Orbital Architecture Grid */}
        <div
          role="tablist"
          aria-label={t('مجالات الحلول', 'Solution Domains')}
          className="relative z-10 my-5 rounded-2xl p-4 sm:p-5 bg-arch-grid border border-[var(--glass-border)] bg-white/48 dark:bg-[var(--bg-canvas)]/55 backdrop-blur-sm"
        >
          {/* Animated SVG Neural Connection Layer behind all 3 rows */}
          <svg
            viewBox="0 0 400 264"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="beamGradCore" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--brand)" />
                <stop offset="50%" stopColor="var(--indigo)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>

            {/* Counter-rotating precision orbital rings centered around hub (200, 132) */}
            <g className="animate-spin-slow" style={{ transformOrigin: '200px 132px' }}>
              <circle
                cx="200"
                cy="132"
                r="52"
                fill="none"
                stroke="var(--brand)"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
            </g>
            <g className="animate-spin-reverse" style={{ transformOrigin: '200px 132px' }}>
              <circle
                cx="200"
                cy="132"
                r="76"
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="10 10"
              />
            </g>

            {/* Connecting paths with dual traveling energy packets */}
            {TRACKS.map((track) => {
              const isSelected = track.id === active.id;
              const d = paths[track.id];
              return (
                <g key={track.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isSelected ? 'url(#beamGradCore)' : 'var(--border-hairline)'}
                    strokeWidth={isSelected ? 2.8 : 1.4}
                    className={isSelected ? 'animate-dash-flow' : ''}
                  />
                  {isSelected && (
                    <>
                      <circle r="4.5" fill="var(--accent)">
                        <animateMotion dur="1.5s" repeatCount="indefinite" path={d} />
                      </circle>
                      <circle r="3.2" fill="var(--brand)">
                        <animateMotion dur="1.5s" begin="0.75s" repeatCount="indefinite" path={d} />
                      </circle>
                    </>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Row 1: Top 2 Domain Nodes */}
          <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4">
            {topTracks.map(renderNodeButton)}
          </div>

          {/* Row 2: Dedicated Central Luminous BasmaSoft Core Hub (Zero Overlap!) */}
          <div className="relative z-20 flex items-center justify-center py-4 sm:py-5">
            <motion.div
              key={`hub-${active.id}`}
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 18 }}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[var(--brand)] bg-white/95 dark:bg-[var(--bg-surface)] shadow-[0_0_46px_-6px_rgba(29,78,216,0.36)] dark:shadow-[0_0_46px_-6px_rgba(59,130,246,0.52)] flex flex-col items-center justify-center text-center p-2"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[var(--brand)] mb-1">
                <rect x="2" y="2" width="9" height="9" rx="2" fill="currentColor" />
                <rect x="13" y="2" width="9" height="9" rx="2" fill="currentColor" fillOpacity="0.34" />
                <rect x="2" y="13" width="9" height="9" rx="2" fill="currentColor" fillOpacity="0.65" />
                <rect x="13" y="13" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span dir="ltr" className="text-[11px] font-bold tracking-tight text-[var(--text-primary)]">
                BasmaSoft
              </span>
              <span className="text-[10px] text-[var(--accent)] font-bold">
                {t('النواة التقنية', 'Core Engine')}
              </span>
            </motion.div>
          </div>

          {/* Row 3: Bottom 2 Domain Nodes */}
          <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4">
            {bottomTracks.map(renderNodeButton)}
          </div>
        </div>

        {/* Dynamic Live Architecture Output Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 space-y-3.5 pt-4 border-t border-[var(--border-hairline)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold text-[var(--brand)] mb-0.5">
                  {t('مسار التنفيذ المقترح', 'Active Solution Blueprint')}
                </div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  {lang === 'ar' ? active.inputAr : active.inputEn}
                </div>
              </div>
              <Link
                to={active.link}
                className="shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold hover:bg-[var(--brand-hover)] transition-colors whitespace-nowrap"
              >
                <span>{t('استكشف', 'Explore')}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {(lang === 'ar' ? active.modulesAr : active.modulesEn).map((mod, idx) => (
                <motion.div
                  key={mod}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                  className="p-2.5 rounded-xl bg-white/75 dark:bg-[var(--bg-canvas)] border border-[var(--glass-border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-none"
                >
                  <div className="font-mono-tabular text-[10px] font-bold text-[var(--accent)] mb-0.5">
                    0{idx + 1}
                  </div>
                  <div className="text-[11px] font-semibold text-[var(--text-primary)] leading-snug">
                    {mod}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="px-3.5 py-2.5 rounded-xl bg-blue-50/75 dark:bg-[var(--bg-elevated)] border border-[var(--glass-border)] text-xs flex items-center justify-between gap-3">
              <span className="truncate font-semibold text-[var(--text-primary)]">
                {lang === 'ar' ? active.outputAr : active.outputEn}
              </span>
              <span className="font-mono-tabular text-[11px] font-bold text-[var(--brand)] shrink-0">
                {t('جاهز للتوسع', 'Scalable')}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
