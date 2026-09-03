import React from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Package, 
  Layers, 
  Truck, 
  Boxes, 
  Factory, 
  SearchCheck, 
  Leaf, 
  Sparkles, 
  ShieldCheck, 
  Globe2, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WhyRichmount: React.FC = () => {
  const { setIsCertModalOpen, setIsQuoteModalOpen } = useApp();

  const pillars = [
    {
      icon: Award,
      title: 'Export Grade Quality',
      desc: 'Selected from India\'s finest agro-estates and processed under strict parameters to consistently meet export expectations.',
      stat: 'Grade A',
      statLabel: 'Export Quality',
      badge: '100% Purity & Grade-A Selection'
    },
    {
      icon: Package,
      title: 'International Packaging Standards',
      desc: 'Freshness locked, moisture proof, and resealable transparent standup pouches, PET & glass jars, and heavy-duty bulk sacks.',
      stat: 'Sealed',
      statLabel: 'Freshness Locked',
      badge: 'Moisture-Proof & Aroma Sealed'
    },
    {
      icon: Layers,
      title: 'Private Label Solutions',
      desc: 'Complete OEM manufacturing, customized recipe blending, and custom barcode packaging for retail brands.',
      stat: 'Turnkey',
      statLabel: 'OEM Solutions',
      badge: 'Custom OEM Branding & Blending'
    },
    {
      icon: Truck,
      title: 'Global Logistics Support',
      desc: 'Full container loading (FCL & LCL) with worldwide shipping to importers and distributors across Europe, Middle East, and the Americas.',
      stat: 'FCL / LCL',
      statLabel: 'Global Shipping',
      badge: 'Worldwide Ocean & Air Freight'
    },
    {
      icon: Boxes,
      title: 'Bulk & Retail Packing Options',
      desc: 'From consumer retail packs (100g to 1kg) up to 25kg/50kg multi-wall sacks and palletized consignments.',
      stat: 'Flexible',
      statLabel: 'Pack Sizes',
      badge: '100g Retail to 50kg Bulk Sacks'
    },
    {
      icon: Factory,
      title: 'Consistent Supply Chain',
      desc: 'Direct sourcing partnerships with agricultural growers ensuring uninterrupted supply and dependable delivery schedules.',
      stat: '100%',
      statLabel: 'Direct Traceable',
      badge: 'Direct Estate-to-Port Sourcing'
    },
    {
      icon: SearchCheck,
      title: 'Quality Inspection & Documentation',
      desc: 'Comprehensive Phytosanitary certificates, Certificates of Analysis (COA), and laboratory quality assurance on every batch.',
      stat: 'Audited',
      statLabel: 'Lab COA Certified',
      badge: 'Phytosanitary & Lab COA Cleared'
    },
    {
      icon: Leaf,
      title: 'Sustainable Sourcing',
      desc: 'Ethical agricultural practices prioritizing 100% natural, preservative-free crops and farmer prosperity.',
      stat: 'Natural',
      statLabel: 'Preservative Free',
      badge: 'Eco-Farmed & Additive Free'
    }
  ];

  return (
    <section className="py-20 bg-[#F3F8F4] relative border-b border-[#DFEAE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#76BD1F]" />
            Experience the Richness of India
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#142419] tracking-tight">
            Why Choose Richmount?
          </h2>
          <p className="text-[#4B6353] text-sm sm:text-base mt-4 leading-relaxed">
            Rich Mount Metallic & Allied Exporters Private Limited combines traditional sourcing with modern hygienic processing and international packaging standards.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-[#DFEAE2] shadow-xs hover:shadow-lg transition-all duration-300 hover:border-[#76BD1F] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F3F8F4] border border-[#DFEAE2] flex items-center justify-center text-[#007832]">
                      <Icon className="w-5 h-5 text-[#007832]" />
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold font-mono text-[#007832] block">
                        {pillar.stat}
                      </span>
                      <span className="text-[10px] text-[#4A9A6B] uppercase font-semibold block">
                        {pillar.statLabel}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-serif-title text-base font-bold text-[#142419] mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-[#4B6353] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#DFEAE2] flex items-center gap-1.5 text-xs font-semibold text-[#007832]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#76BD1F] shrink-0" />
                  <span className="truncate">{pillar.badge}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Strip */}
        <div className="mt-14 bg-[#007832] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif-title text-xl sm:text-2xl font-bold text-[#FFFFFF]">
              Ready to Order Containerized or Retail Packaged Spices?
            </h4>
            <p className="text-xs sm:text-sm text-[#A9D2BB] max-w-xl">
              We provide full Phytosanitary clearance, Certificates of Analysis (COA), and customized standup pouch or jar packaging for your brand.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsCertModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white text-[#007832] text-xs sm:text-sm font-bold hover:bg-[#A9D2BB] transition-colors cursor-pointer"
            >
              <span>View Certifications</span>
              <ArrowUpRight className="w-4 h-4 text-[#007832]" />
            </button>
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#76BD1F] text-[#142419] text-xs sm:text-sm font-bold hover:bg-[#68a81b] transition-colors cursor-pointer"
            >
              <span>Ask For Quotation</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
