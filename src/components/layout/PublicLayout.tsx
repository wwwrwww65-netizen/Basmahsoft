import { Outlet } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { BrandIntro } from '../motion/BrandIntro';
import { GlobalEngineeringCanvas } from '../motion/GlobalEngineeringCanvas';
import { ScrollProgressBeam } from '../motion/KineticPrimitives';

export function PublicLayout() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] overflow-x-clip">
      {/* Full-viewport interactive engineering backdrop active across every public page */}
      <GlobalEngineeringCanvas />

      <BrandIntro />
      <div className="relative z-10 flex flex-col min-h-screen">
        <SiteHeader />
        <ScrollProgressBeam />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
