import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Category } from '../types';

export const CategoriesSection: React.FC = () => {
  const { categories, products = [], navigateToCategory } = useApp();

  // Dynamic layout calculator to balance any number of categories into a modern Bento grid
  const getCardLayout = (index: number, total: number) => {
    let colSpanClass = 'col-span-1 md:col-span-1 lg:col-span-3';

    if (total === 5) {
      // 5-item rhythm: Row 1 [6 cols, 3 cols, 3 cols], Row 2 [6 cols, 6 cols]
      if (index === 0) {
        colSpanClass = 'col-span-1 md:col-span-2 lg:col-span-6';
      } else if (index === 1 || index === 2) {
        colSpanClass = 'col-span-1 md:col-span-1 lg:col-span-3';
      } else {
        colSpanClass = 'col-span-1 md:col-span-1 lg:col-span-6';
      }
    } else if (total === 4) {
      // 4-item rhythm: 2x2 grid (6 cols each)
      colSpanClass = 'col-span-1 md:col-span-1 lg:col-span-6';
    } else if (total === 3) {
      // 3-item rhythm: 3 equal columns (4 cols each)
      colSpanClass = 'col-span-1 md:col-span-1 lg:col-span-4';
    } else {
      // General rhythmic formula for N items (6-item cycle: 6, 3, 3, 3, 3, 6)
      const cycle = index % 6;
      if (cycle === 0 || cycle === 5) {
        colSpanClass = 'col-span-1 md:col-span-2 lg:col-span-6';
      } else {
        colSpanClass = 'col-span-1 md:col-span-1 lg:col-span-3';
      }

      // If last item is orphaned on a row of its own, stretch cleanly
      const isLastItem = index === total - 1;
      const remainder = total % 3;
      if (isLastItem && remainder === 1 && total > 3) {
        colSpanClass = 'col-span-1 md:col-span-2 lg:col-span-12';
      }
    }

    return colSpanClass;
  };

  const formatTagline = (rawTag?: string) => {
    if (!rawTag) return 'Pure, Natural, Premium';
    return rawTag.replace(/\s*•\s*/g, ', ');
  };

  return (
    <section className="py-20 sm:py-24 bg-[#F8FAF8] relative border-b border-[#DFEAE2] overflow-hidden">
      {/* Subtle ambient botanical background light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#E7F2EA]/60 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -top-24 right-10 w-96 h-96 rounded-full bg-[#76BD1F]/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-96 h-96 rounded-full bg-[#007832]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Modern Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E2ECE5] border border-[#D0E2D5] text-[#007832] text-xs font-semibold uppercase tracking-widest shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#76BD1F]" />
              <span>Export Grade Portfolios</span>
            </div>

            <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#142419] tracking-tight">
              Our Categories
            </h2>
            
            <p className="text-[#4B6353] text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
              Pure, Natural, Premium botanical and agricultural collections from India.
            </p>
          </motion.div>
        </div>

        {/* Modern Bento Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
          {categories
            .filter(cat => cat.visible !== false)
            .map((category: Category, index: number, visibleList: Category[]) => {
            const colSpanClass = getCardLayout(index, visibleList.length);
            const tagline = formatTagline(category.heroTag || category.subtitle);
            const productCount = products.filter(p => p.categoryId === category.id).length || category.productCount || 0;
            const indexFormatted = String(index + 1).padStart(2, '0');

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ 
                  y: -6, 
                  transition: { duration: 0.25, ease: 'easeOut' }
                }}
                whileTap={{ scale: 0.99 }}
                onClick={() => navigateToCategory(category.id)}
                className={`group relative ${colSpanClass} rounded-[28px] overflow-hidden flex flex-col justify-between p-6 sm:p-8 cursor-pointer select-none min-h-[320px] sm:min-h-[360px] lg:min-h-[380px] border border-[#DFEAE2]/80 hover:border-[#007832]/60 shadow-[0_4px_24px_rgba(20,36,25,0.06)] hover:shadow-[0_20px_40px_rgba(0,120,50,0.16)] transition-all duration-500`}
              >
                {/* Background Image with Smooth Parallax Zoom */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Modern Multi-Layered Dark Tilt Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09150E] via-[#09150E]/60 to-[#09150E]/20 group-hover:via-[#09150E]/50 group-hover:from-[#09150E]/95 transition-all duration-500 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#007832]/30 via-transparent to-[#76BD1F]/15 opacity-40 group-hover:opacity-80 transition-opacity duration-500 mix-blend-screen pointer-events-none" />

                {/* Top Row: Category Index Pill & Live SKU Count */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-white text-xs font-mono font-medium shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#76BD1F]" />
                    <span>{indexFormatted}</span>
                  </div>

                  {productCount > 0 && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-medium opacity-90 group-hover:opacity-100 group-hover:bg-[#007832]/80 group-hover:border-[#76BD1F]/40 transition-all duration-300">
                      <span>{productCount} SKUs</span>
                    </div>
                  )}
                </div>

                {/* Bottom Row: Category Name on Top, Tagline Directly Below, with Sleek Action Arrow */}
                <div className="relative z-10 space-y-3 pt-12">
                  <div className="space-y-1.5">
                    {/* Category Name */}
                    <h3 className="font-serif-title text-2xl sm:text-3xl lg:text-3xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md group-hover:text-[#E8F5EC] transition-colors duration-300">
                      {category.name}
                    </h3>
                    
                    {/* Tagline directly below */}
                    <p className="text-xs sm:text-[13px] font-semibold tracking-wider uppercase text-[#76BD1F] drop-shadow-xs font-sans">
                      {tagline}
                    </p>
                  </div>

                  {/* Modern Interactive Bottom Tray on Hover */}
                  <div className="pt-2 flex items-center justify-between border-t border-white/10 group-hover:border-white/20 transition-colors duration-300">
                    <span className="text-xs text-white/80 font-medium group-hover:text-white transition-colors duration-200">
                      Explore Collection
                    </span>

                    <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:bg-[#007832] group-hover:border-[#76BD1F] group-hover:scale-110 group-hover:translate-x-1 transition-all duration-300 shadow-sm">
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </div>
                </div>

                {/* Subtle border glow line on hover */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#76BD1F] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
