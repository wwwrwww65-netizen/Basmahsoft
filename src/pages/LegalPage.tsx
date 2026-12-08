import { useLanguage } from '../context/LanguageContext';
import { SeoHead } from '../components/SeoHead';

export function PrivacyPage() {
  const { t } = useLanguage();
  return (
    <>
      <SeoHead
        title={t('سياسة الخصوصية — BasmaSoft', 'Privacy Policy — BasmaSoft')}
        description={t(
          'سياسة الخصوصية وحماية البيانات لموقع BasmaSoft ونماذج التواصل وطلب المشاريع.',
          'Privacy and data handling policy for the BasmaSoft website and project request forms.'
        )}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">
          {t('سياسة الخصوصية', 'Privacy Policy')}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {t(
            'تلتزم BasmaSoft بحماية خصوصية زوار موقعها الرسمي basmasoft.com والبيانات المقدمة عبر نماذج التواصل وطلب المشاريع. يُنشر النص القانوني النهائي بعد الاعتماد الرسمي من إدارة الشركة.',
            'BasmaSoft is committed to protecting visitor privacy on basmasoft.com and data submitted through contact and project inquiry forms.'
          )}
        </p>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {t('1. البيانات التي نجمعها', '1. Information We Collect')}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t(
              'نجمع فقط البيانات التي تدخلها طوعاً في نماذج التواصل أو مختبر الحلول (الاسم، رقم الهاتف، البريد الإلكتروني الاختياري، اسم الجهة، وتفاصيل الطلب). لا نطلب ولا نخزّن بيانات بطاقات دفع عبر هذا الموقع.',
              'We collect only the details you voluntarily submit via our contact or Solution Lab forms (name, phone, optional email, company, and project scope). We never collect payment card details on this website.'
            )}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {t('2. الغرض من استخدام البيانات', '2. Purpose of Processing')}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t(
              'تُستخدم بياناتك حصرياً للرد على استفساراتك، دراسة نطاق مشروعك، وتقديم العروض أو التوضيحات الفنية المرتبطة بخدمات ومنتجات BasmaSoft.',
              'Your information is used strictly to respond to inquiries, review project scope, and provide technical proposals related to BasmaSoft services and products.'
            )}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {t('3. التفضيلات المحلية وملفات الارتباط', '3. Preferences & Local Storage')}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t(
              'يحفظ الموقع محلياً في متصفحك تفضيل المظهر (فاتح/داكن/النظام) واللغة المختارة فقط لتحسين تجربة التصفح دون تتبع تسويقي غير مصرح به.',
              'The site stores your theme preference (System/Light/Dark) and language locally in your browser solely to preserve display preferences.'
            )}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {t('4. طلب التصحيح أو الحذف', '4. Correction & Deletion Requests')}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t(
              'يمكنك طلب تحديث أو حذف بيانات استفسارك في أي وقت عبر التواصل مع فريق خدمة العملاء في BasmaSoft وتزويدهم بالرقم المرجعي لطلبك.',
              'You may request correction or deletion of your inquiry data at any time by contacting BasmaSoft customer service with your request reference code.'
            )}
          </p>
        </section>
      </div>
    </>
  );
}

export function TermsPage() {
  const { t } = useLanguage();
  return (
    <>
      <SeoHead
        title={t('الشروط والأحكام — BasmaSoft', 'Terms & Conditions — BasmaSoft')}
        description={t('الشروط والأحكام العامة لاستخدام موقع BasmaSoft.', 'General terms of use for the BasmaSoft corporate platform.')}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">
          {t('الشروط والأحكام', 'Terms & Conditions')}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {t(
            'باستخدامك لموقع basmasoft.com، فإنك توافق على استخدام الموقع والنماذج التفاعلية للأغراض المشروعة فقط. المعاينات التوضيحية في قسم المنتجات هي نماذج تعليمية ببيانات تجريبية ولا تمثل التزاماً تعاقدياً منفرداً؛ حيث تُعتمد تفاصيل الخدمات والباقات والمواعيد في اتفاق مكتوب لكل مشروع.',
            'By accessing basmasoft.com, you agree to use its tools and forms lawfully. Product Playgrounds are illustrative sample demos only; formal deliverables, schedules, and commercial terms are confirmed in written project agreements.'
          )}
        </p>
      </div>
    </>
  );
}
