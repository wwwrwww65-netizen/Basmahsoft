import { useEffect, useState } from 'react';
import {
  BookOpen,
  Boxes,
  ClipboardList,
  ExternalLink,
  FolderKanban,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  Layers,
  LogOut,
  Menu,
  Monitor,
  Moon,
  Settings,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { SeoHead } from '../../components/SeoHead';
import { AdminOverviewSection } from './AdminOverviewSection';
import { AdminLeadsSection } from './AdminLeadsSection';
import {
  AdminArticlesSection,
  AdminCaseStudiesSection,
  AdminFaqsSection,
  AdminProductsSection,
  AdminServicesSection,
} from './AdminContentSections';
import {
  AdminAuditLogsSection,
  AdminSettingsSection,
  AdminUsersSection,
} from './AdminGovernanceSections';

export type AdminTab =
  | 'overview'
  | 'leads'
  | 'services'
  | 'products'
  | 'case-studies'
  | 'articles'
  | 'faqs'
  | 'settings'
  | 'users'
  | 'audit';

export function AdminDashboardPage() {
  const { adminProfile, loading, logout } = useAuth();
  const { lang, toggleLang, t } = useLanguage();
  const { preference, cyclePreference } = useTheme();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !adminProfile) {
      navigate('/admin/login', { replace: true });
    }
  }, [loading, adminProfile, navigate]);

  if (loading || !adminProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-canvas)] text-sm text-[var(--text-secondary)]">
        {t('جارٍ التحقق من صلاحيات لوحة الإدارة...', 'Verifying Admin CMS session...')}
      </div>
    );
  }

  const role = adminProfile.role;

  const allNavItems: Array<{
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    roles: string[];
  }> = [
    { id: 'overview', label: t('لوحة الملخص', 'Overview'), icon: LayoutDashboard, roles: ['super_admin', 'admin', 'editor', 'sales', 'analyst'] },
    { id: 'leads', label: t('الطلبات والعملاء', 'Leads & Requests'), icon: Inbox, roles: ['super_admin', 'admin', 'sales', 'analyst'] },
    { id: 'services', label: t('الخدمات', 'Services'), icon: Layers, roles: ['super_admin', 'admin', 'editor', 'analyst'] },
    { id: 'products', label: t('المنتجات', 'Products'), icon: Boxes, roles: ['super_admin', 'admin', 'editor', 'analyst'] },
    { id: 'case-studies', label: t('دراسات الحالة', 'Case Studies'), icon: FolderKanban, roles: ['super_admin', 'admin', 'editor', 'analyst'] },
    { id: 'articles', label: t('مركز المعرفة', 'Articles'), icon: BookOpen, roles: ['super_admin', 'admin', 'editor', 'analyst'] },
    { id: 'faqs', label: t('الأسئلة الشائعة', 'FAQs'), icon: HelpCircle, roles: ['super_admin', 'admin', 'editor', 'analyst'] },
    { id: 'settings', label: t('إعدادات الموقع وSEO', 'Site & SEO Settings'), icon: Settings, roles: ['super_admin', 'admin', 'editor'] },
    { id: 'users', label: t('المستخدمون والصلاحيات', 'Users & RBAC'), icon: Shield, roles: ['super_admin'] },
    { id: 'audit', label: t('سجل التدقيق', 'Audit Log'), icon: ClipboardList, roles: ['super_admin', 'admin', 'analyst'] },
  ];

  const navItems = allNavItems.filter((item) => item.roles.includes(role));

  const currentNav = navItems.find((i) => i.id === activeTab) || navItems[0];

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const renderSidebarContent = () => (
    <div className="h-full flex flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2 pt-1">
          <div className="font-bold text-base text-[var(--text-primary)]" dir="ltr">
            BasmaSoft <span className="text-xs font-medium text-[var(--brand)]">CMS</span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
            aria-label={t('إغلاق القائمة', 'Close sidebar')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3">
        <div className="px-2 space-y-0.5">
          <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
            {adminProfile.displayName || adminProfile.email}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)] font-mono-tabular truncate">
            {adminProfile.role}
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t('تسجيل الخروج', 'Sign Out')}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <SeoHead
        title={`${currentNav.label} — BasmaSoft CMS`}
        description="BasmaSoft Admin CMS"
        noIndex
      />

      <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 border-e border-[var(--border-hairline)] bg-[var(--bg-surface)] sticky top-0 h-screen overflow-y-auto">
          {renderSidebarContent()}
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black/45" onClick={() => setSidebarOpen(false)} />
            <aside className="fixed inset-y-0 start-0 w-72 bg-[var(--bg-surface)] border-e border-[var(--border-hairline)] overflow-y-auto">
              {renderSidebarContent()}
            </aside>
          </div>
        )}

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 h-15 px-4 sm:px-6 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 backdrop-blur-md flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] cursor-pointer"
                aria-label={t('فتح قائمة الإدارة', 'Open admin menu')}
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                {t('لوحة الإدارة', 'Admin')} / {currentNav.label}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                className="h-8 px-2.5 rounded-lg text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                {lang === 'ar' ? 'EN' : 'عربي'}
              </button>
              <button
                type="button"
                onClick={cyclePreference}
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                aria-label={t('تبديل المظهر', 'Toggle theme')}
              >
                {preference === 'system' ? (
                  <Monitor className="w-4 h-4" />
                ) : preference === 'dark' ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </button>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] whitespace-nowrap"
              >
                <span>{t('معاينة الموقع', 'View Site')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {activeTab === 'overview' && <AdminOverviewSection onNavigate={setActiveTab} />}
            {activeTab === 'leads' && <AdminLeadsSection />}
            {activeTab === 'services' && <AdminServicesSection />}
            {activeTab === 'products' && <AdminProductsSection />}
            {activeTab === 'case-studies' && <AdminCaseStudiesSection />}
            {activeTab === 'articles' && <AdminArticlesSection />}
            {activeTab === 'faqs' && <AdminFaqsSection />}
            {activeTab === 'settings' && <AdminSettingsSection />}
            {activeTab === 'users' && <AdminUsersSection />}
            {activeTab === 'audit' && <AdminAuditLogsSection />}
          </main>
        </div>
      </div>
    </>
  );
}
