import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  Trash2, 
  Plus, 
  FileText, 
  Printer, 
  CheckCircle2, 
  Send, 
  Sparkles,
  Building2,
  Globe2,
  Package,
  Calendar
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QuotationRequest } from '../types';
import confetti from 'canvas-confetti';

export const QuotationModal: React.FC = () => {
  const { 
    isQuoteModalOpen, 
    setIsQuoteModalOpen, 
    quoteItems, 
    products, 
    removeFromQuote, 
    updateQuoteItemQty, 
    addToQuote, 
    submitQuotationRequest 
  } = useApp();

  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United States');
  const [businessType, setBusinessType] = useState<QuotationRequest['businessType']>('Wholesale Distributor');
  const [customRequirements, setCustomRequirements] = useState('');
  const [targetDeliveryDate, setTargetDeliveryDate] = useState('2026-10-30');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [showPrintView, setShowPrintView] = useState(false);

  if (!isQuoteModalOpen) return null;

  const totalEstimatedCost = quoteItems.reduce(
    (acc, item) => acc + (item.quantityKg * item.estimatedUnitPrice), 
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quoteItems.length === 0) return;

    setIsSubmitting(true);
    try {
      const trackingId = await submitQuotationRequest({
        clientName,
        companyName: companyName || 'Individual Buyer',
        email,
        phone,
        country,
        businessType,
        items: quoteItems,
        customRequirements,
        targetDeliveryDate,
        quotedTotal: totalEstimatedCost
      });

      setSubmittedId(trackingId);
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#007832', '#76BD1F', '#4A9A6B', '#A9D2BB']
        });
      } catch {
        // Fallback
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#DFEAE2] relative flex flex-col justify-between"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#DFEAE2] flex items-center justify-between bg-[#F3F8F4] sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#007832] text-white flex items-center justify-center shadow-xs">
              <FileText className="w-5 h-5 text-[#76BD1F]" />
            </div>
            <div>
              <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-[#142419]">
                Official Commercial Quotation Desk
              </h3>
              <p className="text-xs text-[#4B6353]">
                Direct Export Pricing, Container Inquiries & Sample Requisitions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {quoteItems.length > 0 && !submittedId && (
              <button
                onClick={() => setShowPrintView(!showPrintView)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFEAE2] text-xs font-semibold text-[#007832] hover:bg-[#E2ECE5] transition-colors cursor-pointer"
                title="Toggle formal printable quotation proforma"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{showPrintView ? 'Back to Form' : 'Proforma View'}</span>
              </button>
            )}
            <button
              onClick={() => setIsQuoteModalOpen(false)}
              className="w-9 h-9 rounded-full bg-white hover:bg-[#E2ECE5] text-[#142419] flex items-center justify-center transition-colors border border-[#DFEAE2] cursor-pointer"
              aria-label="Close Quotation Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 flex-1 space-y-8">
          {submittedId ? (
            <div className="text-center py-12 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#007832] text-white mx-auto flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-8 h-8 text-[#76BD1F]" />
              </div>
              <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#142419]">
                Quotation Request Queued!
              </h3>
              <p className="text-sm text-[#4B6353] max-w-md mx-auto leading-relaxed">
                Your formal spice inquiry has been registered under Tracking ID <strong className="text-[#007832] font-mono text-base">{submittedId}</strong>. Our Global Export Lead in Colombo/Cochin will forward the final proforma and freight options within 4 hours.
              </p>

              <div className="bg-[#F3F8F4] p-4 rounded-xl border border-[#DFEAE2] max-w-md mx-auto text-xs text-left space-y-1">
                <div><span className="text-[#4B6353]">Buyer:</span> <strong>{clientName} ({companyName})</strong></div>
                <div><span className="text-[#4B6353]">Destination:</span> <strong>{country}</strong></div>
                <div><span className="text-[#4B6353]">Est. Volume:</span> <strong>{quoteItems.reduce((a, b) => a + b.quantityKg, 0)} kg total</strong></div>
              </div>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={handlePrint}
                  className="px-5 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-[#007832] font-bold text-xs hover:bg-[#F3F8F4] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={() => setIsQuoteModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#007832] text-white font-bold text-xs hover:bg-[#76BD1F] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : showPrintView ? (
            /* Printable Formal Proforma Invoice Preview */
            <div className="bg-white p-6 rounded-2xl border border-[#DFEAE2] shadow-sm space-y-6">
              <div className="flex items-start justify-between border-b border-[#DFEAE2] pb-4">
                <div>
                  <h2 className="font-brand font-bold text-2xl text-[#007832]">RICHMOUNT SPICES</h2>
                  <p className="text-xs text-[#4B6353]">Export Division • Certified Organic Botanicals</p>
                  <p className="text-[11px] text-[#4B6353]">Galle Face Promenade, Colombo 00300, Sri Lanka</p>
                </div>
                <div className="text-right text-xs">
                  <span className="font-bold text-[#007832] block">ESTIMATED PROFORMA</span>
                  <span className="text-[#4B6353]">Date: {new Date().toLocaleDateString()}</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-[#DFEAE2] bg-[#F3F8F4] text-[#007832]">
                      <th className="p-2.5 font-bold">Botanical Description</th>
                      <th className="p-2.5 font-bold">Origin</th>
                      <th className="p-2.5 font-bold">Packing</th>
                      <th className="p-2.5 font-bold">Grind</th>
                      <th className="p-2.5 font-bold text-right">Qty (kg)</th>
                      <th className="p-2.5 font-bold text-right">Commercial Terms</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quoteItems.map((item, idx) => (
                      <tr key={idx} className="border-b border-[#DFEAE2]/60">
                        <td className="p-2.5 font-semibold text-[#142419]">{item.productName}</td>
                        <td className="p-2.5 text-[#4B6353]">{item.origin}</td>
                        <td className="p-2.5 text-[#4B6353]">{item.packagingType}</td>
                        <td className="p-2.5 text-[#4B6353]">{item.grindPreference}</td>
                        <td className="p-2.5 text-right font-mono font-bold text-[#007832]">{item.quantityKg} kg</td>
                        <td className="p-2.5 text-right text-[#4B6353] font-medium">
                          FOB / CIF on Inquiry
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#007832] font-bold text-sm">
                      <td colSpan={5} className="p-3 text-right text-[#142419]">Commercial Rate Terms:</td>
                      <td className="p-3 text-right text-[#007832]">Direct Export FOB / CIF</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="text-right pt-2">
                <button
                  onClick={handlePrint}
                  className="px-5 py-2 rounded-lg bg-[#007832] text-white text-xs font-bold hover:bg-[#76BD1F] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Document</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Item Selection Table */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-serif-title text-lg font-bold text-[#142419]">
                    1. Configured Spice SKUs ({quoteItems.length})
                  </h4>
                  
                  {/* Quick Product Adder */}
                  <div className="flex items-center gap-2">
                    <select
                      onChange={(e) => {
                        const selected = products.find(p => p.id === e.target.value);
                        if (selected) addToQuote(selected);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[#DFEAE2] bg-[#FBFDF9] text-xs font-semibold text-[#007832] outline-none"
                    >
                      <option value="">+ Add Additional Spice</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {quoteItems.length === 0 ? (
                  <div className="text-center py-10 bg-[#F3F8F4] rounded-2xl border border-dashed border-[#DFEAE2] space-y-2">
                    <Package className="w-8 h-8 text-[#4A9A6B] mx-auto" />
                    <p className="text-sm font-semibold text-[#142419]">Your quotation draft is currently empty.</p>
                    <p className="text-xs text-[#4B6353]">Select any spice from our catalog or use the quick dropdown above.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {quoteItems.map((item) => (
                      <div
                        key={item.productId}
                        className="p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <h5 className="font-serif-title font-bold text-sm text-[#142419]">
                            {item.productName}
                          </h5>
                          <div className="flex flex-wrap gap-2 text-[11px] text-[#4B6353]">
                            <span>Origin: <strong className="text-[#007832]">{item.origin}</strong></span>
                            <span>•</span>
                            <span>Pack: <strong>{item.packagingType}</strong></span>
                            <span>•</span>
                            <span>Grind: <strong>{item.grindPreference}</strong></span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <div className="flex items-center gap-2">
                            <label className="text-xs text-[#4B6353]">Qty (kg):</label>
                            <input
                              type="number"
                              min="1"
                              value={item.quantityKg}
                              onChange={(e) => updateQuoteItemQty(item.productId, parseInt(e.target.value) || 1)}
                              className="w-20 px-2 py-1 rounded-md border border-[#DFEAE2] text-xs font-bold text-center text-[#007832] bg-white"
                            />
                          </div>

                          <div className="text-right min-w-[120px] hidden sm:block">
                            <span className="text-[10px] text-[#4B6353] block">Pricing Terms</span>
                            <span className="text-xs font-bold text-[#007832]">
                              FOB / CIF on Inquiry
                            </span>
                          </div>

                          <button
                            onClick={() => removeFromQuote(item.productId)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                            title="Remove SKU from quotation draft"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="p-4 bg-[#007832]/10 rounded-xl border border-[#007832]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#007832] uppercase tracking-wider">
                        Commercial Quotation Overview:
                      </span>
                      <span className="text-xs font-semibold text-[#142419]">
                        {quoteItems.reduce((acc, i) => acc + i.quantityKg, 0).toLocaleString()} kg Total • Direct Export Pricing
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Client & Shipping Information Form */}
              {quoteItems.length > 0 && (
                <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-[#DFEAE2]">
                  <h4 className="font-serif-title text-lg font-bold text-[#142419]">
                    2. Commercial Buyer & Destination Logistics
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#142419] mb-1">
                        Full Name / Contact Person *
                      </label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Marcus Thorne"
                        className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#142419] mb-1">
                        Company / Entity Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Bavarian Spice Trading GmbH"
                        className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#142419] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="marcus@bavariaspice.de"
                        className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#142419] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+49 89 244 8910"
                        className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#142419] mb-1">
                        Destination Country *
                      </label>
                      <input
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g. Germany"
                        className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#142419] mb-1">
                        Business Type
                      </label>
                      <select
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419] outline-none"
                      >
                        <option value="Wholesale Distributor">Wholesale Distributor</option>
                        <option value="Food Manufacturer">Food Manufacturer</option>
                        <option value="Restaurant Chain / HoReCa">Restaurant Chain / HoReCa</option>
                        <option value="Retail Supermarket">Retail Supermarket</option>
                        <option value="Artisanal Brand">Artisanal Brand</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#142419] mb-1">
                        Target Port Delivery Date
                      </label>
                      <input
                        type="date"
                        value={targetDeliveryDate}
                        onChange={(e) => setTargetDeliveryDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Custom Requirements, Lab Specifications, or Incoterms
                    </label>
                    <textarea
                      rows={2}
                      value={customRequirements}
                      onChange={(e) => setCustomRequirements(e.target.value)}
                      placeholder="Specify COA requirements, steam sterilization documentation, CIF port of delivery..."
                      className="w-full px-3 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419] outline-none"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Processing Wholesale Quotation...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Official Quotation Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};
