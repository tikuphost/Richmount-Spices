import React from 'react';
import {
  ArrowRight,
  Package,
  FileText,
  MessageCircle,
  BookOpen,
  Layers,
  Image as ImageIcon,
  Settings,
  ShieldCheck,
  HelpCircle,
  Briefcase,
  Users,
  CheckCircle2,
  ExternalLink,
  Plus,
  Edit3,
  Clock,
  Sparkles,
  Compass,
  Phone,
  Share2,
  SlidersHorizontal
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { AdminTab } from '../AdminSidebar';

interface AdminOverviewSectionProps {
  onNavigate: (tab: AdminTab) => void;
  onOpenQuickFind: () => void;
}

export const AdminOverviewSection: React.FC<AdminOverviewSectionProps> = ({
  onNavigate,
  onOpenQuickFind
}) => {
  const {
    activeAdminAccount,
    currentUser,
    products = [],
    categories = [],
    heroBanners = [],
    quotationRequests = [],
    blogPosts = [],
    jobApplications = [],
    chatSessions = [],
    totalUnreadChatCount = 0,
    certificates = [],
    faqs = [],
    socialLinks = [],
    companySettings,
    approveBlogPost,
    setActivePage
  } = useApp();

  const inStockCount = products.filter(p => p.inStock).length;
  const pendingQuotes = quotationRequests.filter(
    q => q.status === 'Pending' || q.status === 'Reviewing'
  );
  const pendingBlogs = blogPosts.filter(p => p.status === 'pending');
  const newApplications = jobApplications.filter(a => a.status === 'New');
  const unreadSessions = chatSessions.filter(s => (s.unreadAdminCount || 0) > 0);

  const totalPendingReviews = pendingBlogs.length + newApplications.length;
  const totalQuotesValue = quotationRequests.reduce(
    (sum, q) => sum + (q.quotedTotal || 0),
    0
  );

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstName = (activeAdminAccount?.name || currentUser?.name || 'Admin').split(' ')[0];
  const activeSocialsCount = socialLinks.filter(s => s.enabled).length;

  const websiteMapSections: {
    step: string;
    title: string;
    description: string;
    summary: string;
    tab: AdminTab;
    icon: React.ElementType;
  }[] = [
    {
      step: '01',
      title: 'Home Banners',
      description: 'Rotating hero slides, headlines, and action buttons at the top of the Home page.',
      summary: `${heroBanners.length} slides live`,
      tab: 'hero',
      icon: ImageIcon
    },
    {
      step: '02',
      title: 'Our Categories',
      description: 'Main product groups like Whole Spices, Oil Seeds, Pulses, and Dehydrated Products.',
      summary: `${categories.length} categories`,
      tab: 'categories',
      icon: Layers
    },
    {
      step: '03',
      title: 'Products',
      description: 'Add new items, swap photos, adjust prices, or toggle stock status in SQL.',
      summary: `${products.length} products · ${inStockCount} in stock`,
      tab: 'products',
      icon: Package
    },
    {
      step: '04',
      title: 'Why Richmount & About Us',
      description: 'Services pillars, Our Stories, milestones, Team Members, and Global Ventures.',
      summary: `${certificates.length} certificates`,
      tab: 'heritage',
      icon: Compass
    },
    {
      step: '05',
      title: 'Blog & FAQ',
      description: 'Publish articles, approve community posts, and update public FAQ answers.',
      summary: `${blogPosts.length} posts · ${faqs.length} FAQs`,
      tab: 'blog',
      icon: BookOpen
    },
    {
      step: '06',
      title: 'Social Media & Show / Hide Sections',
      description: 'Manage social media links/icons and turn any website section or component on/off.',
      summary: `${activeSocialsCount} social links active`,
      tab: 'social',
      icon: Share2
    },
    {
      step: '07',
      title: 'Get In Touch & Company',
      description: 'Brand logo, phone, WhatsApp, email, address, Google Maps link, and invoice info.',
      summary: companySettings?.exportEmail || companySettings?.phone || 'Contact details',
      tab: 'settings',
      icon: Phone
    }
  ];

  const commonTasks: {
    title: string;
    subtitle: string;
    tab: AdminTab;
    icon: React.ElementType;
  }[] = [
    {
      title: 'Manage Products',
      subtitle: 'Change name, photo, price, or stock status',
      tab: 'products',
      icon: Package
    },
    {
      title: 'Manage Social Media links',
      subtitle: 'Add, edit, or hide Instagram, LinkedIn, WhatsApp & more',
      tab: 'social',
      icon: Share2
    },
    {
      title: 'Show or Hide Website Sections',
      subtitle: 'Toggle homepage sections, nav pages, team, services & icons',
      tab: 'visibility',
      icon: SlidersHorizontal
    },
    {
      title: 'Update Logo & Get In Touch',
      subtitle: 'Change logo, phone, email, address, and export credentials',
      tab: 'settings',
      icon: Settings
    },
    {
      title: 'Edit Why Richmount & About Us',
      subtitle: 'Update services, stories, team members, and global ventures',
      tab: 'heritage',
      icon: Compass
    },
    {
      title: 'Approve Blog & Manage Team',
      subtitle: 'Moderate blog submissions and manage admin login accounts',
      tab: 'blog',
      icon: BookOpen
    }
  ];

  const hasAttentionItems =
    pendingQuotes.length > 0 ||
    unreadSessions.length > 0 ||
    pendingBlogs.length > 0 ||
    newApplications.length > 0;

  return (
    <div className="space-y-8">
      {/* Calm Executive Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E4EBE5]">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-[#4B6353]">
            Website Manager · {companySettings?.companyName || 'Richmount Spices'}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#142419] tracking-tight text-balance">
            {greeting}, {firstName}. What would you like to update today?
          </h1>
          <p className="text-sm text-[#4B6353] max-w-2xl">
            Every change you save here updates your live website automatically—no coding required.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#007832] hover:bg-[#006128] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Manage Products</span>
          </button>
          <button
            onClick={() => setActivePage('home')}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#F3F7F4] text-[#142419] text-sm font-medium rounded-lg border border-[#D8E2DA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Website</span>
            <ExternalLink className="w-4 h-4 text-[#4B6353]" />
          </button>
        </div>
      </div>

      {/* 4-Column Single-Elevation Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={() => onNavigate('products')}
          className="text-left bg-white p-5 rounded-xl border border-[#E4EBE5] hover:border-[#007832]/50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#5A6E60]">
            <span>Website Products</span>
            <Package className="w-4 h-4 text-[#4B6353] group-hover:text-[#007832] transition-colors" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#142419] tabular-nums">
              {products.length}
            </span>
            <span className="text-xs text-[#4B6353] tabular-nums">
              · {inStockCount} in stock
            </span>
          </div>
          <p className="mt-2 text-xs text-[#007832] font-medium flex items-center gap-1">
            <span>Edit catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </p>
        </button>

        <button
          onClick={() => onNavigate('quotations')}
          className="text-left bg-white p-5 rounded-xl border border-[#E4EBE5] hover:border-[#007832]/50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#5A6E60]">
            <span>Quote Requests</span>
            <FileText className="w-4 h-4 text-[#4B6353] group-hover:text-[#007832] transition-colors" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#142419] tabular-nums">
              {pendingQuotes.length}
            </span>
            <span className="text-xs text-[#4B6353] tabular-nums">
              waiting · {quotationRequests.length} total
            </span>
          </div>
          <p className="mt-2 text-xs text-[#5A6E60] tabular-nums">
            {totalQuotesValue > 0
              ? `$${totalQuotesValue.toLocaleString()} quoted value`
              : 'Review buyer enquiries'}
          </p>
        </button>

        <button
          onClick={() => onNavigate('chats')}
          className="text-left bg-white p-5 rounded-xl border border-[#E4EBE5] hover:border-[#007832]/50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#5A6E60]">
            <span>Customer Messages</span>
            <MessageCircle className="w-4 h-4 text-[#4B6353] group-hover:text-[#007832] transition-colors" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#142419] tabular-nums">
              {totalUnreadChatCount}
            </span>
            <span className="text-xs text-[#4B6353] tabular-nums">
              unread · {chatSessions.length} chats
            </span>
          </div>
          <p className="mt-2 text-xs text-[#007832] font-medium flex items-center gap-1">
            <span>Open inbox</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </p>
        </button>

        <button
          onClick={() => onNavigate(pendingBlogs.length > 0 ? 'blog' : 'career')}
          className="text-left bg-white p-5 rounded-xl border border-[#E4EBE5] hover:border-[#007832]/50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#5A6E60]">
            <span>Pending Approvals</span>
            <Clock className="w-4 h-4 text-[#4B6353] group-hover:text-[#007832] transition-colors" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#142419] tabular-nums">
              {totalPendingReviews}
            </span>
            <span className="text-xs text-[#4B6353] tabular-nums">
              {pendingBlogs.length} posts · {newApplications.length} applicants
            </span>
          </div>
          <p className="mt-2 text-xs text-[#007832] font-medium flex items-center gap-1">
            <span>Review items</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </p>
        </button>
      </div>

      {/* Main 2-Column Workspace: Visual Website Map + Needs Your Attention */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Visual Website Page Map (7 cols) */}
        <section className="xl:col-span-7 bg-white rounded-xl border border-[#E4EBE5] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E4EBE5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#142419]">
                Click any part of your website to edit
              </h2>
              <p className="text-xs text-[#5A6E60] mt-0.5">
                Sections are arranged in the exact order visitors see them from top to bottom.
              </p>
            </div>
            <button
              onClick={onOpenQuickFind}
              className="text-xs font-semibold text-[#007832] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Find any setting
            </button>
          </div>

          <div className="divide-y divide-[#EDF2EE]">
            {websiteMapSections.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.tab}
                  onClick={() => onNavigate(item.tab)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#F7FAF8] transition-colors text-left cursor-pointer group"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="text-xs font-mono font-semibold text-[#6B7F71] pt-1 tabular-nums shrink-0">
                      {item.step}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#F1F6F2] text-[#007832] flex items-center justify-center shrink-0 group-hover:bg-[#007832] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <h3 className="text-sm font-semibold text-[#142419] group-hover:text-[#007832] transition-colors">
                          {item.title}
                        </h3>
                        <span className="text-xs text-[#6B7F71]">· {item.summary}</span>
                      </div>
                      <p className="text-xs text-[#5A6E60] mt-0.5 line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4B6353] group-hover:text-[#007832] whitespace-nowrap shrink-0">
                    <Edit3 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Edit</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Action Queue — Needs Your Attention (5 cols) */}
        <section className="xl:col-span-5 bg-white rounded-xl border border-[#E4EBE5] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E4EBE5]">
            <h2 className="text-base font-bold text-[#142419]">
              Needs your attention
            </h2>
            <p className="text-xs text-[#5A6E60] mt-0.5">
              Customer messages, quote requests, and posts waiting for you.
            </p>
          </div>

          {!hasAttentionItems ? (
            <div className="p-8 text-center space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#EDF7F0] text-[#007832] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#142419]">
                  You are all caught up
                </h3>
                <p className="text-xs text-[#5A6E60] mt-1 max-w-xs mx-auto">
                  There are no pending quotes, unread chats, or blog posts waiting for approval.
                </p>
              </div>
              <button
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#007832] bg-[#F1F6F2] hover:bg-[#E4EFE7] rounded-lg transition-colors cursor-pointer"
              >
                <span>Review your product catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#EDF2EE]">
              {/* Pending Quotes */}
              {pendingQuotes.slice(0, 3).map(quote => (
                <div
                  key={quote.id}
                  className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-[#F7FAF8] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#B45309]">
                      New Quote Request · {quote.country}
                    </p>
                    <p className="text-sm font-semibold text-[#142419] truncate mt-0.5">
                      {quote.companyName || quote.clientName}
                    </p>
                    <p className="text-xs text-[#5A6E60] truncate">
                      {quote.items.length} item{quote.items.length === 1 ? '' : 's'} · {quote.email}
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('quotations')}
                    className="px-3 py-1.5 text-xs font-semibold text-[#007832] bg-[#EDF7F0] hover:bg-[#007832] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Review
                  </button>
                </div>
              ))}

              {/* Unread Customer Messages */}
              {unreadSessions.slice(0, 3).map(session => (
                <div
                  key={session.id}
                  className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-[#F7FAF8] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#DC2626] tabular-nums">
                      Unread Chat · {session.unreadAdminCount} new message{session.unreadAdminCount === 1 ? '' : 's'}
                    </p>
                    <p className="text-sm font-semibold text-[#142419] truncate mt-0.5">
                      {session.customerName}
                    </p>
                    <p className="text-xs text-[#5A6E60] truncate">
                      {session.lastMessageText}
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('chats')}
                    className="px-3 py-1.5 text-xs font-semibold text-[#142419] bg-[#F1F5F2] hover:bg-[#007832] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reply
                  </button>
                </div>
              ))}

              {/* Pending Blog Posts */}
              {pendingBlogs.slice(0, 3).map(post => (
                <div
                  key={post.id}
                  className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-[#F7FAF8] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#007832]">
                      Blog Awaiting Approval
                    </p>
                    <p className="text-sm font-semibold text-[#142419] truncate mt-0.5">
                      {post.title}
                    </p>
                    <p className="text-xs text-[#5A6E60] truncate">
                      By {post.author?.name || 'Community Writer'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => approveBlogPost(post.id)}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-[#007832] hover:bg-[#006128] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => onNavigate('blog')}
                      className="px-2.5 py-1.5 text-xs font-medium text-[#4B6353] hover:text-[#142419] rounded-lg transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}

              {/* New Job Applications */}
              {newApplications.slice(0, 2).map(app => (
                <div
                  key={app.id}
                  className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-[#F7FAF8] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#5A6E60]">
                      New Job Application
                    </p>
                    <p className="text-sm font-semibold text-[#142419] truncate mt-0.5">
                      {app.candidateName}
                    </p>
                    <p className="text-xs text-[#5A6E60] truncate">
                      Applied for {app.openingTitle}
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('career')}
                    className="px-3 py-1.5 text-xs font-semibold text-[#142419] bg-[#F1F5F2] hover:bg-[#007832] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Common Tasks Shortcut Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#142419]">
              Common tasks
            </h2>
            <p className="text-xs text-[#5A6E60]">
              Jump straight into the most frequent website updates.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {commonTasks.map(task => {
            const Icon = task.icon;
            return (
              <button
                key={task.title}
                onClick={() => onNavigate(task.tab)}
                className="bg-white p-5 rounded-xl border border-[#E4EBE5] hover:border-[#007832]/50 hover:bg-[#FAFDFB] transition-all text-left flex items-start gap-3.5 cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F1F6F2] text-[#007832] flex items-center justify-center shrink-0 group-hover:bg-[#007832] group-hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-[#142419] group-hover:text-[#007832] transition-colors">
                    {task.title}
                  </h3>
                  <p className="text-xs text-[#5A6E60] mt-1 leading-relaxed">
                    {task.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Secondary Helpful Links Strip (Story, FAQs, Careers) */}
      <div className="bg-white rounded-xl border border-[#E4EBE5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm text-[#4B6353]">
          <Sparkles className="w-4 h-4 text-[#007832] shrink-0" />
          <span>
            Also manage{' '}
            <button
              onClick={() => onNavigate('visibility')}
              className="font-semibold text-[#142419] hover:text-[#007832] underline underline-offset-2 cursor-pointer"
            >
              Show / Hide Sections
            </button>
            ,{' '}
            <button
              onClick={() => onNavigate('faq')}
              className="font-semibold text-[#142419] hover:text-[#007832] underline underline-offset-2 cursor-pointer"
            >
              FAQ
            </button>
            ,{' '}
            <button
              onClick={() => onNavigate('career')}
              className="font-semibold text-[#142419] hover:text-[#007832] underline underline-offset-2 cursor-pointer"
            >
              Career
            </button>
            , or{' '}
            <button
              onClick={() => onNavigate('database')}
              className="font-semibold text-[#142419] hover:text-[#007832] underline underline-offset-2 cursor-pointer"
            >
              Hostinger SQL Database
            </button>
            .
          </span>
        </div>
        <button
          onClick={() => onNavigate('analytics')}
          className="text-xs font-semibold text-[#007832] hover:underline whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1"
        >
          <span>View Traffic & Reports</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
