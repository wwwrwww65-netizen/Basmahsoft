import { Outlet } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { BrandIntro } from '../motion/BrandIntro';
import { ScrollProgressBeam } from '../motion/KineticPrimitives';

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <BrandIntro />
      <SiteHeader />
      <ScrollProgressBeam />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
