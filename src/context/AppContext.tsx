import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  SpiceProduct, 
  Category, 
  HeroBanner, 
  Certificate, 
  BlogPost, 
  BlogComment, 
  FAQItem, 
  CareerOpening, 
  QuotationRequest, 
  QuotationItem, 
  CurrentUser, 
  UserRole,
  ChatMessage,
  ChatSession,
  CompanySettings,
  PushNotification,
  AdminAccount,
  JobApplication,
  SocialLink,
  SiteVisibility,
  SiteContent
} from '../types';
import { withBasePath } from '../utils/assetUrl';
import { 
  INITIAL_HERO_BANNERS, 
  INITIAL_CATEGORIES, 
  INITIAL_PRODUCTS, 
  INITIAL_CERTIFICATES, 
  INITIAL_BLOG_POSTS, 
  INITIAL_FAQS, 
  INITIAL_CAREER_OPENINGS, 
  INITIAL_QUOTATION_REQUESTS, 
  INITIAL_USERS,
  INITIAL_ANALYTICS,
  INITIAL_CHAT_SESSIONS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_COMPANY_SETTINGS,
  INITIAL_ADMIN_ACCOUNTS,
  INITIAL_PUSH_NOTIFICATIONS,
  INITIAL_JOB_APPLICATIONS,
  INITIAL_SOCIAL_LINKS,
  INITIAL_SITE_VISIBILITY,
  INITIAL_SITE_CONTENT
} from '../data/initialData';

export type NavPage = 'home' | 'about' | 'categories' | 'products' | 'stories' | 'career' | 'blog' | 'faq' | 'contact' | 'admin';

interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface AppContextType {
  // Navigation & View state
  activePage: NavPage;
  setActivePage: (page: NavPage) => void;
  selectedCategory: string | null;
  setSelectedCategory: (catId: string | null) => void;
  selectedProduct: SpiceProduct | null;
  setSelectedProduct: (prod: SpiceProduct | null) => void;
  selectedBlogPost: BlogPost | null;
  setSelectedBlogPost: (post: BlogPost | null) => void;
  
  // Modals & Triggers
  isQuoteModalOpen: boolean;
  setIsQuoteModalOpen: (open: boolean) => void;
  isCertModalOpen: boolean;
  setIsCertModalOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isWriteBlogOpen: boolean;
  setIsWriteBlogOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  
  // Core Dynamic Data (Admin Editable)
  banners: HeroBanner[];
  setBanners: React.Dispatch<React.SetStateAction<HeroBanner[]>>;
  heroBanners: HeroBanner[];
  updateHeroBanner: (id: string, updated: HeroBanner) => void;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  addCategory: (categoryData: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, updated: Category) => void;
  deleteCategory: (id: string) => void;
  products: SpiceProduct[];
  setProducts: React.Dispatch<React.SetStateAction<SpiceProduct[]>>;
  addProduct: (productData: Omit<SpiceProduct, 'id'>) => void;
  updateProduct: (id: string, updated: SpiceProduct) => void;
  deleteProduct: (id: string) => void;
  certificates: Certificate[];
  setCertificates: React.Dispatch<React.SetStateAction<Certificate[]>>;
  addCertificate: (cert: Omit<Certificate, 'id'>) => void;
  updateCertificate: (id: string, updated: Certificate) => void;
  deleteCertificate: (id: string) => void;
  blogPosts: BlogPost[];
  setBlogPosts: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  updateBlogPost: (id: string, updated: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  approveBlogPost: (postId: string) => void;
  rejectBlogPost: (postId: string, reason?: string) => void;
  deleteCommentFromPost: (postId: string, commentId: string) => void;
  faqs: FAQItem[];
  setFaqs: React.Dispatch<React.SetStateAction<FAQItem[]>>;
  addFAQ: (faq: Omit<FAQItem, 'id'>) => void;
  updateFAQ: (id: string, updated: FAQItem) => void;
  deleteFAQ: (id: string) => void;
  
  // Careers & Job Applications
  careers: CareerOpening[];
  setCareers: React.Dispatch<React.SetStateAction<CareerOpening[]>>;
  careerOpenings: CareerOpening[];
  addCareerOpening: (opening: Omit<CareerOpening, 'id'>) => void;
  updateCareerOpening: (id: string, updated: CareerOpening) => void;
  deleteCareerOpening: (id: string) => void;
  jobApplications: JobApplication[];
  addJobApplication: (app: Omit<JobApplication, 'id' | 'appliedDate' | 'status'>) => void;
  updateJobApplicationStatus: (id: string, status: JobApplication['status']) => void;
  deleteJobApplication: (id: string) => void;

  // Push Notifications
  pushNotifications: PushNotification[];
  sendPushNotification: (notif: Omit<PushNotification, 'id' | 'sentAt' | 'sentBy' | 'deliveredCount' | 'clickRate' | 'status'>) => void;
  deletePushNotification: (id: string) => void;

  // Quotations
  quotations: QuotationRequest[];
  setQuotations: React.Dispatch<React.SetStateAction<QuotationRequest[]>>;
  quotationRequests: QuotationRequest[];
  updateQuotationStatus: (id: string, status: QuotationRequest['status']) => void;
  updateQuotation: (id: string, updated: Partial<QuotationRequest>) => void;
  deleteQuotation: (id: string) => void;
  sendQuotationEmail: (id: string, updatedQuote?: Partial<QuotationRequest>) => Promise<boolean>;
  addHeroBanner: (banner: Omit<HeroBanner, 'id'>) => void;
  deleteHeroBanner: (id: string) => void;
  companySettings: CompanySettings;
  updateCompanySettings: (settings: CompanySettings) => void;
  socialLinks: SocialLink[];
  addSocialLink: (link: Omit<SocialLink, 'id'>) => void;
  updateSocialLink: (id: string, updated: Partial<SocialLink>) => void;
  deleteSocialLink: (id: string) => void;
  toggleSocialLink: (id: string) => void;
  siteVisibility: SiteVisibility;
  updateSiteVisibility: (partial: Partial<SiteVisibility>) => void;
  siteContent: SiteContent;
  updateSiteContent: (next: SiteContent | ((prev: SiteContent) => SiteContent)) => void;
  analytics: typeof INITIAL_ANALYTICS;
  analyticsData: typeof INITIAL_ANALYTICS;
  
  // Auth & Roles & Admin Credentials
  currentUser: CurrentUser;
  setCurrentUser: (user: CurrentUser) => void;
  usersList: CurrentUser[];
  setUsersList: React.Dispatch<React.SetStateAction<CurrentUser[]>>;
  switchUserRole: (role: UserRole) => void;
  loginViewerUser: (email: string, password?: string) => boolean;
  registerViewerUser: (data: { name: string; email: string; password?: string; bio?: string; avatar?: string }) => CurrentUser;
  logoutViewerUser: () => void;
  updateUserStatus: (userId: string, status: 'active' | 'pending' | 'suspended' | 'blocked') => void;
  updateUserRole: (userId: string, role: UserRole) => void;
  deleteUser: (userId: string) => void;
  createUser: (userData: Omit<CurrentUser, 'id'>) => void;
  adminAccounts: AdminAccount[];
  activeAdminAccount: AdminAccount | null;
  adminToken: string | null;
  authFetch: (url: string, options?: RequestInit) => Promise<Response>;
  adminAuthStatus: {
    loading: boolean;
    requiresSetup: boolean;
    usesEnvCredentials: boolean;
    defaultUsernameHint: string;
  };
  refreshAdminAuthStatus: () => Promise<void>;
  isAdminAuthenticated: boolean;
  setIsAdminAuthenticated: (val: boolean) => void;
  loginAdmin: (userId: string, pass: string) => Promise<boolean>;
  setupInitialAdmin: (data: { userId: string; name: string; email: string; password: string }) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => void;
  createAdminAccount: (acc: Omit<AdminAccount, 'id'>) => void;
  updateAdminAccount: (id: string, updated: Partial<AdminAccount>) => void;
  deleteAdminAccount: (id: string) => void;
  changeAdminPassword: (oldPass: string, newPass: string) => Promise<boolean>;
  
  // Quote Builder Cart
  quoteItems: QuotationItem[];
  addToQuote: (product: SpiceProduct, quantity?: number, packaging?: QuotationItem['packagingType'], grind?: QuotationItem['grindPreference']) => void;
  removeFromQuote: (productId: string) => void;
  updateQuoteItemQty: (productId: string, qty: number) => void;
  clearQuoteItems: () => void;
  submitQuotationRequest: (requestData: Omit<QuotationRequest, 'id' | 'createdAt' | 'status'>) => Promise<string>;
  
  // Blog & Community Actions
  addCommentToPost: (postId: string, content: string) => void;
  likePost: (postId: string) => void;
  createBlogPost: (newPost: Omit<BlogPost, 'id' | 'date' | 'comments' | 'likes' | 'views'>) => void;
  
  // Feedback & Toasts
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, 'id'>) => void;
  removeToast: (id: string) => void;
  
  // Live Customer & Admin Chat Desk
  chatSessions: ChatSession[];
  setChatSessions: React.Dispatch<React.SetStateAction<ChatSession[]>>;
  chatMessages: ChatMessage[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  isChatWidgetOpen: boolean;
  setIsChatWidgetOpen: (open: boolean) => void;
  customerIdentifier: string;
  setCustomerIdentifier: (val: string) => void;
  activeChatSession: ChatSession | null;
  startOrResumeCustomerChat: (info: { identifier: string; name?: string; phone?: string; email?: string; company?: string; country?: string }) => ChatSession;
  sendCustomerMessage: (messageText: string, attachments?: { name: string; url: string; size?: string }[]) => void;
  sendAdminMessage: (sessionId: string, messageText: string, attachments?: { name: string; url: string; size?: string }[]) => void;
  updateSessionStatus: (sessionId: string, status: ChatSession['status']) => void;
  updateSessionPriority: (sessionId: string, priority: ChatSession['priority']) => void;
  assignChatSession: (sessionId: string, agentName: string) => void;
  addSessionTag: (sessionId: string, tag: string) => void;
  removeSessionTag: (sessionId: string, tag: string) => void;
  updateSessionAdminNotes: (sessionId: string, notes: string) => void;
  deleteChatSession: (sessionId: string) => void;
  logoutCustomerChat: () => void;
  availableTags: string[];
  addGlobalTag: (tag: string) => void;
  markSessionAsReadByAdmin: (sessionId: string) => void;
  markSessionAsReadByCustomer: (sessionId: string) => void;
  totalUnreadChatCount: number;

  // Quick navigation helper
  navigateToCategory: (catId: string) => void;
  navigateToProduct: (product: SpiceProduct) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function safeStorageGet(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore quota or privacy-mode storage errors
  }
}

function safeStorageRemove(key: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors
  }
}

function safeJsonParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (parsed === null || parsed === undefined) return fallback;
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    return parsed;
  } catch {
    return fallback;
  }
}

function normalizeBannerAssets(list: HeroBanner[]): HeroBanner[] {
  return list.map(b => ({
    ...b,
    imageUrl: withBasePath(b.imageUrl),
    videoUrl: b.videoUrl ? withBasePath(b.videoUrl) : b.videoUrl
  }));
}

function normalizeCategoryAssets(list: Category[]): Category[] {
  return list.map(c => ({ ...c, imageUrl: withBasePath(c.imageUrl) }));
}

function normalizeProductAssets(list: SpiceProduct[]): SpiceProduct[] {
  return list.map(p => ({ ...p, imageUrl: withBasePath(p.imageUrl) }));
}

function normalizeCertificateAssets(list: Certificate[]): Certificate[] {
  return list.map(c => ({
    ...c,
    certificateImageUrl: c.certificateImageUrl ? withBasePath(c.certificateImageUrl) : c.certificateImageUrl
  }));
}

function normalizeBlogAssets(list: BlogPost[]): BlogPost[] {
  return list.map(p => ({
    ...p,
    coverImage: withBasePath(p.coverImage),
    author: p.author ? { ...p.author, avatar: withBasePath(p.author.avatar) } : p.author,
    comments: Array.isArray(p.comments)
      ? p.comments.map(c => ({ ...c, authorAvatar: c.authorAvatar ? withBasePath(c.authorAvatar) : c.authorAvatar }))
      : []
  }));
}

function normalizeCompanyAssets(settings: CompanySettings): CompanySettings {
  return {
    ...settings,
    logoUrl: settings.logoUrl ? withBasePath(settings.logoUrl) : settings.logoUrl
  };
}

function normalizeSiteContentAssets(content: SiteContent): SiteContent {
  return {
    ...content,
    stories: Array.isArray(content.stories)
      ? content.stories.map(s => ({ ...s, image: withBasePath(s.image) }))
      : [],
    teamMembers: Array.isArray(content.teamMembers)
      ? content.teamMembers.map(t => ({ ...t, avatar: withBasePath(t.avatar) }))
      : []
  };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activePage, setActivePage] = useState<NavPage>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<SpiceProduct | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);

  // Modals
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [isCertModalOpen, setIsCertModalOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isWriteBlogOpen, setIsWriteBlogOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Local storage loaded states with fallbacks
  const [banners, setBanners] = useState<HeroBanner[]>(() => {
    const saved = safeStorageGet('richmount_banners');
    if (!saved) return normalizeBannerAssets(INITIAL_HERO_BANNERS);
    try {
      const parsed: HeroBanner[] = JSON.parse(saved);
      if (!Array.isArray(parsed)) return normalizeBannerAssets(INITIAL_HERO_BANNERS);
      const defaultsById = new Map(INITIAL_HERO_BANNERS.map(b => [b.id, b]));
      return normalizeBannerAssets(
        parsed.map(b => {
          const def = defaultsById.get(b.id);
          if (
            def &&
            (!b.imageUrl ||
              b.imageUrl.includes('images.unsplash.com') ||
              (b.videoUrl && b.videoUrl.includes('assets.mixkit.co')))
          ) {
            return {
              ...b,
              imageUrl: def.imageUrl,
              videoUrl: def.videoUrl,
              mediaType: def.mediaType
            };
          }
          return b;
        })
      );
    } catch {
      return normalizeBannerAssets(INITIAL_HERO_BANNERS);
    }
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = safeStorageGet('richmount_categories');
    if (!saved) return normalizeCategoryAssets(INITIAL_CATEGORIES);
    try {
      const parsed: Category[] = JSON.parse(saved);
      if (!Array.isArray(parsed)) return normalizeCategoryAssets(INITIAL_CATEGORIES);
      const defaultsById = new Map(INITIAL_CATEGORIES.map(c => [c.id, c.imageUrl]));
      return normalizeCategoryAssets(
        parsed.map(c => {
          const defaultUrl = defaultsById.get(c.id);
          if (
            defaultUrl &&
            (!c.imageUrl ||
              c.imageUrl.includes('images.unsplash.com') ||
              c.imageUrl.split('?')[0] === defaultUrl.split('?')[0])
          ) {
            return { ...c, imageUrl: defaultUrl };
          }
          return c;
        })
      );
    } catch {
      return normalizeCategoryAssets(INITIAL_CATEGORIES);
    }
  });

  const [products, setProducts] = useState<SpiceProduct[]>(() => {
    const saved = safeStorageGet('richmount_products');
    if (!saved) return normalizeProductAssets(INITIAL_PRODUCTS);
    try {
      const parsed: SpiceProduct[] = JSON.parse(saved);
      if (!Array.isArray(parsed)) return normalizeProductAssets(INITIAL_PRODUCTS);
      const defaultsById = new Map(INITIAL_PRODUCTS.map(p => [p.id, p.imageUrl]));
      return normalizeProductAssets(
        parsed.map(p => {
          const defaultUrl = defaultsById.get(p.id);
          if (
            defaultUrl &&
            (!p.imageUrl ||
              p.imageUrl.includes('images.unsplash.com') ||
              p.imageUrl.split('?')[0] === defaultUrl.split('?')[0])
          ) {
            return { ...p, imageUrl: defaultUrl };
          }
          return p;
        })
      );
    } catch {
      return normalizeProductAssets(INITIAL_PRODUCTS);
    }
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = safeStorageGet('richmount_certificates');
    if (!saved) return normalizeCertificateAssets(INITIAL_CERTIFICATES);
    try {
      const parsed: Certificate[] = JSON.parse(saved);
      if (!Array.isArray(parsed)) return normalizeCertificateAssets(INITIAL_CERTIFICATES);
      const defaultsById = new Map(INITIAL_CERTIFICATES.map(c => [c.id, c.certificateImageUrl]));
      return normalizeCertificateAssets(
        parsed.map(c => {
          const defUrl = defaultsById.get(c.id);
          if (defUrl && (!c.certificateImageUrl || c.certificateImageUrl.includes('images.unsplash.com'))) {
            return { ...c, certificateImageUrl: defUrl };
          }
          return c;
        })
      );
    } catch {
      return normalizeCertificateAssets(INITIAL_CERTIFICATES);
    }
  });

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const saved = safeStorageGet('richmount_blogs');
    if (!saved) return normalizeBlogAssets(INITIAL_BLOG_POSTS);
    try {
      const parsed: BlogPost[] = JSON.parse(saved);
      if (!Array.isArray(parsed)) return normalizeBlogAssets(INITIAL_BLOG_POSTS);
      const defaultsById = new Map(INITIAL_BLOG_POSTS.map(p => [p.id, p]));
      return normalizeBlogAssets(
        parsed.map(p => {
          const def = defaultsById.get(p.id);
          const coverImage =
            def && (!p.coverImage || p.coverImage.includes('images.unsplash.com'))
              ? def.coverImage
              : p.coverImage;
          const authorAvatar =
            p.author?.avatar && p.author.avatar.includes('images.unsplash.com')
              ? def?.author?.avatar || '/images/avatars/avatar-6.svg'
              : p.author?.avatar;
          return {
            ...p,
            coverImage,
            author: p.author ? { ...p.author, avatar: authorAvatar } : p.author
          };
        })
      );
    } catch {
      return normalizeBlogAssets(INITIAL_BLOG_POSTS);
    }
  });

  const [faqs, setFaqs] = useState<FAQItem[]>(() =>
    safeJsonParse(safeStorageGet('richmount_faqs'), INITIAL_FAQS)
  );

  const [careers, setCareers] = useState<CareerOpening[]>(() =>
    safeJsonParse(safeStorageGet('richmount_careers'), INITIAL_CAREER_OPENINGS)
  );

  const [jobApplications, setJobApplications] = useState<JobApplication[]>(() =>
    safeJsonParse(safeStorageGet('richmount_job_applications'), INITIAL_JOB_APPLICATIONS)
  );

  const [pushNotifications, setPushNotifications] = useState<PushNotification[]>(() =>
    safeJsonParse(safeStorageGet('richmount_push_notifications'), INITIAL_PUSH_NOTIFICATIONS)
  );

  const [adminAccounts, setAdminAccounts] = useState<AdminAccount[]>(() =>
    INITIAL_ADMIN_ACCOUNTS.map(a => ({ ...a, avatar: withBasePath(a.avatar) }))
  );

  // Admin auth token & active admin strictly in React memory (never persisted in localStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [activeAdminAccount, setActiveAdminAccount] = useState<AdminAccount | null>(null);
  const [adminAuthStatus, setAdminAuthStatus] = useState({
    loading: true,
    requiresSetup: false,
    usesEnvCredentials: false,
    defaultUsernameHint: 'superadmin'
  });

  const isAdminAuthenticated = Boolean(adminToken && activeAdminAccount);
  const setIsAdminAuthenticated = (val: boolean) => {
    if (!val) {
      setAdminToken(null);
      setActiveAdminAccount(null);
    }
  };

  const [quotations, setQuotations] = useState<QuotationRequest[]>(INITIAL_QUOTATION_REQUESTS);

  const [analytics] = useState(INITIAL_ANALYTICS);

  // Users & Public Viewer Auth
  const [usersList, setUsersList] = useState<CurrentUser[]>(() =>
    INITIAL_USERS.map(u => ({ ...u, avatar: withBasePath(u.avatar) }))
  );
  const [currentUser, setCurrentUser] = useState<CurrentUser>(() => {
    const saved = safeStorageGet('richmount_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.role !== 'super_admin' && parsed.role !== 'export_manager') {
          return { ...parsed, avatar: withBasePath(parsed.avatar || '/images/avatars/avatar-6.svg') };
        }
      } catch {
        // fallback to guest
      }
    }
    return {
      id: 'usr-guest',
      name: 'Guest Visitor',
      email: 'visitor@richmountexim.com',
      role: 'customer',
      avatar: withBasePath('/images/avatars/avatar-6.svg'),
      title: 'Website Visitor',
      status: 'active'
    };
  });

  // Quote cart items
  const [quoteItems, setQuoteItems] = useState<QuotationItem[]>(() =>
    safeJsonParse(safeStorageGet('richmount_quote_items'), [])
  );

  // Live Customer & Admin Chat State
  const [chatSessions, setChatSessions] = useState<ChatSession[]>(INITIAL_CHAT_SESSIONS);

  const [companySettings, setCompanySettings] = useState<CompanySettings>(() =>
    normalizeCompanyAssets(INITIAL_COMPANY_SETTINGS)
  );
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(INITIAL_SOCIAL_LINKS);
  const [siteVisibility, setSiteVisibility] = useState<SiteVisibility>(INITIAL_SITE_VISIBILITY);
  const [siteContent, setSiteContent] = useState<SiteContent>(() =>
    normalizeSiteContentAssets(INITIAL_SITE_CONTENT)
  );

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);

  const [isChatWidgetOpen, setIsChatWidgetOpen] = useState<boolean>(false);
  const [customerIdentifier, setCustomerIdentifierState] = useState<string>(() => {
    return safeStorageGet('richmount_customer_identifier') || '';
  });

  const [availableTags, setAvailableTags] = useState<string[]>(() =>
    safeJsonParse(safeStorageGet('richmount_chat_tags'), [
      'VIP Buyer',
      'Sample Request',
      'Export Quotation',
      'High Curcumin',
      'Basmati Rice',
      'Jebel Ali Port',
      'EU Compliance',
      'Private Label',
      'Payment Inquiry',
      'Urgent',
      'Follow Up',
      'Wholesale Contract',
      'Air Freight',
      'FCL Container'
    ])
  );

  // Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Sync to localStorage safely
  useEffect(() => {
    safeStorageSet('richmount_banners', JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    safeStorageSet('richmount_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    safeStorageSet('richmount_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    safeStorageSet('richmount_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    safeStorageSet('richmount_blogs', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    safeStorageSet('richmount_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    safeStorageSet('richmount_quotations', JSON.stringify(quotations));
  }, [quotations]);

  useEffect(() => {
    safeStorageSet('richmount_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    safeStorageSet('richmount_quote_items', JSON.stringify(quoteItems));
  }, [quoteItems]);

  useEffect(() => {
    safeStorageSet('richmount_chat_sessions', JSON.stringify(chatSessions));
  }, [chatSessions]);

  useEffect(() => {
    safeStorageSet('richmount_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    safeStorageSet('richmount_chat_tags', JSON.stringify(availableTags));
  }, [availableTags]);

  useEffect(() => {
    safeStorageSet('richmount_careers', JSON.stringify(careers));
  }, [careers]);

  useEffect(() => {
    safeStorageSet('richmount_job_applications', JSON.stringify(jobApplications));
  }, [jobApplications]);

  useEffect(() => {
    safeStorageSet('richmount_push_notifications', JSON.stringify(pushNotifications));
  }, [pushNotifications]);

  useEffect(() => {
    safeStorageSet('richmount_admin_accounts', JSON.stringify(adminAccounts));
  }, [adminAccounts]);

  useEffect(() => {
    safeStorageSet('richmount_users_list', JSON.stringify(usersList));
  }, [usersList]);

  // Authenticated fetch helper attaching memory-only Bearer token
  const authFetch = async (url: string, options: RequestInit = {}) => {
    const headers = new Headers(options.headers || {});
    if (adminToken) {
      headers.set('Authorization', `Bearer ${adminToken}`);
    }
    return fetch(url, { ...options, headers });
  };

  // Asynchronous sync with Hostinger SQL Database
  const apiSync = (url: string, method: string = 'GET', body?: any) => {
    try {
      const headers: Record<string, string> = {};
      if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
      }
      if (adminToken) {
        headers['Authorization'] = `Bearer ${adminToken}`;
      }
      fetch(url, {
        method,
        headers: Object.keys(headers).length > 0 ? headers : undefined,
        body: body !== undefined ? JSON.stringify(body) : undefined
      })
        .then(res => {
          if (res.status === 401) {
            console.warn(`[SQL Sync] Unauthorized for ${method} ${url}`);
          }
        })
        .catch(err => {
          console.warn(`[Hostinger SQL Sync] Notice for ${method} ${url}:`, err);
        });
    } catch {
      // Non-blocking
    }
  };

  const refreshAdminAuthStatus = async () => {
    try {
      const res = await fetch('/api/admin/auth/status');
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        setAdminAuthStatus(prev => ({ ...prev, loading: false }));
        return;
      }
      const data = await res.json();
      if (data.success) {
        setAdminAuthStatus({
          loading: false,
          requiresSetup: Boolean(data.requiresSetup),
          usesEnvCredentials: Boolean(data.usesEnvCredentials),
          defaultUsernameHint: data.defaultUsernameHint || 'superadmin'
        });
      } else {
        setAdminAuthStatus(prev => ({ ...prev, loading: false }));
      }
    } catch {
      setAdminAuthStatus(prev => ({ ...prev, loading: false }));
    }
  };

  // Initial bulk hydration directly from Hostinger SQL Database
  useEffect(() => {
    let isMounted = true;
    const fetchDatabaseData = async () => {
      try {
        const res = await fetch('/api/data/all');
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) return;
        const result = await res.json();
        if (result.success && result.data && isMounted) {
          const d = result.data;
          if (Array.isArray(d.categories)) setCategories(normalizeCategoryAssets(d.categories));
          if (Array.isArray(d.products)) setProducts(normalizeProductAssets(d.products));
          if (Array.isArray(d.banners)) setBanners(normalizeBannerAssets(d.banners));
          if (Array.isArray(d.certificates)) setCertificates(normalizeCertificateAssets(d.certificates));
          if (Array.isArray(d.blogPosts)) setBlogPosts(normalizeBlogAssets(d.blogPosts));
          if (Array.isArray(d.quotations)) setQuotations(d.quotations);
          if (Array.isArray(d.users)) {
            setUsersList(d.users.map((u: CurrentUser) => ({ ...u, avatar: withBasePath(u.avatar) })));
          }
          if (Array.isArray(d.adminAccounts)) {
            setAdminAccounts(d.adminAccounts.map((a: AdminAccount) => ({ ...a, avatar: withBasePath(a.avatar) })));
          }
          if (Array.isArray(d.faqs)) setFaqs(d.faqs);
          if (Array.isArray(d.careers)) setCareers(d.careers);
          if (Array.isArray(d.jobApplications)) setJobApplications(d.jobApplications);
          if (Array.isArray(d.chatSessions)) setChatSessions(d.chatSessions);
          if (Array.isArray(d.chatMessages)) setChatMessages(d.chatMessages);
          if (d.companySettings) {
            setCompanySettings(normalizeCompanyAssets({ ...INITIAL_COMPANY_SETTINGS, ...d.companySettings }));
          }
          if (Array.isArray(d.pushNotifications)) setPushNotifications(d.pushNotifications);
          if (Array.isArray(d.socialLinks)) setSocialLinks(d.socialLinks);
          if (d.siteVisibility) setSiteVisibility({ ...INITIAL_SITE_VISIBILITY, ...d.siteVisibility });
          if (d.siteContent) {
            setSiteContent(normalizeSiteContentAssets({ ...INITIAL_SITE_CONTENT, ...d.siteContent }));
          }
        }
      } catch (e) {
        console.warn('Backend database initial hydration deferred:', e);
      }
    };
    fetchDatabaseData();
    refreshAdminAuthStatus();
    return () => { isMounted = false; };
  }, []);

  const setCustomerIdentifier = (id: string) => {
    setCustomerIdentifierState(id);
    if (id) {
      safeStorageSet('richmount_customer_identifier', id);
    } else {
      safeStorageRemove('richmount_customer_identifier');
    }
  };

  const addToast = (toast: Omit<ToastNotification, 'id'>) => {
    const id = 't-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7);
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const switchUserRole = (role: UserRole) => {
    const matched = usersList.find(u => u.role === role) || {
      id: 'usr-guest',
      name: role === 'super_admin' ? 'Super Administrator' : 'Guest Member',
      email: `${role}@richmountspices.com`,
      role: role,
      avatar: '/images/avatars/avatar-1.svg',
      title: 'Richmount Spices Team'
    };
    setCurrentUser(matched);
    addToast({
      type: 'info',
      title: 'Active Persona Switched',
      message: `Now viewing as ${matched.name} (${role.replace('_', ' ').toUpperCase()}).`
    });
  };

  const loginViewerUser = (email: string, password?: string): boolean => {
    const trimmed = email.trim().toLowerCase();
    const matched = usersList.find(u => u.email.toLowerCase() === trimmed);
    if (matched) {
      if (matched.status === 'suspended' || matched.status === 'blocked') {
        addToast({
          type: 'error',
          title: 'Account Suspended',
          message: 'Your account has been deactivated or blocked by an administrator.'
        });
        return false;
      }
      setCurrentUser(matched);
      safeStorageSet('richmount_user', JSON.stringify(matched));
      setIsAuthModalOpen(false);
      addToast({
        type: 'success',
        title: 'Welcome Back!',
        message: `Logged in as ${matched.name}.`
      });
      return true;
    }

    // Auto-create community customer account if signing in first time
    const newViewer: CurrentUser = {
      id: 'usr-' + Date.now(),
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email: trimmed,
      role: 'customer',
      password: password || 'password123',
      avatar: withBasePath('/images/avatars/avatar-6.svg'),
      title: 'Community Member & Culinary Reader',
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      postsCount: 0
    };
    setUsersList(prev => [...prev, newViewer]);
    setCurrentUser(newViewer);
    safeStorageSet('richmount_user', JSON.stringify(newViewer));
    setIsAuthModalOpen(false);
    addToast({
      type: 'success',
      title: 'Account Created & Logged In',
      message: `Welcome to Richmount Spices, ${newViewer.name}!`
    });
    return true;
  };

  const registerViewerUser = (data: { name: string; email: string; password?: string; bio?: string; avatar?: string }): CurrentUser => {
    const trimmed = data.email.trim().toLowerCase();
    const existing = usersList.find(u => u.email.toLowerCase() === trimmed);
    if (existing) {
      if (existing.status === 'suspended' || existing.status === 'blocked') {
        addToast({
          type: 'error',
          title: 'Account Suspended',
          message: 'This email is associated with a suspended account.'
        });
        return existing;
      }
      setCurrentUser(existing);
      safeStorageSet('richmount_user', JSON.stringify(existing));
      setIsAuthModalOpen(false);
      addToast({
        type: 'info',
        title: 'Existing Account Recognized',
        message: `Logged in as ${existing.name}.`
      });
      return existing;
    }

    const newViewer: CurrentUser = {
      id: 'usr-' + Date.now(),
      name: data.name.trim() || trimmed.split('@')[0],
      email: trimmed,
      role: 'customer',
      password: data.password || 'password123',
      avatar: withBasePath(data.avatar || '/images/avatars/avatar-6.svg'),
      title: 'Community Contributor & Culinary Reader',
      bio: data.bio || '',
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      postsCount: 0
    };

    setUsersList(prev => [...prev, newViewer]);
    setCurrentUser(newViewer);
    safeStorageSet('richmount_user', JSON.stringify(newViewer));
    setIsAuthModalOpen(false);
    addToast({
      type: 'success',
      title: 'Registration Complete!',
      message: `Welcome aboard, ${newViewer.name}! You can now submit recipes and stories.`
    });
    return newViewer;
  };

  const logoutViewerUser = () => {
    const guestUser: CurrentUser = {
      id: 'usr-guest-' + Date.now(),
      name: 'Guest Viewer',
      email: 'guest@richmountspices.com',
      role: 'customer',
      avatar: withBasePath('/images/avatars/avatar-6.svg'),
      title: 'Guest Reader',
      status: 'active'
    };
    setCurrentUser(guestUser);
    safeStorageSet('richmount_user', JSON.stringify(guestUser));
    addToast({
      type: 'info',
      title: 'Signed Out',
      message: 'You are now browsing as a guest reader.'
    });
  };

  const updateUserStatus = (userId: string, status: 'active' | 'pending' | 'suspended' | 'blocked') => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, status } : u));
    if (currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, status }));
    }
    apiSync(`/api/users/${userId}`, 'PUT', { status });
    addToast({
      type: 'success',
      title: 'User Status Updated',
      message: `Account status updated to ${status.toUpperCase()}.`
    });
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role } : u));
    if (currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, role }));
    }
    apiSync(`/api/users/${userId}`, 'PUT', { role });
    addToast({
      type: 'success',
      title: 'User Role Updated',
      message: `User role changed to ${role.replace('_', ' ').toUpperCase()}.`
    });
  };

  const deleteUser = (userId: string) => {
    if (userId === currentUser.id) {
      addToast({
        type: 'error',
        title: 'Action Prohibited',
        message: 'Cannot delete the currently active user account.'
      });
      return;
    }
    setUsersList(prev => prev.filter(u => u.id !== userId));
    apiSync(`/api/users/${userId}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'User Account Deleted',
      message: 'User profile and credentials have been permanently removed.'
    });
  };

  const createUser = (userData: Omit<CurrentUser, 'id'>) => {
    const newUser: CurrentUser = {
      ...userData,
      id: 'usr-' + Date.now(),
      joinedDate: userData.joinedDate || new Date().toISOString().split('T')[0],
      status: userData.status || 'active',
      postsCount: userData.postsCount || 0
    };
    setUsersList(prev => [...prev, newUser]);
    apiSync('/api/users', 'POST', newUser);
    addToast({
      type: 'success',
      title: 'User Account Created',
      message: `Profile created for ${newUser.name}.`
    });
  };

  const addToQuote = (
    product: SpiceProduct, 
    quantity = product.minOrderQtyKg || 5, 
    packaging: QuotationItem['packagingType'] = '25kg Multi-wall Kraft Bag', 
    grind: QuotationItem['grindPreference'] = 'Whole'
  ) => {
    setQuoteItems(prev => {
      const existingIndex = prev.findIndex(item => item.productId === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantityKg += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          origin: product.origin,
          quantityKg: quantity,
          packagingType: packaging,
          grindPreference: grind,
          estimatedUnitPrice: product.pricePerKgEstimate
        }
      ];
    });

    addToast({
      type: 'success',
      title: 'Added to Quotation List',
      message: `${quantity}kg of ${product.name} added to your inquiry draft.`
    });
  };

  const removeFromQuote = (productId: string) => {
    setQuoteItems(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuoteItemQty = (productId: string, qty: number) => {
    setQuoteItems(prev => prev.map(item => item.productId === productId ? { ...item, quantityKg: Math.max(1, qty) } : item));
  };

  const clearQuoteItems = () => {
    setQuoteItems([]);
  };

  const submitQuotationRequest = async (requestData: Omit<QuotationRequest, 'id' | 'createdAt' | 'status'>): Promise<string> => {
    const newId = `Q-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newRequest: QuotationRequest = {
      ...requestData,
      id: newId,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Pending',
      quotedTotal: requestData.items.reduce((acc, item) => acc + (item.quantityKg * item.estimatedUnitPrice), 0)
    };

    setQuotations(prev => [newRequest, ...prev]);
    apiSync('/api/quotations', 'POST', newRequest);
    clearQuoteItems();
    setIsQuoteModalOpen(false);

    addToast({
      type: 'success',
      title: 'Quotation Request Submitted!',
      message: `Your inquiry #${newId} has been sent to our global export desk.`
    });

    return newId;
  };

  const addCommentToPost = (postId: string, content: string) => {
    if (!content.trim()) return;
    const newComment: BlogComment = {
      id: 'c-' + Date.now(),
      postId,
      authorName: currentUser.name,
      authorEmail: currentUser.email,
      authorRole: currentUser.role,
      authorAvatar: currentUser.avatar,
      content,
      createdAt: 'Just now',
      likes: 0,
      approved: true
    };

    setBlogPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [newComment, ...post.comments]
        };
      }
      return post;
    }));

    if (selectedBlogPost && selectedBlogPost.id === postId) {
      setSelectedBlogPost(prev => prev ? { ...prev, comments: [newComment, ...prev.comments] } : null);
    }

    addToast({
      type: 'success',
      title: 'Comment Published',
      message: 'Thank you for sharing your culinary insight!'
    });
  };

  const likePost = (postId: string) => {
    setBlogPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
    if (selectedBlogPost && selectedBlogPost.id === postId) {
      setSelectedBlogPost(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
  };

  const createBlogPost = (newPostData: Omit<BlogPost, 'id' | 'date' | 'comments' | 'likes' | 'views'>) => {
    const id = 'blog-' + Date.now();
    const isAdmin = currentUser.role === 'super_admin' || currentUser.role === 'export_manager';
    const postStatus: BlogPost['status'] = newPostData.status || (isAdmin ? 'published' : 'pending');

    const newPost: BlogPost = {
      ...newPostData,
      id,
      date: new Date().toISOString().split('T')[0],
      comments: [],
      likes: 1,
      views: 1,
      status: postStatus,
      submittedByUserId: currentUser.id,
      submittedAt: new Date().toISOString()
    };

    setBlogPosts(prev => [newPost, ...prev]);
    apiSync('/api/blogs', 'POST', newPost);
    setIsWriteBlogOpen(false);
    setSelectedBlogPost(newPost);
    setActivePage('blog');

    // Update author post count in usersList
    setUsersList(prev => prev.map(u => u.id === currentUser.id ? { ...u, postsCount: (u.postsCount || 0) + 1 } : u));
    apiSync(`/api/users/${currentUser.id}`, 'PUT', { postsCount: (currentUser.postsCount || 0) + 1 });

    if (postStatus === 'published') {
      addToast({
        type: 'success',
        title: 'Article Published Successfully!',
        message: `"${newPost.title}" is now live on the Richmount Spices Culinary Hub.`
      });
    } else {
      addToast({
        type: 'info',
        title: 'Story Submitted for Editorial Review!',
        message: `"${newPost.title}" was submitted to Richmount administrators. Once approved, it will be published live.`
      });
    }
  };

  const approveBlogPost = (postId: string) => {
    setBlogPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          status: 'published',
          approvedAt: new Date().toISOString(),
          approvedBy: activeAdminAccount?.name || currentUser.name || 'Richmount Admin',
          rejectionReason: undefined
        };
      }
      return p;
    }));
    if (selectedBlogPost && selectedBlogPost.id === postId) {
      setSelectedBlogPost(prev => prev ? { ...prev, status: 'published', rejectionReason: undefined } : null);
    }
    apiSync(`/api/blogs/${postId}/approve`, 'POST', { approvedBy: activeAdminAccount?.name || currentUser.name });
    addToast({
      type: 'success',
      title: 'Blog Post Approved!',
      message: 'Article is now published live on the community blog.'
    });
  };

  const rejectBlogPost = (postId: string, reason?: string) => {
    const defaultReason = reason || 'Does not comply with community guidelines or recipe accuracy standards.';
    setBlogPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          status: 'rejected',
          rejectionReason: defaultReason
        };
      }
      return p;
    }));
    if (selectedBlogPost && selectedBlogPost.id === postId) {
      setSelectedBlogPost(prev => prev ? { ...prev, status: 'rejected', rejectionReason: defaultReason } : null);
    }
    apiSync(`/api/blogs/${postId}/reject`, 'POST', { reason: defaultReason });
    addToast({
      type: 'info',
      title: 'Blog Post Rejected',
      message: 'The submission has been marked as rejected with reason noted.'
    });
  };

  const updateHeroBanner = (id: string, updated: HeroBanner) => {
    setBanners(prev => prev.map(b => b.id === id ? updated : b));
    apiSync(`/api/banners/${id}`, 'PUT', updated);
  };

  const addProduct = (productData: Omit<SpiceProduct, 'id'>) => {
    const newProduct: SpiceProduct = {
      ...productData,
      id: 'prod-' + Date.now()
    };
    setProducts(prev => [newProduct, ...prev]);
    apiSync('/api/products', 'POST', newProduct);
    addToast({
      type: 'success',
      title: 'Botanical Added',
      message: `${newProduct.name} has been added to the export inventory.`
    });
  };

  const updateProduct = (id: string, updated: SpiceProduct) => {
    setProducts(prev => prev.map(p => p.id === id ? updated : p));
    apiSync(`/api/products/${id}`, 'PUT', updated);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    apiSync(`/api/products/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Botanical Removed',
      message: 'Product SKU has been deleted from catalog.'
    });
  };

  const updateQuotationStatus = (id: string, status: QuotationRequest['status']) => {
    setQuotations(prev => prev.map(q => q.id === id ? { ...q, status } : q));
    apiSync(`/api/quotations/${id}`, 'PUT', { status });
    addToast({
      type: 'success',
      title: 'Quotation Updated',
      message: `Inquiry #${id} status changed to ${status}.`
    });
  };

  const updateQuotation = (id: string, updated: Partial<QuotationRequest>) => {
    setQuotations(prev => prev.map(q => {
      if (q.id === id) {
        const merged = { ...q, ...updated };
        // If items are provided, auto-calculate subtotal and total
        if (updated.items) {
          const subtotal = updated.items.reduce((acc, item) => {
            const unitP = item.negotiatedUnitPrice !== undefined ? item.negotiatedUnitPrice : item.estimatedUnitPrice;
            return acc + (item.quantityKg * unitP);
          }, 0);
          merged.subtotal = subtotal;
          const discountVal = merged.discountPercentage ? (subtotal * merged.discountPercentage) / 100 : 0;
          const freight = merged.freightCharges || 0;
          const insurance = merged.insuranceCharges || 0;
          const tax = merged.taxAmount || 0;
          merged.quotedTotal = Math.max(0, subtotal - discountVal + freight + insurance + tax);
        }
        apiSync(`/api/quotations/${id}`, 'PUT', merged);
        return merged;
      }
      return q;
    }));
    addToast({
      type: 'success',
      title: 'Quotation Pricing Saved',
      message: `Inquiry #${id} details and prices have been updated.`
    });
  };

  const deleteQuotation = (id: string) => {
    setQuotations(prev => prev.filter(q => q.id !== id));
    apiSync(`/api/quotations/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Quotation Removed',
      message: `Inquiry #${id} deleted from system.`
    });
  };

  const sendQuotationEmail = async (id: string, updatedQuote?: Partial<QuotationRequest>): Promise<boolean> => {
    const timestamp = new Date().toISOString();
    setQuotations(prev => prev.map(q => {
      if (q.id === id) {
        const merged: QuotationRequest = {
          ...q,
          ...(updatedQuote || {}),
          status: 'Quoted',
          quoteSentAt: timestamp
        };
        apiSync(`/api/quotations/${id}`, 'PUT', merged);
        return merged;
      }
      return q;
    }));

    addToast({
      type: 'success',
      title: 'Official Quotation Saved & Sent!',
      message: `Export Proforma Invoice and updated rate breakdown synced to SQL.`
    });
    return true;
  };

  const addHeroBanner = (bannerData: Omit<HeroBanner, 'id'>) => {
    const newBanner: HeroBanner = {
      ...bannerData,
      id: 'banner-' + Date.now()
    };
    setBanners(prev => [...prev, newBanner]);
    apiSync('/api/banners', 'POST', newBanner);
    addToast({
      type: 'success',
      title: 'Home Banner Added',
      message: `${newBanner.title} saved to SQL and live on website.`
    });
  };

  const deleteHeroBanner = (id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    apiSync(`/api/banners/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Home Banner Removed',
      message: 'Banner slot has been removed from SQL.'
    });
  };

  const addCertificate = (certData: Omit<Certificate, 'id'>) => {
    const newCert: Certificate = {
      ...certData,
      id: 'cert-' + Date.now()
    };
    setCertificates(prev => [...prev, newCert]);
    apiSync('/api/certificates', 'POST', newCert);
    addToast({
      type: 'success',
      title: 'Quality Certificate Added',
      message: `${newCert.title} saved to SQL accreditation registry.`
    });
  };

  const updateCertificate = (id: string, updated: Certificate) => {
    setCertificates(prev => prev.map(c => c.id === id ? updated : c));
    apiSync(`/api/certificates/${id}`, 'PUT', updated);
    addToast({
      type: 'success',
      title: 'Certificate Updated',
      message: `${updated.title} details updated in SQL.`
    });
  };

  const deleteCertificate = (id: string) => {
    setCertificates(prev => prev.filter(c => c.id !== id));
    apiSync(`/api/certificates/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Certificate Removed',
      message: 'Certificate removed from registry.'
    });
  };

  const addFAQ = (faqData: Omit<FAQItem, 'id'>) => {
    const newFaq: FAQItem = {
      ...faqData,
      id: 'faq-' + Date.now()
    };
    setFaqs(prev => [...prev, newFaq]);
    apiSync('/api/faqs', 'POST', newFaq);
    addToast({
      type: 'success',
      title: 'FAQ Added',
      message: 'Question saved to SQL knowledge center.'
    });
  };

  const updateFAQ = (id: string, updated: FAQItem) => {
    setFaqs(prev => prev.map(f => f.id === id ? updated : f));
    apiSync(`/api/faqs/${id}`, 'PUT', updated);
    addToast({
      type: 'success',
      title: 'FAQ Updated',
      message: 'Question & answer updated in SQL.'
    });
  };

  const deleteFAQ = (id: string) => {
    setFaqs(prev => prev.filter(f => f.id !== id));
    apiSync(`/api/faqs/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'FAQ Removed',
      message: 'FAQ item deleted from SQL.'
    });
  };

  const updateBlogPost = (id: string, updated: BlogPost) => {
    setBlogPosts(prev => prev.map(p => p.id === id ? updated : p));
    apiSync(`/api/blogs/${id}`, 'PUT', updated);
    addToast({
      type: 'success',
      title: 'Article Updated',
      message: `"${updated.title}" updated in SQL.`
    });
  };

  const deleteBlogPost = (id: string) => {
    setBlogPosts(prev => prev.filter(p => p.id !== id));
    apiSync(`/api/blogs/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Article Deleted',
      message: 'Blog post has been removed.'
    });
  };

  const updateCompanySettings = (settings: CompanySettings) => {
    setCompanySettings(settings);
    apiSync('/api/settings', 'PUT', settings);
    addToast({
      type: 'success',
      title: 'Company & Brand Saved',
      message: 'Logo, contact info, and export details updated across the website.'
    });
  };

  // Social Media Links (SQL-synced)
  const addSocialLink = (linkData: Omit<SocialLink, 'id'>) => {
    const newLink: SocialLink = {
      ...linkData,
      id: 'soc-' + Date.now()
    };
    setSocialLinks(prev => [...prev, newLink].sort((a, b) => a.sortOrder - b.sortOrder));
    apiSync('/api/social-links', 'POST', newLink);
    addToast({
      type: 'success',
      title: 'Social Media Link Added',
      message: `${newLink.label} is now synced to the website.`
    });
  };

  const updateSocialLink = (id: string, updated: Partial<SocialLink>) => {
    setSocialLinks(prev =>
      prev
        .map(s => (s.id === id ? { ...s, ...updated } : s))
        .sort((a, b) => a.sortOrder - b.sortOrder)
    );
    apiSync(`/api/social-links/${id}`, 'PUT', updated);
    addToast({
      type: 'success',
      title: 'Social Link Updated',
      message: 'Changes saved to SQL and live on website.'
    });
  };

  const deleteSocialLink = (id: string) => {
    setSocialLinks(prev => prev.filter(s => s.id !== id));
    apiSync(`/api/social-links/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Social Link Removed',
      message: 'Removed from Contact & Footer.'
    });
  };

  const toggleSocialLink = (id: string) => {
    const target = socialLinks.find(s => s.id === id);
    if (!target) return;
    const nextEnabled = !target.enabled;
    setSocialLinks(prev => prev.map(s => (s.id === id ? { ...s, enabled: nextEnabled } : s)));
    apiSync(`/api/social-links/${id}`, 'PUT', { enabled: nextEnabled });
    addToast({
      type: 'info',
      title: `${target.label} ${nextEnabled ? 'Enabled' : 'Disabled'}`,
      message: `${target.label} icon is now ${nextEnabled ? 'visible' : 'hidden'} on the website.`
    });
  };

  // Site Section Visibility Toggles (SQL-synced)
  const updateSiteVisibility = (partial: Partial<SiteVisibility>) => {
    setSiteVisibility(prev => {
      const next = { ...prev, ...partial };
      apiSync('/api/site-visibility', 'PUT', next);
      return next;
    });
  };

  // Dynamic Site Content (Why Richmount, Stories, Milestones, Team, Ventures — SQL-synced)
  const updateSiteContent = (nextOrUpdater: SiteContent | ((prev: SiteContent) => SiteContent)) => {
    setSiteContent(prev => {
      const next = typeof nextOrUpdater === 'function' ? nextOrUpdater(prev) : nextOrUpdater;
      apiSync('/api/site-content', 'PUT', next);
      return next;
    });
  };

  const deleteCommentFromPost = (postId: string, commentId: string) => {
    setBlogPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: post.comments.filter(c => c.id !== commentId)
        };
      }
      return post;
    }));
    if (selectedBlogPost && selectedBlogPost.id === postId) {
      setSelectedBlogPost(prev => prev ? {
        ...prev,
        comments: prev.comments.filter(c => c.id !== commentId)
      } : null);
    }
    addToast({
      type: 'info',
      title: 'Comment Removed',
      message: 'The comment was moderated and deleted.'
    });
  };

  const addCategory = (categoryData: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...categoryData,
      id: 'cat-' + Date.now()
    };
    setCategories(prev => [...prev, newCategory]);
    apiSync('/api/categories', 'POST', newCategory);
    addToast({
      type: 'success',
      title: 'Category Created',
      message: `${newCategory.name} has been added to the catalog.`
    });
  };

  const updateCategory = (id: string, updated: Category) => {
    setCategories(prev => prev.map(c => c.id === id ? updated : c));
    apiSync(`/api/categories/${id}`, 'PUT', updated);
    addToast({
      type: 'success',
      title: 'Category Updated',
      message: `${updated.name} category has been updated.`
    });
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    apiSync(`/api/categories/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Category Removed',
      message: 'Category has been deleted from catalog.'
    });
  };

  const navigateToCategory = (catId: string) => {
    setSelectedCategory(catId);
    setSelectedProduct(null);
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProduct = (product: SpiceProduct) => {
    setSelectedProduct(product);
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Active Customer Session derived from customerIdentifier
  const activeChatSession = chatSessions.find(
    s => s.contactIdentifier.toLowerCase() === customerIdentifier.toLowerCase() ||
         (s.customerEmail && s.customerEmail.toLowerCase() === customerIdentifier.toLowerCase()) ||
         (s.customerPhone && s.customerPhone.replace(/[\s\-\(\)]/g, '') === customerIdentifier.replace(/[\s\-\(\)]/g, ''))
  ) || null;

  const totalUnreadChatCount = chatSessions.reduce((acc, s) => acc + (s.unreadAdminCount || 0), 0);

  const addGlobalTag = (tag: string) => {
    const trimmed = tag.trim();
    if (!trimmed) return;
    if (!availableTags.includes(trimmed)) {
      setAvailableTags(prev => [...prev, trimmed]);
    }
  };

  const startOrResumeCustomerChat = (info: {
    identifier: string;
    name?: string;
    phone?: string;
    email?: string;
    company?: string;
    country?: string;
  }): ChatSession => {
    const cleanId = info.identifier.trim();
    setCustomerIdentifier(cleanId);

    const isEmail = cleanId.includes('@');
    const existing = chatSessions.find(
      s => s.contactIdentifier.toLowerCase() === cleanId.toLowerCase() ||
           (s.customerEmail && s.customerEmail.toLowerCase() === cleanId.toLowerCase()) ||
           (s.customerPhone && s.customerPhone.replace(/[\s\-\(\)]/g, '') === cleanId.replace(/[\s\-\(\)]/g, ''))
    );

    if (existing) {
      const updated: ChatSession = {
        ...existing,
        customerName: info.name?.trim() || existing.customerName,
        customerCompany: info.company?.trim() || existing.customerCompany,
        customerCountry: info.country?.trim() || existing.customerCountry,
        customerEmail: info.email?.trim() || (isEmail ? cleanId : existing.customerEmail),
        customerPhone: info.phone?.trim() || (!isEmail ? cleanId : existing.customerPhone),
        unreadCustomerCount: 0,
        updatedAt: new Date().toISOString()
      };
      setChatSessions(prev => prev.map(s => s.id === existing.id ? updated : s));
      addToast({
        type: 'success',
        title: 'Chat History Retrieved',
        message: `Welcome back, ${updated.customerName}! Your previous export inquiry history has been loaded.`
      });
      return updated;
    }

    const newSessionId = 'chat-sess-' + Date.now();
    const newSession: ChatSession = {
      id: newSessionId,
      contactIdentifier: cleanId,
      customerName: info.name?.trim() || (isEmail ? cleanId.split('@')[0] : `Buyer ${cleanId.slice(-4)}`),
      customerEmail: info.email?.trim() || (isEmail ? cleanId : undefined),
      customerPhone: info.phone?.trim() || (!isEmail ? cleanId : undefined),
      customerCompany: info.company?.trim() || 'Wholesale Buyer',
      customerCountry: info.country?.trim() || 'International',
      status: 'open',
      priority: 'normal',
      tags: ['New Inquiry', 'Awaiting Agent'],
      adminNotes: '',
      assignedAgent: 'Richmount Export Desk',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastMessageText: 'Chat session started.',
      lastMessageTime: new Date().toISOString(),
      unreadAdminCount: 1,
      unreadCustomerCount: 0
    };

    const welcomeMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sessionId: newSessionId,
      sender: 'admin',
      senderName: 'Richmount Export Desk',
      senderAvatar: '/images/avatars/avatar-1.svg',
      message: `Hello ${newSession.customerName}! 🌿 Welcome to Richmount Spices Export Desk. We specialize in ISO 22000 & HACCP certified whole spices, fine ground powders, pulses, and Basmati rice. How may we assist your trade inquiry today?`,
      timestamp: new Date().toISOString(),
      read: true
    };

    setChatSessions(prev => [newSession, ...prev]);
    setChatMessages(prev => [...prev, welcomeMsg]);
    addToast({
      type: 'success',
      title: 'Chat Session Connected',
      message: `Live support desk connected with reference ${cleanId}.`
    });
    return newSession;
  };

  const sendCustomerMessage = (
    messageText: string,
    attachments?: { name: string; url: string; size?: string }[]
  ) => {
    if (!messageText.trim() && (!attachments || attachments.length === 0)) return;
    if (!activeChatSession) return;

    const newMsg: ChatMessage = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5),
      sessionId: activeChatSession.id,
      sender: 'customer',
      senderName: activeChatSession.customerName || 'Inquiring Buyer',
      message: messageText.trim(),
      timestamp: new Date().toISOString(),
      attachments,
      read: false
    };

    setChatMessages(prev => [...prev, newMsg]);

    setChatSessions(prev => prev.map(s => {
      if (s.id === activeChatSession.id) {
        return {
          ...s,
          lastMessageText: messageText.trim() || 'Sent an attachment',
          lastMessageTime: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          unreadAdminCount: (s.unreadAdminCount || 0) + 1,
          status: s.status === 'resolved' ? 'open' : s.status
        };
      }
      return s;
    }));

    const lower = messageText.toLowerCase();
    if (lower.includes('price') || lower.includes('quote') || lower.includes('fob') || lower.includes('cif') || lower.includes('moq') || lower.includes('sample') || lower.includes('turmeric') || lower.includes('certificate')) {
      setTimeout(() => {
        const autoReply: ChatMessage = {
          id: 'msg-auto-' + Date.now(),
          sessionId: activeChatSession.id,
          sender: 'admin',
          senderName: 'Export Desk Assistant',
          senderAvatar: '/images/avatars/avatar-2.svg',
          message: `Thank you for your message! Our export trade manager has logged your inquiry regarding "${messageText.slice(0, 35)}...". We are preparing verified batch specifications and current port FOB/CIF quotations. An agent will be with you shortly.`,
          timestamp: new Date().toISOString(),
          read: false
        };
        setChatMessages(msgs => [...msgs, autoReply]);
        setChatSessions(sess => sess.map(s => s.id === activeChatSession.id ? {
          ...s,
          lastMessageText: autoReply.message,
          lastMessageTime: autoReply.timestamp,
          unreadCustomerCount: (s.unreadCustomerCount || 0) + 1
        } : s));
      }, 1400);
    }
  };

  const sendAdminMessage = (
    sessionId: string,
    messageText: string,
    attachments?: { name: string; url: string; size?: string }[]
  ) => {
    if (!messageText.trim() && (!attachments || attachments.length === 0)) return;

    const newMsg: ChatMessage = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5),
      sessionId,
      sender: 'admin',
      senderName: currentUser.name || 'Richmount Export Desk',
      senderAvatar: currentUser.avatar || '/images/avatars/avatar-1.svg',
      message: messageText.trim(),
      timestamp: new Date().toISOString(),
      attachments,
      read: false
    };

    setChatMessages(prev => [...prev, newMsg]);

    setChatSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        return {
          ...s,
          lastMessageText: messageText.trim() || 'Sent an attachment',
          lastMessageTime: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          unreadCustomerCount: (s.unreadCustomerCount || 0) + 1,
          status: s.status === 'open' ? 'pending' : s.status
        };
      }
      return s;
    }));

    addToast({
      type: 'success',
      title: 'Reply Sent',
      message: 'Message delivered to buyer live session.'
    });
  };

  const updateSessionStatus = (sessionId: string, status: ChatSession['status']) => {
    setChatSessions(prev => prev.map(s => s.id === sessionId ? { ...s, status, updatedAt: new Date().toISOString() } : s));
    addToast({
      type: 'info',
      title: 'Chat Status Updated',
      message: `Session marked as ${status.toUpperCase()}.`
    });
  };

  const updateSessionPriority = (sessionId: string, priority: ChatSession['priority']) => {
    setChatSessions(prev => prev.map(s => s.id === sessionId ? { ...s, priority, updatedAt: new Date().toISOString() } : s));
  };

  const addSessionTag = (sessionId: string, tag: string) => {
    const cleanTag = tag.trim();
    if (!cleanTag) return;
    addGlobalTag(cleanTag);
    setChatSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        if (s.tags.includes(cleanTag)) return s;
        return {
          ...s,
          tags: [...s.tags, cleanTag],
          updatedAt: new Date().toISOString()
        };
      }
      return s;
    }));
    addToast({
      type: 'success',
      title: 'Tag Added',
      message: `Tag "${cleanTag}" attached to chat reference.`
    });
  };

  const removeSessionTag = (sessionId: string, tag: string) => {
    setChatSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        return {
          ...s,
          tags: s.tags.filter(t => t !== tag),
          updatedAt: new Date().toISOString()
        };
      }
      return s;
    }));
  };

  const updateSessionAdminNotes = (sessionId: string, notes: string) => {
    setChatSessions(prev => prev.map(s => s.id === sessionId ? { ...s, adminNotes: notes, updatedAt: new Date().toISOString() } : s));
  };

  const deleteChatSession = (sessionId: string) => {
    setChatSessions(prev => prev.filter(s => s.id !== sessionId));
    setChatMessages(prev => prev.filter(m => m.sessionId !== sessionId));
    if (activeChatSession && activeChatSession.id === sessionId) {
      logoutCustomerChat();
    }
    addToast({
      type: 'info',
      title: 'Chat Deleted',
      message: 'Chat session and message logs have been removed.'
    });
  };

  const logoutCustomerChat = () => {
    setCustomerIdentifier('');
  };

  const markSessionAsReadByAdmin = (sessionId: string) => {
    setChatSessions(prev => prev.map(s => s.id === sessionId ? { ...s, unreadAdminCount: 0 } : s));
    setChatMessages(prev => prev.map(m => m.sessionId === sessionId && m.sender === 'customer' ? { ...m, read: true } : m));
  };

  const markSessionAsReadByCustomer = (sessionId: string) => {
    setChatSessions(prev => prev.map(s => s.id === sessionId ? { ...s, unreadCustomerCount: 0 } : s));
    setChatMessages(prev => prev.map(m => m.sessionId === sessionId && m.sender === 'admin' ? { ...m, read: true } : m));
  };

  const assignChatSession = (sessionId: string, agentName: string) => {
    setChatSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        return {
          ...s,
          assignedAgent: agentName,
          updatedAt: new Date().toISOString()
        };
      }
      return s;
    }));
    addToast({
      type: 'success',
      title: 'Chat Assigned',
      message: `Inquiry assigned to ${agentName}.`
    });
  };

  // Careers & Job Applications (SQL-synced)
  const addCareerOpening = (openingData: Omit<CareerOpening, 'id'>) => {
    const newOpening: CareerOpening = {
      ...openingData,
      id: 'job-' + Date.now()
    };
    setCareers(prev => [newOpening, ...prev]);
    apiSync('/api/careers', 'POST', newOpening);
    addToast({
      type: 'success',
      title: 'Job Opening Posted',
      message: `${newOpening.title} saved to SQL careers portal.`
    });
  };

  const updateCareerOpening = (id: string, updated: CareerOpening) => {
    setCareers(prev => prev.map(c => c.id === id ? updated : c));
    apiSync(`/api/careers/${id}`, 'PUT', updated);
    addToast({
      type: 'success',
      title: 'Job Opening Updated',
      message: `${updated.title} updated in SQL.`
    });
  };

  const deleteCareerOpening = (id: string) => {
    setCareers(prev => prev.filter(c => c.id !== id));
    apiSync(`/api/careers/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Job Opening Removed',
      message: 'Position removed from SQL.'
    });
  };

  const addJobApplication = (app: Omit<JobApplication, 'id' | 'appliedDate' | 'status'>) => {
    const newApp: JobApplication = {
      ...app,
      id: 'app-' + Date.now(),
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'New'
    };
    setJobApplications(prev => [newApp, ...prev]);
    apiSync('/api/job-applications', 'POST', newApp);
    addToast({
      type: 'success',
      title: 'Application Submitted',
      message: 'Thank you for applying! Our HR desk will review your profile.'
    });
  };

  const updateJobApplicationStatus = (id: string, status: JobApplication['status']) => {
    setJobApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    apiSync(`/api/job-applications/${id}`, 'PUT', { status });
    addToast({
      type: 'success',
      title: 'Candidate Status Updated',
      message: `Application marked as ${status}.`
    });
  };

  const deleteJobApplication = (id: string) => {
    setJobApplications(prev => prev.filter(a => a.id !== id));
    apiSync(`/api/job-applications/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Application Deleted',
      message: 'Job candidate record removed.'
    });
  };

  // Push Notifications (SQL-synced)
  const sendPushNotification = (notif: Omit<PushNotification, 'id' | 'sentAt' | 'sentBy' | 'deliveredCount' | 'clickRate' | 'status'>) => {
    const newNotif: PushNotification = {
      ...notif,
      id: 'notif-' + Date.now(),
      sentAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      sentBy: activeAdminAccount?.name || currentUser.name || 'Richmount Export Desk',
      deliveredCount: Math.floor(800 + Math.random() * 1800),
      clickRate: (25 + Math.floor(Math.random() * 30)) + '.' + Math.floor(Math.random() * 9) + '%',
      status: 'Sent'
    };
    setPushNotifications(prev => [newNotif, ...prev]);
    apiSync('/api/notifications', 'POST', newNotif);
    addToast({
      type: 'info',
      title: notif.title,
      message: notif.body
    });
  };

  const deletePushNotification = (id: string) => {
    setPushNotifications(prev => prev.filter(n => n.id !== id));
    apiSync(`/api/notifications/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Notification Log Cleared',
      message: 'Push notification record deleted.'
    });
  };

  // Server-Verified Admin Authentication (Token kept strictly in memory)
  const loginAdmin = async (userId: string, pass: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: userId.trim(), password: pass })
      });
      const data = await res.json();
      if (res.ok && data.success && data.token && data.admin) {
        setAdminToken(data.token);
        setActiveAdminAccount(data.admin);
        setCurrentUser({
          id: data.admin.id,
          name: data.admin.name,
          email: data.admin.email,
          role: data.admin.role,
          avatar: data.admin.avatar,
          title: data.admin.title
        });
        addToast({
          type: 'success',
          title: 'Signed In to Dashboard',
          message: `Welcome back, ${data.admin.name}.`
        });
        return true;
      }
      addToast({
        type: 'error',
        title: 'Sign In Failed',
        message: data.error || 'Invalid Admin Username or Password.'
      });
      return false;
    } catch {
      addToast({
        type: 'error',
        title: 'Connection Error',
        message: 'Could not reach authentication server.'
      });
      return false;
    }
  };

  const setupInitialAdmin = async (payload: {
    userId: string;
    name: string;
    email: string;
    password: string;
  }): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/admin/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success && data.token && data.admin) {
        setAdminToken(data.token);
        setActiveAdminAccount(data.admin);
        setAdminAuthStatus(prev => ({ ...prev, requiresSetup: false }));
        setAdminAccounts(prev => {
          const exists = prev.some(a => a.id === data.admin.id);
          return exists
            ? prev.map(a => (a.id === data.admin.id ? data.admin : a))
            : [data.admin, ...prev];
        });
        setCurrentUser({
          id: data.admin.id,
          name: data.admin.name,
          email: data.admin.email,
          role: data.admin.role,
          avatar: data.admin.avatar,
          title: data.admin.title
        });
        addToast({
          type: 'success',
          title: 'Admin Account Created',
          message: `Your administrator credentials for "${data.admin.userId}" are now active.`
        });
        return { ok: true };
      }
      return { ok: false, error: data.error || 'Setup failed.' };
    } catch {
      return { ok: false, error: 'Could not connect to server.' };
    }
  };

  const logoutAdmin = () => {
    setAdminToken(null);
    setActiveAdminAccount(null);
    fetch('/api/admin/auth/logout', { method: 'POST' }).catch(() => {});
    addToast({
      type: 'info',
      title: 'Signed Out',
      message: 'Your admin session has been closed securely.'
    });
  };

  const createAdminAccount = (acc: Omit<AdminAccount, 'id'>) => {
    const newAcc: AdminAccount = {
      ...acc,
      id: 'adm-' + Date.now()
    };
    const { password: _pwd, ...safeLocal } = newAcc;
    setAdminAccounts(prev => [...prev, safeLocal]);
    apiSync('/api/admin-accounts', 'POST', newAcc);
    addToast({
      type: 'success',
      title: 'Staff Account Created',
      message: `Credentials saved in SQL for ${newAcc.name} (${newAcc.userId}).`
    });
  };

  const updateAdminAccount = (id: string, updated: Partial<AdminAccount>) => {
    const { password: _pwd, ...safeUpdate } = updated;
    setAdminAccounts(prev => prev.map(a => a.id === id ? { ...a, ...safeUpdate } : a));
    if (activeAdminAccount && activeAdminAccount.id === id) {
      setActiveAdminAccount({ ...activeAdminAccount, ...safeUpdate });
    }
    apiSync(`/api/admin-accounts/${id}`, 'PUT', updated);
    addToast({
      type: 'success',
      title: 'Admin Account Updated',
      message: 'Staff privileges saved in SQL.'
    });
  };

  const deleteAdminAccount = (id: string) => {
    if (adminAccounts.length <= 1) {
      addToast({
        type: 'error',
        title: 'Action Prohibited',
        message: 'Cannot delete the primary root admin account.'
      });
      return;
    }
    setAdminAccounts(prev => prev.filter(a => a.id !== id));
    apiSync(`/api/admin-accounts/${id}`, 'DELETE');
    addToast({
      type: 'info',
      title: 'Account Removed',
      message: 'Staff account has been revoked.'
    });
  };

  const changeAdminPassword = async (oldPass: string, newPass: string): Promise<boolean> => {
    if (!activeAdminAccount || !adminToken) return false;
    try {
      const res = await authFetch('/api/admin/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ oldPassword: oldPass, newPassword: newPass })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        addToast({
          type: 'success',
          title: 'Password Updated',
          message: 'Your new admin password is active in SQL.'
        });
        return true;
      }
      addToast({
        type: 'error',
        title: 'Password Update Failed',
        message: data.error || 'Current password entered is incorrect.'
      });
      return false;
    } catch {
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedCategory,
        setSelectedCategory,
        selectedProduct,
        setSelectedProduct,
        selectedBlogPost,
        setSelectedBlogPost,
        isQuoteModalOpen,
        setIsQuoteModalOpen,
        isCertModalOpen,
        setIsCertModalOpen,
        isSearchOpen,
        setIsSearchOpen,
        isWriteBlogOpen,
        setIsWriteBlogOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        banners,
        setBanners,
        heroBanners: banners,
        updateHeroBanner,
        categories,
        setCategories,
        addCategory,
        updateCategory,
        deleteCategory,
        products,
        setProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        certificates,
        setCertificates,
        blogPosts,
        setBlogPosts,
        deleteCommentFromPost,
        faqs,
        setFaqs,
        careers,
        setCareers,
        careerOpenings: careers,
        addCareerOpening,
        updateCareerOpening,
        deleteCareerOpening,
        jobApplications,
        addJobApplication,
        updateJobApplicationStatus,
        deleteJobApplication,
        pushNotifications,
        sendPushNotification,
        deletePushNotification,
        quotations,
        setQuotations,
        quotationRequests: quotations,
        updateQuotationStatus,
        updateQuotation,
        deleteQuotation,
        sendQuotationEmail,
        addHeroBanner,
        deleteHeroBanner,
        addCertificate,
        updateCertificate,
        deleteCertificate,
        updateBlogPost,
        deleteBlogPost,
        approveBlogPost,
        rejectBlogPost,
        addFAQ,
        updateFAQ,
        deleteFAQ,
        companySettings,
        updateCompanySettings,
        socialLinks,
        addSocialLink,
        updateSocialLink,
        deleteSocialLink,
        toggleSocialLink,
        siteVisibility,
        updateSiteVisibility,
        siteContent,
        updateSiteContent,
        analytics,
        analyticsData: analytics,
        currentUser,
        setCurrentUser,
        usersList,
        setUsersList,
        switchUserRole,
        loginViewerUser,
        registerViewerUser,
        logoutViewerUser,
        updateUserStatus,
        updateUserRole,
        deleteUser,
        createUser,
        adminAccounts,
        activeAdminAccount,
        adminToken,
        authFetch,
        adminAuthStatus,
        refreshAdminAuthStatus,
        isAdminAuthenticated,
        setIsAdminAuthenticated,
        loginAdmin,
        setupInitialAdmin,
        logoutAdmin,
        createAdminAccount,
        updateAdminAccount,
        deleteAdminAccount,
        changeAdminPassword,
        quoteItems,
        addToQuote,
        removeFromQuote,
        updateQuoteItemQty,
        clearQuoteItems,
        submitQuotationRequest,
        addCommentToPost,
        likePost,
        createBlogPost,
        toasts,
        addToast,
        removeToast,
        navigateToCategory,
        navigateToProduct,
        chatSessions,
        setChatSessions,
        chatMessages,
        setChatMessages,
        isChatWidgetOpen,
        setIsChatWidgetOpen,
        customerIdentifier,
        setCustomerIdentifier,
        activeChatSession,
        startOrResumeCustomerChat,
        sendCustomerMessage,
        sendAdminMessage,
        updateSessionStatus,
        updateSessionPriority,
        assignChatSession,
        addSessionTag,
        removeSessionTag,
        updateSessionAdminNotes,
        deleteChatSession,
        logoutCustomerChat,
        availableTags,
        addGlobalTag,
        markSessionAsReadByAdmin,
        markSessionAsReadByCustomer,
        totalUnreadChatCount
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
