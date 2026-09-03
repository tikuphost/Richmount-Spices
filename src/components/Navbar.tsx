import React, { useState } from 'react';
import { 
  Search, 
  FileText, 
  Menu, 
  X, 
  Shield, 
  Layers, 
  User, 
  ChevronDown, 
  Sparkles,
  Globe2,
  CheckCircle2,
  Leaf
} from 'lucide-react';
import { useApp, NavPage } from '../context/AppContext';
import { UserRole } from '../types';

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
    currentUser,
    switchUserRole
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const handleNavClick = (page: NavPage) => {
    setActivePage(page);
    setSelectedCategory(null);
    setSelectedProduct(null);
    setSelectedBlogPost(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { label: string; page: NavPage }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About Us', page: 'about' },
    { label: 'Products', page: 'products' },
    { label: 'Career', page: 'career' },
    { label: 'Blog', page: 'blog' },
    { label: 'FAQ', page: 'faq' },
  ];

  const roles: { role: UserRole; label: string; badge: string }[] = [
    { role: 'super_admin', label: 'Super Admin (Full Access)', badge: 'Master Control' },
    { role: 'export_manager', label: 'Export / Sales Manager', badge: 'Quotes & Inventory' },
    { role: 'blog_contributor', label: 'Chef & Food Contributor', badge: 'Blog & Comments' },
    { role: 'customer', label: 'Gourmet Patron / Client', badge: 'Public Viewer' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#DFEAE2] shadow-xs">
      {/* Top Announcement & Utility Bar */}
      <div className="bg-[#007832] text-white text-xs px-4 py-2 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#A9D2BB]">
              <Sparkles className="w-3.5 h-3.5 text-[#76BD1F]" />
              Direct Single-Estate Harvest • ISO 22000 & USDA Organic Certified
            </span>
            <span className="text-[#A9D2BB]/60">•</span>
            <button 
              onClick={() => setIsCertModalOpen(true)}
              className="hover:text-[#A9D2BB] underline underline-offset-2 transition-colors cursor-pointer"
            >
              View Official Accreditations
            </button>
          </div>

          <div className="flex items-center gap-5">
            {/* Direct Google Location Link without preview */}
            <a 
              href="https://maps.google.com/?q=Richmount+Spices" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-1 hover:text-[#A9D2BB] transition-colors"
              title="Locate our Colombo & Cochin Spice Terminals"
            >
              <Globe2 className="w-3.5 h-3.5 text-[#76BD1F]" />
              <span>Google Maps Location</span>
            </a>

            <div className="h-3 w-px bg-white/20" />

            {/* Persona / Role Selector Quick Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 bg-[#005c26] hover:bg-[#004e20] text-white px-2.5 py-1 rounded-sm text-xs font-medium transition-colors"
                title="Switch active user role to preview dashboard permissions"
              >
                <User className="w-3 h-3 text-[#76BD1F]" />
                <span>Role: <strong className="text-[#A9D2BB]">{currentUser.role.replace('_', ' ').toUpperCase()}</strong></span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {roleDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-50" onClick={() => setRoleDropdownOpen(false)} />
                  <div className="absolute right-0 mt-1.5 w-64 bg-white text-[#142419] rounded-lg shadow-xl border border-[#DFEAE2] py-2 z-50">
                    <div className="px-3 py-1.5 border-b border-[#DFEAE2] bg-[#F3F8F4]">
                      <p className="text-[11px] font-semibold text-[#007832] uppercase tracking-wider">Role Switcher</p>
                      <p className="text-[11px] text-[#4B6353]">Test permissions across the platform</p>
                    </div>
                    {roles.map((r) => (
                      <button
                        key={r.role}
                        onClick={() => {
                          switchUserRole(r.role);
                          setRoleDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-[#F3F8F4] transition-colors ${
                          currentUser.role === r.role ? 'bg-[#76BD1F]/15 font-semibold text-[#007832]' : ''
                        }`}
                      >
                        <div>
                          <div>{r.label}</div>
                          <span className="text-[10px] text-[#4B6353]">{r.badge}</span>
                        </div>
                        {currentUser.role === r.role && <CheckCircle2 className="w-3.5 h-3.5 text-[#007832]" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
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
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#007832] to-[#4A9A6B] flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105 border border-[#76BD1F]/30">
              <Leaf className="w-6 h-6 text-[#A9D2BB]" />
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

            {/* Admin Dashboard Pill */}
            {(currentUser.role === 'super_admin' || currentUser.role === 'export_manager') && (
              <button
                onClick={() => handleNavClick('admin')}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activePage === 'admin'
                    ? 'bg-[#007832] text-white shadow-sm'
                    : 'bg-[#F3F8F4] text-[#007832] hover:bg-[#E2ECE5] border border-[#DFEAE2]'
                }`}
                title="Access Centralized Administrative Dashboard"
              >
                <Layers className="w-4 h-4 text-[#76BD1F]" />
                <span>Admin Portal</span>
              </button>
            )}

            {/* Ask for Quotation Tab / Button */}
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
        <div className="lg:hidden bg-white border-b border-[#DFEAE2] px-4 pt-2 pb-6 space-y-2 shadow-lg">
          <div className="py-2 border-b border-[#DFEAE2] flex items-center justify-between">
            <span className="text-xs text-[#4B6353]">Active Role:</span>
            <span className="text-xs font-bold text-[#007832] uppercase">{currentUser.role.replace('_', ' ')}</span>
          </div>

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
              <Layers className="w-4 h-4 text-[#76BD1F]" />
              Centralized Admin Dashboard
            </button>

            <button
              onClick={() => {
                setIsCertModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#4A9A6B] hover:bg-[#F3F8F4] rounded-md flex items-center gap-2"
            >
              <Shield className="w-4 h-4" />
              View Verified Quality Certificates
            </button>

            <a
              href="https://maps.google.com/?q=Richmount+Spices"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#4B6353] hover:bg-[#F3F8F4] rounded-md flex items-center gap-2"
            >
              <Globe2 className="w-4 h-4 text-[#76BD1F]" />
              Google Maps Location (Direct Link)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
