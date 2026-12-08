import { useState } from 'react';
import { ExternalLink, Minus, Plus, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ProductItem } from '../../types/content';

interface DemoCartLine {
  id: string;
  nameAr: string;
  nameEn: string;
  unitPrice: number;
  qty: number;
}

const DEMO_POS_CATALOG = [
  { id: 'item-1', nameAr: 'صنف تجريبي أ', nameEn: 'Sample Item A', unitPrice: 25 },
  { id: 'item-2', nameAr: 'صنف تجريبي ب', nameEn: 'Sample Item B', unitPrice: 40 },
  { id: 'item-3', nameAr: 'صنف تجريبي ج', nameEn: 'Sample Item C', unitPrice: 15 },
  { id: 'item-4', nameAr: 'صنف تجريبي د', nameEn: 'Sample Item D', unitPrice: 60 },
];

export function ProductPlayground({ product }: { product: ProductItem }) {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState<'primary' | 'secondary'>('primary');

  // Interactive sample state for Mister Smart POS preview
  const [cart, setCart] = useState<DemoCartLine[]>([
    { ...DEMO_POS_CATALOG[0], qty: 2 },
    { ...DEMO_POS_CATALOG[2], qty: 1 },
  ]);

  // Interactive sample filter for CardBox preview
  const [cardTier, setCardTier] = useState<'all' | 'daily' | 'weekly' | 'monthly'>('all');

  const addItem = (item: (typeof DEMO_POS_CATALOG)[number]) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === item.id);
      if (existing) {
        return prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  const sampleCardBatches = [
    { id: 'BATCH-01', tier: 'daily', labelAr: 'فئة يومية (مثال)', labelEn: 'Daily Tier (Sample)', statusAr: 'جاهز للعرض', statusEn: 'Ready' },
    { id: 'BATCH-02', tier: 'weekly', labelAr: 'فئة أسبوعية (مثال)', labelEn: 'Weekly Tier (Sample)', statusAr: 'جاهز للعرض', statusEn: 'Ready' },
    { id: 'BATCH-03', tier: 'monthly', labelAr: 'فئة شهرية (مثال)', labelEn: 'Monthly Tier (Sample)', statusAr: 'جاهز للعرض', statusEn: 'Ready' },
  ].filter((b) => cardTier === 'all' || b.tier === cardTier);

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Sandbox Notice Header */}
      <div className="px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-[var(--brand)]">
            {t('معاينة تفاعلية — Product Playground', 'Interactive Preview — Product Playground')}
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            {t(
              'نموذج توضيحي ببيانات تجريبية لشرح فكرة الاستخدام فقط؛ الواجهات والوظائف الفعلية تتوفر عبر المنصة الرسمية.',
              'Illustrative preview with sample data only. Official screens and live features are accessed via the product portal.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold hover:bg-[var(--brand-hover)] transition-colors whitespace-nowrap"
          >
            <span>{t('زيارة المنصة الرسمية', 'Visit Official Portal')}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <Link
            to={`/contact?product=${product.slug}`}
            className="inline-flex items-center px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors whitespace-nowrap"
          >
            {t('اطلب عرضاً', 'Request Demo')}
          </Link>
        </div>
      </div>

      {/* Preview Body */}
      <div className="p-5 sm:p-6">
        {product.demoType === 'mister-smart' ? (
          <div className="space-y-5">
            <div className="flex items-center gap-2 p-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] w-fit">
              <button
                type="button"
                onClick={() => setTab('primary')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  tab === 'primary'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t('نموذج شاشة الكاشير (توضيحي)', 'POS Screen Model (Sample)')}
              </button>
              <button
                type="button"
                onClick={() => setTab('secondary')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  tab === 'secondary'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t('عرض الهيكل المحاسبي', 'Accounting Overview')}
              </button>
            </div>

            {tab === 'primary' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 space-y-3">
                  <div className="text-xs font-semibold text-[var(--text-secondary)]">
                    {t('انقر لإضافة أصناف تجريبية إلى سلة الفاتورة:', 'Click sample items to test invoice calculation:')}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {DEMO_POS_CATALOG.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => addItem(item)}
                        className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--brand)] text-start transition-colors cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {lang === 'ar' ? item.nameAr : item.nameEn}
                        </div>
                        <div className="font-mono-tabular text-xs text-[var(--text-secondary)] mt-1">
                          {item.unitPrice.toFixed(2)} {t('وحدة', 'units')}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--border-hairline)]">
                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        {t('فاتورة تجريبية', 'Sample Invoice')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCart([])}
                        className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{t('تفريغ', 'Reset')}</span>
                      </button>
                    </div>

                    <div className="py-3 space-y-2.5 min-h-[130px]">
                      {cart.length === 0 ? (
                        <p className="text-xs text-[var(--text-secondary)] py-6 text-center">
                          {t('أضف صنفاً تجريبياً لمعاينة حساب الفاتورة.', 'Select a sample item to preview invoice totals.')}
                        </p>
                      ) : (
                        cart.map((line) => (
                          <div key={line.id} className="flex items-center justify-between text-xs gap-2">
                            <span className="font-medium text-[var(--text-primary)] truncate">
                              {lang === 'ar' ? line.nameAr : line.nameEn}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => updateQty(line.id, -1)}
                                aria-label={t('تقليل الكمية', 'Decrease quantity')}
                                className="w-6 h-6 rounded border border-[var(--border-hairline)] inline-flex items-center justify-center hover:bg-[var(--bg-elevated)] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-mono-tabular w-5 text-center">{line.qty}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(line.id, 1)}
                                aria-label={t('زيادة الكمية', 'Increase quantity')}
                                className="w-6 h-6 rounded border border-[var(--border-hairline)] inline-flex items-center justify-center hover:bg-[var(--bg-elevated)] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                              <span className="font-mono-tabular w-14 text-end text-[var(--text-secondary)]">
                                {(line.unitPrice * line.qty).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                      {t('إجمالي تجريبي', 'Sample Total')}
                    </span>
                    <span className="font-mono-tabular text-base font-bold text-[var(--brand)]">
                      {cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    titleAr: 'دورة الفواتير والمبيعات',
                    titleEn: 'Sales & Invoicing Flow',
                    descAr: 'ربط مباشر بين شاشة الكاشير وسجل المبيعات اليومي (تفاصيل الوحدات المعتمدة تُحدّث من فريق المنتج).',
                    descEn: 'Unified alignment between cashier workflows and daily sales records (verified module list maintained via CMS).',
                  },
                  {
                    titleAr: 'التنظيم المحاسبي',
                    titleEn: 'Accounting Structure',
                    descAr: 'تصميم يجمع بين النظام المحاسبي ونقاط البيع ضمن تجربة واحدة متسقة.',
                    descEn: 'Designed to bring accounting operations and POS workflows under one cohesive platform.',
                  },
                  {
                    titleAr: 'طلب عرض مباشر',
                    titleEn: 'Live Walkthrough',
                    descAr: 'للاطلاع على الشاشات الفعلية والوحدات المتاحة حالياً، اطلب عرضاً مباشراً من فريق BasmaSoft.',
                    descEn: 'For actual system screens and current module availability, request a live session with BasmaSoft.',
                  },
                ].map((block, idx) => (
                  <div
                    key={block.titleEn}
                    className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-2"
                  >
                    <div className="font-mono-tabular text-xs text-[var(--brand)]">0{idx + 1}</div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      {lang === 'ar' ? block.titleAr : block.titleEn}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {lang === 'ar' ? block.descAr : block.descEn}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : product.demoType === 'cardbox' ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
                {[
                  { id: 'all', ar: 'الكل', en: 'All' },
                  { id: 'daily', ar: 'يومي', en: 'Daily' },
                  { id: 'weekly', ar: 'أسبوعي', en: 'Weekly' },
                  { id: 'monthly', ar: 'شهري', en: 'Monthly' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCardTier(f.id as 'all' | 'daily' | 'weekly' | 'monthly')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      cardTier === f.id
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lang === 'ar' ? f.ar : f.en}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[var(--text-secondary)]">
                {t('عرض هيكلي توضيحي لمنصة كروت الشبكات', 'Structural illustration of a network cards storefront')}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sampleCardBatches.map((batch) => (
                <div
                  key={batch.id}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                    <span className="font-mono-tabular">{batch.id}</span>
                    <span>{lang === 'ar' ? batch.statusAr : batch.statusEn}</span>
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {lang === 'ar' ? batch.labelAr : batch.labelEn}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {t(
                      'الباقات والأسعار الفعلية وآلية التفعيل تُدار عبر المنصة الرسمية cardbox.basmasoft.com.',
                      'Official tiers, pricing, and activation flows are managed directly on cardbox.basmasoft.com.'
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-center space-y-3">
            <p className="text-sm text-[var(--text-secondary)]">
              {t(
                'يمكنك استكشاف هذا المنتج مباشرة عبر منصته الرسمية أو طلب جلسة تعريفية مع فريق BasmaSoft.',
                'Explore this product directly on its official domain or request an introduction session with our team.'
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
