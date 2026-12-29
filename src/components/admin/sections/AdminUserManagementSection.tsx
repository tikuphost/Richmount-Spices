import React, { useState } from 'react';
import { 
  ShieldCheck, 
  UserPlus, 
  Key, 
  Lock, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  User, 
  Mail, 
  Shield, 
  Eye, 
  EyeOff, 
  X, 
  AlertCircle, 
  Check, 
  Award,
  Users,
  Search,
  UserX,
  AlertTriangle,
  Ban,
  UserCheck,
  Building,
  MapPin,
  Globe,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { AdminAccount, User as UserType } from '../../../types';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';

const CURATED_AVATAR_PRESETS = [
  { label: 'Managing Director', url: '/images/avatars/avatar-1.svg' },
  { label: 'Export Specialist', url: '/images/avatars/avatar-2.svg' },
  { label: 'Culinary Chef', url: '/images/avatars/avatar-3.svg' },
  { label: 'Quality Lead', url: '/images/avatars/avatar-4.svg' },
  { label: 'Trade Partner', url: '/images/avatars/avatar-5.svg' }
];

export const AdminUserManagementSection: React.FC = () => {
  const {
    adminAccounts = [],
    activeAdminAccount,
    createAdminAccount,
    updateAdminAccount,
    deleteAdminAccount,
    changeAdminPassword,
    usersList = [],
    updateUserStatus,
    updateUserRole,
    deleteUser,
    createUser,
    addToast
  } = useApp();

  // Active top tab: Community Viewers vs Admin Staff
  const [activeTab, setActiveTab] = useState<'viewers' | 'admins'>('viewers');

  // Password Change State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPass, setShowOldPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);

  // Admin Account Modal State
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [editingAdminAccount, setEditingAdminAccount] = useState<AdminAccount | null>(null);
  const [adminFormData, setAdminFormData] = useState({
    userId: '',
    name: '',
    email: '',
    password: '',
    role: 'export_manager' as AdminAccount['role'],
    title: '',
    avatar: '/images/avatars/avatar-1.svg',
    active: true
  });

  // Viewer / Community User State
  const [viewerSearchTerm, setViewerSearchTerm] = useState('');
  const [viewerStatusFilter, setViewerStatusFilter] = useState<'all' | 'active' | 'pending' | 'suspended' | 'blocked'>('all');
  const [isViewerModalOpen, setIsViewerModalOpen] = useState(false);
  const [editingViewerUser, setEditingViewerUser] = useState<UserType | null>(null);
  const [viewerFormData, setViewerFormData] = useState<Partial<UserType>>({
    name: '',
    email: '',
    company: '',
    country: 'United States',
    role: 'blog_contributor',
    status: 'active',
    avatar: '/images/avatars/avatar-6.svg',
    phone: '',
    website: ''
  });

  // Open Admin Add/Edit
  const handleOpenAdminAdd = () => {
    setEditingAdminAccount(null);
    setAdminFormData({
      userId: '',
      name: '',
      email: '',
      password: '',
      role: 'export_manager',
      title: 'Export Trade Specialist',
      avatar: '/images/avatars/avatar-2.svg',
      active: true
    });
    setIsAdminModalOpen(true);
  };

  const handleOpenAdminEdit = (account: AdminAccount) => {
    setEditingAdminAccount(account);
    setAdminFormData({
      userId: account.userId,
      name: account.name,
      email: account.email,
      password: '',
      role: account.role,
      title: account.title,
      avatar: account.avatar,
      active: account.active
    });
    setIsAdminModalOpen(true);
  };

  const handleSaveAdminAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminFormData.userId.trim() || !adminFormData.name.trim()) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Please fill in Admin User ID and Name.'
      });
      return;
    }

    if (!editingAdminAccount && adminFormData.password.trim().length < 6) {
      addToast({
        type: 'error',
        title: 'Password Required',
        message: 'New admin accounts require a password of at least 6 characters.'
      });
      return;
    }

    if (editingAdminAccount) {
      const updates: Partial<AdminAccount> = {
        userId: adminFormData.userId.trim(),
        name: adminFormData.name.trim(),
        email: adminFormData.email.trim(),
        role: adminFormData.role,
        title: adminFormData.title.trim(),
        avatar: adminFormData.avatar.trim(),
        active: adminFormData.active
      };
      if (adminFormData.password.trim()) {
        updates.password = adminFormData.password.trim();
      }
      updateAdminAccount(editingAdminAccount.id, updates);
    } else {
      createAdminAccount({
        userId: adminFormData.userId.trim(),
        name: adminFormData.name.trim(),
        email: adminFormData.email.trim(),
        password: adminFormData.password.trim(),
        role: adminFormData.role,
        title: adminFormData.title.trim(),
        avatar: adminFormData.avatar.trim(),
        active: adminFormData.active
      });
    }

    setIsAdminModalOpen(false);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Please provide both current and new passwords.'
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      addToast({
        type: 'error',
        title: 'Mismatch',
        message: 'New password and confirmation do not match.'
      });
      return;
    }

    const success = await changeAdminPassword(oldPassword, newPassword);
    if (success) {
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  // Open Viewer Add/Edit
  const handleOpenViewerAdd = () => {
    setEditingViewerUser(null);
    setViewerFormData({
      name: '',
      email: '',
      company: '',
      country: 'United States',
      role: 'blog_contributor',
      status: 'active',
      avatar: '/images/avatars/avatar-6.svg',
      phone: '',
      website: ''
    });
    setIsViewerModalOpen(true);
  };

  const handleOpenViewerEdit = (u: UserType) => {
    setEditingViewerUser(u);
    setViewerFormData({ ...u });
    setIsViewerModalOpen(true);
  };

  const handleSaveViewerUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!viewerFormData.name?.trim() || !viewerFormData.email?.trim()) {
      addToast({
        type: 'error',
        title: 'Missing Fields',
        message: 'Name and Email are required.'
      });
      return;
    }

    if (editingViewerUser) {
      if (viewerFormData.status && viewerFormData.status !== editingViewerUser.status) {
        updateUserStatus(editingViewerUser.id, viewerFormData.status);
      }
      if (viewerFormData.role && viewerFormData.role !== editingViewerUser.role) {
        updateUserRole(editingViewerUser.id, viewerFormData.role);
      }
      addToast({
        type: 'success',
        title: 'User Updated',
        message: `Profile and permissions for ${viewerFormData.name} saved successfully.`
      });
    } else {
      createUser({
        name: viewerFormData.name.trim(),
        email: viewerFormData.email.trim(),
        role: viewerFormData.role || 'blog_contributor',
        company: viewerFormData.company?.trim() || '',
        country: viewerFormData.country?.trim() || 'Global',
        avatar: viewerFormData.avatar?.trim() || '/images/avatars/avatar-6.svg',
        status: viewerFormData.status || 'active',
        phone: viewerFormData.phone?.trim() || '',
        website: viewerFormData.website?.trim() || '',
        savedLots: [],
        viewedLots: []
      });
    }

    setIsViewerModalOpen(false);
  };

  // Filter Viewers
  const pendingViewersCount = usersList.filter(u => u.status === 'pending').length;
  const activeViewersCount = usersList.filter(u => !u.status || u.status === 'active').length;
  const suspendedViewersCount = usersList.filter(u => u.status === 'suspended' || u.status === 'blocked').length;

  const filteredViewers = usersList.filter(u => {
    const userStatus = u.status || 'active';
    if (viewerStatusFilter !== 'all') {
      if (viewerStatusFilter === 'suspended') {
        if (userStatus !== 'suspended' && userStatus !== 'blocked') return false;
      } else if (userStatus !== viewerStatusFilter) {
        return false;
      }
    }

    const q = viewerSearchTerm.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.company && u.company.toLowerCase().includes(q)) ||
      (u.country && u.country.toLowerCase().includes(q)) ||
      u.role.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#142419] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#007832]" />
            User Moderation & Access Control
          </h2>
          <p className="text-xs text-[#4B6353] mt-0.5">
            Approve, suspend, block, and manage blog contributors, trade buyers, viewers, and administrative staff.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'viewers' ? (
            <button
              onClick={handleOpenViewerAdd}
              className="px-4 py-2 bg-[#007832] text-white rounded-xl text-xs font-bold hover:bg-[#006028] transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Register User / Contributor</span>
            </button>
          ) : (
            <button
              onClick={handleOpenAdminAdd}
              className="px-4 py-2 bg-[#007832] text-white rounded-xl text-xs font-bold hover:bg-[#006028] transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Admin Account</span>
            </button>
          )}
        </div>
      </div>

      {/* Primary Section Switcher */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
        <button
          onClick={() => setActiveTab('viewers')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'viewers'
              ? 'bg-[#007832] text-white shadow-xs'
              : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Community & Blog Authors ({usersList.length})</span>
          {pendingViewersCount > 0 && (
            <span className="px-1.5 py-0.2 bg-amber-400 text-stone-900 rounded-full text-[10px] font-bold">
              {pendingViewersCount} pending
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('admins')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'admins'
              ? 'bg-[#007832] text-white shadow-xs'
              : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Admin Staff & Credentials ({adminAccounts.length})</span>
        </button>
      </div>

      {/* TAB 1: COMMUNITY & BLOG VIEWERS / CONTRIBUTORS */}
      {activeTab === 'viewers' && (
        <div className="space-y-4">
          {/* Controls: Filter & Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200">
              <button
                onClick={() => setViewerStatusFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewerStatusFilter === 'all'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                All Users ({usersList.length})
              </button>
              <button
                onClick={() => setViewerStatusFilter('pending')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewerStatusFilter === 'pending'
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-amber-700 hover:bg-amber-100/50'
                }`}
              >
                <Clock className="w-3 h-3" />
                <span>Pending ({pendingViewersCount})</span>
              </button>
              <button
                onClick={() => setViewerStatusFilter('active')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewerStatusFilter === 'active'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>Active ({activeViewersCount})</span>
              </button>
              <button
                onClick={() => setViewerStatusFilter('suspended')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewerStatusFilter === 'suspended'
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Ban className="w-3 h-3" />
                <span>Suspended / Blocked ({suspendedViewersCount})</span>
              </button>
            </div>

            <div className="relative max-w-sm w-full">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search by name, email, company, role..."
                value={viewerSearchTerm}
                onChange={(e) => setViewerSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#DFE8E0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#007832]"
              />
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-2xl border border-[#DFEAE2] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAF8] border-b border-[#DFEAE2] text-[#4B6353] uppercase font-bold text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3.5">User / Contributor Profile</th>
                    <th className="p-3.5">Assigned Role</th>
                    <th className="p-3.5">Company / Country</th>
                    <th className="p-3.5">Account Status</th>
                    <th className="p-3.5 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFEAE2]">
                  {filteredViewers.map((user) => {
                    const userStatus = user.status || 'active';

                    return (
                      <tr key={user.id} className="hover:bg-[#FBFDF9] transition-colors">
                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={user.avatar || '/images/avatars/avatar-6.svg'}
                              alt={user.name}
                              referrerPolicy="no-referrer"
                              className="w-9 h-9 rounded-full object-cover border border-[#DFEAE2] shrink-0"
                            />
                            <div>
                              <div className="font-bold text-[#142419] flex items-center gap-1.5">
                                <span>{user.name}</span>
                              </div>
                              <div className="text-[11px] text-[#4B6353]">{user.email}</div>
                            </div>
                          </div>
                        </td>

                        <td className="p-3.5">
                          <select
                            value={user.role}
                            onChange={(e) => updateUserRole(user.id, e.target.value as any)}
                            className="text-[11px] font-semibold bg-stone-50 border border-stone-300 rounded px-2 py-1 outline-none focus:border-[#007832]"
                          >
                            <option value="blog_contributor">Blog Contributor (Culinary / Agronomist)</option>
                            <option value="viewer">Viewer (Community Member)</option>
                            <option value="b2b_client">B2B Trade Buyer</option>
                            <option value="farmer_partner">Origin Farmer Partner</option>
                            <option value="export_manager">Export QA Manager</option>
                            <option value="super_admin">Super Administrator</option>
                          </select>
                        </td>

                        <td className="p-3.5">
                          <div className="font-medium text-stone-900">{user.company || 'Individual / Culinary'}</div>
                          <div className="text-[11px] text-stone-500">{user.country || 'Global'}</div>
                        </td>

                        <td className="p-3.5">
                          <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            userStatus === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : userStatus === 'pending'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : userStatus === 'suspended'
                              ? 'bg-orange-50 text-orange-700 border border-orange-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              userStatus === 'active' ? 'bg-emerald-500' :
                              userStatus === 'pending' ? 'bg-amber-500' :
                              userStatus === 'suspended' ? 'bg-orange-500' : 'bg-red-500'
                            }`} />
                            {userStatus.toUpperCase()}
                          </span>
                        </td>

                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Approve / Activate Button */}
                            {userStatus !== 'active' && (
                              <button
                                onClick={() => updateUserStatus(user.id, 'active')}
                                className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                                title="Approve & Activate User"
                              >
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Approve</span>
                              </button>
                            )}

                            {/* Suspend Button */}
                            {userStatus === 'active' && (
                              <button
                                onClick={() => updateUserStatus(user.id, 'suspended')}
                                className="px-2.5 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                                title="Suspend User Account"
                              >
                                <Ban className="w-3.5 h-3.5 text-amber-600" />
                                <span>Suspend</span>
                              </button>
                            )}

                            {/* Block Button */}
                            {userStatus !== 'blocked' && (
                              <button
                                onClick={() => updateUserStatus(user.id, 'blocked')}
                                className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
                                title="Block User"
                              >
                                <UserX className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {/* Edit Button */}
                            <button
                              onClick={() => handleOpenViewerEdit(user)}
                              className="p-1.5 text-[#007832] hover:bg-[#E2ECE5] rounded transition-colors cursor-pointer"
                              title="Edit User Details"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete Button */}
                            {usersList.length > 1 && (
                              <button
                                onClick={() => {
                                  if (confirm(`Permanently delete user ${user.name} (${user.email})?`)) {
                                    deleteUser(user.id);
                                  }
                                }}
                                className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
                                title="Delete User"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredViewers.length === 0 && (
              <div className="p-8 text-center text-stone-500 text-xs">
                No users found matching current filters.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ADMIN STAFF & CREDENTIALS */}
      {activeTab === 'admins' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Accounts Table (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#DFEAE2] shadow-xs overflow-hidden">
            <div className="p-4 border-b border-[#DFEAE2] flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#007832] flex items-center gap-2">
                <User className="w-4 h-4" />
                Registered Admin Accounts ({adminAccounts.length})
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAF8] border-b border-[#DFEAE2] text-[#4B6353] uppercase font-bold text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3.5">Admin Profile</th>
                    <th className="p-3.5">User ID / Username</th>
                    <th className="p-3.5">Role / Title</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Last Active</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFEAE2]">
                  {adminAccounts.map((account) => {
                    const isActiveSelf = activeAdminAccount?.id === account.id;

                    return (
                      <tr key={account.id} className={`hover:bg-[#FBFDF9] transition-colors ${isActiveSelf ? 'bg-[#EBF3ED]/40' : ''}`}>
                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={account.avatar}
                              alt={account.name}
                              className="w-9 h-9 rounded-full object-cover border border-[#DFEAE2] shrink-0"
                            />
                            <div>
                              <div className="font-bold text-[#142419] flex items-center gap-1.5">
                                <span>{account.name}</span>
                                {isActiveSelf && (
                                  <span className="bg-[#007832] text-white text-[9px] px-1.5 py-0.2 rounded font-bold">
                                    Current User
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#4B6353]">{account.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-3.5 font-mono text-xs font-bold text-stone-900">
                          {account.userId}
                        </td>
                        <td className="p-3.5">
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                            account.role === 'super_admin'
                              ? 'bg-purple-100 text-purple-900'
                              : 'bg-emerald-100 text-emerald-900'
                          }`}>
                            {account.role.replace('_', ' ')}
                          </span>
                          <div className="text-[11px] text-stone-500 mt-0.5">{account.title}</div>
                        </td>
                        <td className="p-3.5">
                          <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            account.active 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${account.active ? 'bg-emerald-500' : 'bg-red-500'}`} />
                            {account.active ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td className="p-3.5 text-stone-500 font-mono text-[11px]">
                          {account.lastLogin || 'Recent'}
                        </td>
                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenAdminEdit(account)}
                              className="p-1.5 text-[#007832] hover:bg-[#E2ECE5] rounded-lg transition-colors cursor-pointer"
                              title="Edit User & Credentials"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            {adminAccounts.length > 1 && (
                              <button
                                onClick={() => {
                                  if (confirm(`Remove admin account for ${account.name}?`)) {
                                    deleteAdminAccount(account.id);
                                  }
                                }}
                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                title="Delete Account"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Change Password Card (4 cols) */}
          <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#007832] flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Update Admin Password
            </h3>
            <p className="text-xs text-[#4B6353]">
              Change master login password for current session (<strong className="text-[#142419]">{activeAdminAccount?.userId || 'admin'}</strong>).
            </p>

            <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#142419] font-bold mb-1">Current Password *</label>
                <div className="relative">
                  <input
                    type={showOldPass ? 'text' : 'password'}
                    required
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full p-2.5 pr-8 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowOldPass(!showOldPass)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#142419]"
                  >
                    {showOldPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[#142419] font-bold mb-1">New Password *</label>
                <div className="relative">
                  <input
                    type={showNewPass ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter strong new password"
                    className="w-full p-2.5 pr-8 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPass(!showNewPass)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#142419]"
                  >
                    {showNewPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[#142419] font-bold mb-1">Confirm New Password *</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-type new password"
                  className="w-full p-2.5 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#007832] hover:bg-[#006028] text-white font-bold rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2"
              >
                <Key className="w-4 h-4" />
                <span>Save & Update Password</span>
              </button>
            </form>

            <div className="pt-3 border-t border-[#DFEAE2] text-[11px] text-[#4B6353] space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#142419]">
                <Shield className="w-3.5 h-3.5 text-[#007832]" />
                Security Recommendations:
              </div>
              <p>• Use 8+ characters with uppercase and numbers.</p>
              <p>• Avoid reusing corporate email passwords.</p>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: ADD / EDIT COMMUNITY USER */}
      {isViewerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#DFEAE2] my-8 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#DFEAE2] mb-4">
              <h3 className="text-sm font-bold text-[#142419] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#007832]" />
                {editingViewerUser ? `Edit User: ${editingViewerUser.name}` : 'Create New User / Contributor'}
              </h3>
              <button
                onClick={() => setIsViewerModalOpen(false)}
                className="p-1 text-stone-400 hover:text-[#142419] rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveViewerUser} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#142419] font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={viewerFormData.name || ''}
                    onChange={(e) => setViewerFormData({ ...viewerFormData, name: e.target.value })}
                    placeholder="e.g. Dr. Maya Sharma"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={viewerFormData.email || ''}
                    onChange={(e) => setViewerFormData({ ...viewerFormData, email: e.target.value })}
                    placeholder="e.g. maya@agrispice.org"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#142419] font-bold mb-1">Assigned Role</label>
                  <select
                    value={viewerFormData.role || 'blog_contributor'}
                    onChange={(e) => setViewerFormData({ ...viewerFormData, role: e.target.value as any })}
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  >
                    <option value="blog_contributor">Blog Contributor (Can submit posts)</option>
                    <option value="viewer">Community Viewer</option>
                    <option value="b2b_client">B2B Trade Client</option>
                    <option value="farmer_partner">Origin Farmer Partner</option>
                    <option value="export_manager">Export QA Manager</option>
                    <option value="super_admin">Super Administrator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">Account Status</label>
                  <select
                    value={viewerFormData.status || 'active'}
                    onChange={(e) => setViewerFormData({ ...viewerFormData, status: e.target.value as any })}
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832] font-semibold"
                  >
                    <option value="active">Active (Full access)</option>
                    <option value="pending">Pending (Awaiting approval)</option>
                    <option value="suspended">Suspended (Restricted)</option>
                    <option value="blocked">Blocked (Banned)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#142419] font-bold mb-1">Company / Organization</label>
                  <input
                    type="text"
                    value={viewerFormData.company || ''}
                    onChange={(e) => setViewerFormData({ ...viewerFormData, company: e.target.value })}
                    placeholder="e.g. Spice Lab Global"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">Country</label>
                  <input
                    type="text"
                    value={viewerFormData.country || ''}
                    onChange={(e) => setViewerFormData({ ...viewerFormData, country: e.target.value })}
                    placeholder="e.g. Germany"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-[#DFEAE2]">
                <AdminImageUploadInput
                  label="Profile Avatar Photo"
                  value={viewerFormData.avatar || ''}
                  onChange={(newVal) => setViewerFormData({ ...viewerFormData, avatar: newVal })}
                  presets={CURATED_AVATAR_PRESETS}
                  aspectRatioLabel="1:1 square recommended"
                  placeholder="https://... or upload avatar photo"
                />
              </div>

              <div className="pt-3 border-t border-[#DFEAE2] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsViewerModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#007832] hover:bg-[#006028] text-white rounded-xl font-bold shadow-xs cursor-pointer"
                >
                  {editingViewerUser ? 'Save Changes' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD / EDIT ADMIN USER MODAL */}
      {isAdminModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#DFEAE2] my-8 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#DFEAE2] mb-4">
              <h3 className="text-sm font-bold text-[#142419] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#007832]" />
                {editingAdminAccount ? 'Edit Admin User Credentials' : 'Add New Admin Staff Account'}
              </h3>
              <button
                onClick={() => setIsAdminModalOpen(false)}
                className="p-1 text-stone-400 hover:text-[#142419] rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAdminAccount} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#142419] font-bold mb-1">Admin User ID *</label>
                  <input
                    type="text"
                    required
                    value={adminFormData.userId}
                    onChange={(e) => setAdminFormData({ ...adminFormData, userId: e.target.value })}
                    placeholder="e.g. rajesh.export"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">
                    {editingAdminAccount ? 'Reset Password (leave blank to keep current)' : 'Password * (min 6 chars)'}
                  </label>
                  <input
                    type="password"
                    required={!editingAdminAccount}
                    value={adminFormData.password}
                    onChange={(e) => setAdminFormData({ ...adminFormData, password: e.target.value })}
                    placeholder={editingAdminAccount ? 'Leave blank to keep existing' : 'Enter strong password'}
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832] font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#142419] font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={adminFormData.name}
                    onChange={(e) => setAdminFormData({ ...adminFormData, name: e.target.value })}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">Corporate Email *</label>
                  <input
                    type="email"
                    required
                    value={adminFormData.email}
                    onChange={(e) => setAdminFormData({ ...adminFormData, email: e.target.value })}
                    placeholder="e.g. rajesh@richmountspices.com"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#142419] font-bold mb-1">Role Permissions</label>
                  <select
                    value={adminFormData.role}
                    onChange={(e) => setAdminFormData({ ...adminFormData, role: e.target.value as any })}
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  >
                    <option value="export_manager">Export Manager (Quotations & Chats)</option>
                    <option value="super_admin">Super Administrator (Full Access)</option>
                    <option value="blog_contributor">Content & Knowledge Contributor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#142419] font-bold mb-1">Job Title</label>
                  <input
                    type="text"
                    value={adminFormData.title}
                    onChange={(e) => setAdminFormData({ ...adminFormData, title: e.target.value })}
                    placeholder="e.g. Senior Export Trader"
                    className="w-full p-2 bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-[#DFEAE2]">
                <AdminImageUploadInput
                  label="Profile Avatar Photo"
                  value={adminFormData.avatar}
                  onChange={(newVal) => setAdminFormData({ ...adminFormData, avatar: newVal })}
                  presets={CURATED_AVATAR_PRESETS}
                  aspectRatioLabel="1:1 square recommended"
                  placeholder="https://... or upload avatar photo"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="activeCheck"
                  checked={adminFormData.active}
                  onChange={(e) => setAdminFormData({ ...adminFormData, active: e.target.checked })}
                  className="rounded text-[#007832] focus:ring-[#007832]"
                />
                <label htmlFor="activeCheck" className="text-xs text-[#142419] font-semibold cursor-pointer">
                  Account is active and permitted to login
                </label>
              </div>

              <div className="pt-3 border-t border-[#DFEAE2] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAdminModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#007832] hover:bg-[#006028] text-white rounded-xl font-bold shadow-xs cursor-pointer"
                >
                  {editingAdminAccount ? 'Save Changes' : 'Create User Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
