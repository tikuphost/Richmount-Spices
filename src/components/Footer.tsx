import React from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Globe2,
  ExternalLink,
  Award,
  FileCheck
} from 'lucide-react';
import { useApp, NavPage } from '../context/AppContext';
import { DEFAULT_LOGO_URL } from '../data/initialData';
import { getSocialIcon, getSafeExternalHref } from '../utils/socialIcons';

export const Footer: React.FC = () => {
  const {
    setActivePage,
    setIsCertModalOpen,
    setIsQuoteModalOpen,
    certificates,
    companySettings,
    socialLinks,
    siteVisibility,
    siteContent,
    categories,
    navigateToCategory
  } = useApp();

  const handleNav = (page: NavPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logoSrc = companySettings.logoUrl || DEFAULT_LOGO_URL;
  const enabledSocials = socialLinks.filter(s => s.enabled);
  const enabledVentures = (siteContent.otherVentures || []).filter(v => v.enabled);
  const visibleCategories = categories.filter(c => c.visible !== false).slice(0, 5);
  const mapsHref = getSafeExternalHref(
    companySettings.googleMapsUrl || 'https://maps.google.com/?q=Kadakkarappally,+Alappuzha,+Kerala+688529'
  );
  const websiteDisplay = companySettings.websiteUrl || 'www.richmountexim.com';
  const websiteHref = getSafeExternalHref(websiteDisplay);

  return (
    <footer className="bg-[#142419] text-[#E2ECE5] border-t border-[#007832]/40 relative">
      {/* Top Banner inside Footer: Certificates & Accreditations Highlights */}
      {siteVisibility.certificatesBanner && (
        <div className="bg-[#007832]/30 border-b border-white/10 py-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#007832] flex items-center justify-center text-[#76BD1F] border border-[#76BD1F]/30">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif-title font-bold text-base text-white">
                  Export Quality • 100% Natural • Audited Food Safety
                </h4>
                <p className="text-xs text-[#A9D2BB]">
                  ISO 22000 • HACCP Codex • Spices Board of India • Halal Certified • GMP Compliant
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCertModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#76BD1F] hover:bg-[#68a81b] text-[#142419] px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0"
            >
              <FileCheck className="w-4 h-4" />
              <span>View Verified Certificates ({certificates.length})</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand & Overview */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#0C1710] flex items-center justify-center p-1.5 shadow-sm border border-[#76BD1F]/40 shrink-0">
                <img
                  src={logoSrc}
                  alt="Richmount Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-brand font-bold text-xl tracking-wider text-white block leading-tight">
                  RICHMOUNT
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-[#76BD1F] block">
                  RICHMOUNT EXIM
                </span>
              </div>
            </div>

            <p className="text-xs text-[#A9D2BB] leading-relaxed max-w-sm">
              <strong className="text-white">{companySettings.companyName}</strong> — {companySettings.tagline}
            </p>

            {/* Social Media Icons (SQL-synced & Toggleable) */}
            {siteVisibility.socialMediaIcons && enabledSocials.length > 0 && (
              <div className="pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#76BD1F] block mb-2.5">
                  Follow Richmount:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {enabledSocials.map((soc) => {
                    const Icon = getSocialIcon(soc.platform);
                    return (
                      <a
                        key={soc.id}
                        href={getSafeExternalHref(soc.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#007832] text-[#A9D2BB] hover:text-white border border-white/10 hover:border-[#76BD1F]/50 flex items-center justify-center transition-all"
                        title={soc.label}
                        aria-label={soc.label}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Direct Google Location Link */}
            <div className="pt-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#76BD1F] block mb-2">
                Registered Head Office:
              </span>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-white hover:text-[#76BD1F] bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-lg transition-colors max-w-full"
                title="Open Head Office location on Google Maps"
              >
                <MapPin className="w-4 h-4 text-[#76BD1F] shrink-0" />
                <span className="truncate">{companySettings.address}</span>
                <ExternalLink className="w-3 h-3 text-[#A9D2BB] shrink-0" />
              </a>
            </div>
          </div>

          {/* Col 2: Our Categories (SQL-synced) */}
          <div className="space-y-4">
            <h5 className="font-serif-title text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              Our Categories
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {visibleCategories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => navigateToCategory(cat.id)}
                    className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleNav('products')}
                  className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left text-[#A9D2BB]"
                >
                  All Products →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Export & Capabilities */}
          <div className="space-y-4">
            <h5 className="font-serif-title text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {siteVisibility.navAbout && (
                <li>
                  <button onClick={() => handleNav('about')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                    About Us
                  </button>
                </li>
              )}
              {siteVisibility.navCareer && (
                <li>
                  <button onClick={() => handleNav('career')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                    Career
                  </button>
                </li>
              )}
              {siteVisibility.navBlog && (
                <li>
                  <button onClick={() => handleNav('blog')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                    Blog & Recipes
                  </button>
                </li>
              )}
              {siteVisibility.navFaq && (
                <li>
                  <button onClick={() => handleNav('faq')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                    FAQ
                  </button>
                </li>
              )}
              {siteVisibility.askForQuotation && (
                <li>
                  <button
                    onClick={() => setIsQuoteModalOpen(true)}
                    className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left text-[#76BD1F] font-semibold"
                  >
                    Ask For Quotation →
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Col 4: Official Contact & Trade Desk (SQL-synced) */}
          <div className="space-y-4">
            <h5 className="font-serif-title text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              Get In Touch
            </h5>
            <div className="space-y-3 text-xs text-[#A9D2BB]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#76BD1F] shrink-0 mt-0.5" />
                <span>{companySettings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#76BD1F] shrink-0" />
                <a href={`mailto:${companySettings.exportEmail}`} className="hover:text-white transition-colors">
                  {companySettings.exportEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe2 className="w-4 h-4 text-[#76BD1F] shrink-0" />
                <a
                  href={websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-medium hover:text-[#76BD1F] transition-colors"
                >
                  {websiteDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#76BD1F] shrink-0" />
                <span>
                  {companySettings.phone}
                  {companySettings.whatsapp ? ` / ${companySettings.whatsapp}` : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sister Ventures / Global Divisions Row */}
        {siteVisibility.otherVentures && enabledVentures.length > 0 && (
          <div className="mt-12 pt-8 border-t border-white/10">
            <span className="text-xs uppercase tracking-widest text-[#76BD1F] font-semibold block mb-4">
              Richmount Global Divisions & Services:
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {enabledVentures.map((v) => (
                <a
                  key={v.id}
                  href={getSafeExternalHref(v.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all block group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white group-hover:text-[#76BD1F] transition-colors">
                      {v.name}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#A9D2BB] group-hover:text-[#76BD1F] transition-colors" />
                  </div>
                  <p className="text-[11px] text-[#A9D2BB] mt-1 leading-relaxed">
                    {v.tagline} — {v.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Copyright & Slogan Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A9D2BB]">
          <p>
            © {new Date().getFullYear()} {companySettings.companyName}. All rights reserved.
          </p>
          <div className="text-right font-medium text-white">
            <span className="text-[#76BD1F]">Delivering India's Finest Spices to the World.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
