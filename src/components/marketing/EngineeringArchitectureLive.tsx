import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cpu, Database, Layers, ShieldCheck, Terminal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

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
  codeLines: string[];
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
      'export async function postJournalEntry(tx: LedgerInput) {',
      '  verifyRolePermission(tx.actor, "accounting.post");',
      '  assertBalancedDebitCredit(tx.lines);',
      '  return db.transaction(async (trx) => {',
      '    const entry = await trx.insert(journalEntries).values(tx);',
      '    await trx.updateInventoryLedger(tx.items);',
      '    await trx.writeAuditTrail("JOURNAL_POSTED", entry.id);',
      '    return { status: "committed", entryId: entry.id };',
      '  });',
      '}',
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
      'export async function finalizePosReceipt(shift: ShiftSession) {',
      '  const totals = computeTaxAndDiscounts(shift.cartItems);',
      '  const receipt = await posStore.commitOrder({',
      '    counterId: shift.counterId,',
      '    paymentMethod: shift.method,',
      '    netAmount: totals.net,',
      '  });',
      '  await dispatchReceiptPrint(receipt.serial);',
      '  await syncInventoryStock(shift.cartItems);',
      '  return receipt;',
      '}',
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
      'router.post("/api/v1/orders", requireAuth, async (req, res) => {',
      '  const payload = orderSchema.parse(req.body);',
      '  const order = await orderService.createForUser({',
      '    userId: req.user.uid,',
      '    items: payload.items,',
      '    channel: "android-client",',
      '  });',
      '  await notifyDispatchBoard(order.referenceCode);',
      '  return res.status(201).json({ order });',
      '});',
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
      'export async function publishCatalogItem(dto: ProductInput) {',
      '  const slug = generateCanonicalSlug(dto.nameEn);',
      '  const saved = await cmsRepo.upsertProduct({',
      '    ...dto, slug, status: "published",',
      '  });',
      '  await rebuildSitemapXml();',
      '  await recordAdminAudit("PRODUCT_PUBLISHED", saved.id);',
      '  return saved;',
      '}',
    ],
  },
];

const LAYER_ICONS = [Layers, ShieldCheck, Cpu, Database];

export function EngineeringArchitectureLive() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState<ArchTrack['id']>('erp');
  const current = ARCH_TRACKS.find((x) => x.id === activeId) || ARCH_TRACKS[0];

  return (
    <div className="rounded-3xl border glass-panel-strong overflow-hidden shadow-[0_24px_64px_-22px_rgba(15,23,42,0.18)] dark:shadow-[0_28px_72px_-22px_rgba(0,0,0,0.75)]">
      {/* Header & Interactive Domain Tabs */}
      <div className="p-6 sm:p-8 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--brand)]">
            <Terminal className="w-4 h-4" aria-hidden="true" />
            <span>{t('الهندسة من الداخل — معمارية أنظمة BasmaSoft', 'Inside the Architecture — BasmaSoft Engineering')}</span>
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
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--bg-canvas)]/80 border border-[var(--border-hairline)]"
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

      {/* Main Split: Animated Circuit Topology + Live Code Blueprint */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left/Start: 4-Layer Animated Data-Flow Pipeline */}
        <div className="lg:col-span-7 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`layers-${current.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative space-y-3"
            >
              {/* Vertical animated conduit connecting all 4 engineering layers */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-8 bottom-8 start-[29px] w-[2px] bg-[var(--border-hairline)] overflow-hidden"
              >
                <motion.div
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-1/2 bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent"
                />
              </div>

              {current.layers.map((layer, idx) => {
                const Icon = LAYER_ICONS[idx % LAYER_ICONS.length];
                return (
                  <motion.div
                    key={layer.tech}
                    initial={{ opacity: 0, x: lang === 'ar' ? 14 : -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    className="relative flex items-start gap-4 p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:border-[var(--brand)]/60 transition-colors"
                  >
                    <div className="relative z-10 w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--brand-soft)] to-[var(--accent-soft)] border border-[var(--brand)]/30 text-[var(--brand)] flex items-center justify-center shrink-0">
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

        {/* Right/End: Precision Engineering Code Blueprint Panel */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex-1 rounded-2xl border border-slate-800 bg-[#070D1C] text-slate-100 overflow-hidden shadow-xl flex flex-col">
            {/* IDE Title Bar */}
            <div
              dir="ltr"
              className="px-4 py-3 border-b border-slate-800 bg-[#0B142B] flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
              </div>
              <span className="font-mono-tabular text-xs text-sky-300 truncate">
                {current.fileName}
              </span>
              <span className="font-mono-tabular text-[10px] text-teal-400">TS</span>
            </div>

            {/* Animated Code Lines */}
            <div dir="ltr" className="p-5 font-mono-tabular text-xs sm:text-[12.5px] leading-6 overflow-x-auto flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`code-${current.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-0.5"
                >
                  {current.codeLines.map((line, idx) => (
                    <motion.div
                      key={`${current.id}-${idx}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.035 }}
                      className="flex items-start gap-3"
                    >
                      <span className="w-5 text-end text-slate-600 select-none shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <code className="text-slate-200 whitespace-pre">
                        {line.includes('export ') || line.includes('return ') || line.includes('await ') ? (
                          <span className="text-sky-300">{line}</span>
                        ) : line.includes('router.') ? (
                          <span className="text-teal-300">{line}</span>
                        ) : (
                          line
                        )}
                      </code>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Blueprint Footer */}
            <div className="px-4 py-3 border-t border-slate-800 bg-[#0B142B] flex items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>{t('معمارية نظيفة · أمان خادم · قابلية توسع', 'Clean Architecture · Server Security · Scalable')}</span>
              <span dir="ltr" className="font-mono-tabular text-teal-400">
                TypeScript + SQL
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
