import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminUserProfile, AuditLogItem, SiteConfig } from '../../types/content';

// -----------------------------------------------------------------------------
// Site Settings & SEO Configuration
// -----------------------------------------------------------------------------
export function AdminSettingsSection() {
  const { getAuthHeaders, adminProfile } = useAuth();
  const { t } = useLanguage();
  const { refresh } = useSiteData();
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [phonesText, setPhonesText] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canSave = adminProfile?.role === 'super_admin' || adminProfile?.role === 'admin';

  useEffect(() => {
    (async () => {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/settings', { headers });
      if (res.ok) {
        const data: SiteConfig = await res.json();
        setConfig(data);
        setPhonesText((data.phones || []).join(', '));
      }
    })();
  }, [getAuthHeaders]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;
    setSaving(true);
    setError(null);
    setSavedNotice(null);
    try {
      const headers = await getAuthHeaders();
      const phones = phonesText
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);

      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers,
        body: JSON.stringify({ ...config, phones }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'تعذر حفظ الإعدادات.');
      setConfig(body);
      setSavedNotice(t('تم حفظ إعدادات الموقع بنجاح.', 'Site settings saved successfully.'));
      await refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!config) {
    return <div className="text-xs text-[var(--text-secondary)]">{t('جارٍ التحميل...', 'Loading settings...')}</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          {t('إعدادات الموقع والتواصل وSEO', 'Site, Contact & SEO Settings')}
        </h1>
        <p className="text-xs text-[var(--text-secondary)] mt-1">
          {t(
            'الحقول الفارغة (مثل البريد الرسمي أو روابط التواصل الاجتماعي أو واتساب) تبقى مخفية في الموقع العام حتى اعتمادها هنا.',
            'Empty fields (official email, social links, WhatsApp) remain hidden on the public website until populated here.'
          )}
        </p>
      </div>

      {savedNotice && <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-700 dark:text-emerald-300">{savedNotice}</div>}
      {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-600">{error}</div>}

      <div className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
        <h2 className="text-sm font-bold text-[var(--text-primary)]">{t('الهوية والتواصل', 'Brand & Contact')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">{t('اسم العلامة', 'Brand Name')}</label>
            <input value={config.brandName} onChange={(e) => setConfig({ ...config, brandName: e.target.value })} className="w-full h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t('النطاق الرسمي', 'Canonical Domain')}</label>
            <input dir="ltr" value={config.domain} onChange={(e) => setConfig({ ...config, domain: e.target.value })} className="w-full h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t('أرقام خدمة العملاء (مفصولة بفاصلة)', 'Phones (comma-separated)')}</label>
            <input dir="ltr" value={phonesText} onChange={(e) => setPhonesText(e.target.value)} className="w-full h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t('البريد الرسمي (يُستكمل من الشركة)', 'Official Email')}</label>
            <input dir="ltr" type="email" value={config.officialEmail} onChange={(e) => setConfig({ ...config, officialEmail: e.target.value })} placeholder="info@basmasoft.com" className="w-full h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <label className="inline-flex items-center gap-2 text-xs font-medium">
            <input type="checkbox" checked={config.whatsappEnabled} onChange={(e) => setConfig({ ...config, whatsappEnabled: e.target.checked })} />
            <span>{t('تفعيل زر واتساب في صفحة التواصل (بعد التأكد من الرقم)', 'Enable WhatsApp button on Contact page')}</span>
          </label>
          <input dir="ltr" value={config.whatsappNumber} onChange={(e) => setConfig({ ...config, whatsappNumber: e.target.value })} placeholder="967771116809" className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-mono-tabular" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input placeholder={t('أوقات العمل (بالعربية — اختياري)', 'Working Hours (AR)')} value={config.workingHoursAr} onChange={(e) => setConfig({ ...config, workingHoursAr: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          <input placeholder={t('العنوان الجغرافي (بالعربية — اختياري)', 'Physical Address (AR)')} value={config.addressAr} onChange={(e) => setConfig({ ...config, addressAr: e.target.value })} className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
        <h2 className="text-sm font-bold text-[var(--text-primary)]">{t('إعدادات SEO واللغة', 'SEO & Localization')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input value={config.seoDefaultTitleAr} onChange={(e) => setConfig({ ...config, seoDefaultTitleAr: e.target.value })} placeholder="SEO Title (AR)" className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
          <input dir="ltr" value={config.seoDefaultTitleEn} onChange={(e) => setConfig({ ...config, seoDefaultTitleEn: e.target.value })} placeholder="SEO Title (EN)" className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <textarea rows={2} value={config.seoDefaultDescAr} onChange={(e) => setConfig({ ...config, seoDefaultDescAr: e.target.value })} placeholder="SEO Description (AR)" className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
          <textarea rows={2} dir="ltr" value={config.seoDefaultDescEn} onChange={(e) => setConfig({ ...config, seoDefaultDescEn: e.target.value })} placeholder="SEO Description (EN)" className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs" />
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-medium">
          <input type="checkbox" checked={config.enableEnglish} onChange={(e) => setConfig({ ...config, enableEnglish: e.target.checked })} />
          <span>{t('إظهار مبدّل اللغة الإنجليزية (LTR) في الموقع العام', 'Show English (LTR) language switcher publicly')}</span>
        </label>
      </div>

      {canSave && (
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] disabled:opacity-60 cursor-pointer"
        >
          {saving ? t('جارٍ الحفظ...', 'Saving...') : t('حفظ الإعدادات', 'Save Settings')}
        </button>
      )}
    </form>
  );
}

// -----------------------------------------------------------------------------
// Users & RBAC (Super Admin Only)
// -----------------------------------------------------------------------------
export function AdminUsersSection() {
  const { getAuthHeaders } = useAuth();
  const { t } = useLanguage();
  const [users, setUsers] = useState<AdminUserProfile[]>([]);

  const load = useCallback(async () => {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/admin/users', { headers });
    if (res.ok) setUsers(await res.json());
  }, [getAuthHeaders]);

  useEffect(() => {
    load();
  }, [load]);

  const updateUser = async (id: number, patch: { role?: string; isActive?: boolean }) => {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/admin/users/${id}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(patch),
    });
    if (res.ok) await load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">
        {t('المستخدمون وصلاحيات RBAC', 'Users & Role Permissions')}
      </h1>
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)]">
        {users.map((u) => (
          <div key={u.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <div>
              <div className="font-bold text-sm text-[var(--text-primary)]">{u.displayName || u.email}</div>
              <div dir="ltr" className="text-[var(--text-secondary)] font-mono-tabular">{u.email}</div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={u.role}
                onChange={(e) => updateUser(u.id, { role: e.target.value })}
                className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold"
              >
                <option value="super_admin">super_admin</option>
                <option value="admin">admin</option>
                <option value="editor">editor</option>
                <option value="sales">sales</option>
                <option value="analyst">analyst</option>
              </select>
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={u.isActive}
                  onChange={(e) => updateUser(u.id, { isActive: e.target.checked })}
                />
                <span>{t('نشط', 'Active')}</span>
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Audit Log Viewer
// -----------------------------------------------------------------------------
export function AdminAuditLogsSection() {
  const { getAuthHeaders } = useAuth();
  const { t } = useLanguage();
  const [logs, setLogs] = useState<AuditLogItem[]>([]);

  useEffect(() => {
    (async () => {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/audit-logs', { headers });
      if (res.ok) setLogs(await res.json());
    })();
  }, [getAuthHeaders]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">
        {t('سجل التدقيق (Audit Log)', 'Audit Log')}
      </h1>
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
        {logs.length === 0 ? (
          <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
            {t('لا توجد عمليات مسجلة في سجل التدقيق بعد.', 'No audit events recorded yet.')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)]">
                <tr>
                  <th className="py-3 px-4 text-start font-semibold">{t('الوقت', 'Timestamp')}</th>
                  <th className="py-3 px-4 text-start font-semibold">{t('المستخدم', 'Actor')}</th>
                  <th className="py-3 px-4 text-start font-semibold">{t('العملية', 'Action')}</th>
                  <th className="py-3 px-4 text-start font-semibold">{t('التفاصيل', 'Summary')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-3 px-4 font-mono-tabular text-[var(--text-secondary)] whitespace-nowrap" dir="ltr">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 font-mono-tabular" dir="ltr">{log.actorEmail}</td>
                    <td className="py-3 px-4 font-mono-tabular text-[var(--brand)]">{log.action}</td>
                    <td className="py-3 px-4 text-[var(--text-primary)]">{log.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
