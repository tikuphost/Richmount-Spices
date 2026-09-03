import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Sparkles, 
  MapPin, 
  Flame, 
  Plus, 
  Filter, 
  X, 
  Check, 
  SlidersHorizontal,
  ChevronRight,
  ShieldCheck,
  FileText,
  Award,
  Leaf
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SpiceProduct, QuotationItem } from '../types';

export const ProductsCatalog: React.FC = () => {
  const { 
    products, 
    categories, 
    selectedCategory, 
    setSelectedCategory,
    selectedProduct, 
    setSelectedProduct,
    addToQuote, 
    setIsQuoteModalOpen 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('all');
  const [selectedGrind, setSelectedGrind] = useState<string>('all');
  const [maxHeat, setMaxHeat] = useState<number>(5);
  const [sortBy, setSortBy] = useState<'featured' | 'name' | 'origin'>('featured');

  // Modal quote customizer state for active detailed product
  const [modalQty, setModalQty] = useState<number>(5);
  const [modalPackaging, setModalPackaging] = useState<QuotationItem['packagingType']>('25kg Multi-wall Kraft Bag');
  const [modalGrind, setModalGrind] = useState<QuotationItem['grindPreference']>('Whole');

  // Extract unique origins from products
  const origins = useMemo(() => {
    const list = Array.from(new Set(products.map(p => p.origin)));
    return ['all', ...list];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCat = !selectedCategory || selectedCategory === 'all' || p.categoryId === selectedCategory;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.botanicalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.aromaNotes.some(n => n.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchOrigin = selectedOrigin === 'all' || p.origin === selectedOrigin;
      const matchGrind = selectedGrind === 'all' || p.grindOptions.includes(selectedGrind as any);
      const matchHeat = p.heatLevel <= maxHeat;

      return matchCat && matchSearch && matchOrigin && matchGrind && matchHeat;
    }).sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'origin') return a.origin.localeCompare(b.origin);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, selectedOrigin, selectedGrind, maxHeat, sortBy]);

  const openProductDetail = (prod: SpiceProduct) => {
    setSelectedProduct(prod);
    setModalQty(prod.minOrderQtyKg || 5);
    setModalGrind(prod.grindOptions[0] || 'Whole');
  };

  return (
    <div className="py-12 bg-[#FBFDF9] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title & Breadcrumb */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#4A9A6B] mb-2 uppercase tracking-wider">
            <span>Catalog</span>
            <ChevronRight className="w-3 h-3" />
            <span>Botanical Master Selection</span>
          </div>
          <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142419]">
            Single-Estate & Wholesale Spice Collection
          </h1>
          <p className="text-sm sm:text-base text-[#4B6353] mt-2 max-w-2xl">
            Explore pure unadulterated whole spices, sub-zero cryo-milled powders, and chef-crafted blends with certified laboratory specifications.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none border-b border-[#DFEAE2]">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
              !selectedCategory || selectedCategory === 'all'
                ? 'bg-[#007832] text-white shadow-xs'
                : 'bg-white text-[#4B6353] hover:text-[#007832] hover:bg-[#F3F8F4] border border-[#DFEAE2]'
            }`}
          >
            All Categories ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#007832] text-white shadow-xs'
                  : 'bg-white text-[#4B6353] hover:text-[#007832] hover:bg-[#F3F8F4] border border-[#DFEAE2]'
              }`}
            >
              {cat.name} ({products.filter(p => p.categoryId === cat.id).length})
            </button>
          ))}
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#DFEAE2] shadow-xs mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A9A6B]" />
              <input
                type="text"
                placeholder="Search by name, botanical, aroma..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] focus:border-[#007832] text-xs sm:text-sm text-[#142419] outline-none"
              />
            </div>

            {/* Origin Filter */}
            <div>
              <select
                value={selectedOrigin}
                onChange={(e) => setSelectedOrigin(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] focus:border-[#007832] text-xs sm:text-sm text-[#142419] outline-none"
              >
                <option value="all">All Harvest Origins</option>
                {origins.filter(o => o !== 'all').map(org => (
                  <option key={org} value={org}>{org}</option>
                ))}
              </select>
            </div>

            {/* Grind Form Filter */}
            <div>
              <select
                value={selectedGrind}
                onChange={(e) => setSelectedGrind(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] focus:border-[#007832] text-xs sm:text-sm text-[#142419] outline-none"
              >
                <option value="all">All Grind Preferences</option>
                <option value="Whole">Whole Pods / Berries</option>
                <option value="Cracked">Cracked / Butcher Cut</option>
                <option value="Coarse">Coarse Ground</option>
                <option value="Fine Powder">Cryo Fine Powder</option>
              </select>
            </div>

            {/* Sort Dropdown */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] focus:border-[#007832] text-xs sm:text-sm text-[#142419] outline-none"
              >
                <option value="featured">Sort by: Featured Reserve</option>
                <option value="name">Alphabetical (A-Z)</option>
                <option value="origin">Origin (A-Z)</option>
              </select>
            </div>

          </div>
        </div>

        {/* Results Count & Active Chips */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-semibold text-[#4B6353]">
            Showing <strong className="text-[#007832]">{filteredProducts.length}</strong> botanical products
          </p>
          {(searchQuery || selectedOrigin !== 'all' || selectedGrind !== 'all' || selectedCategory) && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedOrigin('all');
                setSelectedGrind('all');
                setSelectedCategory('all');
              }}
              className="text-xs font-semibold text-[#007832] hover:text-[#76BD1F] flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Reset All Filters
            </button>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#DFEAE2]">
            <Leaf className="w-12 h-12 text-[#A9D2BB] mx-auto mb-3" />
            <h3 className="font-serif-title text-xl font-bold text-[#142419]">No Spices Found</h3>
            <p className="text-sm text-[#4B6353] mt-1">Try adjusting your filters or search keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-2xl border border-[#DFEAE2] overflow-hidden hover:shadow-xl hover:border-[#76BD1F]/60 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Cover */}
                <div className="relative h-60 w-full bg-[#E2ECE5] overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Top Origin Tag */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-black/60 backdrop-blur-xs text-white border border-white/20">
                      <MapPin className="w-3 h-3 text-[#76BD1F]" />
                      {product.origin}
                    </span>
                  </div>

                  {/* Certifications Badge */}
                  <div className="absolute top-3.5 right-3.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#007832] text-white shadow-xs">
                      {product.grade}
                    </span>
                  </div>

                  {/* Heat scale */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-medium bg-black/50 px-2 py-0.5 rounded-sm backdrop-blur-xs">
                    <Flame className={`w-3.5 h-3.5 ${product.heatLevel > 0 ? 'text-amber-400' : 'text-slate-300'}`} />
                    <span>Heat: {product.heatLevel}/5</span>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs italic text-[#4A9A6B] font-medium block mb-1">
                      {product.botanicalName}
                    </span>

                    <h3 
                      onClick={() => openProductDetail(product)}
                      className="font-serif-title text-xl font-bold text-[#142419] hover:text-[#007832] transition-colors cursor-pointer mb-2"
                    >
                      {product.name}
                    </h3>

                    <p className="text-xs text-[#4B6353] line-clamp-2 mb-4 leading-relaxed">
                      {product.shortDesc}
                    </p>

                    {/* Aroma notes */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {product.aromaNotes.map((note, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#F3F8F4] text-[#007832] border border-[#DFEAE2]"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer actions */}
                  <div className="pt-4 border-t border-[#DFEAE2] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#4B6353] block">Export Supply</span>
                      <span className="text-xs font-bold text-[#007832] block">
                        Bulk & Retail Packs
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openProductDetail(product)}
                        className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#E2ECE5] text-[#007832] hover:bg-[#A9D2BB] transition-colors cursor-pointer"
                      >
                        Specs
                      </button>

                      <button
                        onClick={() => addToQuote(product)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg bg-[#007832] hover:bg-[#76BD1F] text-white transition-all shadow-xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Quote</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Comprehensive Product Specification Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#DFEAE2] relative"
            >
              {/* Close Modal Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                {/* Left Col Image & High-level Tags */}
                <div className="md:col-span-5 relative bg-[#142419] min-h-[280px] md:min-h-full">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142419] via-transparent to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#76BD1F] text-[#142419]">
                      {selectedProduct.grade}
                    </span>
                    <h4 className="font-serif-title text-2xl font-bold">
                      {selectedProduct.name}
                    </h4>
                    <p className="text-xs text-[#A9D2BB] italic">
                      {selectedProduct.botanicalName}
                    </p>
                  </div>
                </div>

                {/* Right Col Technical Specifications & Quote Builder */}
                <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#007832] uppercase mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#76BD1F]" />
                      <span>{selectedProduct.origin} • Harvest: {selectedProduct.harvestSeason}</span>
                    </div>
                    <p className="text-sm text-[#4B6353] leading-relaxed">
                      {selectedProduct.fullDesc}
                    </p>
                  </div>

                  {/* Chemical & Quality Testing Specs */}
                  <div className="grid grid-cols-2 gap-3 bg-[#F3F8F4] p-4 rounded-xl border border-[#DFEAE2] text-xs">
                    <div>
                      <span className="text-[#4B6353] block text-[11px]">Volatile Essential Oil:</span>
                      <strong className="text-[#007832] font-semibold">{selectedProduct.essentialOilContent}</strong>
                    </div>
                    <div>
                      <span className="text-[#4B6353] block text-[11px]">Moisture Maximum:</span>
                      <strong className="text-[#007832] font-semibold">{selectedProduct.moistureMax}</strong>
                    </div>
                    <div>
                      <span className="text-[#4B6353] block text-[11px]">Shelf Stability:</span>
                      <strong className="text-[#007832] font-semibold">{selectedProduct.shelfLife}</strong>
                    </div>
                    <div>
                      <span className="text-[#4B6353] block text-[11px]">Export Availability:</span>
                      <strong className="text-[#007832] font-semibold">Bulk & Retail Packaged</strong>
                    </div>
                  </div>

                  {/* Certifications & Pairing Notes */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#142419] uppercase tracking-wider block">
                      Audited Certifications:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProduct.certifications.map((c, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#E2ECE5] text-[#007832]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Custom Quote Selector */}
                  <div className="pt-4 border-t border-[#DFEAE2] space-y-4">
                    <span className="text-xs font-bold text-[#142419] uppercase tracking-wider block">
                      Configure Sample / Wholesale Order:
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#4B6353] mb-1">
                          Grind Specification
                        </label>
                        <select
                          value={modalGrind}
                          onChange={(e) => setModalGrind(e.target.value as any)}
                          className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419]"
                        >
                          {selectedProduct.grindOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#4B6353] mb-1">
                          Packaging Format
                        </label>
                        <select
                          value={modalPackaging}
                          onChange={(e) => setModalPackaging(e.target.value as any)}
                          className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419]"
                        >
                          <option value="25kg Multi-wall Kraft Bag">25kg Multi-wall Kraft Bag</option>
                          <option value="1kg Foodservice Bag">1kg Foodservice Bag</option>
                          <option value="500g Pouch">500g Pouch</option>
                          <option value="100g Retail Jar">100g Retail Jar</option>
                          <option value="500kg Bulk Tote">500kg Bulk Tote</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-2">
                        <label className="text-xs font-semibold text-[#4B6353]">Quantity (kg):</label>
                        <input
                          type="number"
                          min="1"
                          value={modalQty}
                          onChange={(e) => setModalQty(Math.max(1, parseInt(e.target.value) || 1))}
                          className="w-20 px-2.5 py-1.5 rounded-lg border border-[#DFEAE2] text-xs font-bold text-center text-[#007832]"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            addToQuote(selectedProduct, modalQty, modalPackaging, modalGrind);
                            setSelectedProduct(null);
                          }}
                          className="px-5 py-2.5 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                        >
                          Add to Quote List
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
