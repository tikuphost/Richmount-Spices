import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Send, 
  Mail, 
  Printer, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  DollarSign, 
  Percent, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  ArrowRight, 
  ShieldCheck, 
  Globe2, 
  Building2, 
  Calendar, 
  Phone, 
  Copy, 
  Check, 
  ExternalLink,
  ChevronDown,
  Sparkles,
  Layers,
  PackageCheck
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { QuotationRequest, QuotationItem } from '../../../types';

export const AdminQuotationsSection: React.FC = () => {
  const { 
    quotationRequests = [], 
    updateQuotation, 
    updateQuotationStatus, 
    deleteQuotation, 
    sendQuotationEmail,
    companySettings,
    products = [],
    addToast 
  } = useApp();

  const [selectedQuote, setSelectedQuote] = useState<QuotationRequest | null>(null);
  const [isEditingPrices, setIsEditingPrices] = useState(false);
  const [editedQuote, setEditedQuote] = useState<QuotationRequest | null>(null);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [activeStatusFilter, setActiveStatusFilter] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedEmailText, setCopiedEmailText] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  // Status metrics
  const totalCount = quotationRequests.length;
  const pendingCount = quotationRequests.filter(q => q.status === 'Pending').length;
  const reviewingCount = quotationRequests.filter(q => q.status === 'Reviewing').length;
  const quotedCount = quotationRequests.filter(q => q.status === 'Quoted').length;
  const approvedCount = quotationRequests.filter(q => q.status === 'Approved').length;
  const totalValue = quotationRequests.reduce((acc, q) => acc + (q.quotedTotal || 0), 0);

  // Filtered list
  const filteredQuotes = quotationRequests.filter(q => {
    const matchesStatus = activeStatusFilter === 'ALL' || q.status === activeStatusFilter;
    const matchesSearch = 
      q.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.country.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const openQuoteDetail = (quote: QuotationRequest) => {
    // Initialize items with calculated negotiated prices if not present
    const initializedItems = quote.items.map(item => ({
      ...item,
      negotiatedUnitPrice: item.negotiatedUnitPrice !== undefined ? item.negotiatedUnitPrice : item.estimatedUnitPrice,
      totalPrice: item.quantityKg * (item.negotiatedUnitPrice !== undefined ? item.negotiatedUnitPrice : item.estimatedUnitPrice)
    }));

    const subtotal = initializedItems.reduce((acc, i) => acc + (i.totalPrice || 0), 0);
    const discount = quote.discountPercentage || 0;
    const discountVal = (subtotal * discount) / 100;
    const freight = quote.freightCharges || 350;
    const insurance = quote.insuranceCharges || 75;
    const tax = quote.taxAmount || 0;
    const total = Math.max(0, subtotal - discountVal + freight + insurance + tax);

    const fullQuote: QuotationRequest = {
      ...quote,
      items: initializedItems,
      subtotal,
      freightCharges: freight,
      insuranceCharges: insurance,
      discountPercentage: discount,
      taxAmount: tax,
      quotedTotal: total,
      shippingTerms: quote.shippingTerms || 'FOB',
      loadingPort: quote.loadingPort || companySettings.defaultLoadingPort,
      destinationPort: quote.destinationPort || 'Hamburg Port / Jebel Ali Port',
      paymentTerms: quote.paymentTerms || companySettings.defaultPaymentTerms,
      validUntilDate: quote.validUntilDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };

    setSelectedQuote(fullQuote);
    setEditedQuote(fullQuote);
    setIsEditingPrices(false);
  };

  const handleItemPriceChange = (index: number, newUnitPrice: number) => {
    if (!editedQuote) return;
    const updatedItems = [...editedQuote.items];
    const item = updatedItems[index];
    const qty = item.quantityKg;
    const unitPrice = Math.max(0, newUnitPrice);
    
    updatedItems[index] = {
      ...item,
      negotiatedUnitPrice: unitPrice,
      totalPrice: qty * unitPrice
    };

    recalculateTotals({ ...editedQuote, items: updatedItems });
  };

  const handleItemQtyChange = (index: number, newQty: number) => {
    if (!editedQuote) return;
    const updatedItems = [...editedQuote.items];
    const item = updatedItems[index];
    const qty = Math.max(1, newQty);
    const unitP = item.negotiatedUnitPrice !== undefined ? item.negotiatedUnitPrice : item.estimatedUnitPrice;

    updatedItems[index] = {
      ...item,
      quantityKg: qty,
      totalPrice: qty * unitP
    };

    recalculateTotals({ ...editedQuote, items: updatedItems });
  };

  const recalculateTotals = (quoteObj: QuotationRequest) => {
    const subtotal = quoteObj.items.reduce((acc, i) => acc + (i.totalPrice || (i.quantityKg * (i.negotiatedUnitPrice ?? i.estimatedUnitPrice))), 0);
    const discountVal = quoteObj.discountPercentage ? (subtotal * quoteObj.discountPercentage) / 100 : 0;
    const freight = quoteObj.freightCharges || 0;
    const insurance = quoteObj.insuranceCharges || 0;
    const tax = quoteObj.taxAmount || 0;
    const total = Math.max(0, subtotal - discountVal + freight + insurance + tax);

    const updated = {
      ...quoteObj,
      subtotal,
      quotedTotal: total
    };
    setEditedQuote(updated);
  };

  const saveUpdatedPrices = () => {
    if (!editedQuote) return;
    updateQuotation(editedQuote.id, editedQuote);
    setSelectedQuote(editedQuote);
    setIsEditingPrices(false);
  };

  const handleOpenEmailModal = () => {
    if (editedQuote) {
      updateQuotation(editedQuote.id, editedQuote);
      setSelectedQuote(editedQuote);
    }
    setIsEmailModalOpen(true);
  };

  const handleConfirmSendEmail = async () => {
    if (!selectedQuote) return;
    setIsSendingEmail(true);

    // Simulate sending proforma quotation email
    await new Promise(r => setTimeout(r, 900));

    await sendQuotationEmail(selectedQuote.id, selectedQuote);

    const updated = {
      ...selectedQuote,
      status: 'Quoted' as const,
      quoteSentAt: new Date().toISOString()
    };
    setSelectedQuote(updated);
    setEditedQuote(updated);
    setIsSendingEmail(false);
    setIsEmailModalOpen(false);
  };

  // Generate plain text email for mailto or copy
  const generateEmailBodyText = (quote: QuotationRequest) => {
    const lines = quote.items.map((it, idx) => 
      `${idx + 1}. ${it.productName} (${it.origin}) - ${it.quantityKg} kg @ $${(it.negotiatedUnitPrice ?? it.estimatedUnitPrice).toFixed(2)}/kg = $${((it.negotiatedUnitPrice ?? it.estimatedUnitPrice) * it.quantityKg).toFixed(2)} [Packaging: ${it.packagingType}, Grind: ${it.grindPreference}]`
    ).join('\n');

    return `Dear ${quote.clientName} (${quote.companyName}),

Thank you for your quotation inquiry with Richmount Spices & Agro Commodities.

We are pleased to present our official export pricing and terms for Inquiry #${quote.id}:

--- QUOTATION BREAKDOWN ---
${lines}

Subtotal: $${(quote.subtotal || quote.quotedTotal || 0).toFixed(2)} USD
${quote.discountPercentage ? `Volume Discount (${quote.discountPercentage}%): -$${(((quote.subtotal || 0) * quote.discountPercentage) / 100).toFixed(2)} USD\n` : ''}Freight Charges (${quote.shippingTerms || 'FOB'}): $${(quote.freightCharges || 0).toFixed(2)} USD
Phytosanitary & Insurance: $${(quote.insuranceCharges || 0).toFixed(2)} USD
---------------------------------
TOTAL QUOTED VALUE: $${(quote.quotedTotal || 0).toFixed(2)} USD (${quote.shippingTerms || 'FOB'})

--- COMMERCIAL EXPORT TERMS ---
- Port of Loading: ${quote.loadingPort || companySettings.defaultLoadingPort}
- Destination Port: ${quote.destinationPort || 'As specified'}
- Payment Terms: ${quote.paymentTerms || companySettings.defaultPaymentTerms}
- Quotation Validity: Valid until ${quote.validUntilDate || '30 days from issue'}
- Quality Certifications: ISO 22000, USDA Organic, Spices Board of India Certificate of Analysis (COA) included with export container.

Please reply to confirm this proforma quote so we can proceed with contract signing and sample seal verification.

Warm regards,

Export Trade Desk
Richmount Spices & Agro Commodities Pvt. Ltd.
Email: ${companySettings.exportEmail} | WhatsApp: ${companySettings.whatsapp}
Website: https://richmountexim.com
Cochin Port SEZ, Kerala, India`;
  };

  const copyEmailContent = (quote: QuotationRequest) => {
    const text = generateEmailBodyText(quote);
    navigator.clipboard.writeText(text);
    setCopiedEmailText(true);
    addToast({
      type: 'success',
      title: 'Quotation Copied to Clipboard',
      message: 'Email text is ready to paste into any email client.'
    });
    setTimeout(() => setCopiedEmailText(false), 3000);
  };

  const getMailtoUrl = (quote: QuotationRequest) => {
    const subject = encodeURIComponent(`Richmount Spices Official Export Quotation #${quote.id} - ${quote.companyName}`);
    const body = encodeURIComponent(generateEmailBodyText(quote));
    return `mailto:${quote.email}?subject=${subject}&body=${body}`;
  };

  const printQuotation = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Metric Cards Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs">
          <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Total Inquiries</p>
          <p className="text-xl font-bold text-stone-900 mt-1 font-serif">{totalCount}</p>
          <p className="text-[11px] text-stone-500 mt-0.5">All time logged</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-amber-200 bg-amber-50/30 shadow-xs">
          <p className="text-[11px] font-bold text-amber-800 uppercase tracking-wider">Pending Review</p>
          <p className="text-xl font-bold text-amber-900 mt-1 font-serif">{pendingCount + reviewingCount}</p>
          <p className="text-[11px] text-amber-700 mt-0.5">Requires price quote</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-emerald-200 bg-emerald-50/30 shadow-xs">
          <p className="text-[11px] font-bold text-[#007832] uppercase tracking-wider">Quoted & Sent</p>
          <p className="text-xl font-bold text-[#007832] mt-1 font-serif">{quotedCount}</p>
          <p className="text-[11px] text-emerald-700 mt-0.5">Proforma dispatched</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-blue-200 bg-blue-50/30 shadow-xs">
          <p className="text-[11px] font-bold text-blue-800 uppercase tracking-wider">Approved Orders</p>
          <p className="text-xl font-bold text-blue-900 mt-1 font-serif">{approvedCount}</p>
          <p className="text-[11px] text-blue-700 mt-0.5">Ready for shipment</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs col-span-2 sm:col-span-1">
          <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Total Value (FOB)</p>
          <p className="text-xl font-bold text-emerald-800 mt-1 font-serif">${totalValue.toLocaleString()}</p>
          <p className="text-[11px] text-stone-500 mt-0.5">USD pipeline</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {['ALL', 'Pending', 'Reviewing', 'Quoted', 'Approved', 'Dispatched'].map((status) => (
            <button
              key={status}
              onClick={() => setActiveStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeStatusFilter === status
                  ? 'bg-[#007832] text-white shadow-xs'
                  : 'bg-[#F3F8F4] text-stone-600 hover:bg-[#E2EFE5]'
              }`}
            >
              {status === 'ALL' ? 'All Inquiries' : status}
            </button>
          ))}
        </div>

        {/* Search Field */}
        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="Search by ID, client, company, country..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAFDFB] border border-[#DFE8E0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#007832]"
          />
        </div>
      </div>

      {/* Main Table List */}
      <div className="bg-white rounded-xl border border-[#E0EBE2] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAF8] border-b border-[#E0EBE2] text-stone-600 uppercase font-semibold text-[11px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Quote Ref / Date</th>
                <th className="py-3.5 px-4">Buyer & Company</th>
                <th className="py-3.5 px-4">Country / Target Port</th>
                <th className="py-3.5 px-4">Items / Volume</th>
                <th className="py-3.5 px-4">Quoted Value</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEFEA]">
              {filteredQuotes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-stone-500">
                    No quotation inquiries found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredQuotes.map((quote) => {
                  const totalKg = quote.items.reduce((acc, i) => acc + i.quantityKg, 0);
                  const isPending = quote.status === 'Pending' || quote.status === 'Reviewing';

                  return (
                    <tr key={quote.id} className="hover:bg-[#F9FCFA] transition-colors">
                      {/* Ref & Date */}
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-[#007832] font-mono text-xs">{quote.id}</span>
                        <p className="text-[11px] text-stone-400 mt-0.5 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{quote.createdAt}</span>
                        </p>
                      </td>

                      {/* Buyer & Company */}
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-stone-900">{quote.clientName}</p>
                        <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                          <Building2 className="w-3 h-3 text-stone-400" />
                          <span>{quote.companyName}</span>
                        </p>
                        <p className="text-[11px] text-stone-400">{quote.email}</p>
                      </td>

                      {/* Country */}
                      <td className="py-3.5 px-4 text-stone-600">
                        <div className="flex items-center gap-1.5">
                          <Globe2 className="w-3.5 h-3.5 text-[#007832]" />
                          <span className="font-semibold text-stone-800">{quote.country}</span>
                        </div>
                        <p className="text-[10px] text-stone-400 mt-0.5">{quote.businessType}</p>
                      </td>

                      {/* Items & Volume */}
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-stone-800">{quote.items.length} Product SKU(s)</p>
                        <p className="text-[11px] text-stone-500">{totalKg.toLocaleString()} kg Total Cargo</p>
                      </td>

                      {/* Quoted Total */}
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-emerald-800 text-sm font-mono">
                          ${(quote.quotedTotal || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                        <span className="text-[10px] text-stone-400 font-semibold">{quote.shippingTerms || 'FOB Cochin'}</span>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          quote.status === 'Pending' ? 'bg-amber-100 text-amber-900' :
                          quote.status === 'Reviewing' ? 'bg-orange-100 text-orange-900' :
                          quote.status === 'Quoted' ? 'bg-emerald-100 text-emerald-900' :
                          quote.status === 'Approved' ? 'bg-blue-100 text-blue-900' :
                          'bg-stone-100 text-stone-700'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            quote.status === 'Pending' ? 'bg-amber-600' :
                            quote.status === 'Reviewing' ? 'bg-orange-600' :
                            quote.status === 'Quoted' ? 'bg-emerald-600' :
                            quote.status === 'Approved' ? 'bg-blue-600' :
                            'bg-stone-500'
                          }`} />
                          <span>{quote.status}</span>
                        </span>
                        {quote.quoteSentAt && (
                          <p className="text-[10px] text-emerald-700 mt-1 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Mailed {new Date(quote.quoteSentAt).toLocaleDateString()}</span>
                          </p>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => openQuoteDetail(quote)}
                            className="px-3 py-1.5 bg-[#007832] text-white hover:bg-[#006028] rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors shadow-xs cursor-pointer"
                            title="Review pricing, update quote and dispatch email"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{isPending ? 'Price & Send' : 'View / Edit'}</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL & PRICE UPDATION MODAL / DRAWER */}
      {selectedQuote && editedQuote && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-2xl border border-[#DFEBE1] shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#007832] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-xs flex items-center justify-center font-bold text-white">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold font-serif tracking-wide">
                      Quotation Desk #{selectedQuote.id}
                    </h3>
                    <span className="px-2 py-0.5 bg-white/20 text-white rounded text-[10px] font-bold uppercase">
                      {selectedQuote.status}
                    </span>
                  </div>
                  <p className="text-xs text-white/80">
                    Client: {selectedQuote.clientName} • {selectedQuote.companyName} ({selectedQuote.country})
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedQuote(null)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs bg-[#FBFDFB]">
              {/* Buyer Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs">
                <div>
                  <p className="text-stone-400 font-bold uppercase text-[10px]">Contact Person</p>
                  <p className="font-bold text-stone-900 mt-0.5">{selectedQuote.clientName}</p>
                  <p className="text-stone-500 text-[11px]">{selectedQuote.email}</p>
                </div>

                <div>
                  <p className="text-stone-400 font-bold uppercase text-[10px]">Company & Business</p>
                  <p className="font-bold text-stone-900 mt-0.5">{selectedQuote.companyName}</p>
                  <p className="text-stone-500 text-[11px]">{selectedQuote.businessType}</p>
                </div>

                <div>
                  <p className="text-stone-400 font-bold uppercase text-[10px]">Destination Country</p>
                  <p className="font-bold text-stone-900 mt-0.5">{selectedQuote.country}</p>
                  <p className="text-stone-500 text-[11px]">Phone: {selectedQuote.phone || 'N/A'}</p>
                </div>

                <div>
                  <p className="text-stone-400 font-bold uppercase text-[10px]">Target Delivery Date</p>
                  <p className="font-bold text-stone-900 mt-0.5">{selectedQuote.targetDeliveryDate || 'Immediate'}</p>
                  <p className="text-stone-400 text-[11px]">Inquired: {selectedQuote.createdAt}</p>
                </div>
              </div>

              {/* Custom Requirements Note if any */}
              {selectedQuote.customRequirements && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-900">
                  <span className="font-bold text-[11px] uppercase">Buyer Custom Instructions / Certifications Requested:</span>
                  <p className="mt-0.5 text-xs text-amber-800">{selectedQuote.customRequirements}</p>
                </div>
              )}

              {/* Editable Items & Pricing Table */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-[#007832]" />
                    <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                      Itemized Spice Pricing & Export Volume
                    </h4>
                  </div>
                  <span className="text-[11px] text-stone-500">
                    Edit unit prices or quantities directly to adjust the official proforma quote.
                  </span>
                </div>

                <div className="bg-white rounded-xl border border-[#DFEBE1] overflow-hidden shadow-xs">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F8FAF8] border-b border-[#DFEBE1] text-stone-600 uppercase font-semibold text-[10px] tracking-wider">
                      <tr>
                        <th className="py-2.5 px-3">Spice Product</th>
                        <th className="py-2.5 px-3">Origin / Grind</th>
                        <th className="py-2.5 px-3">Packaging</th>
                        <th className="py-2.5 px-3 w-28">Quantity (Kg)</th>
                        <th className="py-2.5 px-3 w-32">Quoted Rate ($/kg)</th>
                        <th className="py-2.5 px-3 text-right">Line Total ($)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEFEA]">
                      {editedQuote.items.map((item, index) => {
                        const unitPrice = item.negotiatedUnitPrice !== undefined ? item.negotiatedUnitPrice : item.estimatedUnitPrice;
                        const lineTotal = item.quantityKg * unitPrice;

                        return (
                          <tr key={index} className="hover:bg-[#FAFDFB]">
                            {/* Product Name */}
                            <td className="py-3 px-3 font-semibold text-stone-900">
                              {item.productName}
                            </td>

                            {/* Origin / Grind */}
                            <td className="py-3 px-3 text-stone-600">
                              <p>{item.origin}</p>
                              <span className="text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded font-medium">
                                {item.grindPreference}
                              </span>
                            </td>

                            {/* Packaging */}
                            <td className="py-3 px-3 text-stone-600 text-[11px]">
                              {item.packagingType}
                            </td>

                            {/* Quantity Input */}
                            <td className="py-3 px-3">
                              <input
                                type="number"
                                min="1"
                                value={item.quantityKg}
                                onChange={(e) => handleItemQtyChange(index, parseFloat(e.target.value) || 1)}
                                className="w-24 px-2 py-1 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none font-semibold text-stone-900"
                              />
                            </td>

                            {/* Quoted Unit Price Input */}
                            <td className="py-3 px-3">
                              <div className="relative">
                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-stone-400 font-bold">$</span>
                                <input
                                  type="number"
                                  step="0.05"
                                  min="0"
                                  value={unitPrice}
                                  onChange={(e) => handleItemPriceChange(index, parseFloat(e.target.value) || 0)}
                                  className="w-28 pl-6 pr-2 py-1 bg-emerald-50/50 border border-emerald-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none font-bold text-emerald-900"
                                />
                              </div>
                            </td>

                            {/* Line Total */}
                            <td className="py-3 px-3 text-right font-mono font-bold text-stone-900">
                              ${lineTotal.toFixed(2)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Commercial Terms & Totals Calculator Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Left: Export Commercial Terms */}
                <div className="bg-white p-4 rounded-xl border border-[#DFEBE1] space-y-3 shadow-xs">
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#007832]" />
                    <span>Commercial & Shipping Terms</span>
                  </h4>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] font-bold text-stone-500 uppercase">Incoterms</label>
                      <select
                        value={editedQuote.shippingTerms || 'FOB'}
                        onChange={(e) => setEditedQuote({ ...editedQuote, shippingTerms: e.target.value as any })}
                        className="w-full mt-0.5 px-2.5 py-1.5 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                      >
                        <option value="FOB">FOB (Free On Board)</option>
                        <option value="CIF">CIF (Cost, Insurance & Freight)</option>
                        <option value="CFR">CFR (Cost & Freight)</option>
                        <option value="EXW">EXW (Ex Works)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-stone-500 uppercase">Port of Loading</label>
                      <input
                        type="text"
                        value={editedQuote.loadingPort || companySettings.defaultLoadingPort}
                        onChange={(e) => setEditedQuote({ ...editedQuote, loadingPort: e.target.value })}
                        className="w-full mt-0.5 px-2.5 py-1.5 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-stone-500 uppercase">Destination Port</label>
                      <input
                        type="text"
                        value={editedQuote.destinationPort || 'Hamburg Port'}
                        onChange={(e) => setEditedQuote({ ...editedQuote, destinationPort: e.target.value })}
                        className="w-full mt-0.5 px-2.5 py-1.5 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-stone-500 uppercase">Quotation Valid Until</label>
                      <input
                        type="date"
                        value={editedQuote.validUntilDate || ''}
                        onChange={(e) => setEditedQuote({ ...editedQuote, validUntilDate: e.target.value })}
                        className="w-full mt-0.5 px-2.5 py-1.5 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-stone-500 uppercase">Payment Terms</label>
                    <input
                      type="text"
                      value={editedQuote.paymentTerms || companySettings.defaultPaymentTerms}
                      onChange={(e) => setEditedQuote({ ...editedQuote, paymentTerms: e.target.value })}
                      className="w-full mt-0.5 px-2.5 py-1.5 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-stone-500 uppercase">Internal Export Desk Notes</label>
                    <textarea
                      rows={2}
                      value={editedQuote.adminNotes || ''}
                      onChange={(e) => setEditedQuote({ ...editedQuote, adminNotes: e.target.value })}
                      className="w-full mt-0.5 px-2.5 py-1.5 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                      placeholder="Add internal notes about container stuffing, phytosanitary clearance..."
                    />
                  </div>
                </div>

                {/* Right: Calculations & Totals */}
                <div className="bg-[#FAFDFB] p-4 rounded-xl border border-[#DFEBE1] flex flex-col justify-between space-y-3 shadow-xs">
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                    Official Proforma Invoice Calculation
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between text-stone-600">
                      <span>Cargo Subtotal:</span>
                      <span className="font-mono font-bold text-stone-900">${(editedQuote.subtotal || 0).toFixed(2)} USD</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-stone-600">
                      <span className="flex items-center gap-1">
                        <span>Volume Discount (%):</span>
                      </span>
                      <div className="flex items-center gap-1 w-24">
                        <input
                          type="number"
                          min="0"
                          max="50"
                          value={editedQuote.discountPercentage || 0}
                          onChange={(e) => {
                            const disc = parseFloat(e.target.value) || 0;
                            recalculateTotals({ ...editedQuote, discountPercentage: disc });
                          }}
                          className="w-full px-2 py-0.5 bg-white border border-stone-300 rounded text-right font-mono"
                        />
                        <span>%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-stone-600">
                      <span>Ocean Freight ({editedQuote.shippingTerms || 'FOB'}):</span>
                      <div className="flex items-center gap-1 w-28">
                        <span>$</span>
                        <input
                          type="number"
                          min="0"
                          value={editedQuote.freightCharges || 0}
                          onChange={(e) => {
                            const freight = parseFloat(e.target.value) || 0;
                            recalculateTotals({ ...editedQuote, freightCharges: freight });
                          }}
                          className="w-full px-2 py-0.5 bg-white border border-stone-300 rounded text-right font-mono"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-stone-600">
                      <span>Insurance & Phyto Inspection:</span>
                      <div className="flex items-center gap-1 w-28">
                        <span>$</span>
                        <input
                          type="number"
                          min="0"
                          value={editedQuote.insuranceCharges || 0}
                          onChange={(e) => {
                            const ins = parseFloat(e.target.value) || 0;
                            recalculateTotals({ ...editedQuote, insuranceCharges: ins });
                          }}
                          className="w-full px-2 py-0.5 bg-white border border-stone-300 rounded text-right font-mono"
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#DFEBE1] flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-bold text-stone-500 uppercase">FINAL QUOTED TOTAL</p>
                        <p className="text-[10px] text-stone-400">All terms included</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold font-mono text-[#007832]">
                          ${(editedQuote.quotedTotal || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xs font-normal">USD</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Save Prices Button */}
                  <div className="pt-2">
                    <button
                      onClick={saveUpdatedPrices}
                      className="w-full py-2 bg-stone-800 text-white rounded-lg font-semibold hover:bg-stone-900 transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Pricing Adjustments</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer with Primary Email Action */}
            <div className="px-6 py-4 bg-white border-t border-[#DFEBE1] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuotationStatus(selectedQuote.id, 'Approved')}
                  className="px-3 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <PackageCheck className="w-3.5 h-3.5" />
                  <span>Mark as Approved</span>
                </button>

                <button
                  onClick={() => {
                    if (confirm(`Delete inquiry #${selectedQuote.id}?`)) {
                      deleteQuotation(selectedQuote.id);
                      setSelectedQuote(null);
                    }
                  }}
                  className="px-3 py-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedQuote(null)}
                  className="px-4 py-2 border border-stone-300 text-stone-600 rounded-lg text-xs font-semibold hover:bg-stone-50"
                >
                  Close
                </button>

                <button
                  onClick={handleOpenEmailModal}
                  className="px-5 py-2.5 bg-[#007832] text-white rounded-lg text-xs font-bold hover:bg-[#006028] transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Quotation with Prices via Email</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EMAIL DISPATCHER & PROFORMA PREVIEW MODAL */}
      {isEmailModalOpen && selectedQuote && (
        <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-2xl border border-[#DFEBE1] shadow-2xl max-w-3xl w-full max-h-[94vh] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 bg-[#142419] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#007832] text-white">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-wide">
                    Official Proforma Invoice & Email Dispatcher
                  </h3>
                  <p className="text-[11px] text-white/70">
                    Recipient: <span className="font-semibold text-white">{selectedQuote.clientName} &lt;{selectedQuote.email}&gt;</span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsEmailModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Email Preview Document */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#F8FAF8] text-xs">
              {/* Dispatch Controls Bar */}
              <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-900">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#007832] shrink-0" />
                  <p className="text-xs">
                    This will send the formal Richmount Spices quotation with updated pricing directly to <strong className="text-[#007832]">{selectedQuote.email}</strong> and mark status as <strong>QUOTED</strong>.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={getMailtoUrl(selectedQuote)}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                    title="Open in your default mail app"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Open in Outlook / Gmail</span>
                  </a>

                  <button
                    onClick={() => copyEmailContent(selectedQuote)}
                    className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    {copiedEmailText ? <Check className="w-3 h-3 text-[#007832]" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedEmailText ? 'Copied' : 'Copy Text'}</span>
                  </button>
                </div>
              </div>

              {/* Official Document Paper Format */}
              <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-xs space-y-5 print:p-0 print:border-none">
                {/* Letterhead */}
                <div className="flex items-start justify-between border-b border-stone-200 pb-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#007832] font-serif tracking-tight">
                      RICHMOUNT SPICES & AGRO COMMODITIES
                    </h2>
                    <p className="text-[10px] text-stone-500 max-w-sm mt-0.5">
                      {companySettings.address}
                    </p>
                    <div className="flex items-center gap-3 text-[10px] text-stone-500 mt-1">
                      <span>GSTIN: <strong className="text-stone-700">{companySettings.gstin}</strong></span>
                      <span>IEC: <strong className="text-stone-700">{companySettings.iecCode}</strong></span>
                      <span>Spices Board Reg: <strong className="text-stone-700">{companySettings.spicesBoardRegNo}</strong></span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">PROFORMA INVOICE</span>
                    <h3 className="text-base font-bold font-mono text-stone-900 mt-0.5">#{selectedQuote.id}</h3>
                    <p className="text-[10px] text-stone-500">Date: {new Date().toLocaleDateString()}</p>
                    <p className="text-[10px] text-emerald-700 font-semibold">Valid: {selectedQuote.validUntilDate || '30 Days'}</p>
                  </div>
                </div>

                {/* Billed To / Shipping */}
                <div className="grid grid-cols-2 gap-4 text-[11px]">
                  <div className="p-2.5 bg-[#FAFDFB] rounded border border-stone-200">
                    <p className="font-bold text-stone-800 uppercase text-[10px]">Client Details (Consignee):</p>
                    <p className="font-bold text-stone-900 mt-1">{selectedQuote.clientName}</p>
                    <p className="text-stone-600">{selectedQuote.companyName}</p>
                    <p className="text-stone-600">{selectedQuote.country}</p>
                    <p className="text-stone-500">{selectedQuote.email} | {selectedQuote.phone}</p>
                  </div>

                  <div className="p-2.5 bg-[#FAFDFB] rounded border border-stone-200">
                    <p className="font-bold text-stone-800 uppercase text-[10px]">Shipping & Delivery Parameters:</p>
                    <p className="mt-1"><span className="text-stone-500">Incoterms:</span> <strong>{selectedQuote.shippingTerms || 'FOB'}</strong></p>
                    <p><span className="text-stone-500">Port of Loading:</span> <strong>{selectedQuote.loadingPort || companySettings.defaultLoadingPort}</strong></p>
                    <p><span className="text-stone-500">Destination Port:</span> <strong>{selectedQuote.destinationPort || 'As advised'}</strong></p>
                    <p><span className="text-stone-500">Payment:</span> <strong>{selectedQuote.paymentTerms || companySettings.defaultPaymentTerms}</strong></p>
                  </div>
                </div>

                {/* Quotation Table */}
                <div>
                  <table className="w-full text-left text-xs border border-stone-200">
                    <thead className="bg-stone-50 border-b border-stone-200 text-stone-700 font-bold text-[10px] uppercase">
                      <tr>
                        <th className="p-2">#</th>
                        <th className="p-2">Product & Specifications</th>
                        <th className="p-2">Packaging</th>
                        <th className="p-2 text-right">Quantity</th>
                        <th className="p-2 text-right">Price / Kg</th>
                        <th className="p-2 text-right">Amount (USD)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-[11px]">
                      {selectedQuote.items.map((item, idx) => {
                        const price = item.negotiatedUnitPrice ?? item.estimatedUnitPrice;
                        const lineTotal = item.quantityKg * price;
                        return (
                          <tr key={idx}>
                            <td className="p-2 text-stone-400">{idx + 1}</td>
                            <td className="p-2">
                              <span className="font-bold text-stone-900">{item.productName}</span>
                              <p className="text-[10px] text-stone-500">{item.origin} • {item.grindPreference}</p>
                            </td>
                            <td className="p-2 text-stone-600">{item.packagingType}</td>
                            <td className="p-2 text-right font-mono">{item.quantityKg} kg</td>
                            <td className="p-2 text-right font-mono font-semibold">${price.toFixed(2)}</td>
                            <td className="p-2 text-right font-mono font-bold">${lineTotal.toFixed(2)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Summary Table */}
                <div className="flex justify-end">
                  <div className="w-72 space-y-1.5 text-xs text-stone-700">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="font-mono font-bold">${(selectedQuote.subtotal || selectedQuote.quotedTotal || 0).toFixed(2)}</span>
                    </div>
                    {selectedQuote.discountPercentage ? (
                      <div className="flex justify-between text-emerald-700">
                        <span>Discount ({selectedQuote.discountPercentage}%):</span>
                        <span className="font-mono font-bold">-${(((selectedQuote.subtotal || 0) * selectedQuote.discountPercentage) / 100).toFixed(2)}</span>
                      </div>
                    ) : null}
                    <div className="flex justify-between">
                      <span>Freight Charges ({selectedQuote.shippingTerms || 'FOB'}):</span>
                      <span className="font-mono">${(selectedQuote.freightCharges || 0).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Insurance & Phyto Certification:</span>
                      <span className="font-mono">${(selectedQuote.insuranceCharges || 0).toFixed(2)}</span>
                    </div>
                    <div className="pt-2 border-t border-stone-300 flex justify-between font-bold text-sm text-[#007832]">
                      <span>TOTAL QUOTED AMOUNT:</span>
                      <span className="font-mono">${(selectedQuote.quotedTotal || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</span>
                    </div>
                  </div>
                </div>

                {/* Bank / SWIFT Instructions */}
                <div className="p-3 bg-stone-50 rounded border border-stone-200 text-[10px] text-stone-600 space-y-1">
                  <p className="font-bold text-stone-800 uppercase">Export Banking & Remittance Details:</p>
                  <p>Beneficiary: <strong>Richmount Spices & Agro Commodities Pvt Ltd</strong></p>
                  <p>Bank: State Bank of India (Commercial Overseas Branch, Willingdon Island, Cochin) | SWIFT: <strong>SBININBB452</strong> | Account: <strong>39845009123</strong></p>
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="px-6 py-4 bg-white border-t border-[#DFEBE1] flex items-center justify-between gap-3">
              <button
                onClick={printQuotation}
                className="px-3.5 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Document</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsEmailModalOpen(false)}
                  className="px-4 py-2 border border-stone-300 text-stone-600 rounded-lg text-xs font-semibold hover:bg-stone-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleConfirmSendEmail}
                  disabled={isSendingEmail}
                  className="px-6 py-2.5 bg-[#007832] text-white rounded-lg text-xs font-bold hover:bg-[#006028] transition-all flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {isSendingEmail ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Dispatching Email...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Confirm & Send Quotation Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
