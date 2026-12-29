import React, { useState } from 'react';
import {
  Share2,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Check,
  X,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import type { SocialLink, SocialPlatform } from '../../../types';
import {
  SOCIAL_PLATFORM_OPTIONS,
  getSocialIcon,
  getSafeExternalHref
} from '../../../utils/socialIcons';

export const AdminSocialMediaSection: React.FC = () => {
  const {
    socialLinks,
    addSocialLink,
    updateSocialLink,
    deleteSocialLink,
    toggleSocialLink,
    siteVisibility,
    updateSiteVisibility,
    addToast
  } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<{
    platform: SocialPlatform;
    label: string;
    url: string;
    enabled: boolean;
  }>({
    platform: 'linkedin',
    label: 'LinkedIn',
    url: '',
    enabled: true
  });

  const handlePlatformSelect = (platform: SocialPlatform) => {
    const opt = SOCIAL_PLATFORM_OPTIONS.find(o => o.value === platform);
    setDraft(prev => ({
      ...prev,
      platform,
      label: prev.label && editingId ? prev.label : opt?.label || 'Social Link'
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.label.trim() || !draft.url.trim()) {
      addToast({
        type: 'error',
        title: 'Missing Information',
        message: 'Please enter both a channel label and a valid URL.'
      });
      return;
    }

    if (editingId) {
      updateSocialLink(editingId, {
        platform: draft.platform,
        label: draft.label.trim(),
        url: draft.url.trim(),
        enabled: draft.enabled
      });
      setEditingId(null);
    } else {
      addSocialLink({
        platform: draft.platform,
        label: draft.label.trim(),
        url: draft.url.trim(),
        enabled: draft.enabled,
        sortOrder: socialLinks.length + 1
      });
      setShowAddForm(false);
    }

    setDraft({ platform: 'linkedin', label: 'LinkedIn', url: '', enabled: true });
  };

  const startEdit = (item: SocialLink) => {
    setEditingId(item.id);
    setShowAddForm(false);
    setDraft({
      platform: item.platform,
      label: item.label,
      url: item.url,
      enabled: item.enabled
    });
  };

  const moveOrder = (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= socialLinks.length) return;
    const current = socialLinks[index];
    const swap = socialLinks[targetIdx];
    updateSocialLink(current.id, { sortOrder: swap.sortOrder });
    updateSocialLink(swap.id, { sortOrder: current.sortOrder });
  };

  const enabledCount = socialLinks.filter(s => s.enabled).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#142419] tracking-tight">
            Social Media Links
          </h1>
          <p className="text-xs text-[#5C6F62] mt-1">
            Manage all social channels displayed in the Website Footer and Get In Touch section. Changes save directly to SQL.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setDraft({ platform: 'instagram', label: 'Instagram', url: '', enabled: true });
            setShowAddForm(true);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007832] hover:bg-[#005E27] text-white text-xs font-semibold cursor-pointer transition-colors self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Social Channel
        </button>
      </div>

      {/* Master Show/Hide Toggle Card */}
      <div className="bg-white rounded-xl border border-[#E4EBE5] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#EEF7F1] text-[#007832] flex items-center justify-center shrink-0">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#142419]">
              Show Social Media Icons on Website
            </h2>
            <p className="text-xs text-[#5C6F62] mt-0.5">
              {siteVisibility.socialMediaIcons
                ? `${enabledCount} of ${socialLinks.length} social icons are currently visible in Footer and Get In Touch.`
                : 'Social media icon bars are currently hidden across the entire public website.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const next = !siteVisibility.socialMediaIcons;
            updateSiteVisibility({ socialMediaIcons: next });
            addToast({
              type: 'info',
              title: next ? 'Social Icons Enabled' : 'Social Icons Hidden',
              message: next
                ? 'Enabled social channels are now visible on the live website.'
                : 'All social media icons have been hidden on the live website.'
            });
          }}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
            siteVisibility.socialMediaIcons ? 'bg-[#007832]' : 'bg-[#CBD6CE]'
          }`}
          role="switch"
          aria-checked={siteVisibility.socialMediaIcons}
          aria-label="Toggle all social media icons"
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
              siteVisibility.socialMediaIcons ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Add / Edit Form */}
      {(showAddForm || editingId) && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-xl border border-[#007832]/30 p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#142419]">
              {editingId ? 'Edit Social Channel' : 'Add New Social Channel'}
            </h3>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingId(null);
              }}
              className="p-1 text-[#5C6F62] hover:text-[#142419] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">
                Platform Icon
              </label>
              <select
                value={draft.platform}
                onChange={(e) => handlePlatformSelect(e.target.value as SocialPlatform)}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs text-[#142419] focus:outline-none focus:border-[#007832]"
              >
                {SOCIAL_PLATFORM_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">
                Display Label *
              </label>
              <input
                type="text"
                required
                value={draft.label}
                onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                placeholder="e.g. LinkedIn"
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs text-[#142419] focus:outline-none focus:border-[#007832]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">
                Profile / Channel URL *
              </label>
              <input
                type="url"
                required
                value={draft.url}
                onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                placeholder={
                  SOCIAL_PLATFORM_OPTIONS.find(o => o.value === draft.platform)?.placeholder ||
                  'https://'
                }
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs text-[#142419] focus:outline-none focus:border-[#007832]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#E4EBE5]">
            <label className="inline-flex items-center gap-2 text-xs text-[#142419] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.enabled}
                onChange={(e) => setDraft({ ...draft, enabled: e.target.checked })}
                className="rounded border-[#CBD6CE] text-[#007832] focus:ring-[#007832]"
              />
              Visible on live website immediately
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingId(null);
                }}
                className="px-3.5 py-2 rounded-lg border border-[#E4EBE5] text-xs font-medium text-[#5C6F62] hover:bg-[#FAFBF9] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007832] hover:bg-[#005E27] text-white text-xs font-semibold cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                {editingId ? 'Save Changes' : 'Save to SQL'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Social Links Table / List */}
      <div className="bg-white rounded-xl border border-[#E4EBE5] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E4EBE5] bg-[#FAFBF9] flex items-center justify-between">
          <span className="text-xs font-semibold text-[#142419]">
            Configured Channels ({socialLinks.length})
          </span>
          <span className="text-[11px] text-[#5C6F62] tabular-nums">
            {enabledCount} Active
          </span>
        </div>

        {socialLinks.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#5C6F62]">
            No social media links yet. Click "Add Social Channel" to add your first profile.
          </div>
        ) : (
          <div className="divide-y divide-[#E4EBE5]">
            {socialLinks.map((item, idx) => {
              const Icon = getSocialIcon(item.platform);
              return (
                <div
                  key={item.id}
                  className={`px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                    item.enabled ? 'bg-white' : 'bg-[#FAFBF9]/80 opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                        item.enabled
                          ? 'bg-[#EEF7F1] text-[#007832] border-[#CBE6D4]'
                          : 'bg-[#F1F4F2] text-[#859A8B] border-[#E4EBE5]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#142419] truncate">
                          {item.label}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                            item.enabled
                              ? 'bg-[#EEF7F1] text-[#007832]'
                              : 'bg-[#F1F4F2] text-[#5C6F62]'
                          }`}
                        >
                          {item.enabled ? 'Visible' : 'Hidden'}
                        </span>
                      </div>
                      <a
                        href={getSafeExternalHref(item.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#5C6F62] hover:text-[#007832] truncate max-w-md"
                      >
                        <span className="truncate">{item.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => moveOrder(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-md border border-[#E4EBE5] text-[#5C6F62] hover:bg-[#FAFBF9] disabled:opacity-30 cursor-pointer"
                      title="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveOrder(idx, 1)}
                      disabled={idx === socialLinks.length - 1}
                      className="p-1.5 rounded-md border border-[#E4EBE5] text-[#5C6F62] hover:bg-[#FAFBF9] disabled:opacity-30 cursor-pointer"
                      title="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>

                    {/* Per-icon Enable/Disable Toggle */}
                    <button
                      type="button"
                      onClick={() => toggleSocialLink(item.id)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                        item.enabled ? 'bg-[#007832]' : 'bg-[#CBD6CE]'
                      }`}
                      role="switch"
                      aria-checked={item.enabled}
                      title={item.enabled ? 'Disable icon' : 'Enable icon'}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                          item.enabled ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="p-1.5 rounded-md border border-[#E4EBE5] text-[#5C6F62] hover:text-[#007832] hover:bg-[#EEF7F1] cursor-pointer"
                      title="Edit link"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSocialLink(item.id)}
                      className="p-1.5 rounded-md border border-[#E4EBE5] text-[#5C6F62] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Delete link"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
