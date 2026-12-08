import React, { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';
import {
  ArticleItem,
  CaseStudyItem,
  FaqItem,
  ProductItem,
  ServiceItem,
} from '../../types/content';

// -----------------------------------------------------------------------------
// Services CRUD
// -----------------------------------------------------------------------------
export function AdminServicesSection() {
  const { getAuthHeaders, adminProfile } = useAuth();
  const { t } = useLanguage();
  const { refresh } = useSiteData();
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [editing, setEditing] = useState<Partial<ServiceItem> | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const canEdit = adminProfile?.role !== 'analyst';
  const canDelete = adminProfile?.role === 'super_admin' || adminProfile?.role === 'admin';

  const load = useCallback(async () => {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/admin/services', { headers });
    if (res.ok) setItems(await res.json());
  }, [getAuthHeaders]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setError(null);
    const headers = await getAuthHeaders();
    const method = editing.id ? 'PUT' : 'POST';
    const url = editing.id ? `/api/admin/services/${editing.id}` : '/api/admin/services';

    const res = await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        slug: editing.slug || '',
        titleAr: editing.titleAr || '',
        titleEn: editing.titleEn || '',
        summaryAr: editing.summaryAr || '',
        summaryEn: editing.summaryEn || '',
        descriptionAr: editing.descriptionAr || '',
        descriptionEn: editing.descriptionEn || '',
        category: editing.category || 'systems',
        iconName: editing.iconName || 'Layers',
        targetAudienceAr: editing.targetAudienceAr || '',
        targetAudienceEn: editing.targetAudienceEn || '',
        featuresJson: editing.featuresJson || [],
        processStepsJson: editing.processStepsJson || [],
        sortOrder: Number(editing.sortOrder || 0),
        isPublished: editing.isPublished ?? true,
      }),
    });

    const body = await res.json();
    if (!res.ok) {
      setError(body.error || 'تعذر حفظ الخدمة.');
      return;
    }
    setEditing(null);
    await load();
    await refresh();
  };

  const handleDelete = async (id: number) => {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE', headers });
    if (res.ok) {
      setConfirmDeleteId(null);
      await load();
      await refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('إدارة الخدمات', 'Services Manager')}</h1>
        {canEdit && (
          <button
            type="button"
            onClick={() =>
              setEditing({
                slug: '',
                titleAr: '',
                titleEn: '',
                summaryAr: '',
                summaryEn: '',
                descriptionAr: '',
                descriptionEn: '',
                category: 'systems',
                iconName: 'Layers',
                isPublished: true,
                sortOrder: items.length + 1,
                featuresJson: [],
                processStepsJson: [],
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t('خدمة جديدة', 'Add Service')}</span>
          </button>
        )}
      </div>

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            {editing.id ? t('تعديل الخدمة', 'Edit Service') : t('إضافة خدمة جديدة', 'Create Service')}
          </h2>
          {error && <div className="p-3 rounded-lg bg-red-500/10 text-xs text-red-600">{error}</div>}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              required
              dir="ltr"
              placeholder="slug (e.g. cloud-erp)"
              value={editing.slug || ''}
              onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular"
            />
            <input
              required
              placeholder={t('الاسم بالعربية', 'Arabic Title')}
              value={editing.titleAr || ''}
              onChange={(e) => setEditing({ ...editing, titleAr: e.target.value })}
              className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs"
            />
            <input
              required
              dir="ltr"
              placeholder="English Title"
              value={editing.titleEn || ''}
              onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })}
              className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea
              required
              rows={2}
              placeholder={t('ملخص مختصر بالعربية', 'Arabic Summary')}
              value={editing.summaryAr || ''}
              onChange={(e) => setEditing({ ...editing, summaryAr: e.target.value })}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs"
            />
            <textarea
              required
              rows={2}
              dir="ltr"
              placeholder="English Summary"
              value={editing.summaryEn || ''}
              onChange={(e) => setEditing({ ...editing, summaryEn: e.target.value })}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea
              required
              rows={3}
              placeholder={t('وصف تفصيلي بالعربية', 'Arabic Description')}
              value={editing.descriptionAr || ''}
              onChange={(e) => setEditing({ ...editing, descriptionAr: e.target.value })}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs"
            />
            <textarea
              required
              rows={3}
              dir="ltr"
              placeholder="English Description"
              value={editing.descriptionEn || ''}
              onChange={(e) => setEditing({ ...editing, descriptionEn: e.target.value })}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <select
              value={editing.category || 'systems'}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs"
            >
              <option value="systems">systems</option>
              <option value="mobile">mobile</option>
              <option value="web">web</option>
              <option value="infrastructure">infrastructure</option>
              <option value="solutions">solutions</option>
            </select>
            <label className="inline-flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={editing.isPublished ?? true}
                onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
              />
              <span>{t('منشور على الموقع العام', 'Published on public site')}</span>
            </label>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer">
              {t('حفظ التغييرات', 'Save')}
            </button>
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">
              {t('إلغاء', 'Cancel')}
            </button>
          </div>
        </form>
      )}

      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)]">
        {items.map((item) => (
          <div key={item.id} className="p-4 flex items-center justify-between gap-4 text-xs">
            <div className="min-w-0">
              <div className="font-bold text-sm text-[var(--text-primary)]">{item.titleAr}</div>
              <div className="text-[var(--text-secondary)] mt-0.5">
                <span dir="ltr" className="font-mono-tabular">/services/{item.slug}</span> · {item.isPublished ? t('منشور', 'Published') : t('مسودة', 'Draft')}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {canEdit && (
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="p-2 rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                  aria-label="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}
              {canDelete &&
                (confirmDeleteId === item.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      {t('تأكيد الحذف', 'Confirm')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer"
                    >
                      {t('إلغاء', 'Cancel')}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(item.id)}
                    className="p-2 rounded-lg border border-[var(--border-hairline)] text-red-600 hover:bg-red-500/10 cursor-pointer"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Products CRUD (CardBox, Mister Smart, & Future Products)
// -----------------------------------------------------------------------------
export function AdminProductsSection() {
  const { getAuthHeaders, adminProfile } = useAuth();
  const { t } = useLanguage();
  const { refresh } = useSiteData();
  const [items, setItems] = useState<ProductItem[]>([]);
  const [editing, setEditing] = useState<Partial<ProductItem> | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const canEdit = adminProfile?.role !== 'analyst';
  const canDelete = adminProfile?.role === 'super_admin' || adminProfile?.role === 'admin';

  const load = useCallback(async () => {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/admin/products', { headers });
    if (res.ok) setItems(await res.json());
  }, [getAuthHeaders]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setError(null);
    const headers = await getAuthHeaders();
    const method = editing.id ? 'PUT' : 'POST';
    const url = editing.id ? `/api/admin/products/${editing.id}` : '/api/admin/products';

    const res = await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        slug: editing.slug || '',
        nameAr: editing.nameAr || '',
        nameEn: editing.nameEn || '',
        taglineAr: editing.taglineAr || '',
        taglineEn: editing.taglineEn || '',
        summaryAr: editing.summaryAr || '',
        summaryEn: editing.summaryEn || '',
        descriptionAr: editing.descriptionAr || '',
        descriptionEn: editing.descriptionEn || '',
        category: editing.category || 'platform',
        externalUrl: editing.externalUrl || '',
        productStatus: editing.productStatus || 'available',
        targetAudienceAr: editing.targetAudienceAr || '',
        targetAudienceEn: editing.targetAudienceEn || '',
        featuresJson: editing.featuresJson || [],
        demoType: editing.demoType || 'generic',
        sortOrder: Number(editing.sortOrder || 0),
        isPublished: editing.isPublished ?? true,
      }),
    });

    const body = await res.json();
    if (!res.ok) {
      setError(body.error || 'تعذر حفظ المنتج.');
      return;
    }
    setEditing(null);
    await load();
    await refresh();
  };

  const handleDelete = async (id: number) => {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE', headers });
    if (res.ok) {
      setConfirmDeleteId(null);
      await load();
      await refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('إدارة المنتجات', 'Products Manager')}</h1>
        {canEdit && (
          <button
            type="button"
            onClick={() =>
              setEditing({
                slug: '',
                nameAr: '',
                nameEn: '',
                taglineAr: '',
                taglineEn: '',
                summaryAr: '',
                summaryEn: '',
                descriptionAr: '',
                descriptionEn: '',
                externalUrl: 'https://',
                productStatus: 'available',
                demoType: 'generic',
                isPublished: true,
                sortOrder: items.length + 1,
                featuresJson: [],
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t('منتج جديد', 'Add Product')}</span>
          </button>
        )}
      </div>

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            {editing.id ? t('تعديل المنتج', 'Edit Product') : t('إضافة منتج جديد', 'Create Product')}
          </h2>
          {error && <div className="p-3 rounded-lg bg-red-500/10 text-xs text-red-600">{error}</div>}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required dir="ltr" placeholder="slug" value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular" />
            <input required placeholder={t('اسم المنتج بالعربية', 'Arabic Name')} value={editing.nameAr || ''} onChange={(e) => setEditing({ ...editing, nameAr: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
            <input required dir="ltr" placeholder="English Name" value={editing.nameEn || ''} onChange={(e) => setEditing({ ...editing, nameEn: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required dir="ltr" placeholder="https://product.basmasoft.com/" value={editing.externalUrl || ''} onChange={(e) => setEditing({ ...editing, externalUrl: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular" />
            <input required placeholder={t('وصف قصير (Tagline) بالعربية', 'Arabic Tagline')} value={editing.taglineAr || ''} onChange={(e) => setEditing({ ...editing, taglineAr: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
            <input required dir="ltr" placeholder="English Tagline" value={editing.taglineEn || ''} onChange={(e) => setEditing({ ...editing, taglineEn: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea required rows={2} placeholder={t('ملخص بالعربية', 'Arabic Summary')} value={editing.summaryAr || ''} onChange={(e) => setEditing({ ...editing, summaryAr: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
            <textarea required rows={2} dir="ltr" placeholder="English Summary" value={editing.summaryEn || ''} onChange={(e) => setEditing({ ...editing, summaryEn: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea required rows={3} placeholder={t('الوصف الكامل بالعربية', 'Arabic Description')} value={editing.descriptionAr || ''} onChange={(e) => setEditing({ ...editing, descriptionAr: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
            <textarea required rows={3} dir="ltr" placeholder="English Description" value={editing.descriptionEn || ''} onChange={(e) => setEditing({ ...editing, descriptionEn: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <select
              value={editing.productStatus || 'available'}
              onChange={(e) => setEditing({ ...editing, productStatus: e.target.value as ProductItem['productStatus'] })}
              className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs"
            >
              <option value="available">{t('متاح', 'Available')}</option>
              <option value="in_development">{t('قيد التطوير', 'In Development')}</option>
              <option value="contact_for_details">{t('تواصل للاستفسار', 'Contact for Details')}</option>
            </select>
            <select
              value={editing.demoType || 'generic'}
              onChange={(e) => setEditing({ ...editing, demoType: e.target.value as ProductItem['demoType'] })}
              className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs"
            >
              <option value="cardbox">CardBox Playground</option>
              <option value="mister-smart">Mister Smart Playground</option>
              <option value="generic">Standard View</option>
            </select>
            <label className="inline-flex items-center gap-2 text-xs">
              <input type="checkbox" checked={editing.isPublished ?? true} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} />
              <span>{t('منشور', 'Published')}</span>
            </label>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer">
              {t('حفظ المنتج', 'Save Product')}
            </button>
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">
              {t('إلغاء', 'Cancel')}
            </button>
          </div>
        </form>
      )}

      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)]">
        {items.map((item) => (
          <div key={item.id} className="p-4 flex items-center justify-between gap-4 text-xs">
            <div className="min-w-0">
              <div className="font-bold text-sm text-[var(--text-primary)]">{item.nameAr}</div>
              <div className="text-[var(--text-secondary)] mt-0.5 flex flex-wrap gap-2">
                <span dir="ltr" className="font-mono-tabular">{item.externalUrl}</span>
                <span>·</span>
                <span>{item.productStatus}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {canEdit && (
                <button type="button" onClick={() => setEditing(item)} className="p-2 rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)] cursor-pointer">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}
              {canDelete &&
                (confirmDeleteId === item.id ? (
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => handleDelete(item.id)} className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer">
                      {t('تأكيد', 'Confirm')}
                    </button>
                    <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-2 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">
                      {t('إلغاء', 'Cancel')}
                    </button>
                  </div>
                ) : (
                  <button type="button" onClick={() => setConfirmDeleteId(item.id)} className="p-2 rounded-lg border border-[var(--border-hairline)] text-red-600 hover:bg-red-500/10 cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Case Studies CRUD
// -----------------------------------------------------------------------------
export function AdminCaseStudiesSection() {
  const { getAuthHeaders, adminProfile } = useAuth();
  const { t } = useLanguage();
  const { refresh } = useSiteData();
  const [items, setItems] = useState<CaseStudyItem[]>([]);
  const [editing, setEditing] = useState<Partial<CaseStudyItem> | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const canEdit = adminProfile?.role !== 'analyst';
  const canDelete = adminProfile?.role === 'super_admin' || adminProfile?.role === 'admin';

  const load = useCallback(async () => {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/admin/case-studies', { headers });
    if (res.ok) setItems(await res.json());
  }, [getAuthHeaders]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setError(null);
    const headers = await getAuthHeaders();
    const method = editing.id ? 'PUT' : 'POST';
    const url = editing.id ? `/api/admin/case-studies/${editing.id}` : '/api/admin/case-studies';
    const res = await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        slug: editing.slug || '',
        titleAr: editing.titleAr || '',
        titleEn: editing.titleEn || '',
        clientName: editing.clientName || '',
        hideClientIdentity: editing.hideClientIdentity ?? true,
        category: editing.category || 'systems',
        challengeAr: editing.challengeAr || '',
        challengeEn: editing.challengeEn || '',
        solutionAr: editing.solutionAr || '',
        solutionEn: editing.solutionEn || '',
        scopeAr: editing.scopeAr || '',
        scopeEn: editing.scopeEn || '',
        resultsAr: editing.resultsAr || '',
        resultsEn: editing.resultsEn || '',
        techStackJson: editing.techStackJson || [],
        consentVerified: editing.consentVerified ?? false,
        isPublished: editing.isPublished ?? false,
        sortOrder: Number(editing.sortOrder || 0),
      }),
    });
    const body = await res.json();
    if (!res.ok) {
      setError(body.error || 'تعذر حفظ دراسة الحالة.');
      return;
    }
    setEditing(null);
    await load();
    await refresh();
  };

  const handleDelete = async (id: number) => {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/admin/case-studies/${id}`, { method: 'DELETE', headers });
    if (res.ok) {
      setConfirmDeleteId(null);
      await load();
      await refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('إدارة الأعمال ودراسات الحالة', 'Case Studies Manager')}</h1>
        {canEdit && (
          <button
            type="button"
            onClick={() =>
              setEditing({
                slug: '',
                titleAr: '',
                titleEn: '',
                clientName: '',
                hideClientIdentity: true,
                category: 'systems',
                challengeAr: '',
                challengeEn: '',
                solutionAr: '',
                solutionEn: '',
                consentVerified: false,
                isPublished: false,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t('دراسة حالة جديدة', 'Add Case Study')}</span>
          </button>
        )}
      </div>

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
          {error && <div className="p-3 rounded-lg bg-red-500/10 text-xs text-red-600">{error}</div>}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required dir="ltr" placeholder="slug" value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular" />
            <input required placeholder={t('عنوان المشروع بالعربية', 'Arabic Title')} value={editing.titleAr || ''} onChange={(e) => setEditing({ ...editing, titleAr: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
            <input required dir="ltr" placeholder="English Title" value={editing.titleEn || ''} onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea required rows={3} placeholder={t('تحدي العميل بالعربية', 'Challenge (AR)')} value={editing.challengeAr || ''} onChange={(e) => setEditing({ ...editing, challengeAr: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
            <textarea required rows={3} dir="ltr" placeholder="Challenge (EN)" value={editing.challengeEn || ''} onChange={(e) => setEditing({ ...editing, challengeEn: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea required rows={3} placeholder={t('الحل المنفذ بالعربية', 'Solution (AR)')} value={editing.solutionAr || ''} onChange={(e) => setEditing({ ...editing, solutionAr: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
            <textarea required rows={3} dir="ltr" placeholder="Solution (EN)" value={editing.solutionEn || ''} onChange={(e) => setEditing({ ...editing, solutionEn: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={editing.hideClientIdentity ?? true} onChange={(e) => setEditing({ ...editing, hideClientIdentity: e.target.checked })} />
              <span>{t('إخفاء هوية العميل للخصوصية', 'Hide client identity')}</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={editing.consentVerified ?? false} onChange={(e) => setEditing({ ...editing, consentVerified: e.target.checked })} />
              <span>{t('تم التحقق من موافقة العميل على النشر', 'Client publication consent verified')}</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={editing.isPublished ?? false} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} />
              <span>{t('نشر على الموقع', 'Publish publicly')}</span>
            </label>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer">{t('حفظ', 'Save')}</button>
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">{t('إلغاء', 'Cancel')}</button>
          </div>
        </form>
      )}

      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)]">
        {items.length === 0 ? (
          <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
            {t('لا توجد دراسات حالة مضافة بعد. أضف أول مشروع مصرح بنشره من الزر أعلاه.', 'No case studies yet. Add your first client-approved case study above.')}
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="p-4 flex items-center justify-between gap-4 text-xs">
              <div>
                <div className="font-bold text-sm text-[var(--text-primary)]">{item.titleAr}</div>
                <div className="text-[var(--text-secondary)] mt-0.5">
                  {item.isPublished ? t('منشور', 'Published') : t('مسودة', 'Draft')} · {item.consentVerified ? t('موافقة موثقة', 'Consent verified') : t('بانتظار الموافقة', 'Pending consent')}
                </div>
              </div>
              <div className="flex gap-2">
                {canEdit && (
                  <button type="button" onClick={() => setEditing(item)} className="p-2 rounded-lg border border-[var(--border-hairline)] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                )}
                {canDelete &&
                  (confirmDeleteId === item.id ? (
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => handleDelete(item.id)} className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer">{t('تأكيد', 'Confirm')}</button>
                      <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-2 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">{t('إلغاء', 'Cancel')}</button>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setConfirmDeleteId(item.id)} className="p-2 rounded-lg border border-[var(--border-hairline)] text-red-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                  ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Knowledge Articles CRUD
// -----------------------------------------------------------------------------
export function AdminArticlesSection() {
  const { getAuthHeaders, adminProfile } = useAuth();
  const { t } = useLanguage();
  const { refresh } = useSiteData();
  const [items, setItems] = useState<ArticleItem[]>([]);
  const [editing, setEditing] = useState<Partial<ArticleItem> | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const canEdit = adminProfile?.role !== 'analyst';
  const canDelete = adminProfile?.role === 'super_admin' || adminProfile?.role === 'admin';

  const load = useCallback(async () => {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/admin/articles', { headers });
    if (res.ok) setItems(await res.json());
  }, [getAuthHeaders]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setError(null);
    const headers = await getAuthHeaders();
    const method = editing.id ? 'PUT' : 'POST';
    const url = editing.id ? `/api/admin/articles/${editing.id}` : '/api/admin/articles';
    const res = await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        slug: editing.slug || '',
        titleAr: editing.titleAr || '',
        titleEn: editing.titleEn || '',
        excerptAr: editing.excerptAr || '',
        excerptEn: editing.excerptEn || '',
        contentAr: editing.contentAr || '',
        contentEn: editing.contentEn || '',
        category: editing.category || 'guides',
        tagsJson: editing.tagsJson || [],
        authorName: editing.authorName || 'فريق BasmaSoft',
        status: editing.status || 'published',
      }),
    });
    const body = await res.json();
    if (!res.ok) {
      setError(body.error || 'تعذر حفظ المقال.');
      return;
    }
    setEditing(null);
    await load();
    await refresh();
  };

  const handleDelete = async (id: number) => {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/admin/articles/${id}`, { method: 'DELETE', headers });
    if (res.ok) {
      setConfirmDeleteId(null);
      await load();
      await refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('إدارة مقالات المعرفة', 'Knowledge Center Manager')}</h1>
        {canEdit && (
          <button
            type="button"
            onClick={() =>
              setEditing({
                slug: '',
                titleAr: '',
                titleEn: '',
                excerptAr: '',
                excerptEn: '',
                contentAr: '',
                contentEn: '',
                category: 'guides',
                authorName: 'فريق BasmaSoft',
                status: 'draft',
                tagsJson: [],
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t('مقال جديد', 'Add Article')}</span>
          </button>
        )}
      </div>

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
          {error && <div className="p-3 rounded-lg bg-red-500/10 text-xs text-red-600">{error}</div>}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required dir="ltr" placeholder="slug" value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular" />
            <input required placeholder={t('عنوان المقال بالعربية', 'Arabic Title')} value={editing.titleAr || ''} onChange={(e) => setEditing({ ...editing, titleAr: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
            <input required dir="ltr" placeholder="English Title" value={editing.titleEn || ''} onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea required rows={2} placeholder={t('مقتطف بالعربية', 'Excerpt (AR)')} value={editing.excerptAr || ''} onChange={(e) => setEditing({ ...editing, excerptAr: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
            <textarea required rows={2} dir="ltr" placeholder="Excerpt (EN)" value={editing.excerptEn || ''} onChange={(e) => setEditing({ ...editing, excerptEn: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea required rows={6} placeholder={t('محتوى المقال بالعربية', 'Article Body (AR)')} value={editing.contentAr || ''} onChange={(e) => setEditing({ ...editing, contentAr: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
            <textarea required rows={6} dir="ltr" placeholder="Article Body (EN)" value={editing.contentEn || ''} onChange={(e) => setEditing({ ...editing, contentEn: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
          </div>
          <div className="flex flex-wrap gap-3">
            <select value={editing.status || 'draft'} onChange={(e) => setEditing({ ...editing, status: e.target.value as ArticleItem['status'] })} className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs">
              <option value="draft">{t('مسودة', 'Draft')}</option>
              <option value="published">{t('منشور', 'Published')}</option>
              <option value="archived">{t('مؤرشف', 'Archived')}</option>
            </select>
            <select value={editing.category || 'guides'} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs">
              <option value="guides">guides</option>
              <option value="systems">systems</option>
              <option value="engineering">engineering</option>
              <option value="updates">updates</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer">{t('حفظ المقال', 'Save Article')}</button>
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">{t('إلغاء', 'Cancel')}</button>
          </div>
        </form>
      )}

      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)]">
        {items.map((item) => (
          <div key={item.id} className="p-4 flex items-center justify-between gap-4 text-xs">
            <div>
              <div className="font-bold text-sm text-[var(--text-primary)]">{item.titleAr}</div>
              <div className="text-[var(--text-secondary)] mt-0.5">
                {item.status} · {item.category} · <span className="font-mono-tabular">{item.readTimeMinutes} min</span>
              </div>
            </div>
            <div className="flex gap-2">
              {canEdit && (
                <button type="button" onClick={() => setEditing(item)} className="p-2 rounded-lg border border-[var(--border-hairline)] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
              )}
              {canDelete &&
                (confirmDeleteId === item.id ? (
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => handleDelete(item.id)} className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer">{t('تأكيد', 'Confirm')}</button>
                    <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-2 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">{t('إلغاء', 'Cancel')}</button>
                  </div>
                ) : (
                  <button type="button" onClick={() => setConfirmDeleteId(item.id)} className="p-2 rounded-lg border border-[var(--border-hairline)] text-red-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// FAQs CRUD
// -----------------------------------------------------------------------------
export function AdminFaqsSection() {
  const { getAuthHeaders, adminProfile } = useAuth();
  const { t } = useLanguage();
  const { refresh } = useSiteData();
  const [items, setItems] = useState<FaqItem[]>([]);
  const [editing, setEditing] = useState<Partial<FaqItem> | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const canEdit = adminProfile?.role !== 'analyst';
  const canDelete = adminProfile?.role === 'super_admin' || adminProfile?.role === 'admin';

  const load = useCallback(async () => {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/admin/faqs', { headers });
    if (res.ok) setItems(await res.json());
  }, [getAuthHeaders]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const headers = await getAuthHeaders();
    const method = editing.id ? 'PUT' : 'POST';
    const url = editing.id ? `/api/admin/faqs/${editing.id}` : '/api/admin/faqs';
    const res = await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        questionAr: editing.questionAr || '',
        questionEn: editing.questionEn || '',
        answerAr: editing.answerAr || '',
        answerEn: editing.answerEn || '',
        scope: editing.scope || 'general',
        scopeSlug: editing.scopeSlug || null,
        sortOrder: Number(editing.sortOrder || 0),
        isPublished: editing.isPublished ?? true,
      }),
    });
    if (res.ok) {
      setEditing(null);
      await load();
      await refresh();
    }
  };

  const handleDelete = async (id: number) => {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/admin/faqs/${id}`, { method: 'DELETE', headers });
    if (res.ok) {
      setConfirmDeleteId(null);
      await load();
      await refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('إدارة الأسئلة الشائعة', 'FAQ Manager')}</h1>
        {canEdit && (
          <button
            type="button"
            onClick={() =>
              setEditing({
                questionAr: '',
                questionEn: '',
                answerAr: '',
                answerEn: '',
                scope: 'general',
                isPublished: true,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t('سؤال جديد', 'Add FAQ')}</span>
          </button>
        )}
      </div>

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required placeholder={t('السؤال بالعربية', 'Question (AR)')} value={editing.questionAr || ''} onChange={(e) => setEditing({ ...editing, questionAr: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
            <input required dir="ltr" placeholder="Question (EN)" value={editing.questionEn || ''} onChange={(e) => setEditing({ ...editing, questionEn: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea required rows={3} placeholder={t('الإجابة بالعربية', 'Answer (AR)')} value={editing.answerAr || ''} onChange={(e) => setEditing({ ...editing, answerAr: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
            <textarea required rows={3} dir="ltr" placeholder="Answer (EN)" value={editing.answerEn || ''} onChange={(e) => setEditing({ ...editing, answerEn: e.target.value })} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
          </div>
          <div className="flex flex-wrap gap-3">
            <select value={editing.scope || 'general'} onChange={(e) => setEditing({ ...editing, scope: e.target.value as FaqItem['scope'] })} className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs">
              <option value="general">general</option>
              <option value="product">product</option>
              <option value="service">service</option>
            </select>
            <input dir="ltr" placeholder="scopeSlug (optional, e.g. cardbox)" value={editing.scopeSlug || ''} onChange={(e) => setEditing({ ...editing, scopeSlug: e.target.value })} className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular" />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold cursor-pointer">{t('حفظ', 'Save')}</button>
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">{t('إلغاء', 'Cancel')}</button>
          </div>
        </form>
      )}

      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)]">
        {items.map((item) => (
          <div key={item.id} className="p-4 flex items-center justify-between gap-4 text-xs">
            <div>
              <div className="font-bold text-sm text-[var(--text-primary)]">{item.questionAr}</div>
              <div className="text-[var(--text-secondary)] mt-0.5">
                {item.scope}{item.scopeSlug ? ` / ${item.scopeSlug}` : ''}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              {canEdit && (
                <button type="button" onClick={() => setEditing(item)} className="p-2 rounded-lg border border-[var(--border-hairline)] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
              )}
              {canDelete &&
                (confirmDeleteId === item.id ? (
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => handleDelete(item.id)} className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer">{t('تأكيد', 'Confirm')}</button>
                    <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-2 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs cursor-pointer">{t('إلغاء', 'Cancel')}</button>
                  </div>
                ) : (
                  <button type="button" onClick={() => setConfirmDeleteId(item.id)} className="p-2 rounded-lg border border-[var(--border-hairline)] text-red-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
