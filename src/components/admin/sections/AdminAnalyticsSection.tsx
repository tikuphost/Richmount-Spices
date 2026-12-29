import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Globe2, 
  Package, 
  DollarSign, 
  Users, 
  Ship, 
  CheckCircle2,
  ArrowUpRight,
  Clock
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export const AdminAnalyticsSection: React.FC = () => {
  const { quotationRequests = [], products = [], chatSessions = [] } = useApp();

  const totalRevenue = quotationRequests.reduce((sum, q) => sum + (q.quotedTotal || 0), 0);
  const totalCargoKg = quotationRequests.reduce((sum, q) => 
    sum + q.items.reduce((itemSum, i) => itemSum + i.quantityKg, 0), 0
  );

  const topCountries = [
    { country: 'Germany (Hamburg Port)', inquiries: 18, share: '32%', color: 'bg-emerald-500' },
    { country: 'United Arab Emirates (Jebel Ali)', inquiries: 14, share: '25%', color: 'bg-blue-500' },
    { country: 'United States (Long Beach / NY)', inquiries: 11, share: '20%', color: 'bg-amber-500' },
    { country: 'United Kingdom (Felixstowe)', inquiries: 8, share: '14%', color: 'bg-purple-500' },
    { country: 'Australia (Port of Melbourne)', inquiries: 5, share: '9%', color: 'bg-rose-500' },
  ];

  const topInquiredSpices = [
    { name: 'Organic Tellicherry Bold Black Pepper', inquiries: 24, volume: '18,500 kg', pct: 88 },
    { name: 'Alleppey Finger Turmeric (High Curcumin)', inquiries: 19, volume: '14,200 kg', pct: 72 },
    { name: 'Green Cardamom Jumbo 8mm+', inquiries: 15, volume: '6,400 kg', pct: 58 },
    { name: 'Kashmiri Dried Red Chilli', inquiries: 12, volume: '9,800 kg', pct: 45 },
    { name: 'Cloves Handpicked Lalpari Grade', inquiries: 9, volume: '4,100 kg', pct: 36 }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-5 rounded-xl border border-[#E0EBE2] shadow-xs">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-[#007832]" />
          <h2 className="text-lg font-bold text-stone-900 font-serif">
            Export Trade Analytics & Demand Intelligence
          </h2>
        </div>
        <p className="text-xs text-stone-500 mt-1 max-w-2xl">
          Real-time trade dashboard tracking buyer inquiry pipeline value, ocean freight volumes, regional market distribution, and live chat engagement.
        </p>
      </div>

      {/* Top 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-stone-400 uppercase">Total Pipeline FOB</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-[#007832]">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-serif text-stone-900 mt-2">
            ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold mt-1">
            <TrendingUp className="w-3 h-3" />
            <span>+14.8% vs last month</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-stone-400 uppercase">Export Cargo Volume</span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
              <Ship className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-serif text-stone-900 mt-2">
            {totalCargoKg.toLocaleString()} <span className="text-xs font-normal text-stone-500">kg</span>
          </p>
          <div className="flex items-center gap-1 text-[11px] text-blue-700 font-semibold mt-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>FCL & LCL cargo booked</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-stone-400 uppercase">Active Export SKUs</span>
            <div className="p-2 rounded-lg bg-amber-50 text-amber-700">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-serif text-stone-900 mt-2">
            {products.length}
          </p>
          <div className="flex items-center gap-1 text-[11px] text-stone-500 mt-1">
            <span>100% compliant with ASTA</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-stone-400 uppercase">Live Buyer Chats</span>
            <div className="p-2 rounded-lg bg-purple-50 text-purple-700">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-serif text-stone-900 mt-2">
            {chatSessions.length}
          </p>
          <div className="flex items-center gap-1 text-[11px] text-purple-700 font-semibold mt-1">
            <Clock className="w-3 h-3" />
            <span>&lt; 2 min response average</span>
          </div>
        </div>
      </div>

      {/* Two-Column Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Regional Market Inquiries */}
        <div className="bg-white p-5 rounded-xl border border-[#E0EBE2] shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-[#007832]" />
            <span>Top Export Destinations by Volume</span>
          </h3>

          <div className="space-y-3 text-xs">
            {topCountries.map((c, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between font-medium text-stone-700">
                  <span>{c.country}</span>
                  <span className="font-bold text-stone-900">{c.inquiries} quotes ({c.share})</span>
                </div>
                <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${c.color} rounded-full transition-all duration-700`}
                    style={{ width: c.share }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Demanded Botanicals */}
        <div className="bg-white p-5 rounded-xl border border-[#E0EBE2] shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-2">
            <Package className="w-4 h-4 text-[#007832]" />
            <span>Most Inquired Spice Varieties</span>
          </h3>

          <div className="space-y-3.5 text-xs">
            {topInquiredSpices.map((spice, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between font-medium text-stone-700">
                  <span className="truncate pr-2 font-semibold text-stone-900">{spice.name}</span>
                  <span className="font-bold text-[#007832] shrink-0 font-mono">{spice.volume}</span>
                </div>
                <div className="w-full h-2 bg-[#E8F5EB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#007832] rounded-full transition-all duration-700"
                    style={{ width: `${spice.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
