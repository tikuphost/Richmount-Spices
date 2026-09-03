import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Award,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';

interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
}

export const CareerPage: React.FC = () => {
  const { addToast } = useApp();
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantPortfolio, setApplicantPortfolio] = useState('');
  const [applicantCoverLetter, setApplicantCoverLetter] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const jobs: JobPosition[] = [
    {
      id: 'job-1',
      title: 'Senior Food Science & Analytical QA Chemist',
      department: 'Laboratory & Quality Audits',
      location: 'Colombo Central Lab / Hybrid',
      type: 'Full-Time',
      experience: '5+ Years',
      description: 'Lead HPLC, GC-MS essential oil chromatography assays, microbial testing, and international export safety protocols for certified organic spices.',
      responsibilities: [
        'Supervise Gas Chromatography-Mass Spectrometry (GC-MS) volatile aromatic compound analysis',
        'Direct ISO 22000, HACCP, and USDA Organic annual re-accreditation audits',
        'Formulate pesticide residue screening and aflatoxin suppression parameters'
      ],
      qualifications: [
        'M.Sc. or Ph.D. in Food Chemistry, Analytical Chemistry or Agronomy',
        'Proven track record with spice industry laboratory instrumentation',
        'In-depth knowledge of EU/US FDA import maximum residue limits (MRLs)'
      ]
    },
    {
      id: 'job-2',
      title: 'Master Botanical Blender & Sensory Scientist',
      department: 'Culinary Formulation & R&D',
      location: 'Cochin Spicery & Innovation Kitchen',
      type: 'Full-Time',
      experience: '4+ Years',
      description: 'Design bespoke seasoning matrices, curry powders, rubs, and spice extractives for global Michelin-starred restaurants and food manufacturers.',
      responsibilities: [
        'Develop innovative heat, floral, and pungency spice curves for commercial clients',
        'Lead expert sensory tasting panels evaluating volatile aroma degradation',
        'Collaborate with cryogenic milling operators to standardize particle mesh sizes'
      ],
      qualifications: [
        'Degree in Culinary Arts, Food Science, or certified Sommelier / Master Taster',
        'Passionate palate with deep knowledge of South Asian, Middle Eastern, and Mediterranean spice palettes',
        'Experience in commercial recipe development and scale-up'
      ]
    },
    {
      id: 'job-3',
      title: 'International Agricultural Trade & Export Manager',
      department: 'Global Commerce & Freight Desk',
      location: 'Dubai Commercial Terminal / Rotterdam',
      type: 'Full-Time',
      experience: '3+ Years',
      description: 'Manage ocean freight container shipments, FOB/CIF contracts, customs clearance, and wholesale distributor relations across North America and Europe.',
      responsibilities: [
        'Negotiate bulk spice contracts with multinational retail chains and food packers',
        'Coordinate phytosanitary certification and maritime container logistics',
        'Represent Richmount Spices at international food expositions (Gulfood, SIAL, Anuga)'
      ],
      qualifications: [
        'B.A./B.S. in International Trade, Supply Chain Logistics, or Business Administration',
        'Fluency in English and either German, French, or Arabic',
        'Strong knowledge of Incoterms 2020 and maritime bill of lading protocols'
      ]
    }
  ];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#007832', '#76BD1F', '#4A9A6B']
        });
      } catch {}

      addToast({
        type: 'success',
        title: 'Candidacy Dossier Received',
        message: `Thank you, ${applicantName}! Your application for ${selectedJob?.title} has been routed to our People & Culture team.`
      });
    }, 1000);
  };

  return (
    <div className="py-12 bg-[#FBFDF9] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5 text-[#76BD1F]" />
            Careers at Richmount
          </div>
          <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142419]">
            Join Our Global Botanical & Agronomy Vanguard
          </h1>
          <p className="text-sm sm:text-base text-[#4B6353]">
            Be part of a worldwide team dedicated to unadulterated spice integrity, biodynamic agroforestry, and ethical grower prosperity.
          </p>
        </div>

        {/* Positions List */}
        <div className="space-y-6">
          <h2 className="font-serif-title text-2xl font-bold text-[#142419]">
            Current Open Roles ({jobs.length})
          </h2>

          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-[#DFEAE2] p-6 shadow-xs hover:border-[#007832] transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#007832] uppercase tracking-wider block mb-1">
                      {job.department}
                    </span>
                    <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                      {job.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-[#4B6353]">
                    <span className="flex items-center gap-1 bg-[#F3F8F4] px-2.5 py-1 rounded-md">
                      <MapPin className="w-3 h-3 text-[#76BD1F]" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1 bg-[#F3F8F4] px-2.5 py-1 rounded-md">
                      <Clock className="w-3 h-3 text-[#007832]" />
                      {job.type}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#4B6353] leading-relaxed">
                  {job.description}
                </p>

                <div className="pt-3 border-t border-[#DFEAE2] flex items-center justify-between">
                  <span className="text-xs text-[#4A9A6B] font-semibold">
                    Experience Requirement: {job.experience}
                  </span>

                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setIsSubmitted(false);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#007832] hover:bg-[#76BD1F] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>View & Apply</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Modal */}
        <AnimatePresence>
          {selectedJob && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#DFEAE2] relative p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-start justify-between border-b border-[#DFEAE2] pb-4">
                  <div>
                    <span className="text-xs font-semibold text-[#007832] uppercase">
                      {selectedJob.department} • {selectedJob.location}
                    </span>
                    <h3 className="font-serif-title text-2xl font-bold text-[#142419] mt-1">
                      {selectedJob.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="px-3 py-1 text-xs font-semibold text-[#4B6353] hover:text-[#142419] rounded-lg bg-[#F3F8F4] cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#007832] text-white mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-[#76BD1F]" />
                    </div>
                    <h4 className="font-serif-title text-xl font-bold text-[#142419]">
                      Application Successfully Transmitted!
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4B6353] max-w-md mx-auto">
                      Our hiring committee reviews applications within 3 business days. If selected, our HR team will contact you at {applicantEmail}.
                    </p>
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="px-6 py-2.5 rounded-lg bg-[#007832] text-white text-xs font-bold"
                    >
                      Return to Careers
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApply} className="space-y-4">
                    <div className="bg-[#F3F8F4] p-4 rounded-xl space-y-2 text-xs text-[#4B6353]">
                      <span className="font-bold text-[#007832] uppercase block">Key Responsibilities:</span>
                      <ul className="list-disc pl-4 space-y-1">
                        {selectedJob.responsibilities.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#142419] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={applicantName}
                          onChange={(e) => setApplicantName(e.target.value)}
                          placeholder="Dr. Samantha Cruz"
                          className="w-full px-3.5 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#142419] mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          placeholder="samantha.cruz@agro.edu"
                          className="w-full px-3.5 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#142419] mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={applicantPhone}
                          onChange={(e) => setApplicantPhone(e.target.value)}
                          placeholder="+1 (555) 349-2910"
                          className="w-full px-3.5 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#142419] mb-1">
                          LinkedIn Profile / Research Portfolio Link
                        </label>
                        <input
                          type="url"
                          value={applicantPortfolio}
                          onChange={(e) => setApplicantPortfolio(e.target.value)}
                          placeholder="https://linkedin.com/in/..."
                          className="w-full px-3.5 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#142419] mb-1">
                        Cover Note & Agronomy / Food Safety Experience Summary
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={applicantCoverLetter}
                        onChange={(e) => setApplicantCoverLetter(e.target.value)}
                        placeholder="Briefly describe your familiarity with botanical quality control or wholesale spice logistics..."
                        className="w-full px-3.5 py-2 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] outline-none"
                      />
                    </div>

                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 px-6 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white font-bold text-xs sm:text-sm shadow-md transition-colors cursor-pointer"
                      >
                        {isSubmitting ? 'Transmitting Candidacy...' : 'Submit Application'}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
