import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Eye, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SpiceProduct } from '../types';

export const ProductShowcase: React.FC = () => {
  const { products, navigateToProduct } = useApp();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll position to enable/disable buttons
  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll, { passive: true });
      window.addEventListener('resize', checkScroll);
      return () => {
        container.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, [products]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const showcaseProducts = products.length > 0 ? products : [];

  return (
    <section className="py-16 sm:py-20 bg-white relative border-b border-[#DFEAE2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header: Products Gallery */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#76BD1F]" />
            Signature Collections
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#142419] tracking-tight">
            Products Gallery
          </h2>
          <p className="text-[#4B6353] text-sm sm:text-base mt-3 leading-relaxed">
            Explore our export-grade retail and bulk packaged products.
          </p>
        </div>

        {/* Carousel Container with Left & Right Navigation Buttons positioned on track edges */}
        <div className="relative group/showcase px-1">
          
          {/* Left "<" Navigation Button */}
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Previous products"
            className={`absolute -left-3 sm:-left-5 lg:-left-6 top-[140px] sm:top-[155px] md:top-[165px] -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl cursor-pointer ${
              canScrollLeft
                ? 'bg-white/95 backdrop-blur-sm text-[#007832] hover:bg-[#007832] hover:text-white border border-[#DFEAE2] hover:border-[#007832] hover:scale-110 active:scale-95'
                : 'bg-white/70 text-gray-300 border border-gray-100 cursor-not-allowed opacity-0 pointer-events-none'
            }`}
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          {/* Right ">" Navigation Button */}
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Next products"
            className={`absolute -right-3 sm:-right-5 lg:-right-6 top-[140px] sm:top-[155px] md:top-[165px] -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl cursor-pointer ${
              canScrollRight
                ? 'bg-white/95 backdrop-blur-sm text-[#007832] hover:bg-[#007832] hover:text-white border border-[#DFEAE2] hover:border-[#007832] hover:scale-110 active:scale-95'
                : 'bg-white/70 text-gray-300 border border-gray-100 cursor-not-allowed opacity-0 pointer-events-none'
            }`}
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          {/* Horizontal Scrollable Product Track */}
          <div
            ref={scrollContainerRef}
            className="flex items-stretch gap-5 sm:gap-6 lg:gap-7 overflow-x-auto scrollbar-none scroll-smooth pb-4 pt-1 px-2 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {showcaseProducts.map((product: SpiceProduct, index: number) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                className="flex-none w-[240px] sm:w-[270px] md:w-[290px] snap-start flex flex-col group cursor-pointer select-none"
                onClick={() => navigateToProduct(product)}
              >
                {/* Product Image Card with Rich Motion & Hover Effects */}
                <motion.div 
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="relative h-[280px] sm:h-[310px] md:h-[330px] w-full rounded-[22px] sm:rounded-[26px] overflow-hidden bg-white border border-[#DFEAE2] group-hover:border-[#76BD1F] shadow-sm group-hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-4"
                >
                  {/* Packed Product Picture */}
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />

                  {/* Dark Vignette Overlay for Depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />

                  {/* Light Sheen Effect on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Quick View Button Hover Indicator */}
                  <div className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs text-[#007832] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-md group-hover:bg-[#007832] group-hover:text-white">
                    <Eye className="w-4 h-4" />
                  </div>
                </motion.div>

                {/* Product Name Below the Card */}
                <div className="pt-3.5 px-1 text-center">
                  <h3 className="font-serif-title font-bold text-base sm:text-lg text-[#142419] group-hover:text-[#007832] transition-colors duration-200 line-clamp-1 leading-snug">
                    {product.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
