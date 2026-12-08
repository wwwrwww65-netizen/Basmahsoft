import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ExternalLink, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';
import { HeroArchitectureStage } from '../components/marketing/HeroArchitectureStage';
import { HeroCodeTicker } from '../components/marketing/HeroCodeTicker';
import { EngineeringArchitectureLive } from '../components/marketing/EngineeringArchitectureLive';
import { TechStackOrbit } from '../components/marketing/TechStackOrbit';
import { JourneyTimeline } from '../components/marketing/JourneyTimeline';
import { SolutionLab } from '../components/marketing/SolutionLab';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import {
  ArchitecturalMarquee,
  GlowingSectionDivider,
  MagneticLink,
  SectionReveal,
  SpotlightCard,
} from '../components/motion/KineticPrimitives';
import { ProductVisualFrame } from '../components/products/ProductVisualFrame';

const MARQUEE_AR = [
  'تطوير الأنظمة والبرمجيات',
  'الأنظمة المحاسبية وERP',
  'أنظمة الكاشير POS',
  'تطبيقات Android',
  'المتاجر الإلكترونية',
  'تصميم وتطوير المواقع',
  'الاستضافة والدومينات',
  'منصة CardBox',
  'نظام Mister Smart',
];

const MARQUEE_EN = [
  'Custom Software Systems',
  'Accounting & ERP Platforms',
  'POS & Cashier Systems',
  'Android Applications',
  'E-Commerce Storefronts',
  'Corporate Web Portals',
  'Hosting & Domains',
  'CardBox Platform',
  'Mister Smart System',
];

export function HomePage() {
  const { lang, t } = useLanguage();
  const { data, loading } = useSiteData();
  const { config, services, products, caseStudies, faqs } = data;
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const generalFaqs = faqs.filter((f) => f.scope === 'general').slice(0, 5);

  const productStatusLabel = (status: string) => {
    if (status === 'available') return t('متاح عبر المنصة الرسمية', 'Available on Official Portal');
    if (status === 'in_development') return t('قيد التطوير واستكمال التعريف', 'Active Development & Onboarding');
    return t('تواصل للاستفسار', 'Contact for Details');
  };

  return (
    <>
      <SeoHead
        title={lang === 'ar' ? config.seoDefaultTitleAr : config.seoDefaultTitleEn}
        description={lang === 'ar' ? config.seoDefaultDescAr : config.seoDefaultDescEn}
      />

      {/* 1. Hero Section — Balanced Desktop Grid Floating Over Full-Page Living Canvas */}
      <section className="relative min-h-[min(86vh,800px)] flex items-center">
        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 text-xs font-bold text-[var(--brand)] tracking-wide"
              >
                <span className="w-6 h-[2px] bg-gradient-to-l from-[var(--brand)] to-[var(--accent)]" />
                <span>{t('من الفكرة إلى النظام — BasmaSoft', 'From Idea to Production System — BasmaSoft')}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold text-[clamp(2.25rem,3.8vw,3.6rem)] leading-[1.16] text-[var(--text-primary)]"
              >
                {lang === 'ar' ? (
                  <>
                    نطوّر{' '}
                    <span className="text-kinetic-gradient">
                      أنظمة ومنتجات وحلولاً برمجية
                    </span>{' '}
                    عملية تنمو مع أعمالك
                  </>
                ) : (
                  <>
                    Engineering{' '}
                    <span className="text-kinetic-gradient">
                      Practical Software Systems
                    </span>{' '}
                    and Digital Products Built to Scale
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-base lg:text-[17px] text-[var(--text-secondary)] leading-relaxed max-w-xl"
              >
                {t(
                  'BasmaSoft شركة برمجيات وحلول تقنية تبني الأنظمة المحاسبية وERP ونقاط البيع وتطبيقات Android والمتاجر والمواقع الإلكترونية، إلى جانب محفظة منتجاتها الرقمية المستقلة.',
                  'BasmaSoft designs and engineers custom business software, accounting & ERP platforms, POS systems, Android apps, e-commerce stores, and dedicated digital products.'
                )}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <MagneticLink
                  to="/request-project"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-l from-[var(--brand)] to-[var(--indigo)] text-white text-sm font-semibold hover:opacity-95 shadow-xl shadow-[var(--brand)]/30 transition-all whitespace-nowrap"
                >
                  <span>{t('ابدأ مشروعك', 'Start Your Project')}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </MagneticLink>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border glass-panel-strong text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors whitespace-nowrap"
                >
                  <span>{t('استكشف خدماتنا', 'Explore Services')}</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="pt-1"
              >
                <HeroCodeTicker />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.48, delay: 0.28 }}
                className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[var(--text-secondary)]"
              >
                <span>{t('أنظمة مخصصة وERP', 'Custom Systems & ERP')}</span>
                <span aria-hidden="true" className="text-[var(--brand)]">·</span>
                <span>{t('نقاط البيع POS', 'POS & Cashier')}</span>
                <span aria-hidden="true" className="text-[var(--brand)]">·</span>
                <span>{t('تطبيقات Android', 'Android Apps')}</span>
                <span aria-hidden="true" className="text-[var(--brand)]">·</span>
                <span>{t('منتجات CardBox وMister Smart', 'CardBox & Mister Smart')}</span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 min-w-0"
            >
              <HeroArchitectureStage />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kinetic Glass Capabilities Ribbon */}
      <ArchitecturalMarquee items={lang === 'ar' ? MARQUEE_AR : MARQUEE_EN} />

      {/* 2. Services Precision 12-Column Desktop Bento Grid */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <SectionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand)]">
                <span className="w-4 h-[2px] bg-[var(--brand)]" />
                <span>{t('خدماتنا التقنية', 'Technical Capabilities')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-[var(--text-primary)] leading-tight">
                {t(
                  'حلول برمجية متعددة تبدأ من فهم طبيعة عملك',
                  'Comprehensive Software Services Grounded in Operational Clarity'
                )}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{t('عرض جميع الخدمات', 'View all services')}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </SectionReveal>

        {loading && services.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-48 rounded-2xl border glass-panel animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
            {services.map((service, idx) => {
              // Top 2 flagship services span 6 cols each (50/50 wide); remaining 6 form clean 3x2 grid (4 cols each)
              const spanClass =
                idx < 2 ? 'md:col-span-3 lg:col-span-6' : 'md:col-span-3 lg:col-span-4';
              return (
                <SectionReveal key={service.slug} delay={Math.min(idx * 0.04, 0.22)} className={spanClass}>
                  <SpotlightCard className="h-full rounded-2xl border hover:border-[var(--brand)] transition-colors">
                    <Link
                      to={`/services/${service.slug}`}
                      className="group relative p-6 lg:p-7 flex flex-col justify-between h-full overflow-hidden"
                    >
                      {/* Subtle geometric circuit corner accent */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 80 80"
                        className="pointer-events-none absolute top-0 end-0 w-20 h-20 text-[var(--brand)] opacity-[0.11] group-hover:opacity-30 transition-opacity"
                      >
                        <path
                          d="M80 14 H52 L40 26 H16 M80 34 H60 L48 46"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <circle cx="16" cy="26" r="2.5" fill="currentColor" />
                        <circle cx="48" cy="46" r="2.5" fill="currentColor" />
                      </svg>
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--brand-soft)] to-[var(--accent-soft)] border border-[var(--brand)]/30 text-[var(--brand)] inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                            <ServiceIcon name={service.iconName} className="w-5 h-5" />
                          </div>
                          <span className="font-mono-tabular text-xs font-bold text-[var(--text-secondary)]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--brand)] transition-colors mb-2">
                          {lang === 'ar' ? service.titleAr : service.titleEn}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {lang === 'ar' ? service.summaryAr : service.summaryEn}
                        </p>
                      </div>
                      <div className="relative z-10 pt-5 mt-5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--brand)]">
                        <span>{t('اكتشف الخدمة', 'Explore service')}</span>
                        <ArrowIcon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </SpotlightCard>
                </SectionReveal>
              );
            })}
          </div>
        )}
      </section>

      <GlowingSectionDivider />

      {/* 3. Live Software Engineering Architecture Studio & 3D Tech Matrix */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20 space-y-10 lg:space-y-12">
        <SectionReveal>
          <EngineeringArchitectureLive />
        </SectionReveal>
        <SectionReveal delay={0.06}>
          <TechStackOrbit />
        </SectionReveal>
      </section>

      <GlowingSectionDivider />

      {/* 4. Flagship Products — CardBox & Mister Smart */}
      <section className="relative py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand)]">
                  <span className="w-4 h-[2px] bg-[var(--brand)]" />
                  <span>{t('محفظة منتجات BasmaSoft', 'BasmaSoft Product Portfolio')}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-[var(--text-primary)] leading-tight">
                  {t(
                    'منتجات رقمية حقيقية تعمل على نطاقاتها المستقلة',
                    'Dedicated Digital Products Operating on Independent Platforms'
                  )}
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand)] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{t('جميع المنتجات', 'All products')}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8">
            {products.map((product, idx) => (
              <SectionReveal key={product.slug} delay={idx * 0.08}>
                <SpotlightCard className="h-full rounded-3xl border hover:border-[var(--brand)] transition-colors">
                  <div className="p-7 lg:p-8 flex flex-col justify-between gap-6 h-full">
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                        <span className="font-mono-tabular font-bold text-[var(--brand)]">
                          {t(`منتج 0${idx + 1}`, `Product 0${idx + 1}`)}
                        </span>
                        <span className="font-medium">{productStatusLabel(product.productStatus)}</span>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                          {lang === 'ar' ? product.nameAr : product.nameEn}
                        </h3>
                        <div className="text-sm font-semibold text-[var(--brand)] mt-1">
                          {lang === 'ar' ? product.taglineAr : product.taglineEn}
                        </div>
                      </div>

                      <ProductVisualFrame demoType={product.demoType} domain={product.externalUrl} />

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {lang === 'ar' ? product.summaryAr : product.summaryEn}
                      </p>

                      {product.featuresJson.length > 0 && (
                        <ul className="space-y-2 pt-1">
                          {product.featuresJson.slice(0, 3).map((feat, fIdx) => (
                            <li
                              key={fIdx}
                              className="text-xs sm:text-sm text-[var(--text-primary)] flex items-start gap-2.5"
                            >
                              <span className="font-mono-tabular text-xs font-bold text-[var(--accent)] pt-0.5">
                                0{fIdx + 1}.
                              </span>
                              <span>{lang === 'ar' ? feat.ar : feat.en}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
                      <Link
                        to={`/products/${product.slug}`}
                        className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] shadow-md shadow-[var(--brand)]/25 transition-colors whitespace-nowrap"
                      >
                        <span>{t('عرض التفاصيل والمعاينة', 'Details & Preview')}</span>
                        <ArrowIcon className="w-4 h-4" />
                      </Link>
                      <a
                        href={product.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors whitespace-nowrap"
                      >
                        <span>{t('زيارة المنصة', 'Visit Platform')}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <GlowingSectionDivider />

      {/* 5. From Idea to Launch — Interactive Journey */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <SectionReveal>
          <div className="space-y-2 max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand)]">
              <span className="w-4 h-[2px] bg-[var(--brand)]" />
              <span>{t('منهجية التنفيذ', 'Engineering Process')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-[var(--text-primary)] leading-tight">
              {t('رحلة بناء الحل: من الفكرة إلى الإطلاق', 'How Ideas Move From Discovery to Launch')}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t(
                'اضغط على أي مرحلة للاطلاع على المخرجات العملية التي يستلمها العميل في كل خطوة.',
                'Select any stage to inspect the concrete deliverables you receive at each milestone.'
              )}
            </p>
          </div>
          <JourneyTimeline />
        </SectionReveal>
      </section>

      {/* 6. BasmaSoft Solution Lab */}
      <section id="solution-lab" className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-10 lg:py-12">
        <SectionReveal>
          <SolutionLab sourcePage="/" />
        </SectionReveal>
      </section>

      {/* 7. Case Studies (Shown ONLY when verified published case studies exist) */}
      {caseStudies.length > 0 && (
        <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
          <SectionReveal>
            <div className="flex items-end justify-between gap-6 mb-10">
              <div className="space-y-2">
                <div className="text-xs font-bold text-[var(--brand)]">
                  {t('دراسات الحالة والأعمال', 'Published Case Studies')}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                  {t('مشاريع منفذة وحلول حقيقية', 'Real Systems Delivered')}
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand)] hover:underline"
              >
                <span>{t('عرض الكل', 'View all')}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {caseStudies.slice(0, 3).map((study) => (
                <SpotlightCard
                  key={study.slug}
                  className="rounded-2xl border hover:border-[var(--brand)] transition-colors"
                >
                  <Link to={`/portfolio/${study.slug}`} className="block p-6 space-y-3 h-full">
                    <div className="text-xs text-[var(--text-secondary)]">
                      {study.category}
                      {!study.hideClientIdentity && study.clientName ? ` · ${study.clientName}` : ''}
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {lang === 'ar' ? study.titleAr : study.titleEn}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] line-clamp-3">
                      {lang === 'ar' ? study.solutionAr : study.solutionEn}
                    </p>
                  </Link>
                </SpotlightCard>
              ))}
            </div>
          </SectionReveal>
        </section>
      )}

      <GlowingSectionDivider />

      {/* 8. Why BasmaSoft — Grounded Engineering Values */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand)]">
                <span className="w-4 h-[2px] bg-[var(--brand)]" />
                <span>{t('لماذا BasmaSoft؟', 'Why BasmaSoft')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
                {t(
                  'شريك تقني يركز على وضوح الحل وجودة التنفيذ',
                  'A Technical Partner Focused on Clarity and Execution Quality'
                )}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {t(
                  'نعتمد على الفهم الدقيق لاحتياج العمل وبناء أنظمة قابلة للصيانة والتوسع بدلاً من الوعود العامة أو القوالب المكررة.',
                  'We prioritize understanding operational workflows and delivering maintainable systems rather than vague claims or generic templates.'
                )}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  num: '01',
                  titleAr: 'البدء من مشكلة العمل',
                  titleEn: 'Problem-First Engineering',
                  descAr: 'نحلل دورة عملك قبل اختيار الأدوات لنبني نظاماً يحل المشكلة الفعلية دون تعقيد غير مبرر.',
                  descEn: 'We map your real workflow before selecting technical stacks to solve actual bottlenecks cleanly.',
                },
                {
                  num: '02',
                  titleAr: 'معمارية قابلة للتوسع',
                  titleEn: 'Scalable Foundations',
                  descAr: 'أنظمة منظمة ولوحات إدارة مرنة تتيح نمو خدماتك ومنتجاتك دون إعادة بناء المنصة.',
                  descEn: 'Structured architectures and CMS tools that let your products and operations grow without full rewrites.',
                },
                {
                  num: '03',
                  titleAr: 'تجربة استخدام عربية أصيلة',
                  titleEn: 'Native RTL & Accessibility',
                  descAr: 'واجهات مبنية بـ RTL حقيقي وتباين مريح وسرعة استجابة على الهواتف والكمبيوتر.',
                  descEn: 'Interfaces built with authentic RTL typography, WCAG contrast standards, and responsive speed.',
                },
                {
                  num: '04',
                  titleAr: 'وضوح النطاق والشفافية',
                  titleEn: 'Transparent Scope & Governance',
                  descAr: 'تحديد واضح للمراحل والمخرجات وصلاحيات الإدارة وسجل التدقيق في كل نظام نبنيه.',
                  descEn: 'Clear project phases, server-enforced permissions, and audit trails built into administrative platforms.',
                },
              ].map((item, idx) => (
                <SectionReveal key={item.num} delay={idx * 0.05}>
                  <SpotlightCard className="h-full rounded-2xl border hover:border-[var(--brand)] transition-colors">
                    <div className="p-6 lg:p-7 space-y-2.5">
                      <div className="font-mono-tabular text-xs font-bold text-[var(--accent)]">
                        {item.num}
                      </div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {lang === 'ar' ? item.titleAr : item.titleEn}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {lang === 'ar' ? item.descAr : item.descEn}
                      </p>
                    </div>
                  </SpotlightCard>
                </SectionReveal>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* 9. FAQs */}
      {generalFaqs.length > 0 && (
        <section className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
          <SectionReveal>
            <div className="rounded-3xl border glass-panel-strong p-6 sm:p-10">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <div className="text-xs font-bold text-[var(--brand)] mb-1">
                    {t('الأسئلة الشائعة', 'Frequently Asked Questions')}
                  </div>
                  <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                    {t('إجابات سريعة قبل بدء مشروعك', 'Quick Answers Before You Start')}
                  </h2>
                </div>
                <Link to="/faq" className="text-xs font-semibold text-[var(--brand)] hover:underline whitespace-nowrap">
                  {t('جميع الأسئلة', 'View all FAQ')}
                </Link>
              </div>

              <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                {generalFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full flex items-center justify-between gap-4 text-start py-1 cursor-pointer group"
                      >
                        <span className="text-sm sm:text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--brand)] transition-colors">
                          {lang === 'ar' ? faq.questionAr : faq.questionEn}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[var(--brand)]' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                              {lang === 'ar' ? faq.answerAr : faq.answerEn}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </SectionReveal>
        </section>
      )}

      {/* 10. Final CTA */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-8">
        <SectionReveal>
          <SpotlightCard enableTilt={false} className="rounded-3xl border bg-arch-grid">
            <div className="relative p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -end-20 w-72 h-72 rounded-full bg-[var(--brand)]/20 blur-3xl"
              />
              <div className="relative z-10 space-y-3 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                  {t(
                    'هل لديك مشروع برمجي أو استفسار عن منتجاتنا؟',
                    'Ready to Turn Your Requirement Into a Working System?'
                  )}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                  {t(
                    'أرسل تفاصيل احتياجك عبر نموذج طلب المشروع أو تواصل مباشرة مع فريق خدمة العملاء في BasmaSoft.',
                    'Submit your structured project request or call our customer service team directly.'
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {config.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      dir="ltr"
                      className="inline-flex items-center gap-2 font-mono-tabular text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--brand)] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[var(--brand)]" aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
                <MagneticLink
                  to="/request-project"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-l from-[var(--brand)] to-[var(--indigo)] text-white text-sm font-semibold hover:opacity-95 shadow-xl shadow-[var(--brand)]/30 transition-all whitespace-nowrap"
                >
                  <span>{t('اطلب مشروعك الآن', 'Request Project')}</span>
                  <ArrowIcon className="w-4 h-4" />
                </MagneticLink>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3.5 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors whitespace-nowrap"
                >
                  {t('تواصل معنا', 'Contact Us')}
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </SectionReveal>
      </section>
    </>
  );
}
