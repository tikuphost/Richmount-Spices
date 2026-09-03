import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  MapPin, 
  Mail, 
  Phone, 
  Building2, 
  Globe2, 
  CheckCircle2, 
  Sparkles,
  ArrowRight,
  Linkedin,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  MessageCircle,
  Package
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';

export const GetInTouchSection: React.FC = () => {
  const { products, addToast } = useApp();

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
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

      addToast({
        type: 'success',
        title: 'Inquiry Transmitted Successfully!',
        message: 'A dedicated Richmount export account officer will respond with proforma pricing within 4 business hours.'
      });
    }, 1000);
  };

  return (
    <section className="py-20 bg-white relative border-b border-[#DFEAE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Office Contacts (Page 8) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-3">
                <Mail className="w-3.5 h-3.5 text-[#76BD1F]" />
                Contact Richmount Exim
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#142419] tracking-tight">
                Rich Mount Metallic & Allied Exporters Private Limited
              </h2>
              <p className="text-[#4B6353] text-sm sm:text-base mt-3 leading-relaxed">
                Delivering India\'s finest spices, herbs, pulses, rice, seeds, and specialty agricultural products to the world.
              </p>
            </div>

            {/* Direct Contact Details from Page 8 */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2]">
                <div className="w-10 h-10 rounded-lg bg-[#007832] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#A9D2BB]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#142419]">Registered Head Office</h4>
                  <p className="text-xs text-[#4B6353] mt-0.5 leading-relaxed">
                    H.O 34/36 Rich-Mount House, Thankipalli Road, Kadakkarappally, Alappuzha, Kerala – 688529, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2]">
                <div className="w-10 h-10 rounded-lg bg-[#007832] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#76BD1F]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#142419]">Official Email Addresses</h4>
                  <p className="text-xs text-[#4B6353] mt-0.5">
                    export@richmountexim.com • trade@richmountexim.com • info@richmountexim.com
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
                    +91 478 281 4400 / +91 94470 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2]">
                <div className="w-10 h-10 rounded-lg bg-[#007832] text-white flex items-center justify-center shrink-0">
                  <Globe2 className="w-5 h-5 text-[#76BD1F]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#142419]">Official Website</h4>
                  <p className="text-xs text-[#4B6353] mt-0.5">
                    www.richmountexim.com
                  </p>
                </div>
              </div>
            </div>

            {/* Social Icons instead of names */}
            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#007832] block mb-2.5">
                Official Channels:
              </span>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: Linkedin, url: 'https://linkedin.com', title: 'LinkedIn' },
                  { icon: Twitter, url: 'https://x.com', title: 'X' },
                  { icon: Instagram, url: 'https://instagram.com', title: 'Instagram' },
                  { icon: Youtube, url: 'https://youtube.com', title: 'YouTube' },
                  { icon: Facebook, url: 'https://facebook.com', title: 'Facebook' },
                  { icon: MessageCircle, url: 'https://wa.me/919447012345', title: 'WhatsApp Direct' }
                ].map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={idx}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-[#F3F8F4] hover:bg-[#007832] text-[#007832] hover:text-[#76BD1F] border border-[#DFEAE2] flex items-center justify-center transition-all shadow-xs"
                      title={s.title}
                      aria-label={s.title}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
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
                  Your commercial inquiry for <strong>{formData.quantityKg}kg of {formData.spiceInterest}</strong> in <strong>{formData.packagingType}</strong> has been routed to our global trade desk.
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Company / Organization Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Global Foods Trading Ltd"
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
                      placeholder="e.g. Germany, UAE, USA, UK"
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
                  <span>{isSubmitting ? 'Transmitting Commercial Inquiry...' : 'Submit Commercial Inquiry'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
