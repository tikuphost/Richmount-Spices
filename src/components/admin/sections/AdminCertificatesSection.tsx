import React, { useState } from 'react';
import { 
  Award, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  ShieldCheck, 
  Building
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { Certificate } from '../../../types';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';

const CURATED_CERTIFICATE_PRESETS = [
  { label: 'ISO 22000 Certificate', url: '/images/certificates/cert-iso.svg' },
  { label: 'HACCP Document', url: '/images/certificates/cert-haccp.svg' },
  { label: 'Spice Board Seal', url: '/images/certificates/cert-spices-board.svg' }
];

export const AdminCertificatesSection: React.FC = () => {
  const { certificates = [], addCertificate, updateCertificate, deleteCertificate } = useApp();
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Certificate | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const startEdit = (cert: Certificate) => {
    setEditingCertId(cert.id);
    setEditForm({ ...cert });
    setIsCreating(false);
  };

  const startCreate = () => {
    const newTemplate: Certificate = {
      id: '',
      title: 'BRCGS Global Food Safety Standard (Issue 9)',
      issuingBody: 'British Retail Consortium Global Standards',
      validUntil: '2028-12-31',
      issueDate: new Date().toISOString().split('T')[0],
      credentialId: 'BRC-2026-RM-9842',
      badgeCode: 'GFSI Benchmarked',
      scope: 'Spice processing, grinding, sterilization & packaging',
      verificationUrl: 'https://www.brcgs.com/directory',
      status: 'Active',
      description: 'Grade AA certified processing facility complying with strict GFSI global benchmark requirements for spice packaging and distribution.'
    };
    setEditForm(newTemplate);
    setIsCreating(true);
    setEditingCertId('new');
  };

  const handleSave = () => {
    if (!editForm) return;

    if (isCreating) {
      const { id, ...rest } = editForm;
      addCertificate(rest);
    } else if (editingCertId) {
      updateCertificate(editingCertId, editForm);
    }

    setEditingCertId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-[#E0EBE2] shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#007832]" />
            <h2 className="text-lg font-bold text-stone-900 font-serif">
              Export Compliance & Quality Certifications
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1 max-w-2xl">
            Manage your verified international food safety standards, lab testing accreditations, and regulatory compliance certificates.
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#007832] text-white text-xs font-semibold rounded-lg hover:bg-[#006028] transition-colors shadow-xs shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Certificate</span>
        </button>
      </div>

      {/* Editor Modal */}
      {editForm && (
        <div className="bg-[#FAFDFB] border-2 border-[#007832] rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#DFEBE1] pb-3">
            <h3 className="text-sm font-bold text-stone-900 uppercase">
              {isCreating ? 'Add New Certificate' : `Edit: ${editForm.title}`}
            </h3>
            <button onClick={() => setEditForm(null)} className="p-1 text-stone-400 hover:text-stone-700">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="md:col-span-2">
              <label className="font-semibold text-stone-700">Certification Name / Standard</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Issuing Body / Authority</label>
              <input
                type="text"
                value={editForm.issuingBody}
                onChange={(e) => setEditForm({ ...editForm, issuingBody: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Credential ID / Reg. Number</label>
              <input
                type="text"
                value={editForm.credentialId}
                onChange={(e) => setEditForm({ ...editForm, credentialId: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Valid Until Date</label>
              <input
                type="text"
                value={editForm.validUntil}
                onChange={(e) => setEditForm({ ...editForm, validUntil: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="YYYY-MM-DD or Ongoing"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Badge Code</label>
              <input
                type="text"
                value={editForm.badgeCode}
                onChange={(e) => setEditForm({ ...editForm, badgeCode: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. ISO 22000"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold text-stone-700">Scope & Standards Description</label>
              <textarea
                rows={2}
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 pt-2 border-t border-[#EAEFEA]">
              <AdminImageUploadInput
                label="Certificate Seal / Audit Document Image"
                value={editForm.certificateImageUrl || ''}
                onChange={(newVal) => setEditForm({ ...editForm, certificateImageUrl: newVal })}
                presets={CURATED_CERTIFICATE_PRESETS}
                aspectRatioLabel="Square badge or A4 document scan"
                placeholder="https://... or upload certificate image"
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
              <span>Save Certificate</span>
            </button>
          </div>
        </div>
      )}

      {/* Grid of Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="bg-white rounded-xl border border-[#E0EBE2] p-5 shadow-xs hover:border-[#007832]/40 transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-[#E8F5EB] text-[#007832] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>

                <span className="px-2.5 py-0.5 bg-[#007832] text-white text-[10px] font-bold rounded-full">
                  {cert.badgeCode}
                </span>
              </div>

              <h4 className="font-bold text-stone-900 text-sm font-serif mt-3">
                {cert.title}
              </h4>

              <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-1">
                <Building className="w-3 h-3 text-stone-400" />
                <span>{cert.issuingBody}</span>
              </p>

              <p className="text-xs text-stone-600 mt-2 line-clamp-3">
                {cert.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[#EAEFEA] flex items-center justify-between text-xs">
              <div>
                <p className="text-[10px] text-stone-400 font-mono">Reg: {cert.credentialId}</p>
                <p className="text-[10px] text-emerald-800 font-semibold">Valid: {cert.validUntil}</p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => startEdit(cert)}
                  className="p-1.5 text-stone-600 hover:text-[#007832] rounded cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                {certificates.length > 1 && (
                  <button
                    onClick={() => {
                      if (confirm(`Delete certificate "${cert.title}"?`)) {
                        deleteCertificate(cert.id);
                      }
                    }}
                    className="p-1.5 text-stone-400 hover:text-red-600 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
