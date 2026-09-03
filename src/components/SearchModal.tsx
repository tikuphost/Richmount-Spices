import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  X, 
  Leaf, 
  BookOpen, 
  HelpCircle, 
  Award, 
  ArrowRight,
  Flame,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SearchModal: React.FC = () => {
  const { 
    isSearchOpen, 
    setIsSearchOpen, 
    products, 
    blogPosts, 
    faqs, 
    certificates, 
    setSelectedProduct, 
    setSelectedBlogPost, 
    setActivePage,
    setIsCertModalOpen
  } = useApp();

  const [query, setQuery] = useState('');

  if (!isSearchOpen) return null;

  const filteredProducts = query.trim() ? products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.botanicalName.toLowerCase().includes(query.toLowerCase()) ||
    p.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
    p.aromaNotes.some(a => a.toLowerCase().includes(query.toLowerCase()))
  ) : [];

  const filteredBlogs = query.trim() ? blogPosts.filter(b =>
    b.title.toLowerCase().includes(query.toLowerCase()) ||
    b.content.toLowerCase().includes(query.toLowerCase()) ||
    b.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  ) : [];

  const filteredFaqs = query.trim() ? faqs.filter(f =>
    f.question.toLowerCase().includes(query.toLowerCase()) ||
    f.answer.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const filteredCerts = query.trim() ? certificates.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.badgeCode.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const totalMatches = filteredProducts.length + filteredBlogs.length + filteredFaqs.length + filteredCerts.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-[#DFEAE2] overflow-hidden"
      >
        {/* Search Header */}
        <div className="p-4 sm:p-5 border-b border-[#DFEAE2] flex items-center gap-3 bg-[#F3F8F4]">
          <Search className="w-5 h-5 text-[#007832] shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search spices, culinary recipes, laboratory specs, certificates..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm sm:text-base text-[#142419] placeholder:text-[#4A9A6B]"
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="w-8 h-8 rounded-full bg-white text-[#142419] flex items-center justify-center border border-[#DFEAE2] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        <div className="p-4 sm:p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {!query.trim() ? (
            <div className="space-y-4 text-xs text-[#4B6353]">
              <span className="font-bold text-[#007832] uppercase tracking-wider block">
                Suggested Search Terms:
              </span>
              <div className="flex flex-wrap gap-2">
                {['Ceylon Alba Cinnamon', 'Kashmiri Saffron', 'Cryogenic Grinding', 'ISO 22000', 'Essential Oil %', 'Zanzibar Cloves', 'Biryani Master Recipe'].map(term => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-lg bg-[#FBFDF9] hover:bg-[#E2ECE5] text-[#142419] border border-[#DFEAE2] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : totalMatches === 0 ? (
            <div className="text-center py-10 text-sm text-[#4B6353]">
              No results found for "<strong className="text-[#142419]">{query}</strong>".
            </div>
          ) : (
            <div className="space-y-6">
              {/* Spices Results */}
              {filteredProducts.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#007832] uppercase tracking-wider">
                    <Leaf className="w-3.5 h-3.5 text-[#76BD1F]" />
                    <span>Spice Botanicals ({filteredProducts.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredProducts.map(p => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setSelectedProduct(p);
                          setIsSearchOpen(false);
                        }}
                        className="p-3 rounded-xl bg-[#FBFDF9] hover:bg-[#F3F8F4] border border-[#DFEAE2] cursor-pointer flex items-center gap-3 transition-colors"
                      >
                        <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <h5 className="font-serif-title text-xs font-bold text-[#142419] truncate">{p.name}</h5>
                          <span className="text-[11px] text-[#4A9A6B] block truncate">{p.origin} • {p.grade}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#A9D2BB]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Blog & Recipes */}
              {filteredBlogs.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#007832] uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5 text-[#76BD1F]" />
                    <span>Articles & Recipes ({filteredBlogs.length})</span>
                  </div>
                  <div className="space-y-2">
                    {filteredBlogs.map(b => (
                      <div
                        key={b.id}
                        onClick={() => {
                          setSelectedBlogPost(b);
                          setActivePage('blog');
                          setIsSearchOpen(false);
                        }}
                        className="p-3 rounded-xl bg-[#FBFDF9] hover:bg-[#F3F8F4] border border-[#DFEAE2] cursor-pointer flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <h5 className="font-serif-title text-xs sm:text-sm font-bold text-[#142419]">{b.title}</h5>
                          <p className="text-[11px] text-[#4B6353] line-clamp-1">{b.excerpt}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#E2ECE5] text-[#007832] shrink-0">
                          {b.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs */}
              {filteredFaqs.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#007832] uppercase tracking-wider">
                    <HelpCircle className="w-3.5 h-3.5 text-[#76BD1F]" />
                    <span>FAQ Answers ({filteredFaqs.length})</span>
                  </div>
                  <div className="space-y-2">
                    {filteredFaqs.map(f => (
                      <div
                        key={f.id}
                        onClick={() => {
                          setActivePage('faq');
                          setIsSearchOpen(false);
                        }}
                        className="p-3 rounded-xl bg-[#FBFDF9] hover:bg-[#F3F8F4] border border-[#DFEAE2] cursor-pointer transition-colors"
                      >
                        <h5 className="font-serif-title text-xs font-bold text-[#142419]">{f.question}</h5>
                        <p className="text-[11px] text-[#4B6353] line-clamp-1 mt-0.5">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certificates */}
              {filteredCerts.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#007832] uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5 text-[#76BD1F]" />
                    <span>Accreditations & Certificates ({filteredCerts.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredCerts.map(c => (
                      <div
                        key={c.id}
                        onClick={() => {
                          setIsCertModalOpen(true);
                          setIsSearchOpen(false);
                        }}
                        className="p-3 rounded-xl bg-[#FBFDF9] hover:bg-[#F3F8F4] border border-[#DFEAE2] cursor-pointer flex items-center justify-between"
                      >
                        <div>
                          <span className="text-xs font-bold text-[#142419] block">{c.badgeCode}</span>
                          <span className="text-[10px] text-[#4B6353]">{c.issuingBody}</span>
                        </div>
                        <span className="text-[10px] text-[#007832] font-semibold">{c.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
