import React, { useState } from 'react';
import { 
  Sliders, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Eye, 
  Image as ImageIcon, 
  Video, 
  Sparkles, 
  Check, 
  ArrowRight,
  RefreshCw,
  Layers
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { HeroBanner } from '../../../types';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';

const CURATED_BANNER_IMAGES = [
  { label: 'Spices & Herbs Collection', url: '/images/categories/spices-herbs.jpg' },
  { label: 'Pulses & Lentils Collection', url: '/images/categories/pulses.jpg' },
  { label: 'Premium Rice Varieties', url: '/images/categories/rice.jpg' },
  { label: 'Seeds & Agro Grains', url: '/images/categories/seeds.jpg' },
  { label: 'Specialty Ingredients', url: '/images/categories/specialty-products.jpg' },
  { label: 'Biryani Masala Blend', url: '/images/products/sp-4.jpg?v=2' }
];

export const AdminHeroSection: React.FC = () => {
  const { heroBanners = [], updateHeroBanner, addHeroBanner, deleteHeroBanner } = useApp();
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<HeroBanner | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [previewBanner, setPreviewBanner] = useState<HeroBanner | null>(heroBanners[0] || null);

  const startEdit = (banner: HeroBanner) => {
    setEditingBannerId(banner.id);
    setEditForm({ ...banner });
    setIsCreating(false);
  };

  const startCreate = () => {
    const newBannerTemplate: HeroBanner = {
      id: '',
      title: 'ORGANIC EXPORT SPICES',
      subtitle: 'Pure | Natural | Premium. Premium grade whole and ground spices processed under strict ISO & HACCP certifications.',
      highlightBadge: 'Export Quality • 100% Natural',
      ctaText: 'Explore Spices',
      ctaAction: 'products',
      secondaryCtaText: 'Request Quote',
      secondaryCtaAction: 'quote',
      imageUrl: CURATED_BANNER_IMAGES[0].url,
      mediaType: 'image',
      originTag: 'Kerala & Western Ghats, India',
      aromaTag: 'Authentic Aroma & Rich Color',
      tagline: 'Delivering India’s Heritage Worldwide',
      active: true
    };
    setEditForm(newBannerTemplate);
    setIsCreating(true);
    setEditingBannerId('new');
  };

  const handleSave = () => {
    if (!editForm) return;

    if (isCreating) {
      const { id, ...rest } = editForm;
      addHeroBanner(rest);
    } else if (editingBannerId) {
      updateHeroBanner(editingBannerId, editForm);
    }

    setEditingBannerId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  const handleCancel = () => {
    setEditingBannerId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Info Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-[#E4EBE5]">
        <div>
          <h2 className="text-lg font-bold text-[#142419] font-serif">
            Homepage Banners
          </h2>
          <p className="text-xs text-[#5A6E60] mt-1 max-w-2xl">
            Edit the rotating slides shown at the top of your website. Click any slide below to change its headline, button text, or background photo.
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#007832] text-white text-xs font-semibold rounded-lg hover:bg-[#006128] transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Slide</span>
        </button>
      </div>

      {/* Editor Modal / Drawer if Editing */}
      {editForm && (
        <div className="bg-[#FAFDFB] border-2 border-[#007832] rounded-xl p-6 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-[#DFEBE1] pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#007832]" />
              <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wide">
                {isCreating ? 'Create New Hero Slide' : `Editing Slide: ${editForm.title}`}
              </h3>
            </div>
            <button
              onClick={handleCancel}
              className="p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Main Title */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Slide Main Title</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. PREMIUM SPICES & HERBS"
              />
            </div>

            {/* Highlight Badge */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Top Pill Badge Text</label>
              <input
                type="text"
                value={editForm.highlightBadge}
                onChange={(e) => setEditForm({ ...editForm, highlightBadge: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Export Quality • 100% Natural"
              />
            </div>

            {/* Subtitle / Description */}
            <div className="md:col-span-2 space-y-1">
              <label className="font-semibold text-stone-700">Subtitle & Value Proposition</label>
              <textarea
                rows={2}
                value={editForm.subtitle}
                onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="Describe quality, sourcing, and export trust..."
              />
            </div>

            {/* Origin & Aroma Tags */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Origin Region Tag</label>
              <input
                type="text"
                value={editForm.originTag}
                onChange={(e) => setEditForm({ ...editForm, originTag: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Kerala & Across India"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Aroma & Quality Note</label>
              <input
                type="text"
                value={editForm.aromaTag}
                onChange={(e) => setEditForm({ ...editForm, aromaTag: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Pure • Natural • Premium"
              />
            </div>

            {/* CTA 1 */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Primary CTA Button Label</label>
              <input
                type="text"
                value={editForm.ctaText}
                onChange={(e) => setEditForm({ ...editForm, ctaText: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Primary CTA Action Destination</label>
              <select
                value={editForm.ctaAction}
                onChange={(e) => setEditForm({ ...editForm, ctaAction: e.target.value as any })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              >
                <option value="products">Products & Botanicals Catalog</option>
                <option value="categories">Category Browser</option>
                <option value="quote">Wholesale Quotation Form</option>
                <option value="about">About Richmount</option>
                <option value="story">Farm Heritage</option>
                <option value="faq">Export FAQ Desk</option>
              </select>
            </div>

            {/* CTA 2 */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Secondary CTA Button Label (Optional)</label>
              <input
                type="text"
                value={editForm.secondaryCtaText || ''}
                onChange={(e) => setEditForm({ ...editForm, secondaryCtaText: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Secondary CTA Action Destination</label>
              <select
                value={editForm.secondaryCtaAction || 'quote'}
                onChange={(e) => setEditForm({ ...editForm, secondaryCtaAction: e.target.value as any })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              >
                <option value="quote">Request Wholesale Quote</option>
                <option value="certificates">Verified Quality Certificates</option>
                <option value="about">Company Background</option>
                <option value="products">Browse All Catalog</option>
              </select>
            </div>

            {/* Media Settings */}
            <div className="md:col-span-2 pt-2 border-t border-[#EAEFEA]">
              <AdminImageUploadInput
                label="Slide Background Banner Image"
                value={editForm.imageUrl}
                onChange={(newVal) => setEditForm({ ...editForm, imageUrl: newVal })}
                presets={CURATED_BANNER_IMAGES}
                aspectRatioLabel="16:9 widescreen recommended"
                placeholder="https://images.unsplash.com/... or upload slide image"
                required
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#DFEBE1]">
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-stone-300 text-stone-600 rounded-lg text-xs font-semibold hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-[#007832] text-white rounded-lg text-xs font-semibold hover:bg-[#006028] flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isCreating ? 'Save Slide' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Grid of Existing Banner Slots */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {heroBanners.map((banner, index) => (
          <div 
            key={banner.id}
            className="bg-white rounded-xl border border-[#E0EBE2] overflow-hidden shadow-xs hover:border-[#007832]/40 transition-all flex flex-col"
          >
            {/* Banner Media Preview with Overlay */}
            <div className="relative h-44 w-full bg-stone-900 overflow-hidden group">
              <img
                src={banner.imageUrl}
                alt={banner.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

              {/* Slot Index Badge */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-[#007832] text-white font-bold text-[11px] rounded-full shadow-xs">
                  Slide {index + 1}
                </span>
                <span className="px-2 py-0.5 bg-black/50 backdrop-blur-xs text-white text-[10px] rounded-md border border-white/20">
                  {banner.highlightBadge}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <button
                  onClick={() => startEdit(banner)}
                  className="p-1.5 bg-white/90 hover:bg-white text-stone-800 rounded-md transition-colors shadow-xs"
                  title="Edit this slide"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                {heroBanners.length > 1 && (
                  <button
                    onClick={() => {
                      if (confirm(`Delete slide "${banner.title}"?`)) {
                        deleteHeroBanner(banner.id);
                      }
                    }}
                    className="p-1.5 bg-red-500/90 hover:bg-red-600 text-white rounded-md transition-colors shadow-xs"
                    title="Delete slide"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Live Overlay Text */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-xs font-bold text-[#76BD1F] uppercase tracking-wider">
                  {banner.originTag}
                </p>
                <h4 className="text-base font-bold font-serif leading-snug">
                  {banner.title}
                </h4>
              </div>
            </div>

            {/* Banner Specs & Details */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-[#FCFDFC]">
              <p className="text-xs text-stone-600 line-clamp-2">
                {banner.subtitle}
              </p>

              <div className="pt-2 border-t border-[#EAEFEA] flex items-center justify-between text-xs text-stone-500">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-800">CTA:</span>
                  <span className="px-2 py-0.5 bg-[#E8F5EB] text-[#007832] rounded text-[11px] font-medium">
                    {banner.ctaText} → {banner.ctaAction}
                  </span>
                </div>

                <button
                  onClick={() => startEdit(banner)}
                  className="text-xs font-semibold text-[#007832] hover:underline flex items-center gap-1"
                >
                  <span>Edit Content</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
