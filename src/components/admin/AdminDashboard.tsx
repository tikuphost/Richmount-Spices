import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Layers, 
  Package, 
  FileText, 
  MessageSquare, 
  ShieldCheck, 
  Users, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  CheckCircle2, 
  TrendingUp, 
  Globe2, 
  Search, 
  Sparkles,
  ArrowRight,
  Eye,
  Sliders,
  Check,
  RefreshCw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HeroBanner, SpiceProduct, QuotationRequest, Category } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { 
    currentUser, 
    heroBanners = [], 
    updateHeroBanner, 
    products = [], 
    updateProduct, 
    deleteProduct, 
    addProduct,
    categories = [], 
    addCategory,
    updateCategory,
    deleteCategory,
    quotationRequests = [], 
    updateQuotationStatus,
    blogPosts = [],
    deleteCommentFromPost,
    analyticsData,
    addToast
  } = useApp();

  const safeQuotes = quotationRequests || [];
  const safeHeroBanners = heroBanners || [];
  const safeProducts = products || [];
  const safeBlogPosts = blogPosts || [];
  const safeCategories = categories || [];

  // Robust analytics fallback mapping
  const monthlyVisitors = analyticsData?.monthlyVisitors ?? 28400;
  const quoteConversion = analyticsData?.quotationConversionRate ?? '31.2%';
  const avgQuoteVal = (analyticsData as any)?.averageQuoteValue ?? '$4,200 FOB';
  const avgTime = (analyticsData as any)?.averageTimeOnSite ?? '4m 12s';

  const topInquiriesList: { name: string; inquiries: number; growth?: string }[] = 
    (analyticsData as any)?.topInquiredSpices?.map((s: any) => ({
      name: s.name,
      inquiries: s.inquiries || s.volume || 65,
      growth: s.growth || '+25%'
    })) ||
    (analyticsData as any)?.topSearchedSpices?.map((s: any) => ({
      name: s.name,
      inquiries: s.volume || s.inquiries || 65,
      growth: '+25%'
    })) || [
      { name: 'Kashmiri Chilli Powder', inquiries: 78, growth: '+34%' },
      { name: 'Turmeric Powder (High Curcumin)', inquiries: 68, growth: '+28%' },
      { name: 'Black Pepper Powder', inquiries: 62, growth: '+22%' },
      { name: 'Basmati Rice', inquiries: 54, growth: '+19%' },
      { name: 'Raw Banana Powder', inquiries: 45, growth: '+40%' }
    ];

  const trafficRegionsList: { region: string; percentage: number }[] =
    (analyticsData as any)?.trafficByRegion?.map((r: any) => ({
      region: r.region,
      percentage: r.percentage || r.share || 25
    })) ||
    (analyticsData as any)?.geographicDistribution?.map((r: any) => ({
      region: r.region,
      percentage: r.share || r.percentage || 25
    })) || [
      { region: 'Europe (UK, Germany, France, Netherlands)', percentage: 39 },
      { region: 'Middle East & GCC (UAE, Saudi Arabia, Oman)', percentage: 31 },
      { region: 'North America (USA, Canada)', percentage: 20 },
      { region: 'Asia-Pacific & Australia', percentage: 10 }
    ];

  const [activeTab, setActiveTab] = useState<'analytics' | 'banners' | 'categories' | 'products' | 'quotes' | 'community'>('analytics');

  // Edit Category State
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isNewCategoryModalOpen, setIsNewCategoryModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatTagline, setNewCatTagline] = useState('Pure • Natural • Premium');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newCatImg, setNewCatImg] = useState('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80');

  // Edit Banner State
  const [editingBanner, setEditingBanner] = useState<HeroBanner | null>(null);

  // Edit Product State
  const [editingProduct, setEditingProduct] = useState<SpiceProduct | null>(null);
  const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false);

  // New Product Template State
  const [newProdName, setNewProdName] = useState('');
  const [newProdBotanical, setNewProdBotanical] = useState('');
  const [newProdCategory, setNewProdCategory] = useState(safeCategories[0]?.id || 'cat-1');
  const [newProdOrigin, setNewProdOrigin] = useState('Sri Lanka');
  const [newProdGrade, setNewProdGrade] = useState('Grade 1 Super Premium');
  const [newProdPrice, setNewProdPrice] = useState('28.50');
  const [newProdMoq, setNewProdMoq] = useState('10');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImg, setNewProdImg] = useState('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80');

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner) return;
    updateHeroBanner(editingBanner.id, editingBanner);
    setEditingBanner(null);
    addToast({
      type: 'success',
      title: 'Hero Banner Updated',
      message: `Banner "${editingBanner.title}" has been saved and published live.`
    });
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    updateCategory(editingCategory.id, editingCategory);
    setEditingCategory(null);
    addToast({
      type: 'success',
      title: 'Category Saved',
      message: `Category "${editingCategory.name}" has been updated.`
    });
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    addCategory({
      name: newCatName.trim(),
      slug: newCatName.toLowerCase().replace(/\s+/g, '-'),
      subtitle: newCatTagline || 'Pure • Natural • Premium',
      heroTag: newCatTagline || 'Pure • Natural • Premium',
      description: newCatDesc || 'Carefully selected agricultural products prepared with export-grade standards.',
      imageUrl: newCatImg || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      productCount: 0,
      featured: true,
      highlights: ['100% Natural', 'Premium Quality', 'Export Grade']
    });

    setIsNewCategoryModalOpen(false);
    setNewCatName('');
    setNewCatDesc('');
    setNewCatTagline('Pure • Natural • Premium');
  };

  const handleDeleteCategory = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove the "${name}" category?`)) {
      deleteCategory(id);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    updateProduct(editingProduct.id, editingProduct);
    setEditingProduct(null);
    addToast({
      type: 'success',
      title: 'Spice SKU Updated',
      message: `Product "${editingProduct.name}" specs updated in catalog.`
    });
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    const catObj = categories.find(c => c.id === newProdCategory);

    addProduct({
      name: newProdName,
      botanicalName: newProdBotanical || 'Botanica Naturalis',
      categoryId: newProdCategory,
      categoryName: catObj ? catObj.name : 'Premium Spices',
      shortDesc: newProdDesc || 'Artisanal single-estate export grade botanical.',
      fullDesc: newProdDesc || 'Single-origin spice harvested at volatile aromatic peak with audited food safety specifications.',
      origin: newProdOrigin,
      grade: newProdGrade,
      pricePerKgEstimate: parseFloat(newProdPrice) || 25,
      minOrderQtyKg: parseInt(newProdMoq) || 5,
      imageUrl: newProdImg,
      aromaNotes: ['Warm', 'Earthy', 'Volatile'],
      culinaryUses: ['Commercial Seasonings', 'Curry Powders', 'Bakery Extract'],
      pairingNotes: 'Cardamom, Black Pepper, Star Anise',
      grindOptions: ['Whole', 'Coarse', 'Fine Powder'],
      heatLevel: 2,
      certifications: ['ISO 22000', 'USDA Organic', 'HACCP'],
      moistureMax: '10.5%',
      essentialOilContent: '3.8% v/w',
      shelfLife: '24 Months',
      harvestSeason: 'June - September',
      featured: true,
      inStock: true
    });

    setIsNewProductModalOpen(false);
    setNewProdName('');
    setNewProdDesc('');
  };

  return (
    <div className="py-10 bg-[#FBFDF9] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header & Role Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#DFEAE2] shadow-xs">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#007832] text-white text-xs font-semibold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#76BD1F]" />
              Central Administrative Portal
            </div>
            <h1 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#142419]">
              Richmount Enterprise Management Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-[#4B6353] mt-1">
              Live Content Orchestration, Hero Banners, Catalog Pricing, and Real-Time Culinary Analytics.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#F3F8F4] p-3 rounded-2xl border border-[#DFEAE2]">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full object-cover border border-[#007832]"
            />
            <div>
              <span className="text-xs font-bold text-[#142419] block">{currentUser.name}</span>
              <span className="text-[10px] font-semibold text-[#007832] uppercase">
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#DFEAE2]">
          {[
            { id: 'analytics', label: 'User Behavior & Analytics', icon: BarChart3 },
            { id: 'banners', label: 'Hero Banners (5 Slots)', icon: Layers },
            { id: 'categories', label: `Our Categories (${safeCategories.length})`, icon: Sparkles },
            { id: 'products', label: 'Spices & SKUs', icon: Package },
            { id: 'quotes', label: `Quotation CRM (${safeQuotes.length})`, icon: FileText },
            { id: 'community', label: 'Blog & Comments', icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#007832] text-white shadow-xs'
                    : 'bg-white text-[#4B6353] hover:text-[#007832] hover:bg-[#E2ECE5] border border-[#DFEAE2]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#76BD1F]' : 'text-[#4A9A6B]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Detailed Analytics on User Behavior & Preferences */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            {/* Top KPI Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs">
                <div className="flex items-center justify-between text-xs text-[#4B6353] mb-2 font-semibold">
                  <span>Monthly Unique Visitors</span>
                  <TrendingUp className="w-4 h-4 text-[#007832]" />
                </div>
                <span className="font-mono text-3xl font-bold text-[#142419]">
                  {monthlyVisitors.toLocaleString()}
                </span>
                <span className="text-[11px] text-[#007832] font-semibold block mt-1">
                  +18.4% from last quarter
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs">
                <div className="flex items-center justify-between text-xs text-[#4B6353] mb-2 font-semibold">
                  <span>Quote Request Conversions</span>
                  <FileText className="w-4 h-4 text-[#76BD1F]" />
                </div>
                <span className="font-mono text-3xl font-bold text-[#007832]">
                  {quoteConversion}
                </span>
                <span className="text-[11px] text-[#4B6353] block mt-1">
                  Average Inquiry: {avgQuoteVal}
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs">
                <div className="flex items-center justify-between text-xs text-[#4B6353] mb-2 font-semibold">
                  <span>Top Botanical Inquired</span>
                  <Search className="w-4 h-4 text-[#4A9A6B]" />
                </div>
                <span className="font-serif-title text-xl font-bold text-[#142419] truncate block">
                  {topInquiriesList[0]?.name || 'Kashmiri Chilli Powder'}
                </span>
                <span className="text-[11px] text-[#007832] font-semibold block mt-1">
                  {topInquiriesList[0]?.inquiries || 78} export inquiries ({topInquiriesList[0]?.growth || '+34%'})
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs">
                <div className="flex items-center justify-between text-xs text-[#4B6353] mb-2 font-semibold">
                  <span>Avg. Reader Engagement</span>
                  <MessageSquare className="w-4 h-4 text-[#007832]" />
                </div>
                <span className="font-mono text-3xl font-bold text-[#142419]">
                  {avgTime}
                </span>
                <span className="text-[11px] text-[#4B6353] block mt-1">
                  3.8 pages per session
                </span>
              </div>
            </div>

            {/* Visual Breakdowns: Top Inquiries & Regional Inquiries */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Search Keywords & Inquiries */}
              <div className="bg-white p-6 rounded-2xl border border-[#DFEAE2] shadow-xs space-y-4">
                <h3 className="font-serif-title text-lg font-bold text-[#142419]">
                  Top Export Products by Inquiry Volume
                </h3>
                <div className="space-y-3">
                  {topInquiriesList.map((s, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-[#142419]">{s.name}</span>
                        <span className="text-[#007832] font-mono font-bold">
                          {s.inquiries} inquiries {s.growth && `(${s.growth})`}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#F3F8F4] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#007832] rounded-full"
                          style={{ width: `${Math.min(100, (s.inquiries / 80) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Geographic Distribution of Wholesale Inquiries */}
              <div className="bg-white p-6 rounded-2xl border border-[#DFEAE2] shadow-xs space-y-4">
                <h3 className="font-serif-title text-lg font-bold text-[#142419]">
                  Export Geographic Distribution (2026 Inquiries)
                </h3>
                <div className="space-y-3">
                  {trafficRegionsList.map((geo, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-[#142419] flex items-center gap-1.5">
                          <Globe2 className="w-3.5 h-3.5 text-[#76BD1F]" />
                          {geo.region}
                        </span>
                        <span className="text-[#007832] font-mono font-bold">{geo.percentage}%</span>
                      </div>
                      <div className="h-2 w-full bg-[#F3F8F4] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#76BD1F] rounded-full"
                          style={{ width: `${geo.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Editable Hero Banners (5 Slots) */}
        {activeTab === 'banners' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif-title text-xl font-bold text-[#142419]">
                  Live Hero Banners (5 Dynamic Carousel Slots)
                </h2>
                <p className="text-xs text-[#4B6353]">
                  All banner copy, imagery, category buttons, and active statuses are instantly editable.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {safeHeroBanners.map((banner, index) => (
                <div
                  key={banner.id}
                  className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#E2ECE5] shrink-0">
                      <img src={banner.imageUrl} alt={banner.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-[#007832] uppercase">
                        Slot #{index + 1} • {banner.tagline}
                      </span>
                      <h4 className="font-serif-title text-base sm:text-lg font-bold text-[#142419]">
                        {banner.title}
                      </h4>
                      <p className="text-xs text-[#4B6353] line-clamp-1">{banner.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      banner.active ? 'bg-[#E2ECE5] text-[#007832]' : 'bg-red-50 text-red-600'
                    }`}>
                      {banner.active ? 'Active on Home' : 'Paused'}
                    </span>

                    <button
                      onClick={() => setEditingBanner(banner)}
                      className="px-3 py-1.5 rounded-lg bg-[#007832] hover:bg-[#76BD1F] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Slot</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2.5: Our Categories Management */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif-title text-xl font-bold text-[#142419]">
                  Our Categories Management ({safeCategories.length} Categories)
                </h2>
                <p className="text-xs text-[#4B6353]">
                  Create and manage product categories. Any added or updated category dynamically balances into the Bento grid pattern on the home page.
                </p>
              </div>

              <button
                onClick={() => setIsNewCategoryModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {safeCategories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="relative h-40 w-full rounded-xl overflow-hidden bg-[#E2ECE5]">
                      <img
                        src={cat.imageUrl}
                        alt={cat.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-[#142419]/80 text-[#A9D2BB] border border-white/20">
                        #{idx + 1}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-[#007832] uppercase tracking-wide">
                        {cat.heroTag || cat.subtitle || 'Pure • Natural • Premium'}
                      </span>
                      <h4 className="font-serif-title text-lg font-bold text-[#142419]">
                        {cat.name}
                      </h4>
                      <p className="text-xs text-[#4B6353] line-clamp-2 mt-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#DFEAE2]">
                    <span className="text-xs text-[#4A9A6B] font-semibold">
                      {safeProducts.filter(p => p.categoryId === cat.id).length} Linked SKUs
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingCategory(cat)}
                        className="px-3 py-1.5 rounded-lg bg-[#F3F8F4] hover:bg-[#007832] text-[#007832] hover:text-white text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      {safeCategories.length > 1 && (
                        <button
                          onClick={() => handleDeleteCategory(cat.id, cat.name)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700 transition-colors cursor-pointer"
                          title="Delete category"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Spices & SKUs Catalog Management */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif-title text-xl font-bold text-[#142419]">
                  Botanical Catalog & Specifications Matrix ({safeProducts.length} Items)
                </h2>
                <p className="text-xs text-[#4B6353]">
                  Edit botanical details, harvest origins, essential oil % and lab specifications.
                </p>
              </div>

              <button
                onClick={() => setIsNewProductModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Botanical SKU</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-[#DFEAE2] overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#F3F8F4] text-[#007832] border-b border-[#DFEAE2]">
                    <tr>
                      <th className="p-3.5 font-bold">Botanical</th>
                      <th className="p-3.5 font-bold">Origin</th>
                      <th className="p-3.5 font-bold">Grade</th>
                      <th className="p-3.5 font-bold">Volatile Oil %</th>
                      <th className="p-3.5 font-bold text-center">Packaging</th>
                      <th className="p-3.5 font-bold text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {safeProducts.map((p) => (
                      <tr key={p.id} className="border-b border-[#DFEAE2]/60 hover:bg-[#FBFDF9]">
                        <td className="p-3.5 flex items-center gap-3">
                          <img src={p.imageUrl} alt={p.name} className="w-8 h-8 rounded-md object-cover" />
                          <div>
                            <span className="font-bold text-[#142419] block">{p.name}</span>
                            <span className="text-[10px] text-[#4A9A6B] italic">{p.botanicalName}</span>
                          </div>
                        </td>
                        <td className="p-3.5 text-[#4B6353]">{p.origin}</td>
                        <td className="p-3.5 text-[#007832] font-semibold">{p.grade}</td>
                        <td className="p-3.5 text-[#4B6353] font-mono">{p.essentialOilContent}</td>
                        <td className="p-3.5 text-center font-medium text-[#007832]">
                          Bulk & Retail
                        </td>
                        <td className="p-3.5 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => setEditingProduct(p)}
                              className="p-1.5 text-[#007832] hover:bg-[#E2ECE5] rounded-md transition-colors cursor-pointer"
                              title="Edit product parameters"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deleteProduct(p.id)}
                              className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                              title="Delete SKU"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Quotations CRM */}
        {activeTab === 'quotes' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif-title text-xl font-bold text-[#142419]">
                Live Quotation Inquiries CRM ({safeQuotes.length})
              </h2>
              <p className="text-xs text-[#4B6353]">
                Commercial wholesale leads, sample requisitions, and destination port timelines.
              </p>
            </div>

            <div className="space-y-4">
              {safeQuotes.map((q) => (
                <div
                  key={q.id}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-[#DFEAE2] shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DFEAE2] pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#007832] bg-[#E2ECE5] px-2 py-0.5 rounded">
                          {q.id}
                        </span>
                        <span className="text-xs font-bold text-[#142419]">{q.clientName} ({q.companyName})</span>
                      </div>
                      <span className="text-[11px] text-[#4B6353] block mt-0.5">
                        {q.email} • {q.phone} • Destination: <strong>{q.country}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={q.status}
                        onChange={(e) => updateQuotationStatus(q.id, e.target.value as any)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                          q.status === 'Approved' ? 'bg-[#E2ECE5] text-[#007832] border-[#007832]' :
                          q.status === 'Reviewing' ? 'bg-amber-50 text-amber-700 border-amber-300' :
                          q.status === 'Dispatched' ? 'bg-blue-50 text-blue-700 border-blue-300' :
                          'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Reviewing">Reviewing</option>
                        <option value="Approved">Approved</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Fulfilled">Fulfilled</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs bg-[#FBFDF9] p-3 rounded-xl border border-[#DFEAE2]">
                    <div>
                      <span className="text-[#4B6353] block text-[10px]">Business Model:</span>
                      <strong>{q.businessType}</strong>
                    </div>
                    <div>
                      <span className="text-[#4B6353] block text-[10px]">Target Port Delivery:</span>
                      <strong>{q.targetDeliveryDate}</strong>
                    </div>
                    <div>
                      <span className="text-[#4B6353] block text-[10px]">Estimated Value:</span>
                      <strong className="text-[#007832] font-mono">${q.quotedTotal?.toFixed(2) || 'Custom'}</strong>
                    </div>
                  </div>

                  <div className="text-xs space-y-1">
                    <span className="font-semibold text-[#142419]">Requested SKUs:</span>
                    <ul className="list-disc pl-4 text-[#4B6353] space-y-0.5">
                      {q.items.map((item, idx) => (
                        <li key={idx}>
                          <strong>{item.productName}</strong> - {item.quantityKg}kg ({item.packagingType}, {item.grindPreference})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Community & Comment Moderation */}
        {activeTab === 'community' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif-title text-xl font-bold text-[#142419]">
                Blog Post Reader Comments & Community Moderation
              </h2>
              <p className="text-xs text-[#4B6353]">
                Manage reader questions, reviews, and ensure high-integrity culinary discourse.
              </p>
            </div>

            <div className="space-y-4">
              {safeBlogPosts.map((post) => (
                <div key={post.id} className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-[#DFEAE2] pb-2">
                    <h4 className="font-serif-title font-bold text-sm text-[#142419]">
                      {post.title}
                    </h4>
                    <span className="text-xs text-[#4A9A6B] font-semibold">
                      {post.comments.length} Comments
                    </span>
                  </div>

                  {post.comments.length === 0 ? (
                    <p className="text-xs text-[#4B6353] italic">No reader comments yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {post.comments.map((c) => (
                        <div key={c.id} className="p-3 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] flex items-center justify-between gap-3 text-xs">
                          <div>
                            <span className="font-bold text-[#142419]">{c.authorName}</span>
                            <span className="text-[#4B6353] ml-2 font-normal">"{c.content}"</span>
                          </div>

                          <button
                            onClick={() => deleteCommentFromPost(post.id, c.id)}
                            className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                            title="Remove comment"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Edit Banner Modal */}
      <AnimatePresence>
        {editingBanner && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-[#DFEAE2]"
            >
              <div className="flex items-center justify-between border-b border-[#DFEAE2] pb-3">
                <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                  Edit Hero Carousel Banner
                </h3>
                <button onClick={() => setEditingBanner(null)} className="p-1 rounded-lg hover:bg-[#E2ECE5]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveBanner} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Banner Tagline</label>
                  <input
                    type="text"
                    value={editingBanner.tagline}
                    onChange={(e) => setEditingBanner({ ...editingBanner, tagline: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2] text-sm"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Headline Title</label>
                  <input
                    type="text"
                    value={editingBanner.title}
                    onChange={(e) => setEditingBanner({ ...editingBanner, title: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2] text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Subtitle / Botanical Narrative</label>
                  <textarea
                    rows={2}
                    value={editingBanner.subtitle}
                    onChange={(e) => setEditingBanner({ ...editingBanner, subtitle: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">Background Image URL (Poster)</label>
                    <input
                      type="url"
                      value={editingBanner.imageUrl}
                      onChange={(e) => setEditingBanner({ ...editingBanner, imageUrl: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                      placeholder="https://..."
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">
                      Background Video URL (MP4 / WebM - Optional)
                    </label>
                    <input
                      type="url"
                      value={editingBanner.videoUrl || ''}
                      onChange={(e) => setEditingBanner({ ...editingBanner, videoUrl: e.target.value, mediaType: e.target.value ? 'video' : 'image' })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                      placeholder="https://...mp4"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">CTA Button Text</label>
                    <input
                      type="text"
                      value={editingBanner.ctaText}
                      onChange={(e) => setEditingBanner({ ...editingBanner, ctaText: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Linked Category</label>
                    <select
                      value={editingBanner.categoryLink}
                      onChange={(e) => setEditingBanner({ ...editingBanner, categoryLink: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingBanner(null)}
                    className="px-4 py-2 rounded-lg bg-[#F3F8F4] font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-lg bg-[#007832] text-white font-bold hover:bg-[#76BD1F] transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Category Modal */}
      <AnimatePresence>
        {editingCategory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-[#DFEAE2]"
            >
              <div className="flex items-center justify-between border-b border-[#DFEAE2] pb-3">
                <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                  Edit Category: {editingCategory.name}
                </h3>
                <button onClick={() => setEditingCategory(null)} className="p-1 rounded-lg hover:bg-[#E2ECE5]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Category Name</label>
                  <input
                    type="text"
                    required
                    value={editingCategory.name}
                    onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2] text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Tagline / Eyebrow (shown on Bento Card)</label>
                  <input
                    type="text"
                    value={editingCategory.heroTag || editingCategory.subtitle || ''}
                    onChange={(e) => setEditingCategory({ 
                      ...editingCategory, 
                      heroTag: e.target.value,
                      subtitle: e.target.value
                    })}
                    placeholder="e.g. Pure • Natural • Premium"
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2] text-sm"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Category Image URL</label>
                  <input
                    type="url"
                    required
                    value={editingCategory.imageUrl}
                    onChange={(e) => setEditingCategory({ ...editingCategory, imageUrl: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Short Description</label>
                  <textarea
                    rows={2}
                    value={editingCategory.description}
                    onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                  />
                </div>

                <div className="pt-3 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingCategory(null)}
                    className="px-4 py-2 rounded-lg bg-[#F3F8F4] font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-lg bg-[#007832] text-white font-bold hover:bg-[#76BD1F] transition-colors"
                  >
                    Save Category
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Create Category Modal */}
      <AnimatePresence>
        {isNewCategoryModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-[#DFEAE2]"
            >
              <div className="flex items-center justify-between border-b border-[#DFEAE2] pb-3">
                <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                  Add New Product Category
                </h3>
                <button onClick={() => setIsNewCategoryModalOpen(false)} className="p-1 rounded-lg hover:bg-[#E2ECE5]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateCategory} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Category Name *</label>
                  <input
                    type="text"
                    required
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="e.g. Essential Oils & Extracts"
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2] text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Tagline / Eyebrow *</label>
                  <input
                    type="text"
                    required
                    value={newCatTagline}
                    onChange={(e) => setNewCatTagline(e.target.value)}
                    placeholder="e.g. Pure • Natural • Premium"
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2] text-sm"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Category Image URL *</label>
                  <input
                    type="url"
                    required
                    value={newCatImg}
                    onChange={(e) => setNewCatImg(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={newCatDesc}
                    onChange={(e) => setNewCatDesc(e.target.value)}
                    placeholder="Export-grade botanical extracts..."
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                  />
                </div>

                <div className="pt-3 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsNewCategoryModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-[#F3F8F4] font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-lg bg-[#007832] text-white font-bold hover:bg-[#76BD1F] transition-colors"
                  >
                    Add Category
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Product Modal */}
      <AnimatePresence>
        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-[#DFEAE2] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#DFEAE2] pb-3">
                <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                  Edit Botanical SKU: {editingProduct.name}
                </h3>
                <button onClick={() => setEditingProduct(null)} className="p-1 rounded-lg hover:bg-[#E2ECE5]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">Product Title</label>
                    <input
                      type="text"
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Botanical Name</label>
                    <input
                      type="text"
                      value={editingProduct.botanicalName}
                      onChange={(e) => setEditingProduct({ ...editingProduct, botanicalName: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Est. Price / kg ($)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={editingProduct.pricePerKgEstimate}
                      onChange={(e) => setEditingProduct({ ...editingProduct, pricePerKgEstimate: parseFloat(e.target.value) || 0 })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Volatile Oil %</label>
                    <input
                      type="text"
                      value={editingProduct.essentialOilContent}
                      onChange={(e) => setEditingProduct({ ...editingProduct, essentialOilContent: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Max Moisture</label>
                    <input
                      type="text"
                      value={editingProduct.moistureMax}
                      onChange={(e) => setEditingProduct({ ...editingProduct, moistureMax: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Short Description</label>
                  <textarea
                    rows={2}
                    value={editingProduct.shortDesc}
                    onChange={(e) => setEditingProduct({ ...editingProduct, shortDesc: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="px-4 py-2 rounded-lg bg-[#F3F8F4] font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-lg bg-[#007832] text-white font-bold hover:bg-[#76BD1F] transition-colors"
                  >
                    Save SKU Specs
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* New Product Modal */}
      <AnimatePresence>
        {isNewProductModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-[#DFEAE2] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#DFEAE2] pb-3">
                <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                  Add New Botanical Spice SKU
                </h3>
                <button onClick={() => setIsNewProductModalOpen(false)} className="p-1 rounded-lg hover:bg-[#E2ECE5]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">Spice Name *</label>
                    <input
                      type="text"
                      required
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      placeholder="e.g. Malabar Black Peppercorns TGSEB"
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Botanical Latin Name</label>
                    <input
                      type="text"
                      value={newProdBotanical}
                      onChange={(e) => setNewProdBotanical(e.target.value)}
                      placeholder="e.g. Piper nigrum"
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Category</label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Harvest Origin</label>
                    <input
                      type="text"
                      value={newProdOrigin}
                      onChange={(e) => setNewProdOrigin(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Est. Price / kg ($)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Product Description</label>
                  <textarea
                    rows={2}
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Describe flavour profile, processing method..."
                    className="w-full p-2.5 rounded-lg border border-[#DFEAE2]"
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsNewProductModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-[#F3F8F4] font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-lg bg-[#007832] text-white font-bold hover:bg-[#76BD1F] transition-colors"
                  >
                    Create & Publish SKU
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
