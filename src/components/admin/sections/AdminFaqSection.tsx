import React, { useState } from 'react';
import { 
  HelpCircle, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Search
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { FAQItem } from '../../../types';

export const AdminFaqSection: React.FC = () => {
  const { faqs = [], addFAQ, updateFAQ, deleteFAQ } = useApp();
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<FAQItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const startEdit = (faq: FAQItem) => {
    setEditingFaqId(faq.id);
    setEditForm({ ...faq });
    setIsCreating(false);
  };

  const startCreate = () => {
    const newTemplate: FAQItem = {
      id: '',
      question: 'What are the fumigation and phytosanitary certificate procedures?',
      answer: 'All containerized spice shipments undergo quarantine fumigation (Methyl Bromide / Aluminium Phosphide) with phytosanitary certificates issued by the Ministry of Agriculture, Government of India.',
      category: 'Shipping & Compliance',
      featured: true
    };
    setEditForm(newTemplate);
    setIsCreating(true);
    setEditingFaqId('new');
  };

  const handleSave = () => {
    if (!editForm) return;

    if (isCreating) {
      const { id, ...rest } = editForm;
      addFAQ(rest);
    } else if (editingFaqId) {
      updateFAQ(editingFaqId, editForm);
    }

    setEditingFaqId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  const filteredFaqs = faqs.filter(f =>
    f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-[#E0EBE2] shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#007832]" />
            <h2 className="text-lg font-bold text-stone-900 font-serif">
              Export FAQ & Trade Guidance Desk
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1 max-w-2xl">
            Update frequently asked buyer questions covering minimum order quantities, private labeling, lead times, sample dispatches, and container stuffing.
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#007832] text-white text-xs font-semibold rounded-lg hover:bg-[#006028] transition-colors shadow-xs shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add FAQ</span>
        </button>
      </div>

      {/* Editor Modal */}
      {editForm && (
        <div className="bg-[#FAFDFB] border-2 border-[#007832] rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#DFEBE1] pb-3">
            <h3 className="text-sm font-bold text-stone-900 uppercase">
              {isCreating ? 'Add Trade FAQ' : 'Edit Trade FAQ'}
            </h3>
            <button onClick={() => setEditForm(null)} className="p-1 text-stone-400 hover:text-stone-700">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-stone-700">Category Tag</label>
              <input
                type="text"
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Orders & MOQ / Quality / Shipping"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold text-stone-700">Question</label>
              <input
                type="text"
                value={editForm.question}
                onChange={(e) => setEditForm({ ...editForm, question: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none font-medium"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold text-stone-700">Detailed Answer</label>
              <textarea
                rows={3}
                value={editForm.answer}
                onChange={(e) => setEditForm({ ...editForm, answer: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-[#DFEBE1]">
            <button
              onClick={() => setEditForm(null)}
              className="px-4 py-2 border border-stone-300 text-stone-600 rounded-lg text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-[#007832] text-white rounded-lg text-xs font-semibold hover:bg-[#006028] flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save FAQ</span>
            </button>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          placeholder="Search FAQs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#DFE8E0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#007832]"
        />
      </div>

      {/* FAQ Items Accordion-like List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq) => (
          <div
            key={faq.id}
            className="bg-white rounded-xl border border-[#E0EBE2] p-4 shadow-xs hover:border-[#007832]/40 transition-all flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] px-2 py-0.5 bg-[#E8F5EB] text-[#007832] font-bold rounded">
                {faq.category}
              </span>
              <h4 className="font-bold text-stone-900 text-sm">
                {faq.question}
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>

            <div className="flex items-center gap-1 shrink-0 pt-1">
              <button
                onClick={() => startEdit(faq)}
                className="p-1.5 text-stone-600 hover:text-[#007832] hover:bg-stone-50 rounded cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              {faqs.length > 1 && (
                <button
                  onClick={() => {
                    if (confirm('Delete this FAQ question?')) {
                      deleteFAQ(faq.id);
                    }
                  }}
                  className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
