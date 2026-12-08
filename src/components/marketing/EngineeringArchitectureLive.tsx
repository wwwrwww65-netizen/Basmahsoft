import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Cpu, Database, Layers, Play, ShieldCheck, Terminal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface CodeToken {
  text: string;
  kind?: 'kw' | 'fn' | 'str' | 'type' | 'plain';
}

interface ArchTrack {
  id: 'erp' | 'pos' | 'android' | 'web';
  labelAr: string;
  labelEn: string;
  fileName: string;
  layers: Array<{
    titleAr: string;
    titleEn: string;
    tech: string;
    descAr: string;
    descEn: string;
  }>;
  codeLines: CodeToken[][];
  traceStepsAr: string[];
  traceStepsEn: string[];
}

const ARCH_TRACKS: ArchTrack[] = [
  {
    id: 'erp',
    labelAr: 'أنظمة المحاسبة وERP',
    labelEn: 'ERP & Accounting Core',
    fileName: 'ledger-engine.service.ts',
    layers: [
      {
        titleAr: 'واجهة الإدارة والتقارير',
        titleEn: 'Executive UI & Reports',
        tech: 'RTL Web / Desktop',
        descAr: 'شاشات فواتير وميزان مراجعة وتدفقات مالية سريعة.',
        descEn: 'High-clarity ledgers, journals, and trial balances.',
      },
      {
        titleAr: 'بوابة الصلاحيات والتدقيق',
        titleEn: 'RBAC & Audit Gateway',
        tech: 'Role Guard + Audit Log',
        descAr: 'عزل صلاحيات الفروع والمحاسبين وتسجيل كل عملية.',
        descEn: 'Strict branch-level permissions and immutable audit trails.',
      },
      {
        titleAr: 'محرك القيود والمخزون',
        titleEn: 'Transaction & Inventory Core',
        tech: 'ACID Transactions',
        descAr: 'ترحيل متزامن بين الفواتير والمخازن وحسابات العملاء.',
        descEn: 'Atomic sync across invoices, stock levels, and accounts.',
      },
      {
        titleAr: 'قاعدة البيانات العلائقية',
        titleEn: 'Relational Data Layer',
        tech: 'PostgreSQL / SQL',
        descAr: 'بنية بيانات محكمة قابلة للتوسع والنسخ الاحتياطي.',
        descEn: 'Normalized relational schema built for integrity and scale.',
      },
    ],
    codeLines: [
      [
        { text: 'export async function ', kind: 'kw' },
        { text: 'postJournalEntry', kind: 'fn' },
        { text: '(tx: ', kind: 'plain' },
        { text: 'LedgerInput', kind: 'type' },
        { text: ') {', kind: 'plain' },
      ],
      [
        { text: '  ', kind: 'plain' },
        { text: 'verifyRolePermission', kind: 'fn' },
        { text: '(tx.actor, ', kind: 'plain' },
        { text: '"accounting.post"', kind: 'str' },
        { text: ');', kind: 'plain' },
      ],
      [
        { text: '  ', kind: 'plain' },
        { text: 'assertBalancedDebitCredit', kind: 'fn' },
        { text: '(tx.lines);', kind: 'plain' },
      ],
      [
        { text: '  return ', kind: 'kw' },
        { text: 'db.', kind: 'plain' },
        { text: 'transaction', kind: 'fn' },
        { text: '(async (trx) => {', kind: 'kw' },
      ],
      [
        { text: '    const ', kind: 'kw' },
        { text: 'entry = await trx.', kind: 'plain' },
        { text: 'insert', kind: 'fn' },
        { text: '(journalEntries).values(tx);', kind: 'plain' },
      ],
      [
        { text: '    await trx.', kind: 'plain' },
        { text: 'updateInventoryLedger', kind: 'fn' },
        { text: '(tx.items);', kind: 'plain' },
      ],
      [
        { text: '    await trx.', kind: 'plain' },
        { text: 'writeAuditTrail', kind: 'fn' },
        { text: '(', kind: 'plain' },
        { text: '"JOURNAL_POSTED"', kind: 'str' },
        { text: ', entry.id);', kind: 'plain' },
      ],
      [
        { text: '    return ', kind: 'kw' },
        { text: '{ status: ', kind: 'plain' },
        { text: '"committed"', kind: 'str' },
        { text: ', entryId: entry.id };', kind: 'plain' },
      ],
      [{ text: '  });', kind: 'plain' }],
      [{ text: '}', kind: 'plain' }],
    ],
    traceStepsAr: [
      'التحقق من صلاحية الدور (RBAC)',
      'فحص توازن القيد المحاسبي',
      'ترحيل المخزون وقاعدة PostgreSQL',
      'حفظ سجل التدقيق وإصدار النتيجة',
    ],
    traceStepsEn: [
      'RBAC permission verified',
      'Debit/Credit balance validated',
      'Inventory & PostgreSQL committed',
      'Audit trail persisted cleanly',
    ],
  },
  {
    id: 'pos',
    labelAr: 'نقاط البيع والكاشير POS',
    labelEn: 'POS & Cashier Sync',
    fileName: 'pos-checkout.engine.ts',
    layers: [
      {
        titleAr: 'شاشة الكاشير السريعة',
        titleEn: 'Rapid Cashier Terminal',
        tech: 'Barcode + Keyboard UX',
        descAr: 'إصدار الفاتورة خلال ثوانٍ مع دعم القارئ والطابعة.',
        descEn: 'Sub-second cart scanning, receipt printing, and shortcuts.',
      },
      {
        titleAr: 'طبقة المزامنة الذكية',
        titleEn: 'Resilient Sync Layer',
        tech: 'Queue & Conflict Guard',
        descAr: 'حفظ سلس للعمليات وتحديث فوري لحالة الصندوق.',
        descEn: 'Safe order queuing with real-time drawer reconciliation.',
      },
      {
        titleAr: 'الربط المحاسبي الفوري',
        titleEn: 'Instant Accounting Bridge',
        tech: 'POS → ERP Pipeline',
        descAr: 'ربط مبيعات كل وردية مع المخزون والتقارير اليومية.',
        descEn: 'Automatic shift closing linked directly to stock & ledger.',
      },
      {
        titleAr: 'مخزن البيانات المركزي',
        titleEn: 'Central Operations DB',
        tech: 'Multi-Branch SQL',
        descAr: 'رؤية موحدة لجميع نقاط البيع والفروع لحظة بلحظة.',
        descEn: 'Unified multi-branch visibility across every counter.',
      },
    ],
    codeLines: [
      [
        { text: 'export async function ', kind: 'kw' },
        { text: 'finalizePosReceipt', kind: 'fn' },
        { text: '(shift: ', kind: 'plain' },
        { text: 'ShiftSession', kind: 'type' },
        { text: ') {', kind: 'plain' },
      ],
      [
        { text: '  const ', kind: 'kw' },
        { text: 'totals = ', kind: 'plain' },
        { text: 'computeTotals', kind: 'fn' },
        { text: '(shift.cartItems);', kind: 'plain' },
      ],
      [
        { text: '  const ', kind: 'kw' },
        { text: 'receipt = await posStore.', kind: 'plain' },
        { text: 'commitOrder', kind: 'fn' },
        { text: '({', kind: 'plain' },
      ],
      [{ text: '    counterId: shift.counterId,', kind: 'plain' }],
      [{ text: '    paymentMethod: shift.method,', kind: 'plain' }],
      [{ text: '    netAmount: totals.net,', kind: 'plain' }],
      [{ text: '  });', kind: 'plain' }],
      [
        { text: '  await ', kind: 'kw' },
        { text: 'dispatchReceiptPrint', kind: 'fn' },
        { text: '(receipt.serial);', kind: 'plain' },
      ],
      [
        { text: '  await ', kind: 'kw' },
        { text: 'syncInventoryStock', kind: 'fn' },
        { text: '(shift.cartItems);', kind: 'plain' },
      ],
      [
        { text: '  return ', kind: 'kw' },
        { text: 'receipt;', kind: 'plain' },
      ],
      [{ text: '}', kind: 'plain' }],
    ],
    traceStepsAr: [
      'قراءة السلة وحساب الضرائب والخصم',
      'توليد رقم الفاتورة وحفظها في الوردية',
      'إرسال أمر الطباعة الحرارية',
      'خصم الكميات ومزامنة المخزون المركزي',
    ],
    traceStepsEn: [
      'Cart totals & discounts calculated',
      'Receipt serial committed to shift',
      'Thermal receipt print dispatched',
      'Central branch inventory synced',
    ],
  },
  {
    id: 'android',
    labelAr: 'تطبيقات Android + API',
    labelEn: 'Android & API Stack',
    fileName: 'mobile-gateway.router.ts',
    layers: [
      {
        titleAr: 'تطبيق Android الأصيل',
        titleEn: 'Native Android Client',
        tech: 'Kotlin / Mobile UX',
        descAr: 'واجهات سريعة بدعم عربي RTL وتجربة لمسية سلسة.',
        descEn: 'Responsive RTL mobile interface built for daily speed.',
      },
      {
        titleAr: 'بوابة API والمصادقة',
        titleEn: 'Authenticated REST API',
        tech: 'JWT / OAuth + Zod',
        descAr: 'تحقق صارم من الجلسات والبيانات وحماية ضد العبث.',
        descEn: 'Strict token validation, schema parsing, and rate guards.',
      },
      {
        titleAr: 'لوحة التحكم المركزية',
        titleEn: 'Operations Control CMS',
        tech: 'Real-Time Dashboard',
        descAr: 'إدارة الطلبات والمستخدمين والإشعارات من مكان واحد.',
        descEn: 'Manage requests, roles, and updates from a unified hub.',
      },
      {
        titleAr: 'تخزين سحابي منظم',
        titleEn: 'Structured Cloud Data',
        tech: 'PostgreSQL + Indexed API',
        descAr: 'استجابة سريعة واستعلامات مفهرسة لتجربة بلا تأخير.',
        descEn: 'Indexed queries delivering crisp mobile latency.',
      },
    ],
    codeLines: [
      [
        { text: 'router.', kind: 'plain' },
        { text: 'post', kind: 'fn' },
        { text: '(', kind: 'plain' },
        { text: '"/api/v1/orders"', kind: 'str' },
        { text: ', requireAuth, async (req, res) => {', kind: 'plain' },
      ],
      [
        { text: '  const ', kind: 'kw' },
        { text: 'payload = orderSchema.', kind: 'plain' },
        { text: 'parse', kind: 'fn' },
        { text: '(req.body);', kind: 'plain' },
      ],
      [
        { text: '  const ', kind: 'kw' },
        { text: 'order = await orderService.', kind: 'plain' },
        { text: 'createForUser', kind: 'fn' },
        { text: '({', kind: 'plain' },
      ],
      [{ text: '    userId: req.user.uid,', kind: 'plain' }],
      [{ text: '    items: payload.items,', kind: 'plain' }],
      [
        { text: '    channel: ', kind: 'plain' },
        { text: '"android-client"', kind: 'str' },
        { text: ',', kind: 'plain' },
      ],
      [{ text: '  });', kind: 'plain' }],
      [
        { text: '  await ', kind: 'kw' },
        { text: 'notifyDispatchBoard', kind: 'fn' },
        { text: '(order.referenceCode);', kind: 'plain' },
      ],
      [
        { text: '  return ', kind: 'kw' },
        { text: 'res.status(201).', kind: 'plain' },
        { text: 'json', kind: 'fn' },
        { text: '({ order });', kind: 'plain' },
      ],
      [{ text: '});', kind: 'plain' }],
    ],
    traceStepsAr: [
      'استلام الطلب من تطبيق Android',
      'التحقق من التوكن JWT وصحة الحقول',
      'إنشاء السجل وإشعار لوحة التحكم',
      'إرجاع الاستجابة 201 JSON للتطبيق',
    ],
    traceStepsEn: [
      'Request received from Android client',
      'JWT token & Zod schema validated',
      'Order saved & dispatch board notified',
      '201 JSON response returned to device',
    ],
  },
  {
    id: 'web',
    labelAr: 'المتاجر والمنصات السحابية',
    labelEn: 'Commerce & Web Platforms',
    fileName: 'storefront-cms.module.ts',
    layers: [
      {
        titleAr: 'واجهة الويب والمتجر',
        titleEn: 'Storefront & Corporate UI',
        tech: 'React + TypeScript + SEO',
        descAr: 'سرعة تحميل عالية وتجربة بصرية حديثة متوافقة مع الجوال.',
        descEn: 'High-speed responsive UI engineered for search visibility.',
      },
      {
        titleAr: 'محرك إدارة المحتوى CMS',
        titleEn: 'Dynamic CMS Engine',
        tech: 'Modular Content API',
        descAr: 'تحديث الصفحات والمنتجات والعروض دون تعديل الكود.',
        descEn: 'Publish pages, products, and articles without touching code.',
      },
      {
        titleAr: 'منطق الطلبات والتكامل',
        titleEn: 'Checkout & Integrations',
        tech: 'Webhooks + Notifications',
        descAr: 'تنظيم السلة والطلبات والربط مع بوابات الشحن والأنظمة.',
        descEn: 'Structured order workflows connected to external services.',
      },
      {
        titleAr: 'الاستضافة والأمان SSL',
        titleEn: 'Hosting, Domains & SSL',
        tech: 'HTTPS + Cloud Infrastructure',
        descAr: 'تهيئة النطاقات والشهادات الأمنية وبيئة تشغيل مستقرة.',
        descEn: 'Managed domains, SSL encryption, and reliable deployment.',
      },
    ],
    codeLines: [
      [
        { text: 'export async function ', kind: 'kw' },
        { text: 'publishCatalogItem', kind: 'fn' },
        { text: '(dto: ', kind: 'plain' },
        { text: 'ProductInput', kind: 'type' },
        { text: ') {', kind: 'plain' },
      ],
      [
        { text: '  const ', kind: 'kw' },
        { text: 'slug = ', kind: 'plain' },
        { text: 'generateCanonicalSlug', kind: 'fn' },
        { text: '(dto.nameEn);', kind: 'plain' },
      ],
      [
        { text: '  const ', kind: 'kw' },
        { text: 'saved = await cmsRepo.', kind: 'plain' },
        { text: 'upsertProduct', kind: 'fn' },
        { text: '({', kind: 'plain' },
      ],
      [
        { text: '    ...dto, slug, status: ', kind: 'plain' },
        { text: '"published"', kind: 'str' },
        { text: ',', kind: 'plain' },
      ],
      [{ text: '  });', kind: 'plain' }],
      [
        { text: '  await ', kind: 'kw' },
        { text: 'rebuildSitemapXml', kind: 'fn' },
        { text: '();', kind: 'plain' },
      ],
      [
        { text: '  await ', kind: 'kw' },
        { text: 'recordAdminAudit', kind: 'fn' },
        { text: '(', kind: 'plain' },
        { text: '"PRODUCT_PUBLISHED"', kind: 'str' },
        { text: ', saved.id);', kind: 'plain' },
      ],
      [
        { text: '  return ', kind: 'kw' },
        { text: 'saved;', kind: 'plain' },
      ],
      [{ text: '}', kind: 'plain' }],
    ],
    traceStepsAr: [
      'توليد الرابط القياسي Canonical Slug',
      'حفظ المنتج في قاعدة بيانات CMS',
      'تحديث خريطة الموقع sitemap.xml',
      'تسجيل العملية وإتاحة الصفحة مباشرة',
    ],
    traceStepsEn: [
      'Canonical SEO slug generated',
      'Catalog entry saved in CMS database',
      'Dynamic sitemap.xml refreshed',
      'Audit recorded & storefront updated',
    ],
  },
];

const LAYER_ICONS = [Layers, ShieldCheck, Cpu, Database];

const tokenClass = (kind?: CodeToken['kind']) => {
  if (kind === 'kw') return 'text-indigo-700 dark:text-violet-400 font-medium';
  if (kind === 'fn') return 'text-blue-700 dark:text-sky-300 font-medium';
  if (kind === 'str') return 'text-teal-700 dark:text-emerald-300';
  if (kind === 'type') return 'text-amber-700 dark:text-amber-300 font-medium';
  return 'text-slate-800 dark:text-slate-200';
};

export function EngineeringArchitectureLive() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState<ArchTrack['id']>('erp');
  const [activeStage, setActiveStage] = useState<number>(0);
  const [simRunId, setSimRunId] = useState<number>(0);

  const current = ARCH_TRACKS.find((x) => x.id === activeId) || ARCH_TRACKS[0];

  // Auto-step through the 4 architecture layers cleanly to demonstrate live execution flow
  useEffect(() => {
    setActiveStage(0);
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStage(3);
      return;
    }
    const timers: number[] = [];
    for (let step = 1; step <= 3; step++) {
      timers.push(window.setTimeout(() => setActiveStage(step), step * 680));
    }
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [activeId, simRunId]);

  const traces = lang === 'ar' ? current.traceStepsAr : current.traceStepsEn;

  return (
    <div className="rounded-3xl border glass-panel-strong overflow-hidden shadow-[0_24px_64px_-22px_rgba(15,23,42,0.18)] dark:shadow-[0_28px_72px_-22px_rgba(0,0,0,0.75)]">
      {/* Header & Interactive Domain Tabs */}
      <div className="p-6 sm:p-8 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand)]">
            <Terminal className="w-4 h-4" aria-hidden="true" />
            <span>{t('استوديو الأكواد والمعمارية الحية — BasmaSoft', 'Live Code & Architecture Studio — BasmaSoft')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {t(
              'لا نصمّم واجهات سطحية فقط — بل نبني معمارية برمجية متكاملة',
              'Beyond Surface Interfaces — Full-Stack Systems Engineering'
            )}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={t('نماذج المعمارية البرمجية', 'Software Architecture Blueprints')}
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white/65 dark:bg-[var(--bg-canvas)]/80 backdrop-blur-md border border-blue-200/75 dark:border-[var(--border-hairline)]"
        >
          {ARCH_TRACKS.map((track) => {
            const active = track.id === activeId;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(track.id)}
                className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="arch-live-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-l from-[var(--brand)] to-[var(--indigo)] shadow-md shadow-[var(--brand)]/30"
                  />
                )}
                <span className="relative z-10">{lang === 'ar' ? track.labelAr : track.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Animated 4-Stage Circuit Pipeline + Syntax-Colored Live Code IDE */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left/Start: 4-Layer Animated Data-Flow Pipeline */}
        <div className="lg:col-span-6 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`layers-${current.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="relative space-y-3"
            >
              {/* Vertical animated laser conduit */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-8 bottom-8 start-[29px] w-[2px] bg-[var(--border-hairline)] overflow-hidden"
              >
                <motion.div
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 2.0, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-1/2 bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent"
                />
              </div>

              {current.layers.map((layer, idx) => {
                const Icon = LAYER_ICONS[idx % LAYER_ICONS.length];
                const reached = idx <= activeStage;
                const currentPulse = idx === activeStage;
                return (
                  <motion.div
                    key={layer.tech}
                    initial={{ opacity: 0, x: lang === 'ar' ? 12 : -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.05 }}
                    className={`relative flex items-start gap-4 p-4 rounded-2xl border transition-all ${
                      currentPulse
                        ? 'border-[var(--brand)] bg-white/92 dark:bg-[var(--brand-soft)] shadow-[0_12px_28px_-10px_rgba(29,78,216,0.22)] dark:shadow-md dark:shadow-[var(--brand)]/15'
                        : reached
                          ? 'border-blue-300/65 dark:border-[var(--brand)]/40 bg-white/75 dark:bg-[var(--bg-canvas)]/80'
                          : 'border-blue-200/55 dark:border-[var(--border-hairline)] bg-white/55 dark:bg-[var(--bg-canvas)]/60 opacity-85'
                    }`}
                  >
                    <div
                      className={`relative z-10 w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                        reached
                          ? 'bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] border-transparent text-white shadow-md shadow-[var(--brand)]/30'
                          : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                          {lang === 'ar' ? layer.titleAr : layer.titleEn}
                        </h3>
                        <span
                          dir="ltr"
                          className="font-mono-tabular text-[11px] font-semibold text-[var(--accent)]"
                        >
                          {layer.tech}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {lang === 'ar' ? layer.descAr : layer.descEn}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right/End: Multi-Color Syntax IDE + Interactive Execution Console */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 rounded-2xl border border-blue-200/85 dark:border-slate-800 bg-white/82 dark:bg-[#060C1B] text-slate-800 dark:text-slate-100 backdrop-blur-xl overflow-hidden shadow-[0_18px_42px_-16px_rgba(29,78,216,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-2xl flex flex-col">
            {/* IDE Title Bar with Run Simulation Button */}
            <div
              dir="ltr"
              className="px-4 py-3 border-b border-blue-200/75 dark:border-slate-800 bg-blue-50/75 dark:bg-[#0B142B] flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/85 dark:bg-emerald-400/80" />
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-blue-700 dark:text-sky-300 truncate">
                  {current.fileName}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSimRunId((n) => n + 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600/12 hover:bg-blue-600/20 dark:bg-sky-500/20 dark:hover:bg-sky-500/30 border border-blue-300/80 dark:border-sky-400/30 text-blue-800 dark:text-sky-200 text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
              >
                <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>{t('تشغيل المحاكاة', 'Run Trace')}</span>
              </button>
            </div>

            {/* Syntax-Highlighted Code Body */}
            <div dir="ltr" className="p-5 font-mono-tabular text-xs sm:text-[12.5px] leading-6 overflow-x-auto flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`code-${current.id}-${simRunId}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-0.5"
                >
                  {current.codeLines.map((tokens, idx) => (
                    <motion.div
                      key={`${current.id}-${idx}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      className="flex items-start gap-3"
                    >
                      <span className="w-5 text-end text-slate-400 dark:text-slate-600 select-none shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <code className="whitespace-pre">
                        {tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={tokenClass(tok.kind)}>
                            {tok.text}
                          </span>
                        ))}
                      </code>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Live Execution Trace Console */}
            <div className="border-t border-blue-200/75 dark:border-slate-800 bg-blue-50/55 dark:bg-[#081022] px-4 py-3.5 space-y-2">
              <div className="flex items-center justify-between text-[10.5px] font-mono-tabular text-slate-600 dark:text-slate-400">
                <span>{t('مسار التنفيذ البرمجي', 'EXECUTION PIPELINE TRACE')}</span>
                <span className="text-teal-700 dark:text-teal-400 font-semibold">
                  {activeStage + 1} / {traces.length}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {traces.map((stepLabel, idx) => {
                  const done = idx <= activeStage;
                  return (
                    <motion.div
                      key={`${current.id}-trace-${idx}`}
                      initial={{ opacity: 0.35 }}
                      animate={{ opacity: done ? 1 : 0.4 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-center gap-2 text-[11.5px]"
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          done ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={done ? 'text-slate-800 dark:text-slate-200 font-medium' : 'text-slate-500'}>
                        {stepLabel}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
