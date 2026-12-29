import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Search,
  Menu,
  ChevronRight,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdminSidebar, AdminTab } from './AdminSidebar';
import { AdminQuickFindModal } from './AdminQuickFindModal';
import { AdminLoginGate } from './AdminLoginGate';
import { AdminOverviewSection } from './sections/AdminOverviewSection';
import { AdminHeroSection } from './sections/AdminHeroSection';
import { AdminCategoriesSection } from './sections/AdminCategoriesSection';
import { AdminProductsSection } from './sections/AdminProductsSection';
import { AdminQuotationsSection } from './sections/AdminQuotationsSection';
import { AdminHeritageSection } from './sections/AdminHeritageSection';
import { AdminBlogSection } from './sections/AdminBlogSection';
import { AdminCertificatesSection } from './sections/AdminCertificatesSection';
import { AdminFaqSection } from './sections/AdminFaqSection';
import { AdminSocialMediaSection } from './sections/AdminSocialMediaSection';
import { AdminVisibilitySection } from './sections/AdminVisibilitySection';
import { AdminAnalyticsSection } from './sections/AdminAnalyticsSection';
import { AdminSettingsSection } from './sections/AdminSettingsSection';
import { AdminChatSection } from './AdminChatSection';
import { AdminCareerSection } from './sections/AdminCareerSection';
import { AdminPushNotificationSection } from './sections/AdminPushNotificationSection';
import { AdminUserManagementSection } from './sections/AdminUserManagementSection';
import { AdminDatabaseSection } from './sections/AdminDatabaseSection';

type PublicPageTarget =
  | 'home'
  | 'about'
  | 'categories'
  | 'products'
  | 'career'
  | 'blog'
  | 'stories'
  | 'faq'
  | 'contact';

interface TabMetadata {
  group: string;
  title: string;
  plainTip: string;
  previewPage: PublicPageTarget;
  previewLabel: string;
}

const TAB_META: Record<AdminTab, TabMetadata> = {
  overview: {
    group: 'Workspace',
    title: 'Overview',
    plainTip: 'Choose any website section below to edit content, images, social links, or visibility.',
    previewPage: 'home',
    previewLabel: 'View Live Site'
  },
  hero: {
    group: 'Edit Your Website',
    title: 'Home Banners',
    plainTip: 'Edits here update the rotating hero banners at the top of your Home page.',
    previewPage: 'home',
    previewLabel: 'Preview Home'
  },
  categories: {
    group: 'Edit Your Website',
    title: 'Our Categories',
    plainTip: 'Edits here update the "Our Categories" cards on your Home and Products pages.',
    previewPage: 'categories',
    previewLabel: 'Preview Categories'
  },
  products: {
    group: 'Edit Your Website',
    title: 'Products',
    plainTip: 'Add new spices, swap photos, adjust prices, or toggle stock status on your live Products catalog.',
    previewPage: 'products',
    previewLabel: 'Preview Products'
  },
  heritage: {
    group: 'Edit Your Website',
    title: 'Why Richmount & About Us',
    plainTip: 'Manage Why Richmount service pillars, Our Stories, About Us milestones, Team Members, and Global Ventures.',
    previewPage: 'about',
    previewLabel: 'Preview About Us'
  },
  blog: {
    group: 'Edit Your Website',
    title: 'Blog',
    plainTip: 'Write new articles or approve, reject, and delete community Blog submissions.',
    previewPage: 'blog',
    previewLabel: 'Preview Blog'
  },
  certificates: {
    group: 'Edit Your Website',
    title: 'Certificates',
    plainTip: 'Update quality certifications and audit credentials shown in your Certificates showcase.',
    previewPage: 'about',
    previewLabel: 'Preview Page'
  },
  faq: {
    group: 'Edit Your Website',
    title: 'FAQ',
    plainTip: 'Add or edit frequently asked questions displayed on the public FAQ page.',
    previewPage: 'faq',
    previewLabel: 'Preview FAQ'
  },
  career: {
    group: 'Edit Your Website',
    title: 'Career',
    plainTip: 'Post open job roles and review candidate applications submitted on the Career page.',
    previewPage: 'career',
    previewLabel: 'Preview Career'
  },
  social: {
    group: 'Edit Your Website',
    title: 'Social Media',
    plainTip: 'Add, edit, reorder, or show/hide social media icons displayed in the Footer and Get In Touch sections.',
    previewPage: 'contact',
    previewLabel: 'Preview Contact'
  },
  visibility: {
    group: 'Edit Your Website',
    title: 'Show / Hide Sections',
    plainTip: 'Enable or disable entire website sections, top navigation links, and individual components in SQL.',
    previewPage: 'home',
    previewLabel: 'Preview Home'
  },
  quotations: {
    group: 'Customers & Orders',
    title: 'Quote Requests',
    plainTip: 'Review buyer enquiries, customize unit prices, and send proforma invoices.',
    previewPage: 'products',
    previewLabel: 'View Products'
  },
  chats: {
    group: 'Customers & Orders',
    title: 'Customer Messages',
    plainTip: 'Reply directly to visitors messaging you through the live chat button on your website.',
    previewPage: 'contact',
    previewLabel: 'View Contact Page'
  },
  push: {
    group: 'Customers & Orders',
    title: 'Announcements',
    plainTip: 'Send harvest updates, seasonal notices, and trade announcements to subscribers.',
    previewPage: 'home',
    previewLabel: 'View Live Site'
  },
  settings: {
    group: 'Account & Settings',
    title: 'Get In Touch & Company',
    plainTip: 'Update your brand logo, phone, WhatsApp, emails, address, and export credentials shown site-wide.',
    previewPage: 'contact',
    previewLabel: 'Preview Get In Touch'
  },
  users: {
    group: 'Account & Settings',
    title: 'Team & Members',
    plainTip: 'Manage administrator login credentials and moderate registered blog contributors.',
    previewPage: 'blog',
    previewLabel: 'View Blog'
  },
  analytics: {
    group: 'Account & Settings',
    title: 'Traffic & Reports',
    plainTip: 'Monitor catalog views, buyer quote activity, and top-requested spice varieties.',
    previewPage: 'home',
    previewLabel: 'View Live Site'
  },
  database: {
    group: 'Hostinger & SQL',
    title: 'Hostinger SQL Database',
    plainTip: 'Export MySQL (.sql) for Hostinger phpMyAdmin, create SSD backups, or inspect live SQL tables.',
    previewPage: 'home',
    previewLabel: 'View Live Site'
  }
};

export const AdminDashboard: React.FC = () => {
  const { setActivePage, isAdminAuthenticated } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickFindOpen, setQuickFindOpen] = useState(false);

  // Keyboard shortcut Ctrl+K / Cmd+K for Quick Find
  useEffect(() => {
    if (!isAdminAuthenticated) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickFindOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdminAuthenticated]);

  // Scroll workspace to top when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Require real server-verified admin authentication before rendering Dashboard
  if (!isAdminAuthenticated) {
    return <AdminLoginGate />;
  }

  const meta = TAB_META[activeTab];

  return (
    <div className="min-h-screen bg-[#F7F9F7] text-[#142419] flex font-sans">
      {/* Left Navigation Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Right Main Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Single-Row SaaS Top Bar */}
        <header className="h-16 bg-white border-b border-[#E4EBE5] sticky top-0 z-30 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Clean Breadcrumb Trail */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-lg text-[#4B6353] hover:bg-[#F3F7F4] hover:text-[#142419] transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-sm min-w-0"
            >
              <button
                onClick={() => setActiveTab('overview')}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === 'overview'
                    ? 'font-semibold text-[#142419]'
                    : 'text-[#5A6E60] hover:text-[#007832]'
                }`}
              >
                Dashboard
              </button>

              {activeTab !== 'overview' && (
                <>
                  <ChevronRight className="w-4 h-4 text-[#9FB0A4] shrink-0" />
                  <span className="hidden sm:inline text-[#6B7F71] whitespace-nowrap shrink-0">
                    {meta.group}
                  </span>
                  <ChevronRight className="hidden sm:inline w-4 h-4 text-[#9FB0A4] shrink-0" />
                  <span className="font-semibold text-[#142419] truncate">
                    {meta.title}
                  </span>
                </>
              )}
            </nav>
          </div>

          {/* Right: Quick Find + Contextual Preview Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setQuickFindOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#4B6353] bg-[#F5F8F6] hover:bg-[#ECF3EE] border border-[#DCE5DE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#5A6E60]" />
              <span className="hidden sm:inline">Find a section...</span>
              <span className="sm:hidden">Find</span>
            </button>

            <button
              onClick={() => setActivePage(meta.previewPage)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#007832] hover:bg-[#006128] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{meta.previewLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Main Viewport Canvas */}
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Plain-English Contextual Guidance Strip on Sub-Pages */}
          {activeTab !== 'overview' && (
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4EBE5]">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => setActiveTab('overview')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B6353] hover:text-[#007832] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Overview</span>
                </button>
                <span className="text-[#CBD7CE]" aria-hidden="true">
                  /
                </span>
                <p className="text-xs sm:text-sm text-[#4B6353] truncate">
                  {meta.plainTip}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#007832] font-medium whitespace-nowrap shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Synced with SQL database</span>
              </div>
            </div>
          )}

          {/* Active Workspace View */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
            >
              {activeTab === 'overview' && (
                <AdminOverviewSection
                  onNavigate={setActiveTab}
                  onOpenQuickFind={() => setQuickFindOpen(true)}
                />
              )}
              {activeTab === 'analytics' && <AdminAnalyticsSection />}
              {activeTab === 'quotations' && <AdminQuotationsSection />}
              {activeTab === 'chats' && <AdminChatSection />}
              {activeTab === 'push' && <AdminPushNotificationSection />}
              {activeTab === 'career' && <AdminCareerSection />}
              {activeTab === 'hero' && <AdminHeroSection />}
              {activeTab === 'categories' && <AdminCategoriesSection />}
              {activeTab === 'products' && <AdminProductsSection />}
              {activeTab === 'heritage' && <AdminHeritageSection />}
              {activeTab === 'blog' && <AdminBlogSection />}
              {activeTab === 'certificates' && <AdminCertificatesSection />}
              {activeTab === 'faq' && <AdminFaqSection />}
              {activeTab === 'social' && <AdminSocialMediaSection />}
              {activeTab === 'visibility' && <AdminVisibilitySection />}
              {activeTab === 'users' && <AdminUserManagementSection />}
              {activeTab === 'database' && <AdminDatabaseSection />}
              {activeTab === 'settings' && <AdminSettingsSection />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Plain-English Quick Find Modal */}
      <AdminQuickFindModal
        isOpen={quickFindOpen}
        onClose={() => setQuickFindOpen(false)}
        onNavigate={setActiveTab}
        onOpenStorefront={() => setActivePage('home')}
      />
    </div>
  );
};
