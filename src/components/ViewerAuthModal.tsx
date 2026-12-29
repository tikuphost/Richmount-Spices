import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserCheck, 
  LogIn, 
  UserPlus, 
  X, 
  Sparkles, 
  Shield, 
  ChefHat, 
  Check, 
  AlertCircle,
  Mail,
  Lock,
  User,
  Image as ImageIcon
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdminImageUploadInput } from './admin/common/AdminImageUploadInput';

const DEMO_VIEWER_ACCOUNTS = [
  {
    name: 'Elena Rostova',
    email: 'elena.rostova@community.org',
    role: 'customer' as const,
    title: 'Organic Food Blogger & Community Chef',
    avatar: '/images/avatars/avatar-4.svg',
    desc: 'Community home chef & spice enthusiast'
  },
  {
    name: 'Marcus Vance',
    email: 'marcus.vance@wholespice.co.uk',
    role: 'customer' as const,
    title: 'European Specialty Importer',
    avatar: '/images/avatars/avatar-5.svg',
    desc: 'Specialty culinary retailer & buyer'
  },
  {
    name: 'Master Chef Tariq',
    email: 'culinary@richmountexim.com',
    role: 'blog_contributor' as const,
    title: 'Culinary Specialist & Executive Chef',
    avatar: '/images/avatars/avatar-3.svg',
    desc: 'Staff recipe curator & blend master'
  }
];

export const ViewerAuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    loginViewerUser, 
    registerViewerUser, 
    currentUser, 
    logoutViewerUser 
  } = useApp();

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regBio, setRegBio] = useState('');
  const [regAvatar, setRegAvatar] = useState('/images/avatars/avatar-6.svg');

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;
    loginViewerUser(loginEmail, loginPassword);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) return;
    registerViewerUser({
      name: regName,
      email: regEmail,
      password: regPassword || 'password123',
      bio: regBio,
      avatar: regAvatar
    });
  };

  const handleSelectDemoUser = (user: typeof DEMO_VIEWER_ACCOUNTS[0]) => {
    loginViewerUser(user.email, 'password123');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#DFEAE2] relative"
        >
          {/* Header */}
          <div className="p-6 bg-[#F3F8F4] border-b border-[#DFEAE2] flex items-center justify-between sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#007832] text-white flex items-center justify-center shadow-xs">
                <ChefHat className="w-5 h-5 text-[#76BD1F]" />
              </div>
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#142419]">
                  Culinary Community & Author Portal
                </h3>
                <p className="text-xs text-[#4B6353]">
                  Sign in or create an account to publish spice recipes and culinary stories
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="w-9 h-9 rounded-full bg-white text-[#142419] flex items-center justify-center border border-[#DFEAE2] hover:bg-[#E2ECE5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Quick Mode Switcher */}
            <div className="flex p-1 bg-[#F3F8F4] rounded-xl border border-[#DFEAE2]">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  authMode === 'login'
                    ? 'bg-white text-[#007832] shadow-xs'
                    : 'text-[#4B6353] hover:text-[#142419]'
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  authMode === 'register'
                    ? 'bg-white text-[#007832] shadow-xs'
                    : 'text-[#4B6353] hover:text-[#142419]'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Create Account</span>
              </button>
            </div>

            {/* Current Active User Status */}
            {currentUser && currentUser.email && (
              <div className="p-3.5 bg-[#FBFDF9] rounded-xl border border-[#007832]/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-9 h-9 rounded-full object-cover border border-[#DFEAE2] shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#142419] block truncate">
                      Currently: {currentUser.name}
                    </span>
                    <span className="text-[10px] text-[#4A9A6B] block truncate">
                      {currentUser.email} • {currentUser.role.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={logoutViewerUser}
                  className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            )}

            {/* Form Fields */}
            {authMode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#007832]" />
                    <span>Email Address</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="e.g. elena.rostova@community.org"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] focus:ring-1 focus:ring-[#007832] focus:border-[#007832] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1.5 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#007832]" />
                    <span>Password</span>
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] focus:ring-1 focus:ring-[#007832] focus:border-[#007832] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#007832] hover:bg-[#006028] text-white font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In & Continue to Blog Desk</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#007832]" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="e.g. Chef Anita Desai"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] focus:ring-1 focus:ring-[#007832] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#007832]" />
                      <span>Email Address *</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="e.g. anita@culinaryart.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] focus:ring-1 focus:ring-[#007832] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1.5 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#007832]" />
                    <span>Create Password</span>
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] focus:ring-1 focus:ring-[#007832] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1.5">
                    Culinary Bio / Specialization
                  </label>
                  <input
                    type="text"
                    value={regBio}
                    onChange={(e) => setRegBio(e.target.value)}
                    placeholder="e.g. Gourmet Home Baker & Kerala Spices Explorer"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] focus:ring-1 focus:ring-[#007832] outline-none"
                  />
                </div>

                <div>
                  <AdminImageUploadInput
                    label="Author Profile Picture / Avatar"
                    value={regAvatar}
                    onChange={setRegAvatar}
                    placeholder="Enter image URL or upload avatar photo..."
                    helperText="Upload your headshot or pick from high-definition culinary avatars."
                    presets={[
                      { label: 'Emerald Badge', url: '/images/avatars/avatar-4.svg' },
                      { label: 'Forest Badge', url: '/images/avatars/avatar-2.svg' },
                      { label: 'Spice Gold Badge', url: '/images/avatars/avatar-3.svg' }
                    ]}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#007832] hover:bg-[#006028] text-white font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register & Join Richmount Authors</span>
                </button>
              </form>
            )}

            {/* Quick Demo Personas */}
            <div className="pt-4 border-t border-[#DFEAE2] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#76BD1F]" />
                  <span>Instant Demo Sign-In (1-Click)</span>
                </span>
                <span className="text-[10px] text-stone-500">Select any role to test</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DEMO_VIEWER_ACCOUNTS.map((demo) => (
                  <button
                    key={demo.email}
                    type="button"
                    onClick={() => handleSelectDemoUser(demo)}
                    className="p-3 rounded-xl border border-[#DFEAE2] bg-[#FBFDF9] hover:bg-[#F3F8F4] hover:border-[#007832] transition-all text-left flex items-center gap-3 cursor-pointer group"
                  >
                    <img
                      src={demo.avatar}
                      alt={demo.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#DFEAE2] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[#142419] truncate group-hover:text-[#007832]">
                          {demo.name}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-stone-200 text-stone-700 font-semibold shrink-0">
                          {demo.role === 'customer' ? 'Viewer' : demo.role === 'blog_contributor' ? 'Author' : 'Admin'}
                        </span>
                      </div>
                      <p className="text-[10px] text-stone-500 truncate mt-0.5">
                        {demo.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
