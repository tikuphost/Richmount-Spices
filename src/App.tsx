/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { CategoriesSection } from './components/CategoriesSection';
import { ProductShowcase } from './components/ProductShowcase';
import { WhyRichmount } from './components/WhyRichmount';
import { OurStoriesSection } from './components/OurStoriesSection';
import { GetInTouchSection } from './components/GetInTouchSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { ProductsCatalog } from './components/ProductsCatalog';
import { BlogHub } from './components/BlogHub';
import { AboutUsPage } from './components/AboutUsPage';
import { CareerPage } from './components/CareerPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { QuotationModal } from './components/QuotationModal';
import { CertificatesModal } from './components/CertificatesModal';
import { SearchModal } from './components/SearchModal';
import { ViewerAuthModal } from './components/ViewerAuthModal';
import { ChatWidget } from './components/chat/ChatWidget';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const MainLayout: React.FC = () => {
  const { activePage, toasts, removeToast, siteVisibility } = useApp();

  // Scroll to top on page switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const isAdmin = activePage === 'admin';

  return (
    <div className={`min-h-screen ${isAdmin ? 'bg-[#F4F7F5]' : 'bg-[#FBFDF9]'} text-[#142419] flex flex-col justify-between selection:bg-[#76BD1F] selection:text-[#142419]`}>
      
      {/* Fixed Navigation Bar - Hidden in Admin Panel */}
      {!isAdmin && <Navbar />}

      {/* Main Dynamic View Content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {siteVisibility.heroBanner && <HeroCarousel />}
              {siteVisibility.categoriesSection && <CategoriesSection />}
              {siteVisibility.productShowcase && <ProductShowcase />}
              {siteVisibility.whyRichmount && <WhyRichmount />}
              {siteVisibility.ourStories && <OurStoriesSection />}
              {siteVisibility.getInTouch && <GetInTouchSection />}
            </motion.div>
          )}

          {activePage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <AboutUsPage />
            </motion.div>
          )}

          {activePage === 'categories' && (
            <motion.div
              key="categories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="py-8"
            >
              <CategoriesSection />
              <ProductShowcase />
            </motion.div>
          )}

          {activePage === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ProductsCatalog />
            </motion.div>
          )}

          {activePage === 'career' && (
            <motion.div
              key="career"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <CareerPage />
            </motion.div>
          )}

          {activePage === 'blog' && (
            <motion.div
              key="blog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <BlogHub />
            </motion.div>
          )}

          {activePage === 'stories' && (
            <motion.div
              key="stories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="py-8"
            >
              <OurStoriesSection />
              <WhyRichmount />
            </motion.div>
          )}

          {activePage === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <FAQSection />
            </motion.div>
          )}

          {activePage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <GetInTouchSection />
            </motion.div>
          )}

          {activePage === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <AdminDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Footer - Hidden in Admin Panel */}
      {!isAdmin && <Footer />}

      {/* Global Modals */}
      <QuotationModal />
      <CertificatesModal />
      <SearchModal />
      <ViewerAuthModal />

      {/* Floating Live Chat & Customer Support Desk - Hidden in Admin Panel or when toggled off */}
      {!isAdmin && siteVisibility.liveChatWidget && <ChatWidget />}

      {/* Global Floating Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="pointer-events-auto p-4 rounded-2xl bg-white border border-[#DFEAE2] shadow-xl flex items-start gap-3 text-[#142419]"
            >
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#007832] shrink-0 mt-0.5" />}
              {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />}
              {toast.type === 'info' && <Info className="w-5 h-5 text-[#4A9A6B] shrink-0 mt-0.5" />}

              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-bold text-[#142419]">{toast.title}</h5>
                <p className="text-xs text-[#4B6353] mt-0.5 leading-relaxed">{toast.message}</p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-[#4B6353] hover:text-[#142419] p-1 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
