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
  UserRole 
} from '../types';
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
  INITIAL_ANALYTICS 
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
  blogPosts: BlogPost[];
  setBlogPosts: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  deleteCommentFromPost: (postId: string, commentId: string) => void;
  faqs: FAQItem[];
  setFaqs: React.Dispatch<React.SetStateAction<FAQItem[]>>;
  careers: CareerOpening[];
  quotations: QuotationRequest[];
  setQuotations: React.Dispatch<React.SetStateAction<QuotationRequest[]>>;
  quotationRequests: QuotationRequest[];
  updateQuotationStatus: (id: string, status: QuotationRequest['status']) => void;
  analytics: typeof INITIAL_ANALYTICS;
  analyticsData: typeof INITIAL_ANALYTICS;
  
  // Auth & Roles
  currentUser: CurrentUser;
  setCurrentUser: (user: CurrentUser) => void;
  usersList: CurrentUser[];
  switchUserRole: (role: UserRole) => void;
  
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
  
  // Quick navigation helper
  navigateToCategory: (catId: string) => void;
  navigateToProduct: (product: SpiceProduct) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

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
    const saved = localStorage.getItem('richmount_banners');
    return saved ? JSON.parse(saved) : INITIAL_HERO_BANNERS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('richmount_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [products, setProducts] = useState<SpiceProduct[]>(() => {
    const saved = localStorage.getItem('richmount_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem('richmount_certificates');
    return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
  });

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('richmount_blogs');
    return saved ? JSON.parse(saved) : INITIAL_BLOG_POSTS;
  });

  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem('richmount_faqs');
    return saved ? JSON.parse(saved) : INITIAL_FAQS;
  });

  const [careers] = useState<CareerOpening[]>(INITIAL_CAREER_OPENINGS);

  const [quotations, setQuotations] = useState<QuotationRequest[]>(() => {
    const saved = localStorage.getItem('richmount_quotations');
    return saved ? JSON.parse(saved) : INITIAL_QUOTATION_REQUESTS;
  });

  const [analytics] = useState(INITIAL_ANALYTICS);

  // Users & Auth
  const [usersList] = useState<CurrentUser[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<CurrentUser>(() => {
    const saved = localStorage.getItem('richmount_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default as Admin for instant dashboard access & capability
  });

  // Quote cart items
  const [quoteItems, setQuoteItems] = useState<QuotationItem[]>(() => {
    const saved = localStorage.getItem('richmount_quote_items');
    return saved ? JSON.parse(saved) : [];
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('richmount_banners', JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem('richmount_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('richmount_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('richmount_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('richmount_blogs', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    localStorage.setItem('richmount_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem('richmount_quotations', JSON.stringify(quotations));
  }, [quotations]);

  useEffect(() => {
    localStorage.setItem('richmount_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('richmount_quote_items', JSON.stringify(quoteItems));
  }, [quoteItems]);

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
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      title: 'Richmount Spices Team'
    };
    setCurrentUser(matched);
    addToast({
      type: 'info',
      title: 'Active Persona Switched',
      message: `Now viewing as ${matched.name} (${role.replace('_', ' ').toUpperCase()}).`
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
    const newPost: BlogPost = {
      ...newPostData,
      id,
      date: new Date().toISOString().split('T')[0],
      comments: [],
      likes: 1,
      views: 12
    };

    setBlogPosts(prev => [newPost, ...prev]);
    setIsWriteBlogOpen(false);
    setSelectedBlogPost(newPost);
    setActivePage('blog');

    addToast({
      type: 'success',
      title: 'Article Published Successfully!',
      message: `"${newPost.title}" is now live on the Richmount Spices Culinary Hub.`
    });
  };

  const updateHeroBanner = (id: string, updated: HeroBanner) => {
    setBanners(prev => prev.map(b => b.id === id ? updated : b));
  };

  const addProduct = (productData: Omit<SpiceProduct, 'id'>) => {
    const newProduct: SpiceProduct = {
      ...productData,
      id: 'prod-' + Date.now()
    };
    setProducts(prev => [newProduct, ...prev]);
    addToast({
      type: 'success',
      title: 'Botanical Added',
      message: `${newProduct.name} has been added to the export inventory.`
    });
  };

  const updateProduct = (id: string, updated: SpiceProduct) => {
    setProducts(prev => prev.map(p => p.id === id ? updated : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    addToast({
      type: 'info',
      title: 'Botanical Removed',
      message: 'Product SKU has been deleted from catalog.'
    });
  };

  const updateQuotationStatus = (id: string, status: QuotationRequest['status']) => {
    setQuotations(prev => prev.map(q => q.id === id ? { ...q, status } : q));
    addToast({
      type: 'success',
      title: 'Quotation Updated',
      message: `Inquiry #${id} status changed to ${status}.`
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
    addToast({
      type: 'success',
      title: 'Category Created',
      message: `${newCategory.name} has been added to the catalog.`
    });
  };

  const updateCategory = (id: string, updated: Category) => {
    setCategories(prev => prev.map(c => c.id === id ? updated : c));
    addToast({
      type: 'success',
      title: 'Category Updated',
      message: `${updated.name} category has been updated.`
    });
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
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
        quotations,
        setQuotations,
        quotationRequests: quotations,
        updateQuotationStatus,
        analytics,
        analyticsData: analytics,
        currentUser,
        setCurrentUser,
        usersList,
        switchUserRole,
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
        navigateToProduct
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
