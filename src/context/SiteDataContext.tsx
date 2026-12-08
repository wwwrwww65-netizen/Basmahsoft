import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BootstrapPayload } from '../types/content';
import { STATIC_BOOTSTRAP } from '../data/staticBootstrap';

interface SiteDataContextValue {
  data: BootstrapPayload;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<BootstrapPayload>(STATIC_BOOTSTRAP);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/public/bootstrap', {
        headers: { Accept: 'application/json' },
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        // Static hosting fallback (e.g. Netlify SPA preview without Express backend)
        setData((prev) => (prev.services.length > 0 ? prev : STATIC_BOOTSTRAP));
        return;
      }
      const json: BootstrapPayload = await res.json();
      setData(json);
    } catch {
      // Keep verified static snapshot cleanly if backend is unreachable
      setData((prev) => (prev.services.length > 0 ? prev : STATIC_BOOTSTRAP));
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
