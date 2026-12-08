import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const { data } = useSiteData();
  const { config, products } = data;
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('product') || '';

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requestType, setRequestType] = useState(preselectedProduct ? 'product_inquiry' : 'contact');
  const [productSlug, setProductSlug] = useState(preselectedProduct);
  const [subject, setSubject] = useState(
    preselectedProduct ? `${t('استفسار حول منتج', 'Inquiry about')} ${preselectedProduct}` : ''
  );
  const [details, setDetails] = useState('');
  const [preferredContact, setPreferredContact] = useState<'phone' | 'whatsapp' | 'email'>('phone');
  const [privacyAccepted, setPrivacyAccepted] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/public/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: requestType,
          fullName,
          companyName: companyName || undefined,
          phone,
          email: email || undefined,
          preferredContact,
          productSlug: productSlug || undefined,
          subject,
          details,
          sourcePage: '/contact',
          privacyAccepted,
          websiteHoneypot: honeypot,
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          t(
            'هذه نسخة معاينة ثابتة بدون خادم خلفي مفعل. يرجى الاتصال مباشرة على 00977480898998 أو 00967771116809.',
            'This static preview does not have a live backend server attached. Please call 00977480898998 or 00967771116809 directly.'
          )
        );
      }

      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.error || t('تعذر إرسال الرسالة. تحقق من المدخلات.', 'Failed to send inquiry.'));
      }
      setReferenceCode(body.referenceCode);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const cleanWhatsapp = config.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <>
      <SeoHead
        title={t('تواصل معنا — BasmaSoft', 'Contact Us — BasmaSoft')}
        description={t(
          'تواصل مع فريق خدمة العملاء في BasmaSoft للاستفسار عن الخدمات والمنتجات أو طلب عرض لمشروعك البرمجي.',
          'Contact the BasmaSoft customer service team for software services, product inquiries, or project proposals.'
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-semibold text-[var(--brand)]">
            {t('تواصل معنا — BasmaSoft', 'Contact BasmaSoft')}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {t('نحن هنا للاستماع لاحتياجك ومساعدتك في اختيار الحل المناسب', 'Let Us Discuss Your Requirements')}
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            {t(
              'تواصل معنا مباشرة عبر أرقام خدمة العملاء أو أرسل استفسارك عبر النموذج التالي للحصول على رقم مرجعي ومتابعة سريعة.',
              'Reach out directly via our customer service numbers or send a structured inquiry below.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Verified Direct Channels */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                {t('قنوات التواصل المعتمدة', 'Verified Contact Channels')}
              </h2>

              <div className="space-y-3">
                <div className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t('أرقام خدمة العملاء (اتصال مباشر)', 'Customer Service Phones')}
                </div>
                {config.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num.replace(/\s+/g, '')}`}
                    dir="ltr"
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--brand)] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[var(--brand)] shrink-0" aria-hidden="true" />
                    <span className="font-mono-tabular text-sm font-semibold text-[var(--text-primary)]">
                      {num}
                    </span>
                  </a>
                ))}
              </div>

              {config.whatsappEnabled && cleanWhatsapp && (
                <a
                  href={`https://wa.me/${cleanWhatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t('تواصل عبر واتساب', 'Message on WhatsApp')}</span>
                </a>
              )}

              {config.officialEmail && (
                <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1">
                  <div className="text-xs text-[var(--text-secondary)]">{t('البريد الرسمي', 'Official Email')}</div>
                  <a
                    href={`mailto:${config.officialEmail}`}
                    dir="ltr"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--brand)]"
                  >
                    <Mail className="w-4 h-4 text-[var(--brand)]" aria-hidden="true" />
                    <span>{config.officialEmail}</span>
                  </a>
                </div>
              )}

              {(config.workingHoursAr || config.workingHoursEn) && (
                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <Clock className="w-4 h-4 text-[var(--brand)] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'ar' ? config.workingHoursAr : config.workingHoursEn || config.workingHoursAr}</span>
                </div>
              )}

              {(config.addressAr || config.addressEn) && (
                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <MapPin className="w-4 h-4 text-[var(--brand)] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'ar' ? config.addressAr : config.addressEn || config.addressAr}</span>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
            {referenceCode ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] inline-flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                  {t('تم إرسال رسالتك بنجاح', 'Your Message Has Been Sent')}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                  {t(
                    'شكراً لتواصلك مع BasmaSoft. تم حفظ استفسارك وسيتواصل معك فريقنا قريباً.',
                    'Thank you for reaching out to BasmaSoft. Your inquiry has been logged and our team will respond shortly.'
                  )}
                </p>
                <div className="inline-flex flex-col items-center px-6 py-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
                  <span className="text-xs text-[var(--text-secondary)]">{t('الرقم المرجعي', 'Reference Code')}</span>
                  <span dir="ltr" className="font-mono-tabular text-lg font-bold text-[var(--brand)]">
                    {referenceCode}
                  </span>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceCode(null);
                      setDetails('');
                      setSubject('');
                    }}
                    className="px-4 py-2 rounded-lg border border-[var(--border-hairline)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                  >
                    {t('إرسال استفسار آخر', 'Send Another Message')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                      {t('الاسم *', 'Full Name *')}
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      minLength={2}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-company" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                      {t('الشركة (اختياري)', 'Company (optional)')}
                    </label>
                    <input
                      id="c-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                      {t('رقم الهاتف *', 'Phone Number *')}
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+967 ..."
                      className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm font-mono-tabular text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                      {t('البريد الإلكتروني (اختياري)', 'Email (optional)')}
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-type" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                      {t('نوع الطلب', 'Inquiry Type')}
                    </label>
                    <select
                      id="c-type"
                      value={requestType}
                      onChange={(e) => setRequestType(e.target.value)}
                      className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                    >
                      <option value="contact">{t('استفسار عام', 'General Inquiry')}</option>
                      <option value="project_request">{t('طلب مشروع أو عرض سعر', 'Project / Proposal Request')}</option>
                      <option value="product_inquiry">{t('استفسار عن منتج (CardBox / Mister Smart)', 'Product Inquiry')}</option>
                    </select>
                  </div>

                  {requestType === 'product_inquiry' ? (
                    <div>
                      <label htmlFor="c-product" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                        {t('المنتج', 'Product')}
                      </label>
                      <select
                        id="c-product"
                        value={productSlug}
                        onChange={(e) => setProductSlug(e.target.value)}
                        className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                      >
                        <option value="">{t('اختر المنتج', 'Select product')}</option>
                        {products.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {lang === 'ar' ? p.nameAr : p.nameEn}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label htmlFor="c-pref" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                        {t('وسيلة التواصل المفضلة', 'Preferred Contact Channel')}
                      </label>
                      <select
                        id="c-pref"
                        value={preferredContact}
                        onChange={(e) => setPreferredContact(e.target.value as 'phone' | 'whatsapp' | 'email')}
                        className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                      >
                        <option value="phone">{t('اتصال هاتفي', 'Phone Call')}</option>
                        <option value="whatsapp">{t('واتساب', 'WhatsApp')}</option>
                        <option value="email">{t('بريد إلكتروني', 'Email')}</option>
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t('عنوان الرسالة', 'Subject')}
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label htmlFor="c-details" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t('تفاصيل الاستفسار *', 'Message Details *')}
                  </label>
                  <textarea
                    id="c-details"
                    rows={5}
                    required
                    minLength={5}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-0.5 rounded accent-[var(--brand)]"
                  />
                  <span>
                    {t('أوافق على ', 'I agree to the ')}
                    <Link to="/privacy" className="text-[var(--brand)] underline">
                      {t('سياسة الخصوصية', 'Privacy Policy')}
                    </Link>
                    {t(' واستخدام بياناتي للرد على هذا الاستفسار.', ' for handling this inquiry.')}
                  </span>
                </label>

                {error && (
                  <div role="alert" className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-400">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? t('جارٍ الإرسال...', 'Sending...') : t('إرسال الرسالة', 'Send Inquiry')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
