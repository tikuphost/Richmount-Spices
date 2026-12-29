import React, { useState } from 'react';
import { 
  Briefcase, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  CheckCircle2, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  ExternalLink, 
  MapPin, 
  Layers, 
  Calendar,
  X,
  FileText,
  Award,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { CareerOpening, JobApplication } from '../../../types';

export const AdminCareerSection: React.FC = () => {
  const {
    careers = [],
    addCareerOpening,
    updateCareerOpening,
    deleteCareerOpening,
    jobApplications = [],
    updateJobApplicationStatus,
    deleteJobApplication,
    addToast
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'openings' | 'applications'>('openings');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');

  // Modal State for Add / Edit Opening
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOpening, setEditingOpening] = useState<CareerOpening | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    department: 'International Trade & Export',
    location: 'Cochin Export Zone, Kerala, India / Hybrid',
    type: 'Full-time' as CareerOpening['type'],
    experience: '3 - 6 Years',
    description: '',
    responsibilities: '',
    requirements: '',
    perks: ''
  });

  const handleOpenAddModal = () => {
    setEditingOpening(null);
    setFormData({
      title: '',
      department: 'International Trade & Export',
      location: 'Cochin Export Zone, Kerala, India / Hybrid',
      type: 'Full-time',
      experience: '2 - 5 Years',
      description: '',
      responsibilities: 'Oversee export trade operations\nManage overseas client relationships\nTrack port container logistics',
      requirements: 'Bachelor or Master degree in Foreign Trade or related\nProven track record in spice or agri-commodities export\nStrong negotiation & communication skills',
      perks: 'Performance-linked export incentive bonus\nComprehensive family health coverage\nAnnual international trade summit visits (Gulfood Dubai / Anuga Germany)'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (opening: CareerOpening) => {
    setEditingOpening(opening);
    setFormData({
      title: opening.title,
      department: opening.department,
      location: opening.location,
      type: opening.type,
      experience: opening.experience,
      description: opening.description,
      responsibilities: opening.responsibilities.join('\n'),
      requirements: opening.requirements.join('\n'),
      perks: opening.perks.join('\n')
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Please provide a job title.'
      });
      return;
    }

    const payload = {
      title: formData.title.trim(),
      department: formData.department.trim(),
      location: formData.location.trim(),
      type: formData.type,
      experience: formData.experience.trim(),
      description: formData.description.trim() || 'Join our fast-growing global agro-commodity and spice export leadership team.',
      responsibilities: formData.responsibilities.split('\n').map(s => s.trim()).filter(Boolean),
      requirements: formData.requirements.split('\n').map(s => s.trim()).filter(Boolean),
      perks: formData.perks.split('\n').map(s => s.trim()).filter(Boolean)
    };

    if (editingOpening) {
      updateCareerOpening(editingOpening.id, {
        ...payload,
        id: editingOpening.id
      });
    } else {
      addCareerOpening(payload);
    }

    setIsModalOpen(false);
  };

  // Filtered Openings
  const filteredOpenings = careers.filter(op => {
    const matchesSearch = !searchTerm || 
      op.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      op.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      op.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDept = departmentFilter === 'all' || op.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  // Filtered Applications
  const filteredApplications = jobApplications.filter(app => {
    const matchesSearch = !searchTerm ||
      app.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.openingTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.phone.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const uniqueDepartments = Array.from(new Set(careers.map(c => c.department)));

  return (
    <div className="space-y-6">
      {/* Top Banner / Summary Card */}
      <div className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#142419] flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-[#007832]" />
            Careers & Talent Recruitment Desk
          </h2>
          <p className="text-xs text-[#4B6353] mt-0.5">
            Manage public job postings, job requirements, and review incoming candidate applications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeSubTab === 'openings' && (
            <button
              onClick={handleOpenAddModal}
              className="px-4 py-2 bg-[#007832] text-white rounded-xl text-xs font-bold hover:bg-[#006028] transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Post New Position</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub-tab Navigation */}
      <div className="flex items-center gap-2 border-b border-[#DFEAE2] pb-2">
        <button
          onClick={() => setActiveSubTab('openings')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'openings'
              ? 'bg-[#007832] text-white shadow-xs'
              : 'bg-white text-[#4B6353] border border-[#DFEAE2] hover:bg-[#F3F8F4]'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Active Openings ({careers.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('applications')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'applications'
              ? 'bg-[#007832] text-white shadow-xs'
              : 'bg-white text-[#4B6353] border border-[#DFEAE2] hover:bg-[#F3F8F4]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Received Applications ({jobApplications.length})</span>
          {jobApplications.filter(a => a.status === 'New').length > 0 && (
            <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
              {jobApplications.filter(a => a.status === 'New').length} new
            </span>
          )}
        </button>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-[#DFEAE2]">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder={activeSubTab === 'openings' ? 'Search job title, department, city...' : 'Search candidate name, email, opening...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-lg outline-none focus:border-[#007832]"
          />
        </div>

        {activeSubTab === 'openings' && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#4B6353] font-medium">Department:</span>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-lg px-2.5 py-1.5 text-[#142419] outline-none"
            >
              <option value="all">All Departments</option>
              {uniqueDepartments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        )}

        {activeSubTab === 'applications' && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#4B6353] font-medium">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-lg px-2.5 py-1.5 text-[#142419] outline-none"
            >
              <option value="all">All Candidate Statuses</option>
              <option value="New">New</option>
              <option value="Under Review">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Interview Scheduled">Interview Scheduled</option>
              <option value="Hired">Hired</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        )}
      </div>

      {/* SUB-TAB 1: CAREER OPENINGS LIST */}
      {activeSubTab === 'openings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredOpenings.length === 0 ? (
            <div className="col-span-2 bg-white p-12 text-center text-xs text-[#4B6353] rounded-2xl border border-[#DFEAE2]">
              No career openings found. Click "Post New Position" to create one.
            </div>
          ) : (
            filteredOpenings.map((opening) => (
              <div 
                key={opening.id} 
                className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs flex flex-col justify-between hover:border-[#007832]/40 transition-all space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#007832] bg-[#EBF3ED] px-2 py-0.5 rounded-md">
                        {opening.department}
                      </span>
                      <h3 className="text-sm font-bold text-[#142419] mt-1.5">{opening.title}</h3>
                    </div>

                    <span className="text-[11px] font-semibold text-stone-600 bg-stone-100 px-2 py-0.5 rounded-full shrink-0">
                      {opening.type}
                    </span>
                  </div>

                  <p className="text-xs text-[#4B6353] line-clamp-2 leading-relaxed mb-3">
                    {opening.description}
                  </p>

                  <div className="space-y-1 text-xs text-[#4B6353]">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#007832] shrink-0" />
                      <span>{opening.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#007832] shrink-0" />
                      <span>Experience Required: {opening.experience}</span>
                    </div>
                  </div>

                  {/* Highlights tag list */}
                  <div className="mt-3 pt-3 border-t border-[#DFEAE2]/60 flex flex-wrap gap-1.5">
                    <span className="text-[10px] bg-[#F3F8F4] text-[#007832] px-2 py-0.5 rounded">
                      {opening.responsibilities.length} Responsibilities
                    </span>
                    <span className="text-[10px] bg-[#F3F8F4] text-[#007832] px-2 py-0.5 rounded">
                      {opening.requirements.length} Requirements
                    </span>
                    <span className="text-[10px] bg-[#F3F8F4] text-[#007832] px-2 py-0.5 rounded">
                      {opening.perks.length} Perks & Benefits
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#DFEAE2] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-stone-500">
                    ID: {opening.id}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEditModal(opening)}
                      className="px-3 py-1.5 bg-[#F3F8F4] hover:bg-[#E2ECE5] text-[#007832] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete position "${opening.title}"?`)) {
                          deleteCareerOpening(opening.id);
                        }
                      }}
                      className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Opening"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* SUB-TAB 2: APPLICATIONS LIST */}
      {activeSubTab === 'applications' && (
        <div className="bg-white rounded-2xl border border-[#DFEAE2] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAF8] border-b border-[#DFEAE2] text-[#4B6353] uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="p-3.5">Candidate</th>
                  <th className="p-3.5">Applied Position</th>
                  <th className="p-3.5">Experience</th>
                  <th className="p-3.5">Applied Date</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFEAE2]">
                {filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-[#4B6353]">
                      No candidate job applications found.
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map((app) => (
                    <tr key={app.id} className="hover:bg-[#FBFDF9] transition-colors">
                      <td className="p-3.5">
                        <div className="font-bold text-[#142419]">{app.candidateName}</div>
                        <div className="flex items-center gap-3 text-[11px] text-[#4B6353] mt-0.5">
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3 text-[#007832]" />
                            {app.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3 text-[#007832]" />
                            {app.phone}
                          </span>
                        </div>
                        {app.coverLetter && (
                          <p className="text-[11px] text-stone-500 italic mt-1 line-clamp-1">
                            "{app.coverLetter}"
                          </p>
                        )}
                      </td>
                      <td className="p-3.5">
                        <span className="font-semibold text-[#142419]">{app.openingTitle}</span>
                      </td>
                      <td className="p-3.5 font-medium text-stone-700">
                        {app.experienceYears}
                      </td>
                      <td className="p-3.5 text-stone-500 font-mono">
                        {app.appliedDate}
                      </td>
                      <td className="p-3.5">
                        <select
                          value={app.status}
                          onChange={(e) => updateJobApplicationStatus(app.id, e.target.value as any)}
                          className={`text-[11px] font-bold px-2 py-1 rounded-lg border outline-none cursor-pointer ${
                            app.status === 'New'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : app.status === 'Shortlisted'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : app.status === 'Interview Scheduled'
                              ? 'bg-purple-50 text-purple-700 border-purple-200'
                              : app.status === 'Hired'
                              ? 'bg-green-100 text-green-800 border-green-300'
                              : app.status === 'Rejected'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Interview Scheduled">Interview Scheduled</option>
                          <option value="Hired">Hired</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {app.linkedinUrl && (
                            <a
                              href={app.linkedinUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 text-[#007832] hover:bg-[#E2ECE5] rounded-lg transition-colors"
                              title="Open Candidate Profile"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            onClick={() => {
                              if (confirm(`Remove application from ${app.candidateName}?`)) {
                                deleteJobApplication(app.id);
                              }
                            }}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Application"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE / EDIT OPENING MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-[#DFEAE2] my-8 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#DFEAE2] mb-4">
              <h3 className="text-sm font-bold text-[#142419] flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#007832]" />
                {editingOpening ? 'Edit Career Opening' : 'Post New Career Opening'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-stone-400 hover:text-[#142419] rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#142419] font-bold mb-1">Job Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Senior Export Sales Executive"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">Department</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="e.g. International Trade & Logistics"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#142419] font-bold mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Cochin / Hybrid"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">Employment Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Remote / Hybrid">Remote / Hybrid</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">Experience Level</label>
                  <input
                    type="text"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="e.g. 3 - 5 Years"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#142419] font-bold mb-1">Job Summary / Description</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Overview of the mission, team, and day-to-day impact..."
                  className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                />
              </div>

              <div>
                <label className="block text-[#142419] font-bold mb-1">Key Responsibilities (One per line)</label>
                <textarea
                  rows={3}
                  value={formData.responsibilities}
                  onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                  placeholder="Manage client accounts&#10;Coordinate ocean freight dispatch&#10;Verify lab COA and phyto docs"
                  className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                />
              </div>

              <div>
                <label className="block text-[#142419] font-bold mb-1">Candidate Requirements (One per line)</label>
                <textarea
                  rows={3}
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  placeholder="Degree in Foreign Trade or Agriculture&#10;Strong bilingual fluency&#10;Experience with APEDA & Spices Board portals"
                  className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                />
              </div>

              <div>
                <label className="block text-[#142419] font-bold mb-1">Perks & Benefits (One per line)</label>
                <textarea
                  rows={2}
                  value={formData.perks}
                  onChange={(e) => setFormData({ ...formData, perks: e.target.value })}
                  placeholder="Quarterly export bonuses&#10;Health insurance&#10;Annual international trade expos"
                  className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                />
              </div>

              <div className="pt-3 border-t border-[#DFEAE2] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#007832] hover:bg-[#006028] text-white rounded-xl font-bold shadow-xs cursor-pointer"
                >
                  {editingOpening ? 'Save Changes' : 'Publish Position'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
