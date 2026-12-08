import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { AuditLogItem, LeadItem } from '../../types/content';
import { AdminTab } from './AdminDashboardPage';

interface OverviewResponse {
  counts: {
    totalLeads: number;
    newLeads: number;
    projectRequests: number;
    publishedServices: number;
    publishedProducts: number;
    publishedArticles: number;
    publishedCaseStudies: number;
  };
  recentLeads: LeadItem[];
  recentAudit: AuditLogItem[];
}

export function AdminOverviewSection({ onNavigate }: { onNavigate: (tab: AdminTab) => void }) {
  const { getAuthHeaders } = useAuth();
  const { t } = useLanguage();
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const headers = await getAuthHeaders();
        const res = await fetch('/api/admin/overview', { headers });
        const body = await res.json();
        if (!res.ok) throw new Error(body.error || 'تعذر تحميل ملخص اللوحة.');
        if (active) setData(body);
      } catch (err: any) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [getAuthHeaders]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-5 rounded-xl border border-red-500/30 bg-red-500/10 text-sm text-red-600 dark:text-red-400">
        {error || t('تعذر تحميل البيانات.', 'Failed to load overview.')}
      </div>
    );
  }

  const metrics = [
    { label: t('طلبات جديدة', 'New Leads'), value: data.counts.newLeads, tab: 'leads' as AdminTab },
    { label: t('إجمالي الطلبات', 'Total Leads'), value: data.counts.totalLeads, tab: 'leads' as AdminTab },
    { label: t('الخدمات المنشورة', 'Published Services'), value: data.counts.publishedServices, tab: 'services' as AdminTab },
    { label: t('المنتجات المنشورة', 'Published Products'), value: data.counts.publishedProducts, tab: 'products' as AdminTab },
    { label: t('طلبات المشاريع', 'Project Requests'), value: data.counts.projectRequests, tab: 'leads' as AdminTab },
    { label: t('مقالات المعرفة', 'Published Articles'), value: data.counts.publishedArticles, tab: 'articles' as AdminTab },
    { label: t('دراسات الحالة المنشورة', 'Published Cases'), value: data.counts.publishedCaseStudies, tab: 'case-studies' as AdminTab },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            {t('ملخص المنصة', 'Platform Overview')}
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            {t('مؤشرات حقيقية مباشرة من قاعدة بيانات BasmaSoft.', 'Live metrics directly from the BasmaSoft PostgreSQL database.')}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="px-3.5 py-2 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            {t('إدارة المنتجات', 'Manage Products')}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            {t('إضافة مقال', 'New Article')}
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <button
            key={m.label}
            type="button"
            onClick={() => onNavigate(m.tab)}
            className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-start hover:border-[var(--brand)]/60 transition-colors cursor-pointer"
          >
            <div className="text-xs text-[var(--text-secondary)]">{m.label}</div>
            <div className="font-mono-tabular text-2xl font-bold text-[var(--text-primary)] mt-2">
              {m.value}
            </div>
          </button>
        ))}
      </div>

      {/* Recent Leads & Audit Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              {t('أحدث الطلبات والاستفسارات', 'Recent Leads & Inquiries')}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('leads')}
              className="text-xs font-semibold text-[var(--brand)] hover:underline cursor-pointer"
            >
              {t('عرض الكل', 'View all')}
            </button>
          </div>
          {data.recentLeads.length === 0 ? (
            <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
              {t(
                'لا توجد طلبات مسجلة بعد. ستظهر هنا فور إرسال أول استفسار أو طلب مشروع من الموقع.',
                'No leads yet. Submissions from Contact or Solution Lab will appear here immediately.'
              )}
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)]">
              {data.recentLeads.map((lead) => (
                <div key={lead.id} className="px-5 py-3.5 flex items-center justify-between gap-4 text-xs">
                  <div className="min-w-0">
                    <div className="font-semibold text-[var(--text-primary)] truncate">
                      {lead.fullName}
                      {lead.companyName ? ` · ${lead.companyName}` : ''}
                    </div>
                    <div className="text-[var(--text-secondary)] truncate mt-0.5">
                      <span dir="ltr" className="font-mono-tabular">{lead.referenceCode}</span> · {lead.subject || lead.type}
                    </div>
                  </div>
                  <span className="font-mono-tabular text-[var(--brand)] shrink-0">{lead.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              {t('آخر العمليات (سجل التدقيق)', 'Recent Audit Activity')}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('audit')}
              className="text-xs font-semibold text-[var(--brand)] hover:underline cursor-pointer"
            >
              {t('السجل الكامل', 'Full log')}
            </button>
          </div>
          {data.recentAudit.length === 0 ? (
            <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
              {t('لم تُسجل عمليات إدارية بعد.', 'No administrative changes recorded yet.')}
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)]">
              {data.recentAudit.slice(0, 6).map((log) => (
                <div key={log.id} className="px-5 py-3 text-xs space-y-0.5">
                  <div className="font-medium text-[var(--text-primary)]">{log.summary}</div>
                  <div className="text-[var(--text-secondary)] flex items-center gap-2">
                    <span dir="ltr">{log.actorEmail}</span>
                    <span>·</span>
                    <span className="font-mono-tabular">
                      {new Date(log.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
