import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Home,
  Image as ImageIcon,
  Layers,
  Package,
  Compass,
  BookOpen,
  ShieldCheck,
  HelpCircle,
  Briefcase,
  FileText,
  MessageCircle,
  Radio,
  Settings,
  Users,
  BarChart3,
  Database,
  Share2,
  SlidersHorizontal,
  ExternalLink
} from 'lucide-react';
import { AdminTab } from './AdminSidebar';

interface AdminQuickFindModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: AdminTab) => void;
  onOpenStorefront: () => void;
}

interface QuickActionItem {
  id: string;
  title: string;
  description: string;
  keywords: string;
  group: string;
  tab?: AdminTab;
  action?: 'storefront';
  icon: React.ElementType;
}

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'overview',
    title: 'Go to Dashboard Overview',
    description: 'See summary stats, website map, and items needing your attention',
    keywords: 'home overview start summary dashboard',
    group: 'Workspace',
    tab: 'overview',
    icon: Home
  },
  {
    id: 'products',
    title: 'Add, edit, or delete products',
    description: 'Update spice photos, prices, stock status, and descriptions',
    keywords: 'add product edit spice price stock photo image catalog sku',
    group: 'Edit Your Website',
    tab: 'products',
    icon: Package
  },
  {
    id: 'social',
    title: 'Manage Social Media links & icons',
    description: 'Add, edit, reorder, or hide Instagram, LinkedIn, WhatsApp, YouTube & more',
    keywords: 'social media icon link facebook instagram linkedin youtube twitter whatsapp footer',
    group: 'Edit Your Website',
    tab: 'social',
    icon: Share2
  },
  {
    id: 'visibility',
    title: 'Show / Hide Sections & components',
    description: 'Enable or disable website sections, nav pages, team, services, and social icons',
    keywords: 'show hide enable disable toggle visibility section component team service icon',
    group: 'Edit Your Website',
    tab: 'visibility',
    icon: SlidersHorizontal
  },
  {
    id: 'hero',
    title: 'Edit Home Banners & slides',
    description: 'Swap main hero images, headlines, and buttons on the Home page',
    keywords: 'homepage banner slider hero photo cover headline video',
    group: 'Edit Your Website',
    tab: 'hero',
    icon: ImageIcon
  },
  {
    id: 'categories',
    title: 'Edit Our Categories',
    description: 'Update Whole Spices, Oil Seeds, Pulses, and Dehydrated group cards',
    keywords: 'category categories group collection folder photo',
    group: 'Edit Your Website',
    tab: 'categories',
    icon: Layers
  },
  {
    id: 'settings',
    title: 'Update Logo & Get In Touch details',
    description: 'Change website logo, phone, WhatsApp, email, address, and export codes',
    keywords: 'logo brand phone whatsapp email address contact company settings gstin iec bank port maps',
    group: 'Account & Settings',
    tab: 'settings',
    icon: Settings
  },
  {
    id: 'quotations',
    title: 'View & reply to quote requests',
    description: 'Adjust pricing, generate proforma invoices, and email buyers',
    keywords: 'quote quotation order rfq inquiry invoice price buyer',
    group: 'Customers & Orders',
    tab: 'quotations',
    icon: FileText
  },
  {
    id: 'chats',
    title: 'Reply to customer messages',
    description: 'Open the live chat inbox and answer website visitors',
    keywords: 'chat message inbox reply support customer conversation',
    group: 'Customers & Orders',
    tab: 'chats',
    icon: MessageCircle
  },
  {
    id: 'blog',
    title: 'Write or approve blog posts & recipes',
    description: 'Publish articles and approve or reject community submissions',
    keywords: 'blog post article recipe approve reject write community',
    group: 'Edit Your Website',
    tab: 'blog',
    icon: BookOpen
  },
  {
    id: 'certificates',
    title: 'Update quality certificates',
    description: 'Manage ISO 22000, HACCP, FSSAI, and Spices Board credentials',
    keywords: 'certificate iso haccp organic quality badge audit',
    group: 'Edit Your Website',
    tab: 'certificates',
    icon: ShieldCheck
  },
  {
    id: 'heritage',
    title: 'Edit Why Richmount & About Us',
    description: 'Update services pillars, stories, milestones, team members, and global ventures',
    keywords: 'about story why richmount services team members ventures heritage farm history mission',
    group: 'Edit Your Website',
    tab: 'heritage',
    icon: Compass
  },
  {
    id: 'faq',
    title: 'Edit FAQ',
    description: 'Add or update frequently asked questions and answers',
    keywords: 'faq question answer help support',
    group: 'Edit Your Website',
    tab: 'faq',
    icon: HelpCircle
  },
  {
    id: 'career',
    title: 'Edit Career & review applicants',
    description: 'Manage open roles and view submitted Career applications',
    keywords: 'career job hiring opening resume applicant',
    group: 'Edit Your Website',
    tab: 'career',
    icon: Briefcase
  },
  {
    id: 'users',
    title: 'Manage Team & Members',
    description: 'Add admin accounts, change passwords, or moderate blog contributors',
    keywords: 'user password login admin staff account block suspend member',
    group: 'Account & Settings',
    tab: 'users',
    icon: Users
  },
  {
    id: 'push',
    title: 'Send buyer announcement',
    description: 'Broadcast harvest alerts or price updates to buyers',
    keywords: 'notification push broadcast alert announcement',
    group: 'Customers & Orders',
    tab: 'push',
    icon: Radio
  },
  {
    id: 'analytics',
    title: 'View Traffic & Reports',
    description: 'Inspect website visitor trends and product demand',
    keywords: 'analytics report stats traffic visitors chart',
    group: 'Account & Settings',
    tab: 'analytics',
    icon: BarChart3
  },
  {
    id: 'database',
    title: 'Hostinger SQL Database & MySQL Export',
    description: 'Export MySQL (.sql) for phpMyAdmin, create SSD backups, or inspect SQL tables',
    keywords: 'database backup download sql mysql phpmyadmin hostinger server storage',
    group: 'Hostinger & SQL',
    tab: 'database',
    icon: Database
  },
  {
    id: 'storefront',
    title: 'Preview live public website',
    description: 'Leave the editor and view the website as a visitor sees it',
    keywords: 'preview live website storefront public view',
    group: 'Shortcut',
    action: 'storefront',
    icon: ExternalLink
  }
];

export const AdminQuickFindModal: React.FC<AdminQuickFindModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenStorefront
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? QUICK_ACTIONS.filter(
        item =>
          item.title.toLowerCase().includes(trimmed) ||
          item.description.toLowerCase().includes(trimmed) ||
          item.keywords.toLowerCase().includes(trimmed)
      )
    : QUICK_ACTIONS.slice(0, 8);

  const handleSelect = (item: QuickActionItem) => {
    if (item.action === 'storefront') {
      onOpenStorefront();
    } else if (item.tab) {
      onNavigate(item.tab);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#0D1A12]/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Find Website Editor"
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-[#DCE5DE] shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E8EFEA]">
          <Search className="w-5 h-5 text-[#4B6353] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type what you want to change (e.g., phone number, add spice, banner)..."
            className="flex-1 text-sm text-[#142419] placeholder-[#7B8E81] bg-transparent focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5A6E60] hover:bg-[#F1F6F2] hover:text-[#142419] transition-colors cursor-pointer"
            aria-label="Close quick find"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-sm font-semibold text-[#142419]">
                No matching sections found
              </p>
              <p className="text-xs text-[#5A6E60] mt-1">
                Try searching for "products", "phone", "banner", "quotes", or "blog".
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F2F6F3]">
              {filtered.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#F5F9F6] transition-colors text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#F1F6F2] text-[#007832] flex items-center justify-center shrink-0 group-hover:bg-[#007832] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#142419] truncate">
                            {item.title}
                          </span>
                          <span className="text-[11px] text-[#6B7F71] shrink-0">
                            · {item.group}
                          </span>
                        </div>
                        <p className="text-xs text-[#5A6E60] truncate mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8DA194] group-hover:text-[#007832] shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Quiet Footer Hint */}
        <div className="px-4 py-2.5 bg-[#F8FAF8] border-t border-[#E8EFEA] flex items-center justify-between text-[11px] text-[#6B7F71]">
          <span>Click any item to jump straight there</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
};
