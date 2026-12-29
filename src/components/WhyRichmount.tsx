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
import type { WhyRichmountPillar } from '../types';

const ICON_MAP: Record<WhyRichmountPillar['icon'], React.FC<{ className?: string }>> = {
  Award,
  Package,
  Layers,
  Truck,
  Boxes,
  Factory,
  SearchCheck,
  Leaf,
  ShieldCheck,
  Globe2
};

export const WhyRichmount: React.FC = () => {
  const { setIsCertModalOpen, setIsQuoteModalOpen, siteContent, siteVisibility } = useApp();

  const activePillars = (siteContent.whyRichmountPillars || []).filter(p => p.enabled);
  if (activePillars.length === 0) return null;

  return (
    <section className="py-20 bg-[#F3F8F4] relative border-b border-[#DFEAE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#76BD1F]" />
            Why Richmount
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#142419] tracking-tight">
            {siteContent.whyRichmountTitle || 'Why Choose Richmount?'}
          </h2>
          <p className="text-[#4B6353] text-sm sm:text-base mt-4 leading-relaxed">
            {siteContent.whyRichmountSubtitle}
          </p>
        </div>

        {/* Pillars Grid (SQL-synced) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activePillars.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon] || Award;
            return (
              <motion.div
                key={pillar.id}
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
            {siteVisibility.askForQuotation && (
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#76BD1F] text-[#142419] text-xs sm:text-sm font-bold hover:bg-[#68a81b] transition-colors cursor-pointer"
              >
                <span>Ask For Quotation</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
