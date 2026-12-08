import React, { useCallback, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { LeadItem, LeadNoteItem } from '../../types/content';

const LEAD_STATUSES = [
  { id: 'new', ar: 'جديد', en: 'New' },
  { id: 'reviewing', ar: 'قيد المراجعة', en: 'Reviewing' },
  { id: 'contacted', ar: 'تم التواصل', en: 'Contacted' },
  { id: 'needs_info', ar: 'يحتاج معلومات إضافية', en: 'Needs Info' },
  { id: 'quoted', ar: 'عرض سعر مرسل', en: 'Quoted' },
  { id: 'negotiating', ar: 'قيد التفاوض', en: 'Negotiating' },
  { id: 'won', ar: 'مقبول / مشروع محتمل', en: 'Won' },
  { id: 'closed', ar: 'مغلق', en: 'Closed' },
];

export function AdminLeadsSection() {
  const { getAuthHeaders, adminProfile } = useAuth();
  const { lang, t } = useLanguage();
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');

  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [notes, setNotes] = useState<LeadNoteItem[]>([]);
  const [noteInput, setNoteInput] = useState('');
  const [saving, setSaving] = useState(false);

  const canEdit = adminProfile?.role !== 'analyst';

  const loadLeads = useCallback(async () => {
    setLoading(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/leads', { headers });
      if (res.ok) {
        const items: LeadItem[] = await res.json();
        setLeads(items);
      }
    } finally {
      setLoading(false);
    }
  }, [getAuthHeaders]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const openDetail = async (lead: LeadItem) => {
    setSelectedLead(lead);
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/admin/leads/${lead.id}`, { headers });
    if (res.ok) {
      const body = await res.json();
      setSelectedLead(body.lead);
      setNotes(body.notes || []);
    }
  };

  const updateStatus = async (leadId: number, status: string) => {
    setSaving(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const updated: LeadItem = await res.json();
        setLeads((prev) => prev.map((l) => (l.id === leadId ? updated : l)));
        setSelectedLead(updated);
      }
    } finally {
      setSaving(false);
    }
  };

  const addNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !noteInput.trim()) return;
    setSaving(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/admin/leads/${selectedLead.id}/notes`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ note: noteInput.trim() }),
      });
      if (res.ok) {
        const created: LeadNoteItem = await res.json();
        setNotes((prev) => [created, ...prev]);
        setNoteInput('');
      }
    } finally {
      setSaving(false);
    }
  };

  const filtered = leads.filter((l) => {
    if (statusFilter !== 'all' && l.status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${l.fullName} ${l.phone} ${l.referenceCode} ${l.companyName || ''} ${l.subject}`
      .toLowerCase()
      .includes(q);
  });

  const statusText = (id: string) => {
    const found = LEAD_STATUSES.find((s) => s.id === id);
    return found ? (lang === 'ar' ? found.ar : found.en) : id;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          {t('إدارة الطلبات والعملاء المحتملين', 'Leads & Project Requests CRM')}
        </h1>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('بحث بالاسم، الهاتف، المرجع...', 'Search name, phone, ref...')}
              className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] ps-9 pe-3 text-xs text-[var(--text-primary)]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
          >
            <option value="all">{t('كل الحالات', 'All Statuses')}</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {lang === 'ar' ? s.ar : s.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
              {t('جارٍ تحميل الطلبات...', 'Loading leads...')}
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
              {t('لا توجد طلبات مطابقة حالياً.', 'No leads match the current filter.')}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)]">
                  <tr>
                    <th className="py-3 px-4 text-start font-semibold">{t('المرجع', 'Ref')}</th>
                    <th className="py-3 px-4 text-start font-semibold">{t('العميل', 'Client')}</th>
                    <th className="py-3 px-4 text-start font-semibold">{t('النوع', 'Type')}</th>
                    <th className="py-3 px-4 text-start font-semibold">{t('الحالة', 'Status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {filtered.map((lead) => (
                    <tr
                      key={lead.id}
                      onClick={() => openDetail(lead)}
                      className={`cursor-pointer transition-colors ${
                        selectedLead?.id === lead.id
                          ? 'bg-[var(--brand-soft)]/50'
                          : 'hover:bg-[var(--bg-elevated)]/40'
                      }`}
                    >
                      <td className="py-3 px-4 font-mono-tabular font-semibold text-[var(--brand)] whitespace-nowrap" dir="ltr">
                        {lead.referenceCode}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[var(--text-primary)]">{lead.fullName}</div>
                        <div dir="ltr" className="font-mono-tabular text-[var(--text-secondary)] w-fit">
                          {lead.phone}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[var(--text-secondary)]">{lead.type}</td>
                      <td className="py-3 px-4 font-medium text-[var(--text-primary)] whitespace-nowrap">
                        {statusText(lead.status)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Lead Detail Drawer/Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-5">
          {!selectedLead ? (
            <div className="py-12 text-center text-xs text-[var(--text-secondary)]">
              {t('اختر طلباً من الجدول لعرض تفاصيله وملاحظاته الداخلية.', 'Select a lead from the table to inspect details and internal notes.')}
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
                <div>
                  <div dir="ltr" className="font-mono-tabular text-xs font-bold text-[var(--brand)]">
                    {selectedLead.referenceCode}
                  </div>
                  <h2 className="text-base font-bold text-[var(--text-primary)]">{selectedLead.fullName}</h2>
                </div>
                {canEdit && (
                  <select
                    disabled={saving}
                    value={selectedLead.status}
                    onChange={(e) => updateStatus(selectedLead.id, e.target.value)}
                    className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {LEAD_STATUSES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {lang === 'ar' ? s.ar : s.en}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[var(--text-secondary)]">{t('الهاتف', 'Phone')}</dt>
                  <dd dir="ltr" className="font-mono-tabular font-semibold text-[var(--text-primary)] w-fit">
                    {selectedLead.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--text-secondary)]">{t('الشركة', 'Company')}</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{selectedLead.companyName || '—'}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-secondary)]">{t('البريد', 'Email')}</dt>
                  <dd dir="ltr" className="text-[var(--text-primary)] truncate">{selectedLead.email || '—'}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-secondary)]">{t('المصدر', 'Source')}</dt>
                  <dd dir="ltr" className="font-mono-tabular text-[var(--text-secondary)]">
                    {selectedLead.sourcePage || '/'}
                  </dd>
                </div>
              </dl>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t('تفاصيل الطلب', 'Request Details')}
                </div>
                <div className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs text-[var(--text-primary)] whitespace-pre-line leading-relaxed">
                  {selectedLead.details}
                </div>
              </div>

              {/* Internal Notes */}
              <div className="space-y-3 pt-3 border-t border-[var(--border-hairline)]">
                <div className="text-xs font-semibold text-[var(--text-primary)]">
                  {t('ملاحظات داخلية للفريق (لا تظهر للعميل)', 'Internal Team Notes')}
                </div>
                {canEdit && (
                  <form onSubmit={addNote} className="flex gap-2">
                    <input
                      type="text"
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                      placeholder={t('أضف ملاحظة متابعة...', 'Add internal note...')}
                      className="flex-1 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                    />
                    <button
                      type="submit"
                      disabled={saving || !noteInput.trim()}
                      className="px-3.5 h-9 rounded-lg bg-[var(--brand)] text-white text-xs font-semibold disabled:opacity-60 cursor-pointer"
                    >
                      {t('حفظ', 'Save')}
                    </button>
                  </form>
                )}

                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {notes.length === 0 ? (
                    <p className="text-xs text-[var(--text-secondary)]">
                      {t('لا توجد ملاحظات بعد.', 'No internal notes yet.')}
                    </p>
                  ) : (
                    notes.map((n) => (
                      <div key={n.id} className="p-3 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs space-y-1">
                        <p className="text-[var(--text-primary)]">{n.note}</p>
                        <div className="text-[11px] text-[var(--text-secondary)] flex items-center justify-between">
                          <span dir="ltr">{n.authorEmail}</span>
                          <span className="font-mono-tabular">{new Date(n.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
