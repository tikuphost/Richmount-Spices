import React from 'react';
import { 
  Leaf, 
  MapPin, 
  Mail, 
  Phone, 
  Globe2, 
  ExternalLink,
  Award,
  ArrowRight,
  FileCheck,
  Package
} from 'lucide-react';
import { useApp, NavPage } from '../context/AppContext';
import { OTHER_VENTURES } from '../data/initialData';

export const Footer: React.FC = () => {
  const { setActivePage, setIsCertModalOpen, setIsQuoteModalOpen, certificates } = useApp();

  const handleNav = (page: NavPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#142419] text-[#E2ECE5] border-t border-[#007832]/40 relative">
      
      {/* Top Banner inside Footer: Certificates & Accreditations Highlights */}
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

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1: Brand & Overview */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#007832] to-[#4A9A6B] flex items-center justify-center text-white shadow-sm">
                <Leaf className="w-5 h-5 text-[#A9D2BB]" />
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
              <strong className="text-white">Rich Mount Metallic & Allied Exporters Private Limited</strong> is a trusted Indian exporter delivering premium spices, herbs, pulses, rice, seeds, and specialty products to global markets.
            </p>

            {/* Direct Google Location Link without Preview */}
            <div className="pt-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#76BD1F] block mb-2">
                Registered Head Office:
              </span>
              <a
                href="https://maps.google.com/?q=Kadakkarappally,+Alappuzha,+Kerala+688529"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-white hover:text-[#76BD1F] bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-lg transition-colors"
                title="Direct link to Google Maps without embed/preview"
              >
                <MapPin className="w-4 h-4 text-[#76BD1F] shrink-0" />
                <span className="truncate">H.O 34/36 Rich-Mount House, Thankipalli Rd, Alappuzha, Kerala</span>
                <ExternalLink className="w-3 h-3 text-[#A9D2BB] shrink-0" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-4">
            <h5 className="font-serif-title text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              Product Portfolio
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Premium Spices & Herbs
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Pulses & Grain Selection
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Aged Basmati & Matta Rice
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Seeds & Specialty Powders
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('categories')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Packaging Solutions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Export & Capabilities */}
          <div className="space-y-4">
            <h5 className="font-serif-title text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              Export Capabilities
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Bulk Supply & OEM
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Private Label Solutions
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Container Loading (FCL/LCL)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left">
                  Standup Pouch & Jars
                </button>
              </li>
              <li>
                <button onClick={() => setIsQuoteModalOpen(true)} className="hover:text-[#76BD1F] transition-colors cursor-pointer text-left text-[#76BD1F] font-semibold">
                  Ask For Quotation →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Contact & Trade Desk */}
          <div className="space-y-4">
            <h5 className="font-serif-title text-base font-bold text-white tracking-wide border-b border-white/10 pb-2">
              Contact & Trade Desk
            </h5>
            <div className="space-y-3 text-xs text-[#A9D2BB]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#76BD1F] shrink-0 mt-0.5" />
                <span>
                  Thankipalli Road, Kadakkarappally, Alappuzha, Kerala – 688529
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#76BD1F] shrink-0" />
                <a href="mailto:export@richmountexim.com" className="hover:text-white transition-colors">
                  export@richmountexim.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe2 className="w-4 h-4 text-[#76BD1F] shrink-0" />
                <span className="text-white font-medium">www.richmountexim.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#76BD1F] shrink-0" />
                <span>+91 478 281 4400 / +91 94470 12345</span>
              </div>
            </div>
          </div>

        </div>

        {/* Sister Ventures Row */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <span className="text-xs uppercase tracking-widest text-[#76BD1F] font-semibold block mb-4">
            Richmount Global Divisions & Services:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OTHER_VENTURES.map((v) => (
              <a
                key={v.name}
                href={v.url}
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

        {/* Bottom Copyright & Slogan Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A9D2BB]">
          <p>
            © {new Date().getFullYear()} Rich Mount Metallic & Allied Exporters Private Limited (Richmount Exim). All rights reserved.
          </p>
          <div className="text-right font-medium text-white">
            <span className="text-[#76BD1F]">Delivering India\'s Finest Spices to the World.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
