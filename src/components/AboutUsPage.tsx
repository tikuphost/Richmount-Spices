import React from 'react';
import { motion } from 'motion/react';
import { 
  Leaf, 
  Award, 
  ShieldCheck, 
  Globe2, 
  Package, 
  FileCheck, 
  Truck, 
  Sparkles,
  CheckCircle2,
  Boxes,
  Factory,
  Layers,
  SearchCheck,
  Building2,
  Mail,
  Phone
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutUsPage: React.FC = () => {
  const { setIsCertModalOpen, setIsQuoteModalOpen, setActivePage } = useApp();

  const whyChoosePillars = [
    {
      icon: Award,
      title: 'Export Grade Quality',
      desc: 'Selected from premier agricultural belts, rigorously tested to meet stringent international quality benchmarks.'
    },
    {
      icon: Package,
      title: 'International Packaging Standards',
      desc: 'Moisture-proof, freshness-locked transparent standup pouches, PET/glass jars, and bulk export packaging.'
    },
    {
      icon: Layers,
      title: 'Private Label Solutions',
      desc: 'End-to-end OEM manufacturing, custom branding, barcode printing, and formulation services for global brands.'
    },
    {
      icon: Truck,
      title: 'Global Logistics Support',
      desc: 'Seamless ocean freight and air cargo forwarding with full container loading (FCL & LCL) worldwide.'
    },
    {
      icon: Boxes,
      title: 'Bulk & Retail Packing Options',
      desc: 'Flexible packaging configurations from retail-ready 100g/250g/500g pouches up to 25kg/50kg bulk sacks.'
    },
    {
      icon: Factory,
      title: 'Consistent Supply Chain',
      desc: 'Direct farm partnerships ensuring year-round supply stability and steady price predictability.'
    },
    {
      icon: SearchCheck,
      title: 'Quality Inspection & Documentation',
      desc: 'Complete inspection certificates, lab COA, Phytosanitary clearance, and Spices Board of India approval.'
    },
    {
      icon: Leaf,
      title: 'Sustainable Sourcing',
      desc: 'Ethical agricultural practices supporting farmer prosperity and ecological biodiversity across India.'
    }
  ];

  const commitments = [
    { title: 'Premium Quality Selection', desc: 'Handpicked raw spices and agro commodities.' },
    { title: 'Hygienically Processed', desc: 'Clean-room milling with zero added preservatives.' },
    { title: 'Export Grade Products', desc: 'Compliant with international food safety standards.' },
    { title: 'Traceable Supply Chain', desc: 'Full farm-to-shipment batch traceability.' },
    { title: 'Customized Packaging Solutions', desc: 'Pouches, jars, bottles, sacks, and pallets.' },
    { title: 'Consistent Supply', desc: 'Uninterrupted volume delivery for global partners.' }
  ];

  const packagingSolutions = [
    { name: 'Transparent Standup Pouch', desc: 'Resealable zipper, moisture proof, freshness locked' },
    { name: 'PET Jar', desc: 'Crystal clear, shatterproof food-grade retail jar' },
    { name: 'Glass Jar', desc: 'Premium airtight preservation for gourmet collections' },
    { name: 'PET Bottle', desc: 'Ideal for extracts, liquid spices, and edible oils' },
    { name: 'HDPE Container', desc: 'Durable, chemical-resistant bulk industrial containers' },
    { name: 'Bulk Sack', desc: 'Heavy-duty Jute and Multi-wall PP sacks for export' },
    { name: 'Corrugated Export Cartons', desc: 'Heavy-gauge outer cartons engineered for freight' },
    { name: 'Wooden Pallets', desc: 'ISPM-15 heat-treated pallets with shrink wrap' }
  ];

  return (
    <div className="py-12 bg-[#FBFDF9] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Badge & Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider">
            <Leaf className="w-3.5 h-3.5 text-[#76BD1F]" />
            About Richmount Exim
          </div>
          <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142419]">
            Rich Mount Metallic & Allied Exporters Private Limited
          </h1>
          <p className="text-sm sm:text-base text-[#4B6353] leading-relaxed">
            A trusted Indian exporter delivering premium spices, herbs, food ingredients, and agricultural products to global markets.
          </p>
        </div>

        {/* Core Profile Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-10 rounded-3xl border border-[#DFEAE2] shadow-xs">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-block">
              <span className="text-xs font-bold tracking-wider text-[#007832] uppercase bg-[#F3F8F4] px-3 py-1 rounded-md border border-[#DFEAE2]">
                Pure | Natural | Premium
              </span>
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#142419]">
              Delivering India\'s Finest Spices to the World
            </h2>
            <p className="text-sm text-[#4B6353] leading-relaxed">
              We combine traditional sourcing practices with modern processing and international packaging standards to provide products that consistently meet export quality expectations.
            </p>
            <p className="text-sm text-[#4B6353] leading-relaxed">
              With an unwavering commitment to purity, hygiene, and customer satisfaction, Richmount serves importers, wholesalers, distributors, and private label brands worldwide.
            </p>

            {/* Trust Badges from Page 2 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {[
                { title: 'Pure Ingredients', icon: Sparkles },
                { title: 'Strict Quality Control', icon: ShieldCheck },
                { title: 'Global Export Expertise', icon: Globe2 },
                { title: 'Trusted Globally', icon: Award }
              ].map((badge, i) => {
                const Icon = badge.icon;
                return (
                  <div key={i} className="p-3 rounded-xl bg-[#F3F8F4] border border-[#DFEAE2] text-center">
                    <Icon className="w-5 h-5 text-[#007832] mx-auto mb-1.5" />
                    <span className="text-xs font-bold text-[#142419] block">{badge.title}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-[#DFEAE2] bg-[#E2ECE5] h-80 sm:h-96">
            <img
              src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"
              alt="Richmount Premium Spices"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Why Choose Richmount (8 Pillars from Page 2) */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif-title text-3xl font-bold text-[#142419]">
              Why Choose Richmount?
            </h2>
            <p className="text-xs sm:text-sm text-[#4B6353] mt-2">
              Our comprehensive infrastructure supports international clients with purity, speed, and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoosePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-[#DFEAE2] shadow-xs hover:border-[#76BD1F] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#F3F8F4] border border-[#DFEAE2] flex items-center justify-center text-[#007832] mb-4">
                      <Icon className="w-5 h-5 text-[#007832]" />
                    </div>
                    <h3 className="font-serif-title text-base font-bold text-[#142419] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#4B6353] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Commitment (6 Points from Page 2) */}
        <div className="bg-[#142419] text-white rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#76BD1F] font-bold">
              Uncompromising Standards
            </span>
            <h2 className="font-serif-title text-3xl font-bold text-white">
              Our Commitment
            </h2>
            <p className="text-xs sm:text-sm text-[#A9D2BB]">
              Delivering authentic taste, highest hygiene, and end-to-end export reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {commitments.map((c, i) => (
              <div key={i} className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#76BD1F] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-white">{c.title}</h4>
                  <p className="text-xs text-[#A9D2BB] mt-1 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Packaging & Export Capabilities (Page 7) */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-2">
              <Package className="w-3.5 h-3.5 text-[#76BD1F]" />
              Page 7 Capability Overview
            </div>
            <h2 className="font-serif-title text-3xl font-bold text-[#142419]">
              Packaging & Export Capability
            </h2>
            <p className="text-xs sm:text-sm text-[#4B6353] mt-2">
              From consumer-ready retail standup pouches to containerized ocean freight.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {packagingSolutions.map((sol, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-[#DFEAE2] shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-[#F3F8F4] flex items-center justify-center text-[#007832] mb-3">
                  <Package className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#142419]">{sol.name}</h4>
                <p className="text-xs text-[#4B6353] mt-1">{sol.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Bar */}
        <div className="bg-[#007832] text-white rounded-3xl p-8 sm:p-10 text-center max-w-4xl mx-auto shadow-lg space-y-6">
          <h3 className="font-serif-title text-2xl sm:text-3xl font-bold">
            Sourced with Care. Delivered with Trust.
          </h3>
          <p className="text-xs sm:text-sm text-[#A9D2BB] max-w-xl mx-auto leading-relaxed">
            Headquartered in Alappuzha, Kerala, ready to serve global importers, distributors, and private label partners with India\'s finest spices and agricultural products.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="px-6 py-3 rounded-xl bg-[#76BD1F] hover:bg-[#68a81b] text-[#142419] text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              Ask For Quotation
            </button>
            <button
              onClick={() => setIsCertModalOpen(true)}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition-colors cursor-pointer"
            >
              View Certificates
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
