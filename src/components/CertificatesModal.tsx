import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Award, 
  ShieldCheck, 
  Maximize2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Certificate } from '../types';

export const CertificatesModal: React.FC = () => {
  const { isCertModalOpen, setIsCertModalOpen, certificates } = useApp();
  const [selectedCert, setSelectedCert] = useState<Certificate>(certificates[0] || {} as Certificate);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  if (!isCertModalOpen) return null;

  // Active certificate fallback
  const activeCert = selectedCert?.id ? selectedCert : certificates[0];
  const certificateImage = activeCert?.certificateImageUrl || 
    'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1200&q=85';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-[#DFEAE2] relative flex flex-col justify-between"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#DFEAE2] flex items-center justify-between bg-[#FBFDF9] sticky top-0 z-20">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#007832] text-white flex items-center justify-center shadow-xs">
              <Award className="w-5 h-5 text-[#76BD1F]" />
            </div>
            <div>
              <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-[#142419]">
                Verified Quality & Organic Accreditations
              </h3>
              <p className="text-xs sm:text-sm text-[#4B6353]">
                Third-Party Audited Food Safety, Non-GMO & Religious Certifications
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCertModalOpen(false)}
            className="w-9 h-9 rounded-full bg-white hover:bg-[#E2ECE5] text-[#142419] flex items-center justify-center transition-colors border border-[#DFEAE2] cursor-pointer"
            aria-label="Close Certificates Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body: 2-Column Split */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-y-auto max-h-[calc(92vh-88px)]">
          
          {/* Left Column: Accreditation Standards List (Maintained exactly as requested) */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[560px] overflow-y-auto pr-1.5">
            <span className="text-[11px] font-bold text-[#007832] uppercase tracking-wider block mb-2">
              SELECT ACCREDITATION STANDARD:
            </span>
            {certificates.map((cert) => {
              const isSelected = activeCert.id === cert.id;
              return (
                <button
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#007832] text-white border-[#007832] shadow-md shadow-[#007832]/20'
                      : 'bg-[#FBFDF9] hover:bg-[#F3F8F4] text-[#142419] border-[#DFEAE2]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                      isSelected ? 'bg-[#76BD1F] text-[#142419]' : 'bg-[#E2ECE5] text-[#007832]'
                    }`}>
                      {cert.badgeCode}
                    </span>
                    <span className={`text-[11px] font-semibold ${isSelected ? 'text-[#A9D2BB]' : 'text-[#4A9A6B]'}`}>
                      {cert.status}
                    </span>
                  </div>
                  <h4 className="font-serif-title font-bold text-sm leading-snug line-clamp-2">
                    {cert.title}
                  </h4>
                  <p className={`text-xs line-clamp-1 mt-1 ${isSelected ? 'text-[#E2ECE5]' : 'text-[#4B6353]'}`}>
                    {cert.issuingBody}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Clean Certificate Image Showcase (Information, Compliance summary & audit links removed) */}
          <div className="lg:col-span-7 bg-[#FBFDF9] p-6 rounded-2xl border border-[#DFEAE2] flex flex-col justify-between space-y-4 min-h-[460px]">
            
            {/* Title Bar */}
            <div className="flex items-center justify-between border-b border-[#DFEAE2] pb-3">
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#007832] text-[#A9D2BB] text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#76BD1F]" />
                  {activeCert.badgeCode}
                </div>
                <h4 className="font-serif-title text-base sm:text-lg font-bold text-[#142419] line-clamp-1">
                  {activeCert.title}
                </h4>
              </div>

              {/* Enlarge Document Button */}
              <button
                onClick={() => setIsZoomed(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#E2ECE5] border border-[#DFEAE2] text-[#007832] text-xs font-semibold shadow-2xs transition-all cursor-pointer hover:scale-105"
                title="Enlarge Certificate"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Enlarge</span>
              </button>
            </div>

            {/* Certificate Document Full Display Frame */}
            <div 
              onClick={() => setIsZoomed(true)}
              className="relative flex-1 min-h-[380px] sm:min-h-[440px] rounded-xl overflow-hidden border border-[#DFEAE2] bg-white shadow-sm hover:shadow-md transition-all duration-300 group flex items-center justify-center p-3 cursor-zoom-in"
            >
              <img
                src={certificateImage}
                alt={`${activeCert.title} Official Certificate`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* Hover overlay prompt */}
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-xs text-white text-xs font-medium shadow-md">
                  Click to View Full Resolution
                </span>
              </div>
            </div>

            {/* Minimal Footer Tag */}
            <div className="pt-2 flex items-center justify-between text-xs text-[#4B6353]">
              <span className="font-mono text-[11px]">Credential ID: <strong className="text-[#007832]">{activeCert.credentialId}</strong></span>
              <span>Audit Body: <strong className="text-[#142419]">{activeCert.issuingBody}</strong></span>
            </div>

          </div>

        </div>
      </motion.div>

      {/* Lightbox / Fullscreen Image Zoom Modal */}
      <AnimatePresence>
        {isZoomed && (
          <div 
            className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setIsZoomed(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative max-w-4xl max-h-[92vh] w-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsZoomed(false)}
                className="absolute -top-12 right-0 p-2 rounded-full bg-white/20 hover:bg-white text-white hover:text-black transition-all cursor-pointer"
                aria-label="Close enlarged view"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="bg-white p-2 rounded-2xl shadow-2xl overflow-hidden max-h-[85vh]">
                <img
                  src={certificateImage}
                  alt={`${activeCert.title} Full Certificate`}
                  referrerPolicy="no-referrer"
                  className="max-h-[80vh] w-auto object-contain rounded-lg"
                />
              </div>

              <p className="text-white/90 text-sm font-medium mt-3 text-center">
                {activeCert.title} • {activeCert.issuingBody} (ID: {activeCert.credentialId})
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
