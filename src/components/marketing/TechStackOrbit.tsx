import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Blocks,
  Code2,
  Cpu,
  Database,
  Globe,
  Lock,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface StackItem {
  id: string;
  label: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  snippet: string;
  icon: typeof Code2;
}

const STACK_ITEMS: StackItem[] = [
  {
    id: 'frontend',
    label: 'React · TypeScript',
    titleAr: 'واجهات ويب حديثة بـ RTL أصيل',
    titleEn: 'Modern RTL Web Engineering',
    descAr: 'بناء واجهات عالية السرعة بتجربة بصرية وحركية دقيقة تدعم العربية والإنجليزية والوضعين الليلي والنهاري.',
    descEn: 'High-speed reactive interfaces engineered with authentic RTL typography, motion choreography, and dual themes.',
    snippet: 'const ui = createDesignSystem({ rtl: true, a11y: "WCAG-AA" });',
    icon: Code2,
  },
  {
    id: 'backend',
    label: 'Node.js · REST API',
    titleAr: 'خوادم وواجهات برمجية محكمة',
    titleEn: 'Resilient Server & API Layer',
    descAr: 'تصميم واجهات API منظمة مع تحقق صارم من المدخلات ومنطق أعمال مفصول وقابل للتكامل مع أي منصة.',
    descEn: 'Structured REST services with schema validation, clean domain logic, and seamless third-party integrations.',
    snippet: 'app.use("/api/v1", rateLimit(), schemaValidator, domainRouter);',
    icon: Cpu,
  },
  {
    id: 'database',
    label: 'PostgreSQL · SQL',
    titleAr: 'قواعد بيانات علائقية دقيقة',
    titleEn: 'Relational Data Integrity',
    descAr: 'هيكلة جداول مفهرسة ومعاملات ACID مضمونة للأنظمة المحاسبية والمخزون ونقاط البيع والطلبات.',
    descEn: 'Indexed relational schemas and ACID transactions built for accounting, inventory, POS, and CRM workloads.',
    snippet: 'BEGIN TRANSACTION; UPDATE ledger SET balance = balance + $1; COMMIT;',
    icon: Database,
  },
  {
    id: 'android',
    label: 'Android · Mobile',
    titleAr: 'تطبيقات Android عملية ومتصلة',
    titleEn: 'Connected Android Applications',
    descAr: 'تطبيقات للعملاء وفرق العمل الميدانية متزامنة مباشرة مع خوادم الشركة ولوحات المتابعة الإدارية.',
    descEn: 'Purpose-built Android apps for customers and field operations synced live with centralized control panels.',
    snippet: 'suspend fun syncOrderQueue(token: BearerToken): SyncResult',
    icon: Smartphone,
  },
  {
    id: 'security',
    label: 'RBAC · Audit Trail',
    titleAr: 'حوكمة وأمان على مستوى الخادم',
    titleEn: 'Server-Enforced RBAC & Audits',
    descAr: 'صلاحيات أدوار دقيقة (مدير، محرر، مبيعات) وتسجيل تلقائي لكل عملية تعديل حساسة داخل النظام.',
    descEn: 'Granular role permissions paired with immutable audit logs on every administrative mutation.',
    snippet: 'requireRole(["super_admin", "editor"]) -> audit.record(action);',
    icon: Lock,
  },
  {
    id: 'erp-pos',
    label: 'ERP · POS Engines',
    titleAr: 'محركات المحاسبة ونقاط البيع',
    titleEn: 'Accounting & POS Core Engines',
    descAr: 'ترابط متكامل بين شاشة الكاشير والفواتير والمخزون والتقارير المالية لوضوح تشغيلي كامل.',
    descEn: 'Tight orchestration between cashier terminals, invoicing, stock movements, and financial statements.',
    snippet: 'posEngine.checkout(cart).linkTo(accountingLedger).printReceipt();',
    icon: Blocks,
  },
  {
    id: 'cloud',
    label: 'Cloud · SSL · SEO',
    titleAr: 'الاستضافة والنطاقات والأرشفة',
    titleEn: 'Cloud Deployment, SSL & SEO',
    descAr: 'تهيئة الدومينات الرسمية، شهادات HTTPS، خرائط الموقع الديناميكية، وبنية سريعة لمحركات البحث.',
    descEn: 'Managed domains, HTTPS encryption, dynamic sitemaps, and technical SEO foundations out of the box.',
    snippet: 'deploy({ domain: "basmasoft.com", tls: "auto", sitemap: true });',
    icon: Globe,
  },
  {
    id: 'integrations',
    label: 'Webhooks · Sync',
    titleAr: 'التكاملات والأتمتة الذكية',
    titleEn: 'Integrations & Automation',
    descAr: 'ربط الأنظمة الداخلية ببوابات الدفع، الإشعارات، المنصات الخارجية، وأدوات التقارير الآلية.',
    descEn: 'Connecting internal systems with external gateways, webhooks, notifications, and automated workflows.',
    snippet: 'webhook.on("order.confirmed", (evt) => dispatchNotification(evt));',
    icon: Workflow,
  },
];

/**
 * Interactive 3D Isometric Geometric Core + Engineering Stack Matrix.
 * Lets visitors click any engineering domain to illuminate its isometric geometric core
 * and inspect real architecture code patterns.
 */
export function TechStackOrbit() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(STACK_ITEMS[0].id);
  const selected = STACK_ITEMS.find((item) => item.id === selectedId) || STACK_ITEMS[0];
  const SelectedIcon = selected.icon;

  return (
    <div className="rounded-3xl border glass-panel-strong p-6 sm:p-10 overflow-hidden shadow-[0_24px_64px_-22px_rgba(15,23,42,0.18)] dark:shadow-[0_28px_72px_-22px_rgba(0,0,0,0.75)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left/Start: Animated 3D Isometric Geometric Stack Visual + Active Code Preview */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-6">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            {/* Ambient radial glow behind the 3D isometric cube */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-[var(--brand)]/25 via-[var(--indigo)]/20 to-[var(--accent)]/25 blur-2xl"
            />

            {/* Precision 3D Isometric Layered Geometric Cube SVG */}
            <svg
              viewBox="0 0 260 260"
              className="relative z-10 w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="isoGradTop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.22" />
                </linearGradient>
                <linearGradient id="isoStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--brand)" />
                  <stop offset="50%" stopColor="var(--indigo)" />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>
              </defs>

              {/* Outer Rotating Hexagonal Tech Ring */}
              <g className="animate-spin-slow" style={{ transformOrigin: '130px 130px' }}>
                <polygon
                  points="130,14 230,72 230,188 130,246 30,188 30,72"
                  fill="none"
                  stroke="url(#isoStroke)"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                  strokeDasharray="8 6"
                />
              </g>

              {/* Counter-rotating Inner Technical Orbit */}
              <g className="animate-spin-reverse" style={{ transformOrigin: '130px 130px' }}>
                <circle
                  cx="130"
                  cy="130"
                  r="86"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                  strokeDasharray="4 8"
                />
              </g>

              {/* Bottom Isometric Architecture Layer (Database / Infrastructure) */}
              <motion.g
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <polygon
                  points="130,136 196,170 130,204 64,170"
                  fill="var(--brand)"
                  fillOpacity="0.12"
                  stroke="var(--brand)"
                  strokeWidth="1.5"
                />
              </motion.g>

              {/* Middle Isometric Architecture Layer (Core Engine & API) */}
              <motion.g
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.6, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <polygon
                  points="130,98 196,132 130,166 64,132"
                  fill="url(#isoGradTop)"
                  stroke="var(--indigo)"
                  strokeWidth="1.6"
                />
              </motion.g>

              {/* Top Isometric Architecture Layer (Client Experience & Products) */}
              <motion.g
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.4, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <polygon
                  points="130,58 196,92 130,126 64,92"
                  fill="url(#isoGradTop)"
                  stroke="url(#isoStroke)"
                  strokeWidth="2.2"
                />
                {/* Vertical energy connector lines between the 3 floating layers */}
                <line
                  x1="130"
                  y1="126"
                  x2="130"
                  y2="204"
                  stroke="var(--accent)"
                  strokeWidth="1.4"
                  className="animate-dash-flow"
                />
              </motion.g>
            </svg>

            {/* Floating Center Icon Emblem */}
            <motion.div
              key={selected.id}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="absolute z-20 w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-white shadow-xl shadow-[var(--brand)]/40 flex items-center justify-center"
            >
              <SelectedIcon className="w-6 h-6" aria-hidden="true" />
            </motion.div>
          </div>

          {/* Active Layer Detail + Syntax Code Line */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`detail-${selected.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="w-full space-y-3 text-center lg:text-start"
            >
              <div className="font-mono-tabular text-xs font-bold text-[var(--accent)]">
                {selected.label}
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {lang === 'ar' ? selected.titleAr : selected.titleEn}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {lang === 'ar' ? selected.descAr : selected.descEn}
              </p>
              <div
                dir="ltr"
                className="rounded-xl bg-white/82 dark:bg-[#070D1D] border border-blue-200/85 dark:border-slate-800 px-3.5 py-2.5 font-mono-tabular text-[11.5px] text-blue-900 dark:text-sky-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-none overflow-x-auto text-start"
              >
                <span className="text-teal-700 dark:text-teal-400 font-bold me-2 select-none">&gt;</span>
                {selected.snippet}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right/End: Interactive 8-Module Engineering Stack Grid */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand)]">
              <span className="w-4 h-[2px] bg-[var(--brand)]" />
              <span>{t('الترسانة التقنية والهندسية', 'Engineering Tech Matrix')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {t(
                'طبقات تقنية مترابطة تصنع أنظمة سريعة، آمنة، وقابلة للتوسع',
                'Interlocking Engineering Layers Built for Speed, Security & Scale'
              )}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {t(
                'اضغط على أي طبقة تقنية لاستكشاف دورها الهندسي ونموذجها البرمجي داخل مشاريع BasmaSoft.',
                'Select any technical layer to inspect its engineering role and architecture pattern.'
              )}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t('الطبقات التقنية', 'Technology Layers')}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {STACK_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = item.id === selectedId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedId(item.id)}
                  className={`relative p-4 rounded-2xl border text-start transition-all cursor-pointer overflow-hidden ${
                    active
                      ? 'border-[var(--brand)] bg-white/92 dark:bg-[var(--brand-soft)] shadow-[0_12px_28px_-10px_rgba(29,78,216,0.25)] dark:shadow-lg dark:shadow-[var(--brand)]/20'
                      : 'border-blue-200/70 dark:border-[var(--border-hairline)] bg-white/65 dark:bg-[var(--bg-canvas)]/75 hover:bg-white/90 dark:hover:bg-[var(--bg-surface)] hover:border-[var(--brand)]/55'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tech-matrix-active"
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                      className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-l from-[var(--brand)] to-[var(--accent)]"
                    />
                  )}
                  <div
                    className={`w-9 h-9 rounded-xl mb-3 inline-flex items-center justify-center transition-colors ${
                      active
                        ? 'bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-white'
                        : 'bg-[var(--bg-elevated)] text-[var(--brand)]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div dir="ltr" className="font-mono-tabular text-[11px] font-bold text-[var(--text-primary)] leading-snug">
                    {item.label}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
