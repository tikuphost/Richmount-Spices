import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Search, 
  Sparkles, 
  Check, 
  ArrowRight,
  Filter,
  DollarSign,
  Layers,
  Scale,
  Thermometer,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { SpiceProduct } from '../../../types';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';

const CURATED_PRODUCT_IMAGE_PRESETS = [
  { label: 'Turmeric Powder', url: '/images/products/sp-3.jpg' },
  { label: 'Cardamom Powder', url: '/images/products/sp-6.jpg' },
  { label: 'Black Pepper', url: '/images/products/sp-7.jpg' },
  { label: 'Kashmiri Chilli', url: '/images/products/sp-1.jpg' },
  { label: 'Basmati Rice', url: '/images/products/rc-1.jpg' },
  { label: 'Biryani Masala', url: '/images/products/sp-4.jpg?v=2' }
];

export const AdminProductsSection: React.FC = () => {
  const { products = [], categories = [], addProduct, updateProduct, deleteProduct } = useApp();
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<SpiceProduct | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('ALL');
  const [stockFilter, setStockFilter] = useState<'ALL' | 'IN_STOCK' | 'OUT_OF_STOCK'>('ALL');

  const startEdit = (prod: SpiceProduct) => {
    setEditingProductId(prod.id);
    setEditForm({ ...prod });
    setIsCreating(false);
  };

  const startCreate = () => {
    const defaultCat = categories[0] || { id: 'cat-1', name: 'Premium Spices & Herbs' };
    const newProductTemplate: SpiceProduct = {
      id: '',
      name: 'Organic Tellicherry Extra Bold Black Pepper',
      botanicalName: 'Piper nigrum L.',
      categoryId: defaultCat.id,
      categoryName: defaultCat.name,
      shortDesc: 'Sun-dried handpicked bold peppercorns from the Malabar Coast with high piperine content.',
      fullDesc: 'Carefully sorted and cleaned through multi-stage magnetic separators and destoners. Meets stringent ASTA cleanliness standards and EU maximum residue limits (MRL).',
      origin: 'Malabar Coast, Kerala, India',
      grade: 'TGSEB (Tellicherry Garbled Special Extra Bold)',
      harvestSeason: 'December - February',
      aromaNotes: ['Pungent', 'Woody', 'Citrus Undertones', 'Warm Resin'],
      heatLevel: 4,
      grindOptions: ['Whole', 'Cracked', 'Coarse', 'Fine Powder'],
      certifications: ['ISO 22000', 'USDA Organic', 'Spices Board of India', 'HACCP'],
      pricePerKgEstimate: 11.50,
      minOrderQtyKg: 50,
      inStock: true,
      featured: true,
      imageUrl: '/images/products/sp-7.jpg',
      essentialOilContent: '3.2% - 4.0% v/w',
      moistureMax: '10.5% max',
      culinaryUses: ['Steak Rubs', 'Global Seasoning Blends', 'Charcuterie & Curing', 'Export Bulk Processing'],
      pairingNotes: 'Cardamom, Clove, Cinnamon, Star Anise, Bay Leaf',
      shelfLife: '24 Months when stored under dry ambient storage'
    };
    setEditForm(newProductTemplate);
    setIsCreating(true);
    setEditingProductId('new');
  };

  const handleSave = () => {
    if (!editForm) return;

    if (isCreating) {
      const { id, ...rest } = editForm;
      addProduct(rest);
    } else if (editingProductId) {
      updateProduct(editingProductId, editForm);
    }

    setEditingProductId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  const handleCancel = () => {
    setEditingProductId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  // Quick In-Stock Toggle
  const toggleStock = (prod: SpiceProduct) => {
    updateProduct(prod.id, { ...prod, inStock: !prod.inStock });
  };

  // Quick Featured Toggle
  const toggleFeatured = (prod: SpiceProduct) => {
    updateProduct(prod.id, { ...prod, featured: !prod.featured });
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.botanicalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.origin.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategoryFilter === 'ALL' || p.categoryId === selectedCategoryFilter || p.categoryName === selectedCategoryFilter;
    const matchesStock = stockFilter === 'ALL' || (stockFilter === 'IN_STOCK' ? p.inStock : !p.inStock);

    return matchesSearch && matchesCategory && matchesStock;
  });

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-[#E4EBE5]">
        <div>
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-[#007832]" />
            <h2 className="text-lg font-bold text-stone-900 font-serif">
              Product Catalog
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1 max-w-2xl">
            Add new products, change photos, update prices, or mark items as in stock or out of stock.
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#007832] text-white text-xs font-semibold rounded-lg hover:bg-[#006028] transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Editor Modal / Drawer */}
      {editForm && (
        <div className="bg-[#FAFDFB] border-2 border-[#007832] rounded-xl p-6 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-[#DFEBE1] pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#007832]" />
              <h3 className="text-sm font-bold text-stone-900">
                {isCreating ? 'Add a New Product' : `Editing: ${editForm.name}`}
              </h3>
            </div>
            <button
              onClick={handleCancel}
              className="p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Name */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Commercial Name</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Kashmiri Chilli Powder"
              />
            </div>

            {/* Botanical Name */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Botanical / Latin Name</label>
              <input
                type="text"
                value={editForm.botanicalName}
                onChange={(e) => setEditForm({ ...editForm, botanicalName: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none italic"
                placeholder="e.g. Capsicum annuum"
              />
            </div>

            {/* Category */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Category Classification</label>
              <select
                value={editForm.categoryId}
                onChange={(e) => {
                  const matchedCat = categories.find(c => c.id === e.target.value);
                  setEditForm({ 
                    ...editForm, 
                    categoryId: e.target.value,
                    categoryName: matchedCat?.name || editForm.categoryName
                  });
                }}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              >
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Origin */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Origin / Agro-Belt</label>
              <input
                type="text"
                value={editForm.origin}
                onChange={(e) => setEditForm({ ...editForm, origin: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Idukki, Kerala, India"
              />
            </div>

            {/* Grade */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Export Grade Specification</label>
              <input
                type="text"
                value={editForm.grade}
                onChange={(e) => setEditForm({ ...editForm, grade: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Grade A Extra Bold / 5000 SHU"
              />
            </div>

            {/* Harvest Season */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Harvest Season</label>
              <input
                type="text"
                value={editForm.harvestSeason}
                onChange={(e) => setEditForm({ ...editForm, harvestSeason: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. November - March"
              />
            </div>

            {/* Price Per Kg */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">FOB Estimate Price ($ / Kg)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold">$</span>
                <input
                  type="number"
                  step="0.10"
                  value={editForm.pricePerKgEstimate}
                  onChange={(e) => setEditForm({ ...editForm, pricePerKgEstimate: parseFloat(e.target.value) || 0 })}
                  className="w-full pl-7 pr-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none font-semibold text-emerald-800"
                />
              </div>
            </div>

            {/* MOQ */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Minimum Order Quantity (Kg)</label>
              <input
                type="number"
                value={editForm.minOrderQtyKg}
                onChange={(e) => setEditForm({ ...editForm, minOrderQtyKg: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            {/* Heat Level */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Pungency / Heat Level (0 - 5)</label>
              <input
                type="number"
                min="0"
                max="5"
                value={editForm.heatLevel}
                onChange={(e) => setEditForm({ ...editForm, heatLevel: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            {/* Short Desc */}
            <div className="md:col-span-3 space-y-1">
              <label className="font-semibold text-stone-700">Short Summary</label>
              <input
                type="text"
                value={editForm.shortDesc}
                onChange={(e) => setEditForm({ ...editForm, shortDesc: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            {/* Full Desc */}
            <div className="md:col-span-3 space-y-1">
              <label className="font-semibold text-stone-700">Detailed Export Specifications</label>
              <textarea
                rows={2}
                value={editForm.fullDesc}
                onChange={(e) => setEditForm({ ...editForm, fullDesc: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            {/* Aroma Notes */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Aroma Notes (Comma separated)</label>
              <input
                type="text"
                value={editForm.aromaNotes.join(', ')}
                onChange={(e) => setEditForm({ 
                  ...editForm, 
                  aromaNotes: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            {/* Essential Oil & Moisture */}
            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Essential Oil Content</label>
              <input
                type="text"
                value={editForm.essentialOilContent}
                onChange={(e) => setEditForm({ ...editForm, essentialOilContent: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. 3.5% - 4.2%"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-stone-700">Max Moisture Allowed</label>
              <input
                type="text"
                value={editForm.moistureMax}
                onChange={(e) => setEditForm({ ...editForm, moistureMax: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. 10.0% max"
              />
            </div>

            {/* Image URL & File Upload */}
            <div className="md:col-span-3 pt-2 border-t border-[#EAEFEA]">
              <AdminImageUploadInput
                label="Primary Product Packaging / Botanical Image"
                value={editForm.imageUrl}
                onChange={(newVal) => setEditForm({ ...editForm, imageUrl: newVal })}
                presets={CURATED_PRODUCT_IMAGE_PRESETS}
                aspectRatioLabel="Square or 4:3 product shot recommended"
                placeholder="https://images.unsplash.com/... or upload image"
                required
              />
            </div>

            {/* Toggles */}
            <div className="md:col-span-3 flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editForm.inStock}
                  onChange={(e) => setEditForm({ ...editForm, inStock: e.target.checked })}
                  className="rounded text-[#007832] focus:ring-[#007832] w-4 h-4"
                />
                <span className="font-semibold text-stone-800 text-xs">Available for Immediate Export Dispatch (In Stock)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editForm.featured}
                  onChange={(e) => setEditForm({ ...editForm, featured: e.target.checked })}
                  className="rounded text-[#007832] focus:ring-[#007832] w-4 h-4"
                />
                <span className="font-semibold text-stone-800 text-xs">Highlight on Homepage Featured Grid</span>
              </label>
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
              <span>{isCreating ? 'Save Botanical SKU' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#E0EBE2] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search by name, botanical or origin..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAFDFB] border border-[#DFE8E0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#007832]"
            />
          </div>

          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#DFE8E0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#007832]"
          >
            <option value="ALL">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value as any)}
            className="px-3 py-2 text-xs bg-white border border-[#DFE8E0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#007832]"
          >
            <option value="ALL">All Stock Status</option>
            <option value="IN_STOCK">In Stock Only</option>
            <option value="OUT_OF_STOCK">Out of Stock</option>
          </select>
        </div>

        <span className="text-xs text-stone-500 font-medium shrink-0">
          Showing {filteredProducts.length} of {products.length} Products
        </span>
      </div>

      {/* Product List Table / Grid */}
      <div className="bg-white rounded-xl border border-[#E0EBE2] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAF8] border-b border-[#E0EBE2] text-stone-600 uppercase font-semibold text-[11px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Spice & Botanical</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Origin & Grade</th>
                <th className="py-3 px-4">FOB Rate / MOQ</th>
                <th className="py-3 px-4">Stock Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEFEA]">
              {filteredProducts.map((prod) => (
                <tr key={prod.id} className="hover:bg-[#F9FCFA] transition-colors">
                  {/* Spice Name & Image */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="w-11 h-11 rounded-lg object-cover border border-stone-200 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-stone-900 truncate">
                          {prod.name}
                        </p>
                        <p className="text-[11px] text-stone-500 italic truncate">
                          {prod.botanicalName}
                        </p>
                        {prod.featured && (
                          <span className="inline-block mt-0.5 text-[9px] px-1.5 py-0.2 bg-amber-100 text-amber-800 font-bold rounded">
                            FEATURED
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-3.5 px-4 text-stone-700">
                    <span className="px-2 py-0.5 bg-[#E8F5EB] text-[#007832] font-semibold text-[11px] rounded-md">
                      {prod.categoryName}
                    </span>
                  </td>

                  {/* Origin & Grade */}
                  <td className="py-3.5 px-4 text-stone-600">
                    <p className="font-medium text-stone-800">{prod.origin}</p>
                    <p className="text-[11px] text-stone-500">{prod.grade}</p>
                  </td>

                  {/* FOB Price / MOQ */}
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-emerald-800 text-sm">
                      ${prod.pricePerKgEstimate.toFixed(2)} <span className="text-[11px] text-stone-500 font-normal">/ kg</span>
                    </p>
                    <p className="text-[11px] text-stone-500">MOQ: {prod.minOrderQtyKg} kg</p>
                  </td>

                  {/* Stock Status Toggle */}
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => toggleStock(prod)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        prod.inStock
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${prod.inStock ? 'bg-emerald-600' : 'bg-stone-400'}`} />
                      <span>{prod.inStock ? 'In Stock' : 'Out of Stock'}</span>
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => startEdit(prod)}
                        className="p-1.5 text-stone-600 hover:text-[#007832] hover:bg-[#F3F8F4] rounded-md transition-colors"
                        title="Edit Spice Details"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${prod.name}" from catalog?`)) {
                            deleteProduct(prod.id);
                          }
                        }}
                        className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Delete SKU"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
