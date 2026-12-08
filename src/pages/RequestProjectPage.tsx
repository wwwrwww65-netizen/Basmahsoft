import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SeoHead } from '../components/SeoHead';
import { SolutionLab } from '../components/marketing/SolutionLab';

const SERVICE_TO_NEED: Record<string, string> = {
  'accounting-erp': 'erp',
  pos: 'pos',
  'android-apps': 'android',
  ecommerce: 'ecommerce',
  'web-design-development': 'website',
  'hosting-domains': 'hosting',
  'software-development': 'custom',
  'custom-solutions': 'custom',
};

export function RequestProjectPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service') || '';
  const initialNeedId = SERVICE_TO_NEED[serviceParam] || undefined;

  return (
    <>
      <SeoHead
        title={t('اطلب مشروعك — BasmaSoft', 'Request a Project — BasmaSoft')}
        description={t(
          'ابنِ ملخص مشروعك البرمجي مع BasmaSoft خطوة بخطوة واحصل على رقم مرجعي فوري لمتابعة الطلب مع فريقنا.',
          'Configure your software project brief step-by-step with BasmaSoft and receive an instant reference code.'
        )}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-semibold text-[var(--brand)]">
            {t('نظام طلب مشروع — Project Request Builder', 'Project Request Builder')}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {t('حوّل احتياجك إلى خطة وطلب مشروع منظم', 'Turn Your Requirement Into a Structured Project Brief')}
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {t(
              'أجب عن بضعة أسئلة مختصرة لتوضيح نطاق مشروعك، وسيتواصل معك فريقنا لمراجعة التفاصيل الفنية ومراحل التنفيذ.',
              'Answer a few targeted questions to define your scope. Our team will review your brief and follow up to discuss technical next steps.'
            )}
          </p>
        </div>

        <SolutionLab
          initialNeedId={initialNeedId}
          sourcePage="/request-project"
          compactHeading
        />
      </div>
    </>
  );
}
