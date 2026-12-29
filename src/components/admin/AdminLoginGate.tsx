import React, { useEffect, useState } from 'react';
import { Lock, User, Mail, ShieldCheck, ArrowLeft, Eye, EyeOff, KeyRound, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEFAULT_LOGO_URL } from '../../data/initialData';

export const AdminLoginGate: React.FC = () => {
  const {
    companySettings,
    adminAuthStatus,
    refreshAdminAuthStatus,
    loginAdmin,
    setupInitialAdmin,
    setActivePage
  } = useApp();

  const [userId, setUserId] = useState(adminAuthStatus.defaultUsernameHint || 'superadmin');
  const [name, setName] = useState('Richmount Super Admin');
  const [email, setEmail] = useState(companySettings.exportEmail || 'admin@richmountexim.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    refreshAdminAuthStatus();
  }, []);

  useEffect(() => {
    if (adminAuthStatus.defaultUsernameHint && !userId) {
      setUserId(adminAuthStatus.defaultUsernameHint);
    }
  }, [adminAuthStatus.defaultUsernameHint]);

  const logoSrc = companySettings.logoUrl || DEFAULT_LOGO_URL;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!userId.trim() || !password) {
      setErrorMsg('Please enter both your Admin Username/Email and Password.');
      return;
    }
    setSubmitting(true);
    const ok = await loginAdmin(userId.trim(), password);
    setSubmitting(false);
    if (!ok) {
      setErrorMsg('Invalid username or password. Please verify your admin credentials.');
    }
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (userId.trim().length < 3) {
      setErrorMsg('Admin username must be at least 3 characters.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Please choose a password with at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    const res = await setupInitialAdmin({
      userId: userId.trim(),
      name: name.trim() || 'Richmount Super Admin',
      email: email.trim() || 'admin@richmountexim.com',
      password
    });
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.error || 'Could not complete initial setup.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7F5] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <button
          onClick={() => setActivePage('home')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C6F62] hover:text-[#142419] mb-6 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Live Website
        </button>

        <div className="bg-white rounded-2xl border border-[#E4EBE5] shadow-sm overflow-hidden">
          {/* Brand Header */}
          <div className="px-6 pt-8 pb-6 text-center border-b border-[#E4EBE5] bg-[#FAFBF9]">
            <div className="w-16 h-16 rounded-2xl bg-[#142419] mx-auto flex items-center justify-center p-2 shadow-sm border border-[#76BD1F]/30 mb-4">
              <img
                src={logoSrc}
                alt="Richmount Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="font-serif-title text-xl font-bold text-[#142419] tracking-tight">
              {adminAuthStatus.requiresSetup
                ? 'Set Up Your Admin Account'
                : 'Richmount Dashboard Sign In'}
            </h1>
            <p className="text-xs text-[#5C6F62] mt-1.5 max-w-xs mx-auto leading-relaxed">
              {adminAuthStatus.requiresSetup
                ? 'Create your primary administrator username and password to unlock the website manager and SQL database.'
                : 'Enter your administrator credentials to manage website content, products, social links, and SQL records.'}
            </p>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-7">
            {adminAuthStatus.loading ? (
              <div className="py-10 text-center text-xs text-[#5C6F62]">
                Checking dashboard security status...
              </div>
            ) : adminAuthStatus.requiresSetup ? (
              <form onSubmit={handleSetupSubmit} className="space-y-4">
                <div className="p-3 rounded-xl bg-[#EEF7F1] border border-[#CBE6D4] flex items-start gap-2.5 text-xs text-[#007832]">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    First-time setup: your password is stored using salted cryptographic hashing in SQL and unlocks all dashboard controls immediately.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1">
                    Admin Username
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#859A8B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      placeholder="superadmin"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAFBF9] border border-[#E4EBE5] text-sm text-[#142419] focus:outline-none focus:border-[#007832] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAFBF9] border border-[#E4EBE5] text-xs sm:text-sm text-[#142419] focus:outline-none focus:border-[#007832] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Admin Email
                    </label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-[#859A8B] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-[#FAFBF9] border border-[#E4EBE5] text-xs sm:text-sm text-[#142419] focus:outline-none focus:border-[#007832] focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1">
                    Create Admin Password (min 6 characters)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#859A8B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter a strong password"
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-[#FAFBF9] border border-[#E4EBE5] text-sm text-[#142419] focus:outline-none focus:border-[#007832] focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6F62] hover:text-[#142419] cursor-pointer"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-[#859A8B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAFBF9] border border-[#E4EBE5] text-sm text-[#142419] focus:outline-none focus:border-[#007832] focus:bg-white"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 rounded-xl bg-[#007832] hover:bg-[#005E27] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{submitting ? 'Saving Credentials...' : 'Save Admin Credentials & Enter Dashboard'}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1">
                    Admin Username or Email
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#859A8B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      placeholder={adminAuthStatus.defaultUsernameHint || 'superadmin'}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAFBF9] border border-[#E4EBE5] text-sm text-[#142419] focus:outline-none focus:border-[#007832] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#859A8B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your admin password"
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-[#FAFBF9] border border-[#E4EBE5] text-sm text-[#142419] focus:outline-none focus:border-[#007832] focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6F62] hover:text-[#142419] cursor-pointer"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 rounded-xl bg-[#007832] hover:bg-[#005E27] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Lock className="w-4 h-4" />
                  <span>{submitting ? 'Signing In...' : 'Sign In to Dashboard'}</span>
                </button>

                <p className="text-[11px] text-[#5C6F62] text-center pt-1">
                  Protected with server-verified authentication & SQL session controls.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
