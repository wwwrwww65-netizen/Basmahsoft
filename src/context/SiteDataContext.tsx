import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BootstrapPayload, SiteConfig } from '../types/content';

const FALLBACK_CONFIG: SiteConfig = {
  brandName: 'BasmaSoft',
  arabicBrandName: 'BasmaSoft',
  domain: 'https://basmasoft.com',
  phones: ['00977480898998', '00967771116809'],
  whatsappEnabled: false,
  whatsappNumber: '',
  officialEmail: '',
  workingHoursAr: '',
  workingHoursEn: '',
  addressAr: '',
  addressEn: '',
  socialLinks: {
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: '',
    x: '',
  },
  seoDefaultTitleAr: 'BasmaSoft — شركة برمجيات وحلول رقمية متكاملة',
  seoDefaultTitleEn: 'BasmaSoft — Software Engineering & Digital Solutions',
  seoDefaultDescAr:
    'BasmaSoft شركة برمجيات وحلول تقنية متخصصة في تطوير الأنظمة المحاسبية وERP ونقاط البيع وتطبيقات Android والمتاجر والمواقع الإلكترونية.',
  seoDefaultDescEn:
    'BasmaSoft engineers custom business systems, accounting & ERP platforms, POS software, Android apps, e-commerce stores, and web portals.',
  enableEnglish: true,
};

interface SiteDataContextValue {
  data: BootstrapPayload;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<BootstrapPayload>({
    config: FALLBACK_CONFIG,
    services: [],
    products: [],
    caseStudies: [],
    articles: [],
    faqs: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/public/bootstrap');
      if (!res.ok) {
        throw new Error('تعذر تحميل بيانات المنصة.');
      }
      const json: BootstrapPayload = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'تعذر الاتصال بالخادم.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SiteDataContext.Provider value={{ data, loading, error, refresh }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
