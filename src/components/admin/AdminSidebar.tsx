import React, { useState } from 'react';
import {
  Home,
  Image as ImageIcon,
  Layers,
  Package,
  FileText,
  BookOpen,
  MessageCircle,
  ShieldCheck,
  HelpCircle,
  BarChart3,
  Settings,
  Compass,
  ChevronRight,
  ExternalLink,
  ChevronLeft,
  ChevronDown,
  Briefcase,
  Radio,
  Users,
  Database,
  Share2,
  SlidersHorizontal,
  LogOut,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEFAULT_LOGO_URL } from '../../data/initialData';

export type AdminTab =
  | 'overview'
  | 'hero'
  | 'categories'
  | 'products'
  | 'quotations'
  | 'chats'
  | 'push'
  | 'career'
  | 'heritage'
  | 'blog'
  | 'certificates'
  | 'faq'
  | 'social'
  | 'visibility'
  | 'analytics'
  | 'users'
  | 'database'
  | 'settings';

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

interface NavItem {
  id: AdminTab;
  label: string;
  icon: React.ElementType;
  count?: number;
  highlightCount?: boolean;
}

interface NavGroup {
  groupTitle: string;
  items: NavItem[];
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  setActiveTab,
  collapsed,
  setCollapsed,
  mobileOpen = false,
  onCloseMobile
}) => {
  const {
    totalUnreadChatCount = 0,
    quotationRequests = [],
    products = [],
    categories = [],
    blogPosts = [],
    jobApplications = [],
    socialLinks = [],
    companySettings,
    activeAdminAccount,
    logoutAdmin,
    setActivePage
  } = useApp();

  const [showTechnical, setShowTechnical] = useState(true);

  const pendingQuotesCount = quotationRequests.filter(
    q => q.status === 'Pending' || q.status === 'Reviewing'
  ).length;
  const pendingBlogsCount = blogPosts.filter(p => p.status === 'pending').length;
  const newApplicationsCount = jobApplications.filter(a => a.status === 'New').length;
  const activeSocialCount = socialLinks.filter(s => s.enabled).length;
  const logoSrc = companySettings.logoUrl || DEFAULT_LOGO_URL;

  const navGroups: NavGroup[] = [
    {
      groupTitle: 'Edit Your Website',
      items: [
        {
          id: 'hero',
          label: 'Home Banners',
          icon: ImageIcon
        },
        {
          id: 'categories',
          label: 'Our Categories',
          icon: Layers,
          count: categories.length
        },
        {
          id: 'products',
          label: 'Products',
          icon: Package,
          count: products.length
        },
        {
          id: 'heritage',
          label: 'Why Richmount & About Us',
          icon: Compass
        },
        {
          id: 'blog',
          label: 'Blog',
          icon: BookOpen,
          count: pendingBlogsCount > 0 ? pendingBlogsCount : undefined,
          highlightCount: pendingBlogsCount > 0
        },
        {
          id: 'certificates',
          label: 'Certificates',
          icon: ShieldCheck
        },
        {
          id: 'faq',
          label: 'FAQ',
          icon: HelpCircle
        },
        {
          id: 'career',
          label: 'Career',
          icon: Briefcase,
          count: newApplicationsCount > 0 ? newApplicationsCount : undefined,
          highlightCount: newApplicationsCount > 0
        },
        {
          id: 'social',
          label: 'Social Media',
          icon: Share2,
          count: activeSocialCount
        },
        {
          id: 'visibility',
          label: 'Show / Hide Sections',
          icon: SlidersHorizontal
        }
      ]
    },
    {
      groupTitle: 'Customers & Orders',
      items: [
        {
          id: 'quotations',
          label: 'Quote Requests',
          icon: FileText,
          count: pendingQuotesCount > 0 ? pendingQuotesCount : quotationRequests.length,
          highlightCount: pendingQuotesCount > 0
        },
        {
          id: 'chats',
          label: 'Customer Messages',
          icon: MessageCircle,
          count: totalUnreadChatCount > 0 ? totalUnreadChatCount : undefined,
          highlightCount: totalUnreadChatCount > 0
        },
        {
          id: 'push',
          label: 'Announcements',
          icon: Radio
        }
      ]
    },
    {
      groupTitle: 'Account & Settings',
      items: [
        {
          id: 'settings',
          label: 'Get In Touch & Company',
          icon: Settings
        },
        {
          id: 'users',
          label: 'Team & Members',
          icon: Users
        },
        {
          id: 'analytics',
          label: 'Traffic & Reports',
          icon: BarChart3
        }
      ]
    }
  ];

  const handleSelect = (tab: AdminTab) => {
    setActiveTab(tab);
    if (onCloseMobile) onCloseMobile();
  };

  const renderNavContent = (isCompact: boolean) => (
    <div className="flex flex-col h-full bg-white">
      {/* Brand Lockup */}
      <div className="h-16 px-4 border-b border-[#E4EBE5] flex items-center justify-between gap-2 shrink-0">
        {!isCompact ? (
          <button
            onClick={() => handleSelect('overview')}
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#142419] border border-[#76BD1F]/35 p-1 flex items-center justify-center shrink-0">
              <img
                src={logoSrc}
                alt="Richmount Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="block font-serif font-bold text-sm text-[#142419] tracking-tight truncate leading-tight">
                Richmount
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5A6E60] truncate">
                Website Manager
              </span>
            </div>
          </button>
        ) : (
          <button
            onClick={() => handleSelect('overview')}
            className="w-full flex justify-center cursor-pointer"
            title="Richmount Website Manager"
          >
            <div className="w-9 h-9 rounded-lg bg-[#142419] border border-[#76BD1F]/35 p-1 flex items-center justify-center">
              <img
                src={logoSrc}
                alt="Richmount Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </button>
        )}

        {/* Mobile Close or Desktop Collapse */}
        {mobileOpen && onCloseMobile ? (
          <button
            onClick={onCloseMobile}
            className="p-2 rounded-lg text-[#5A6E60] hover:text-[#142419] hover:bg-[#F1F6F2] transition-colors cursor-pointer lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-lg text-[#5A6E60] hover:text-[#142419] hover:bg-[#F1F6F2] transition-colors cursor-pointer"
            title={collapsed ? 'Expand menu' : 'Collapse menu'}
            aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        )}
      </div>

      {/* Primary Scrollable Navigation */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
        aria-label="Website Manager Navigation"
      >
        {/* Overview Home Link */}
        <div>
          <button
            onClick={() => handleSelect('overview')}
            className={`w-full flex items-center gap-3 rounded-lg transition-colors text-left cursor-pointer ${
              isCompact ? 'p-2.5 justify-center' : 'px-3 py-2.5'
            } ${
              activeTab === 'overview'
                ? 'bg-[#007832] text-white font-semibold'
                : 'text-[#142419] hover:bg-[#F3F7F4] font-medium'
            }`}
            title={isCompact ? 'Overview' : undefined}
          >
            <Home
              className={`w-4 h-4 shrink-0 ${
                activeTab === 'overview' ? 'text-white' : 'text-[#5A6E60]'
              }`}
            />
            {!isCompact && (
              <span className="text-sm whitespace-nowrap truncate">Overview</span>
            )}
          </button>
        </div>

        {/* Grouped Plain-English Sections Matching Website */}
        {navGroups.map(group => (
          <div key={group.groupTitle} className="space-y-1">
            {!isCompact && (
              <p className="px-3 pb-1 text-xs font-semibold text-[#6B7F71]">
                {group.groupTitle}
              </p>
            )}

            <div className="space-y-0.5">
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg transition-colors text-left cursor-pointer ${
                      isCompact ? 'p-2.5 justify-center' : 'px-3 py-2'
                    } ${
                      isActive
                        ? 'bg-[#007832] text-white font-semibold'
                        : 'text-[#2C3E32] hover:bg-[#F3F7F4] hover:text-[#142419] font-medium'
                    }`}
                    title={isCompact ? item.label : undefined}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-white' : 'text-[#5A6E60]'
                        }`}
                      />
                      {!isCompact && (
                        <span className="text-sm whitespace-nowrap truncate">
                          {item.label}
                        </span>
                      )}
                    </div>

                    {!isCompact && item.count !== undefined && (
                      <span
                        className={`text-xs font-semibold tabular-nums shrink-0 ${
                          isActive
                            ? 'text-white/90'
                            : item.highlightCount
                              ? 'text-[#B45309]'
                              : 'text-[#7A8F81]'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Hostinger & SQL Section */}
        <div className="pt-2 border-t border-[#EDF2EE]">
          {!isCompact ? (
            <div className="space-y-1">
              <button
                onClick={() => setShowTechnical(prev => !prev)}
                className="w-full px-3 py-1.5 flex items-center justify-between text-xs font-semibold text-[#6B7F71] hover:text-[#142419] transition-colors cursor-pointer"
              >
                <span>Hostinger & SQL</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    showTechnical ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showTechnical && (
                <button
                  onClick={() => handleSelect('database')}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left cursor-pointer ${
                    activeTab === 'database'
                      ? 'bg-[#007832] text-white font-semibold'
                      : 'text-[#2C3E32] hover:bg-[#F3F7F4] hover:text-[#142419] font-medium'
                  }`}
                >
                  <Database
                    className={`w-4 h-4 shrink-0 ${
                      activeTab === 'database' ? 'text-white' : 'text-[#5A6E60]'
                    }`}
                  />
                  <span className="text-sm whitespace-nowrap truncate">
                    Hostinger SQL Database
                  </span>
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={() => handleSelect('database')}
              className={`w-full p-2.5 flex justify-center rounded-lg transition-colors cursor-pointer ${
                activeTab === 'database'
                  ? 'bg-[#007832] text-white'
                  : 'text-[#5A6E60] hover:bg-[#F3F7F4] hover:text-[#142419]'
              }`}
              title="Hostinger SQL Database"
            >
              <Database className="w-4 h-4" />
            </button>
          )}
        </div>
      </nav>

      {/* Admin Profile, Sign Out & Return to Live Website Footer */}
      <div className="p-3 border-t border-[#E4EBE5] space-y-1.5 shrink-0 bg-[#FAFDFB]">
        {!isCompact && activeAdminAccount && (
          <div className="px-2 py-1.5 flex items-center gap-2.5">
            <img
              src={activeAdminAccount.avatar || '/images/avatars/avatar-1.svg'}
              alt={activeAdminAccount.name}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-[#DCE5DE] shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#142419] truncate">
                {activeAdminAccount.name}
              </p>
              <p className="text-[11px] text-[#5A6E60] truncate">
                @{activeAdminAccount.userId}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => setActivePage('home')}
          className={`w-full flex items-center gap-2 rounded-lg text-xs font-semibold text-[#007832] hover:bg-[#EDF7F0] transition-colors cursor-pointer ${
            isCompact ? 'p-2.5 justify-center' : 'px-3 py-2'
          }`}
          title="Back to Live Website"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          {!isCompact && (
            <span className="whitespace-nowrap">Back to Live Website</span>
          )}
        </button>

        <button
          onClick={logoutAdmin}
          className={`w-full flex items-center gap-2 rounded-lg text-xs font-semibold text-[#5A6E60] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer ${
            isCompact ? 'p-2.5 justify-center' : 'px-3 py-2'
          }`}
          title="Sign Out of Dashboard"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!isCompact && (
            <span className="whitespace-nowrap">Sign Out</span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed-Height Sticky Sidebar */}
      <aside
        className={`hidden lg:block sticky top-0 h-screen border-r border-[#E4EBE5] transition-all duration-200 shrink-0 select-none ${
          collapsed ? 'w-[72px]' : 'w-[268px]'
        }`}
      >
        {renderNavContent(collapsed)}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-[#0D1A12]/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {renderNavContent(false)}
          </aside>
        </div>
      )}
    </>
  );
};
