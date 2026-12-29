import React, { useEffect, useState } from 'react';
import {
  Save,
  Building2,
  Mail,
  Ship,
  CheckCircle2,
  Image as ImageIcon,
  RotateCcw,
  Globe
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { CompanySettings } from '../../../types';
import { DEFAULT_LOGO_URL } from '../../../data/initialData';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';

export const AdminSettingsSection: React.FC = () => {
  const { companySettings, updateCompanySettings, addToast } = useApp();
  const [formSettings, setFormSettings] = useState<CompanySettings>({ ...companySettings });
  const [isSaved, setIsSaved] = useState(false);

  // Sync local form when SQL hydration updates companySettings
  useEffect(() => {
    setFormSettings({ ...companySettings });
  }, [companySettings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanySettings({
      ...formSettings,
      logoUrl: formSettings.logoUrl?.trim() || DEFAULT_LOGO_URL
    });
    setIsSaved(true);
    addToast({
      type: 'success',
      title: 'Company Settings Saved to SQL',
      message: 'Logo, Get In Touch details, and export profile updated across the live website.'
    });
    setTimeout(() => setIsSaved(false), 3000);
  };

  const activeLogoPreview = formSettings.logoUrl?.trim() || DEFAULT_LOGO_URL;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-[#E4EBE5]">
        <div>
          <h2 className="text-lg font-bold text-[#142419] font-serif">
            Get In Touch & Company Details
          </h2>
          <p className="text-xs text-[#5A6E60] mt-1 max-w-2xl">
            Manage your brand logo, company legal name, phone, WhatsApp, emails, office address, Google Maps link, and export credentials stored in SQL.
          </p>
        </div>

        {isSaved && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#007832]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Saved to SQL & live site</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Website Brand Logo */}
        <div className="bg-white p-6 rounded-xl border border-[#E4EBE5] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#007832]" />
              <span>Website Brand Logo (Navbar, Footer & Dashboard)</span>
            </h3>

            <button
              type="button"
              onClick={() => setFormSettings({ ...formSettings, logoUrl: DEFAULT_LOGO_URL })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#4B6353] bg-[#F5F8F6] hover:bg-[#E7F0EA] border border-[#DCE5DE] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore Golden R Logo</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-4 flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl bg-[#142419] border border-[#76BD1F]/35 p-2 flex items-center justify-center shrink-0">
                <img
                  src={activeLogoPreview}
                  alt="Brand Logo on Dark"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-20 h-20 rounded-xl bg-white border border-[#E4EBE5] p-2 flex items-center justify-center shrink-0">
                <img
                  src={activeLogoPreview}
                  alt="Brand Logo on Light"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <AdminImageUploadInput
                label="Upload or paste Logo Image URL"
                value={formSettings.logoUrl || DEFAULT_LOGO_URL}
                onChange={(val) => setFormSettings({ ...formSettings, logoUrl: val })}
                presets={[
                  { label: 'Golden Baroque R (Default)', url: DEFAULT_LOGO_URL }
                ]}
                aspectRatioLabel="Square PNG/SVG with transparent background recommended"
                placeholder="/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png"
              />
            </div>
          </div>
        </div>

        {/* Company Identity & Trade Licenses */}
        <div className="bg-white p-6 rounded-xl border border-[#E4EBE5] space-y-4">
          <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#007832]" />
            <span>Company Identity & Export Credentials</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="md:col-span-2">
              <label className="font-semibold text-stone-700">Company Legal Trade Name</label>
              <input
                type="text"
                value={formSettings.companyName}
                onChange={(e) => setFormSettings({ ...formSettings, companyName: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none font-semibold text-stone-900"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Tagline / Mission</label>
              <input
                type="text"
                value={formSettings.tagline}
                onChange={(e) => setFormSettings({ ...formSettings, tagline: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">GSTIN Registration</label>
              <input
                type="text"
                value={formSettings.gstin}
                onChange={(e) => setFormSettings({ ...formSettings, gstin: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Import Export Code (IEC Code)</label>
              <input
                type="text"
                value={formSettings.iecCode}
                onChange={(e) => setFormSettings({ ...formSettings, iecCode: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Spices Board Reg. Certificate</label>
              <input
                type="text"
                value={formSettings.spicesBoardRegNo}
                onChange={(e) => setFormSettings({ ...formSettings, spicesBoardRegNo: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none font-mono"
              />
            </div>

            <div className="md:col-span-3">
              <label className="font-semibold text-stone-700">Official Office & Export Port Address</label>
              <input
                type="text"
                value={formSettings.address}
                onChange={(e) => setFormSettings({ ...formSettings, address: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Get In Touch Contacts, Website & Maps */}
        <div className="bg-white p-6 rounded-xl border border-[#E4EBE5] space-y-4">
          <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#007832]" />
            <span>Get In Touch — Emails, Phone, Website & Map Link</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="font-semibold text-stone-700">Primary Export / Sales Email</label>
              <input
                type="email"
                value={formSettings.exportEmail}
                onChange={(e) => setFormSettings({ ...formSettings, exportEmail: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">General Info Email</label>
              <input
                type="email"
                value={formSettings.infoEmail || ''}
                onChange={(e) => setFormSettings({ ...formSettings, infoEmail: e.target.value })}
                placeholder="info@richmountexim.com"
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Sales Desk Email (Optional)</label>
              <input
                type="email"
                value={formSettings.salesEmail || ''}
                onChange={(e) => setFormSettings({ ...formSettings, salesEmail: e.target.value })}
                placeholder="sales@richmountexim.com"
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Phone Number</label>
              <input
                type="text"
                value={formSettings.phone}
                onChange={(e) => setFormSettings({ ...formSettings, phone: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">WhatsApp Commercial Direct</label>
              <input
                type="text"
                value={formSettings.whatsapp}
                onChange={(e) => setFormSettings({ ...formSettings, whatsapp: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-[#5A6E60]" />
                <span>Official Website URL</span>
              </label>
              <input
                type="url"
                value={formSettings.websiteUrl || ''}
                onChange={(e) => setFormSettings({ ...formSettings, websiteUrl: e.target.value })}
                placeholder="https://richmountexim.com"
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label className="font-semibold text-stone-700">Google Maps Location URL (Used in Top Bar "Find Us")</label>
              <input
                type="url"
                value={formSettings.googleMapsUrl || ''}
                onChange={(e) => setFormSettings({ ...formSettings, googleMapsUrl: e.target.value })}
                placeholder="https://maps.google.com/?q=..."
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Proforma Defaults */}
        <div className="bg-white p-6 rounded-xl border border-[#E4EBE5] space-y-4">
          <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider flex items-center gap-2">
            <Ship className="w-4 h-4 text-[#007832]" />
            <span>Default Shipping & Proforma Invoice Terms</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-stone-700">Default Port of Loading</label>
              <input
                type="text"
                value={formSettings.defaultLoadingPort}
                onChange={(e) => setFormSettings({ ...formSettings, defaultLoadingPort: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Default International Payment Terms</label>
              <input
                type="text"
                value={formSettings.defaultPaymentTerms}
                onChange={(e) => setFormSettings({ ...formSettings, defaultPaymentTerms: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-[#DCE5DE] rounded-lg focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#007832] text-white rounded-lg text-xs font-bold hover:bg-[#006028] transition-all flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Company, Logo & Contact Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
