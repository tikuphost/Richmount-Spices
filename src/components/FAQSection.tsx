import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  Sparkles, 
  FileText,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FAQSection: React.FC = () => {
  const { faqs, setIsQuoteModalOpen } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || null);

  const categories = ['All', 'Quality & Sourcing', 'Wholesale & Export', 'Culinary & Storage', 'Certifications & Testing'];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(prev => prev === id ? null : id);
  };

  return (
    <section className="py-20 bg-[#FBFDF9] relative border-b border-[#DFEAE2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#76BD1F]" />
            Culinary & Commercial Guide
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#142419] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[#4B6353] text-sm sm:text-base mt-3">
            Everything you need to navigate our botanical grades, cryogenic grinding, wholesale ocean freight, and storage protocols.
          </p>
        </div>

        {/* Search Bar inside FAQ */}
        <div className="relative max-w-xl mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A9A6B]" />
          <input
            type="text"
            placeholder="Search questions (e.g., coumarin, MOQ, storage, steam sterilization)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#DFEAE2] focus:border-[#007832] focus:ring-2 focus:ring-[#76BD1F]/20 outline-none text-sm text-[#142419] shadow-xs"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#007832] text-white shadow-xs'
                  : 'bg-[#F3F8F4] text-[#4B6353] hover:text-[#007832] hover:bg-[#E2ECE5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#DFEAE2]">
              <p className="text-sm text-[#4B6353]">No questions found matching your query.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="mt-2 text-xs font-semibold text-[#007832] underline"
              >
                Reset FAQ Filters
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-[#DFEAE2] overflow-hidden transition-all duration-200 shadow-xs hover:border-[#A9D2BB]"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#76BD1F] shrink-0" />
                      <span className="font-serif-title font-bold text-base sm:text-lg text-[#142419]">
                        {faq.question}
                      </span>
                    </div>
                    <div className={`w-8 h-8 rounded-full bg-[#F3F8F4] flex items-center justify-center text-[#007832] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#007832] text-white' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-0 text-sm text-[#4B6353] leading-relaxed border-t border-[#DFEAE2]/50 mt-1">
                          <div className="pt-3">
                            <p>{faq.answer}</p>
                            <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-[#007832] uppercase tracking-wider">
                              <ShieldCheck className="w-3.5 h-3.5 text-[#76BD1F]" />
                              <span>Verified Quality Protocol</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Still have questions prompt */}
        <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-[#DFEAE2] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs text-center sm:text-left">
          <div>
            <h4 className="font-serif-title text-xl font-bold text-[#142419]">
              Have a Custom Technical Requirement or Private Label Request?
            </h4>
            <p className="text-xs sm:text-sm text-[#4B6353] mt-1">
              Our food scientists and master blenders are available for recipe consultation and custom grind formulation.
            </p>
          </div>
          <button
            onClick={() => setIsQuoteModalOpen(true)}
            className="inline-flex items-center gap-2 bg-[#007832] hover:bg-[#76BD1F] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-lg transition-colors shrink-0 shadow-xs cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#A9D2BB]" />
            <span>Consult Our Export Desk</span>
          </button>
        </div>

      </div>
    </section>
  );
};
