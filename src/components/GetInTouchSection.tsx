import React, { useState } from 'react';
import {
  Send,
  MapPin,
  Mail,
  Phone,
  Globe2,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getSocialIcon, getSafeExternalHref } from '../utils/socialIcons';
import confetti from 'canvas-confetti';

export const GetInTouchSection: React.FC = () => {
  const {
    products,
    companySettings,
    socialLinks,
    siteVisibility,
    submitQuotationRequest
  } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: 'United Arab Emirates',
    spiceInterest: products[0]?.name || 'Kashmiri Chilli Powder',
    packagingType: 'Transparent Standup Pouch',
    quantityKg: '500',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const matchedProduct = products.find(p => p.name === formData.spiceInterest) || products[0];
    const qty = Math.max(1, Number(formData.quantityKg) || 100);

    try {
      const refId = await submitQuotationRequest({
        clientName: formData.name.trim(),
        companyName: formData.company.trim() || 'Direct Website Inquiry',
        email: formData.email.trim(),
        phone: formData.phone.trim() || 'Not provided',
        country: formData.country.trim() || 'International',
        businessType: 'Importer / Wholesale Buyer',
        items: matchedProduct
          ? [
              {
                productId: matchedProduct.id,
                productName: matchedProduct.name,
                origin: matchedProduct.origin,
                quantityKg: qty,
                packagingType: formData.packagingType,
                grindPreference: matchedProduct.grindOptions?.[0] || 'Whole',
                estimatedUnitPrice: matchedProduct.pricePerKgEstimate || 10
              }
            ]
          : [],
        customRequirements: formData.message.trim() || `Inquiry via Get In Touch form (${formData.packagingType})`,
        targetDeliveryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });

      setSubmittedRef(refId);
      setIsSubmitted(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#007832', '#76BD1F', '#4A9A6B', '#A9D2BB']
        });
      } catch {
        // Fallback gracefully
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const enabledSocials = socialLinks.filter(s => s.enabled);
  const emailsList = [
    companySettings.exportEmail,
    companySettings.salesEmail,
    companySettings.infoEmail
  ].filter(Boolean);
  const websiteDisplay = companySettings.websiteUrl || 'www.richmountexim.com';

  return (
    <section className="py-20 bg-white relative border-b border-[#DFEAE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Office Contacts (SQL-synced) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-3">
                <Mail className="w-3.5 h-3.5 text-[#76BD1F]" />
                Get In Touch
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#142419] tracking-tight">
                {companySettings.companyName}
              </h2>
              <p className="text-[#4B6353] text-sm sm:text-base mt-3 leading-relaxed">
                {companySettings.tagline}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2]">
                <div className="w-10 h-10 rounded-lg bg-[#007832] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#A9D2BB]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#142419]">Registered Head Office</h4>
                  <p className="text-xs text-[#4B6353] mt-0.5 leading-relaxed">
                    {companySettings.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2]">
                <div className="w-10 h-10 rounded-lg bg-[#007832] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#76BD1F]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#142419]">Official Email Addresses</h4>
                  <p className="text-xs text-[#4B6353] mt-0.5 break-all">
                    {emailsList.join(' • ')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2]">
                <div className="w-10 h-10 rounded-lg bg-[#007832] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#A9D2BB]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#142419]">Phone & Trade Hotline</h4>
                  <p className="text-xs text-[#4B6353] mt-0.5">
                    {companySettings.phone}
                    {companySettings.whatsapp ? ` / ${companySettings.whatsapp}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2]">
                <div className="w-10 h-10 rounded-lg bg-[#007832] text-white flex items-center justify-center shrink-0">
                  <Globe2 className="w-5 h-5 text-[#76BD1F]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#142419]">Official Website</h4>
                  <a
                    href={getSafeExternalHref(websiteDisplay)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#007832] hover:underline mt-0.5 block"
                  >
                    {websiteDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media Icons (SQL-synced & Toggleable) */}
            {siteVisibility.socialMediaIcons && enabledSocials.length > 0 && (
              <div className="pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#007832] block mb-2.5">
                  Official Channels:
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {enabledSocials.map((s) => {
                    const Icon = getSocialIcon(s.platform);
                    return (
                      <a
                        key={s.id}
                        href={getSafeExternalHref(s.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-xl bg-[#F3F8F4] hover:bg-[#007832] text-[#007832] hover:text-[#76BD1F] border border-[#DFEAE2] flex items-center justify-center transition-all shadow-xs"
                        title={s.label}
                        aria-label={s.label}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Inquiry Form (persists to SQL Quotations) */}
          <div className="lg:col-span-7 bg-[#FBFDF9] p-6 sm:p-8 md:p-10 rounded-3xl border border-[#DFEAE2] shadow-sm">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#007832] text-white mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-[#76BD1F]" />
                </div>
                <h3 className="font-serif-title text-2xl font-bold text-[#142419]">
                  Thank You, {formData.name}!
                </h3>
                <p className="text-xs sm:text-sm text-[#4B6353] max-w-md mx-auto leading-relaxed">
                  Your commercial inquiry <strong>#{submittedRef}</strong> for{' '}
                  <strong>{formData.quantityKg}kg of {formData.spiceInterest}</strong> in{' '}
                  <strong>{formData.packagingType}</strong> has been logged in our export desk.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        country: 'United Arab Emirates',
                        spiceInterest: products[0]?.name || 'Kashmiri Chilli Powder',
                        packagingType: 'Transparent Standup Pouch',
                        quantityKg: '500',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#007832] text-white text-xs font-semibold hover:bg-[#005c26] transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                    Commercial Inquiry & Quotation Desk
                  </h3>
                  <p className="text-xs text-[#4B6353] mt-1">
                    Request wholesale specifications, packaging options, and container freight CIF/FOB rates.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#007832]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. buyer@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#007832]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Global Foods Ltd"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#007832]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 50 123 4567"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#007832]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Destination Country *
                    </label>
                    <input
                      type="text"
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="Germany, UAE, USA"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#007832]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-1">
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Product of Interest *
                    </label>
                    <select
                      name="spiceInterest"
                      value={formData.spiceInterest}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs focus:outline-none focus:ring-2 focus:ring-[#007832]"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Packaging Solution
                    </label>
                    <select
                      name="packagingType"
                      value={formData.packagingType}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs focus:outline-none focus:ring-2 focus:ring-[#007832]"
                    >
                      <option value="Transparent Standup Pouch">Transparent Standup Pouch</option>
                      <option value="PET Jar">PET Jar</option>
                      <option value="Glass Jar">Glass Jar</option>
                      <option value="PET Bottle">PET Bottle</option>
                      <option value="HDPE Container">HDPE Container</option>
                      <option value="Bulk Sack (25kg/50kg)">Bulk Sack (25kg/50kg)</option>
                      <option value="Corrugated Export Cartons">Corrugated Export Cartons</option>
                      <option value="Palletized Cargo">Wooden Pallets</option>
                    </select>
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Estimated Volume (kg)
                    </label>
                    <input
                      type="number"
                      name="quantityKg"
                      value={formData.quantityKg}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#007832]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1">
                    Custom Requirements / Incoterms / Notes
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide details such as private labeling, barcode printing, COA tests, or preferred destination port (CIF / FOB)..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFEAE2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#007832] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-[#007832] hover:bg-[#005c26] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-[#76BD1F]" />
                  <span>{isSubmitting ? 'Saving & Sending Inquiry...' : 'Submit Commercial Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
