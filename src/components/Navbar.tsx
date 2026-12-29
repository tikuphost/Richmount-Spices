import React, { useState } from 'react';
import {
  Search,
  FileText,
  Menu,
  X,
  Shield,
  LayoutDashboard,
  Sparkles,
  Globe2,
  MessageCircle,
  Lock
} from 'lucide-react';
import { useApp, NavPage } from '../context/AppContext';
import { DEFAULT_LOGO_URL } from '../data/initialData';
import { getSafeExternalHref } from '../utils/socialIcons';

export const Navbar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    setSelectedCategory,
    setSelectedProduct,
    setSelectedBlogPost,
    quoteItems,
    setIsQuoteModalOpen,
    setIsSearchOpen,
    setIsCertModalOpen,
    isAdminAuthenticated,
    setIsChatWidgetOpen,
    companySettings,
    siteVisibility
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: NavPage) => {
    setActivePage(page);
    setSelectedCategory(null);
    setSelectedProduct(null);
    setSelectedBlogPost(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allNavLinks: { label: string; page: NavPage; visible: boolean }[] = [
    { label: 'Home', page: 'home', visible: true },
    { label: 'About Us', page: 'about', visible: siteVisibility.navAbout },
    { label: 'Products', page: 'products', visible: siteVisibility.navProducts },
    { label: 'Career', page: 'career', visible: siteVisibility.navCareer },
    { label: 'Blog', page: 'blog', visible: siteVisibility.navBlog },
    { label: 'FAQ', page: 'faq', visible: siteVisibility.navFaq }
  ];
  const navLinks = allNavLinks.filter(item => item.visible);

  const logoSrc = companySettings.logoUrl || DEFAULT_LOGO_URL;
  const mapsHref = getSafeExternalHref(
    companySettings.googleMapsUrl || 'https://maps.google.com/?q=Kadakkarappally,+Alappuzha,+Kerala+688529'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#DFEAE2] shadow-xs">
      {/* Top Announcement & Utility Bar */}
      <div className="bg-[#007832] text-white text-xs px-4 py-2 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#A9D2BB]">
              <Sparkles className="w-3.5 h-3.5 text-[#76BD1F]" />
              {companySettings.tagline || 'Direct Single-Estate Harvest • ISO 22000 & USDA Organic Certified'}
            </span>
            <span className="text-[#A9D2BB]/60">•</span>
            <button
              onClick={() => setIsCertModalOpen(true)}
              className="hover:text-[#A9D2BB] underline underline-offset-2 transition-colors cursor-pointer"
            >
              View Official Certificates
            </button>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#A9D2BB] transition-colors"
              title="Open Head Office location on Google Maps"
            >
              <Globe2 className="w-3.5 h-3.5 text-[#76BD1F]" />
              <span>Google Maps Location</span>
            </a>

            <div className="h-3 w-px bg-white/20" />

            <button
              onClick={() => handleNavClick('admin')}
              className="inline-flex items-center gap-1.5 bg-[#005c26] hover:bg-[#004e20] text-white px-2.5 py-1 rounded-sm text-xs font-medium transition-colors cursor-pointer"
              title="Sign in to Richmount Website Dashboard"
            >
              {isAdminAuthenticated ? (
                <LayoutDashboard className="w-3 h-3 text-[#76BD1F]" />
              ) : (
                <Lock className="w-3 h-3 text-[#76BD1F]" />
              )}
              <span>{isAdminAuthenticated ? 'Dashboard Active' : 'Admin Login'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-[#142419] flex items-center justify-center p-1.5 shadow-sm transition-transform group-hover:scale-105 border border-[#76BD1F]/40 shrink-0">
              <img
                src={logoSrc}
                alt="Richmount Spices Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-brand font-bold text-xl sm:text-2xl tracking-wide text-[#007832] block leading-none">
                RICHMOUNT SPICES
              </span>
              <span className="text-[11px] sm:text-xs tracking-wider uppercase font-semibold text-[#4A9A6B] block mt-1">
                Pure. Natural. Premium.
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors relative cursor-pointer ${
                    isActive
                      ? 'text-[#007832] font-bold bg-[#F3F8F4]'
                      : 'text-[#142419] hover:text-[#007832] hover:bg-[#F3F8F4]/60'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#007832] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Global Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-full text-[#142419] hover:text-[#007832] hover:bg-[#F3F8F4] transition-colors cursor-pointer"
              title="Search spices, recipes, stories, and culinary guides"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Admin Dashboard Access */}
            <button
              onClick={() => handleNavClick('admin')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activePage === 'admin'
                  ? 'bg-[#007832] text-white shadow-sm'
                  : 'bg-[#F3F8F4] text-[#007832] hover:bg-[#E2ECE5] border border-[#DFEAE2]'
              }`}
              title="Open Website Admin Dashboard"
            >
              {isAdminAuthenticated ? (
                <LayoutDashboard className="w-4 h-4 text-[#76BD1F]" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-[#007832]" />
              )}
              <span>Dashboard</span>
            </button>

            {/* Ask for Quotation Button */}
            {siteVisibility.askForQuotation && (
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="relative inline-flex items-center gap-2 bg-[#007832] hover:bg-[#005c26] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm hover:shadow transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#76BD1F]" />
                <span>Ask For Quotation</span>
                {quoteItems.length > 0 && (
                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold bg-[#76BD1F] text-[#007832] rounded-full">
                    {quoteItems.length}
                  </span>
                )}
              </button>
            )}

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#142419] hover:bg-[#F3F8F4] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Natural Wave Accent Bar */}
      <div className="relative w-full h-1.5 bg-gradient-to-r from-[#007832] via-[#76BD1F] to-[#007832] opacity-90">
        <svg
          className="absolute top-0 left-0 w-full h-full text-white/30 preserve-3d"
          viewBox="0 0 1200 6"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,5 350,6 600,2 C850,-2 1050,5 1200,1 L1200,0 L0,0 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#DFEAE2] px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                  activePage === item.page
                    ? 'text-[#007832] font-bold bg-[#F3F8F4]'
                    : 'text-[#142419] hover:bg-[#F3F8F4]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => handleNavClick('admin')}
              className="w-full text-left px-3 py-2.5 text-sm font-semibold text-[#007832] bg-[#F3F8F4] rounded-md flex items-center gap-2"
            >
              <Lock className="w-4 h-4 text-[#007832]" />
              {isAdminAuthenticated ? 'Open Admin Dashboard' : 'Admin Dashboard Login'}
            </button>

            <button
              onClick={() => {
                setIsCertModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#4A9A6B] hover:bg-[#F3F8F4] rounded-md flex items-center gap-2"
            >
              <Shield className="w-4 h-4" />
              View Verified Certificates
            </button>

            {siteVisibility.liveChatWidget && (
              <button
                onClick={() => {
                  setIsChatWidgetOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2.5 text-sm font-semibold text-white bg-[#007832] rounded-md flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[#76BD1F]" />
                  <span>Live Chat Export Specialist</span>
                </div>
                <span className="text-[10px] bg-[#76BD1F] text-[#007832] font-bold px-1.5 py-0.5 rounded">
                  LIVE
                </span>
              </button>
            )}

            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#4B6353] hover:bg-[#F3F8F4] rounded-md flex items-center gap-2"
            >
              <Globe2 className="w-4 h-4 text-[#76BD1F]" />
              Google Maps Location
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
