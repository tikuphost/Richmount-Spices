import React, { useState } from 'react';
import { 
  Layers, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Image as ImageIcon, 
  Sparkles, 
  ArrowRight,
  Package,
  Search
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { Category } from '../../../types';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';

const CURATED_CATEGORY_IMAGES = [
  { label: 'Spices & Herbs', url: '/images/categories/spices-herbs.jpg' },
  { label: 'Pulses & Lentils', url: '/images/categories/pulses.jpg' },
  { label: 'Rice Varieties', url: '/images/categories/rice.jpg' },
  { label: 'Seeds & Grains', url: '/images/categories/seeds.jpg' },
  { label: 'Specialty Products', url: '/images/categories/specialty-products.jpg' }
];

export const AdminCategoriesSection: React.FC = () => {
  const { categories = [], addCategory, updateCategory, deleteCategory, products = [] } = useApp();
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Category | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');

  const startEdit = (cat: Category) => {
    setEditingCategoryId(cat.id);
    setEditForm({ ...cat });
    setIsCreating(false);
  };

  const startCreate = () => {
    const newCategoryTemplate: Category = {
      id: '',
      name: 'Organic Seasonings & Blends',
      slug: 'organic-seasonings',
      description: 'Certified organic whole seeds and customized spice seasonings for global culinary distributors.',
      imageUrl: CURATED_CATEGORY_IMAGES[0].url,
      productCount: 0,
      heroTag: '100% Certified Organic',
      featured: true,
      number: `0${categories.length + 1}`,
      subtitle: 'Pure Estate Sourced',
      highlights: ['Custom Granulation', 'Pesticide Residue Free', 'Phytosanitary Certified']
    };
    setEditForm(newCategoryTemplate);
    setIsCreating(true);
    setEditingCategoryId('new');
  };

  const handleSave = () => {
    if (!editForm) return;

    if (isCreating) {
      const { id, ...rest } = editForm;
      addCategory(rest);
    } else if (editingCategoryId) {
      updateCategory(editingCategoryId, editForm);
    }

    setEditingCategoryId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  const handleCancel = () => {
    setEditingCategoryId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    c.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
    c.heroTag.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-[#E4EBE5]">
        <div>
          <h2 className="text-lg font-bold text-[#142419] font-serif">
            Product Categories
          </h2>
          <p className="text-xs text-[#5A6E60] mt-1 max-w-2xl">
            Add, rename, or update the cover photos and short descriptions for the groups shown under "Our Categories".
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#007832] text-white text-xs font-semibold rounded-lg hover:bg-[#006128] transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {/* Editor Drawer / Modal */}
      {editForm && (
        <div className="bg-[#FAFDFB] border-2 border-[#007832] rounded-xl p-6 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-[#DFEBE1] pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#007832]" />
              <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wide">
                {isCreating ? 'Add New Category' : `Edit Category: ${editForm.name}`}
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
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Category Name</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Premium Spices & Herbs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-stone-700">URL Slug</label>
              <input
                type="text"
                value={editForm.slug}
                onChange={(e) => setEditForm({ ...editForm, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. premium-spices"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Hero Tag Badge</label>
              <input
                type="text"
                value={editForm.heroTag}
                onChange={(e) => setEditForm({ ...editForm, heroTag: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. 100% Pure & Natural"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Subtitle Tagline</label>
              <input
                type="text"
                value={editForm.subtitle || ''}
                onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Export Standard • Lab Tested"
              />
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="font-semibold text-stone-700">Category Description</label>
              <textarea
                rows={2}
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="Describe range of products in this category..."
              />
            </div>

            {/* Image URL & File Upload */}
            <div className="md:col-span-2 pt-2 border-t border-[#EAEFEA]">
              <AdminImageUploadInput
                label="Category Cover & Card Image"
                value={editForm.imageUrl}
                onChange={(newVal) => setEditForm({ ...editForm, imageUrl: newVal })}
                presets={CURATED_CATEGORY_IMAGES}
                aspectRatioLabel="4:3 landscape recommended"
                placeholder="https://images.unsplash.com/... or upload image"
                required
              />
            </div>
          </div>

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
              <span>{isCreating ? 'Create Category' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-72">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#DFE8E0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#007832]"
          />
        </div>
        <p className="text-xs text-stone-500 font-medium">
          Showing {filteredCategories.length} of {categories.length} Categories
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCategories.map((cat, index) => {
          const matchingProds = products.filter(p => p.categoryId === cat.id || p.categoryName === cat.name);
          const count = matchingProds.length || cat.productCount || 0;

          return (
            <div
              key={cat.id}
              className="bg-white rounded-xl border border-[#E0EBE2] overflow-hidden shadow-xs hover:border-[#007832]/40 transition-all flex flex-col group"
            >
              <div className="relative h-44 bg-stone-100 overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 bg-[#007832] text-white text-[10px] font-bold rounded-full">
                    {cat.heroTag}
                  </span>
                </div>

                <div className="absolute top-3 right-3 flex items-center gap-1">
                  <button
                    onClick={() => startEdit(cat)}
                    className="p-1.5 bg-white/90 hover:bg-white text-stone-800 rounded-md transition-colors shadow-xs"
                    title="Edit Category"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  {categories.length > 1 && (
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete "${cat.name}"?`)) {
                          deleteCategory(cat.id);
                        }
                      }}
                      className="p-1.5 bg-red-500/90 hover:bg-red-600 text-white rounded-md transition-colors shadow-xs"
                      title="Delete Category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#76BD1F] font-bold uppercase">
                    <Package className="w-3 h-3" />
                    <span>{count} SKUs Active</span>
                  </div>
                  <h4 className="text-base font-bold font-serif leading-snug">
                    {cat.name}
                  </h4>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-[#FCFDFC]">
                <p className="text-xs text-stone-600 line-clamp-2">
                  {cat.description}
                </p>

                <div className="pt-2 border-t border-[#EAEFEA] flex items-center justify-between text-xs">
                  <span className="text-stone-400 font-mono text-[11px]">
                    slug: /{cat.slug}
                  </span>
                  <button
                    onClick={() => startEdit(cat)}
                    className="text-xs font-semibold text-[#007832] hover:underline flex items-center gap-1"
                  >
                    <span>Edit Category</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
