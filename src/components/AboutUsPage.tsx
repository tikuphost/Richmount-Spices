import React from 'react';
import {
  Leaf,
  Award,
  ShieldCheck,
  Globe2,
  Package,
  Truck,
  Sparkles,
  CheckCircle2,
  Boxes,
  Factory,
  Layers,
  SearchCheck,
  MapPin,
  Users
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { WhyRichmountPillar } from '../types';
import { withBasePath } from '../utils/assetUrl';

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

export const AboutUsPage: React.FC = () => {
  const {
    setIsCertModalOpen,
    setIsQuoteModalOpen,
    companySettings,
    siteContent,
    siteVisibility
  } = useApp();

  const whyChoosePillars = (siteContent.whyRichmountPillars || []).filter(p => p.enabled);
  const activeMilestones = (siteContent.milestones || []).filter(m => m.enabled);
  const activeTeam = (siteContent.teamMembers || []).filter(t => t.enabled);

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
            About Us
          </div>
          <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142419]">
            {companySettings.companyName}
          </h1>
          <p className="text-sm sm:text-base text-[#4B6353] leading-relaxed">
            {companySettings.tagline}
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
              Delivering India's Finest Spices to the World
            </h2>
            <p className="text-sm text-[#4B6353] leading-relaxed">
              We combine traditional sourcing practices with modern processing and international packaging standards to provide products that consistently meet export quality expectations.
            </p>
            <p className="text-sm text-[#4B6353] leading-relaxed">
              With an unwavering commitment to purity, hygiene, and customer satisfaction, Richmount serves importers, wholesalers, distributors, and private label brands across {siteContent.sourcingStats.countriesExported}+ countries.
            </p>

            {/* Live Sourcing KPIs from SQL */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {[
                { label: 'Partner Farms', val: `${siteContent.sourcingStats.totalPartnerFarms}+` },
                { label: 'Countries Served', val: `${siteContent.sourcingStats.countriesExported}+` },
                { label: 'Annual Export', val: siteContent.sourcingStats.annualMetricTons },
                { label: 'Direct Farmers', val: `${siteContent.sourcingStats.directFarmersSupported}+` }
              ].map((stat, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#F3F8F4] border border-[#DFEAE2] text-center">
                  <span className="text-lg font-bold text-[#007832] block tabular-nums">{stat.val}</span>
                  <span className="text-[11px] font-semibold text-[#4B6353] block mt-0.5">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-[#DFEAE2] bg-[#E2ECE5] h-80 sm:h-96">
            <img
              src={withBasePath('/images/banners/kerala-plantation.jpg')}
              alt="Richmount Premium Spices Plantation"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Heritage Milestones Timeline (SQL-synced) */}
        {activeMilestones.length > 0 && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif-title text-3xl font-bold text-[#142419]">
                Our Journey & Heritage Milestones
              </h2>
              <p className="text-xs sm:text-sm text-[#4B6353] mt-2">
                Decades of direct Indian agricultural heritage and modern export excellence.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeMilestones.map((m) => (
                <div
                  key={m.id}
                  className="bg-white rounded-2xl p-6 border border-[#DFEAE2] shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold font-mono text-[#007832] bg-[#EEF7F1] px-2.5 py-1 rounded-md">
                      {m.year}
                    </span>
                    <h3 className="font-serif-title text-base font-bold text-[#142419] mt-3 mb-2">
                      {m.title}
                    </h3>
                    <p className="text-xs text-[#4B6353] leading-relaxed">{m.description}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#DFEAE2] flex items-center gap-1.5 text-xs text-[#4A9A6B] font-medium">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{m.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Why Choose Richmount (SQL-synced) */}
        {siteVisibility.whyRichmount && whyChoosePillars.length > 0 && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif-title text-3xl font-bold text-[#142419]">
                {siteContent.whyRichmountTitle || 'Why Choose Richmount?'}
              </h2>
              <p className="text-xs sm:text-sm text-[#4B6353] mt-2">
                {siteContent.whyRichmountSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyChoosePillars.map((pillar) => {
                const Icon = ICON_MAP[pillar.icon] || Award;
                return (
                  <div
                    key={pillar.id}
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
        )}

        {/* Leadership & Team Members (SQL-synced & Toggleable) */}
        {siteVisibility.teamSection && activeTeam.length > 0 && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-2">
                <Users className="w-3.5 h-3.5 text-[#76BD1F]" />
                Leadership & Export Specialists
              </div>
              <h2 className="font-serif-title text-3xl font-bold text-[#142419]">
                Meet Our Team
              </h2>
              <p className="text-xs sm:text-sm text-[#4B6353] mt-2">
                Agronomists, quality specialists, and global trade experts dedicated to every shipment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeTeam.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl p-6 border border-[#DFEAE2] shadow-xs text-center space-y-3"
                >
                  <img
                    src={member.avatar || '/images/avatars/avatar-1.svg'}
                    alt={member.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-[#DFEAE2]"
                  />
                  <div>
                    <h3 className="font-serif-title text-base font-bold text-[#142419]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#007832] mt-0.5">{member.role}</p>
                  </div>
                  <p className="text-xs text-[#4B6353] leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Our Commitment */}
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

        {/* Packaging & Export Capabilities */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#76BD1F]" />
              Export Packaging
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
            {companySettings.address} — ready to serve global importers, distributors, and private label partners with India's finest spices and agricultural products.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {siteVisibility.askForQuotation && (
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="px-6 py-3 rounded-xl bg-[#76BD1F] hover:bg-[#68a81b] text-[#142419] text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                Ask For Quotation
              </button>
            )}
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
