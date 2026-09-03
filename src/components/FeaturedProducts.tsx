import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  MapPin, 
  Flame, 
  Plus, 
  Eye, 
  ArrowRight,
  Award
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SpiceProduct } from '../types';

export const FeaturedProducts: React.FC = () => {
  const { products, categories, addToQuote, navigateToProduct, setActivePage } = useApp();
  const [activeTab, setActiveTab] = useState<string>('all');

  const featuredList = products.filter(p => p.featured);
  
  const displayedProducts = activeTab === 'all' 
    ? featuredList 
    : featuredList.filter(p => p.categoryId === activeTab);

  const tabs = [
    { id: 'all', label: 'All Featured' },
    ...categories.map(c => ({ id: c.id, label: c.name }))
  ];

  return (
    <section className="py-20 bg-white border-b border-[#DFEAE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5 text-[#76BD1F]" />
              Master Reserve Selection
            </div>
            <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#142419] tracking-tight">
              Featured Single-Estate Spices
            </h2>
            <p className="text-[#4B6353] text-sm sm:text-base mt-2 max-w-xl">
              Hand-selected from top microclimates with laboratory-tested essential oil profiles and verified farm origins.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#007832] text-white shadow-xs'
                    : 'bg-[#F3F8F4] text-[#4B6353] hover:text-[#007832] hover:bg-[#E2ECE5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid with Motion */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group bg-[#FBFDF9] rounded-2xl border border-[#DFEAE2] overflow-hidden hover:shadow-xl hover:border-[#76BD1F]/60 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Product Image & Badges */}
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
                      <Sparkles className="w-3 h-3 text-[#76BD1F]" />
                      {product.grade}
                    </span>
                  </div>

                  {/* Quick View Button on Hover */}
                  <button
                    onClick={() => navigateToProduct(product)}
                    className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-white/90 text-[#007832] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg hover:bg-[#007832] hover:text-white cursor-pointer"
                    title="Quick View Specifications"
                  >
                    <Eye className="w-5 h-5" />
                  </button>

                  {/* Heat scale if applicable */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-medium bg-black/50 px-2 py-0.5 rounded-sm backdrop-blur-xs">
                    <Flame className={`w-3.5 h-3.5 ${product.heatLevel > 0 ? 'text-amber-400' : 'text-slate-300'}`} />
                    <span>Heat: {product.heatLevel}/5</span>
                  </div>
                </div>

                {/* Product Content Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Botanical Name */}
                    <p className="text-xs italic text-[#4A9A6B] font-medium mb-1">
                      {product.botanicalName}
                    </p>

                    {/* Product Name */}
                    <h3 
                      onClick={() => navigateToProduct(product)}
                      className="font-serif-title text-xl font-bold text-[#142419] hover:text-[#007832] transition-colors cursor-pointer mb-2"
                    >
                      {product.name}
                    </h3>

                    <p className="text-xs text-[#4B6353] line-clamp-2 mb-4 leading-relaxed">
                      {product.shortDesc}
                    </p>

                    {/* Aroma Notes Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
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

                  {/* Card Footer: Export Packing & Add to Quote */}
                  <div className="pt-4 border-t border-[#DFEAE2] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#4B6353] block">Export Formats</span>
                      <span className="text-xs font-bold text-[#007832] block">
                        Bulk & Retail Packs
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigateToProduct(product)}
                        className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#E2ECE5] text-[#007832] hover:bg-[#A9D2BB] transition-colors cursor-pointer"
                        title="View Detailed Tasting & Export Specs"
                      >
                        Details
                      </button>

                      <button
                        onClick={() => addToQuote(product)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg bg-[#007832] hover:bg-[#76BD1F] text-white transition-all shadow-xs cursor-pointer"
                        title="Add to wholesale quotation list"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Quote</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Catalog CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setActivePage('products')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F3F8F4] hover:bg-[#007832] text-[#007832] hover:text-white font-bold text-sm border border-[#DFEAE2] transition-all shadow-xs cursor-pointer"
          >
            <span>Explore All 20+ Commercial & Retail Spices</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
