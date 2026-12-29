import React from 'react';
import { Eye, EyeOff, RotateCcw, Layers, Navigation, Sliders } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import type { SiteVisibility } from '../../../types';
import { INITIAL_SITE_VISIBILITY } from '../../../data/initialData';

interface ToggleRowProps {
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ title, description, enabled, onToggle }) => (
  <div className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-[#FAFBF9] transition-colors">
    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-[#142419]">{title}</span>
        <span
          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
            enabled ? 'bg-[#EEF7F1] text-[#007832]' : 'bg-[#F1F4F2] text-[#5C6F62]'
          }`}
        >
          {enabled ? 'Visible' : 'Hidden'}
        </span>
      </div>
      <p className="text-xs text-[#5C6F62] mt-0.5">{description}</p>
    </div>

    <button
      type="button"
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
        enabled ? 'bg-[#007832]' : 'bg-[#CBD6CE]'
      }`}
      role="switch"
      aria-checked={enabled}
      aria-label={`Toggle ${title}`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);

export const AdminVisibilitySection: React.FC = () => {
  const {
    siteVisibility,
    updateSiteVisibility,
    socialLinks,
    toggleSocialLink,
    siteContent,
    updateSiteContent,
    categories,
    updateCategory,
    banners,
    updateHeroBanner,
    addToast
  } = useApp();

  const toggleFlag = (key: keyof SiteVisibility, label: string) => {
    const next = !siteVisibility[key];
    updateSiteVisibility({ [key]: next });
    addToast({
      type: 'info',
      title: `${label} ${next ? 'Shown' : 'Hidden'}`,
      message: `Live website updated and saved in SQL.`
    });
  };

  const handleResetAll = () => {
    updateSiteVisibility(INITIAL_SITE_VISIBILITY);
    addToast({
      type: 'success',
      title: 'All Sections Restored',
      message: 'Every website section and navigation page is now visible.'
    });
  };

  const homepageSectionControls: { key: keyof SiteVisibility; title: string; description: string }[] = [
    { key: 'heroBanner', title: 'Home Banners', description: 'Top hero carousel banner with headlines and call-to-action buttons.' },
    { key: 'categoriesSection', title: 'Our Categories', description: 'Category showcase cards (Spices, Pulses, Rice, Seeds, Specialty).' },
    { key: 'productShowcase', title: 'Featured Products', description: 'Featured products grid and category filter on the Home page.' },
    { key: 'whyRichmount', title: 'Why Richmount', description: 'Export quality services and value proposition pillars.' },
    { key: 'ourStories', title: 'Our Stories & Farm Origins', description: 'Origin story cards and sourcing impact highlights.' },
    { key: 'getInTouch', title: 'Get In Touch', description: 'Head office address, contact info, social channels, and inquiry form.' },
    { key: 'teamSection', title: 'Team Members (About Us)', description: 'Leadership and export specialists grid on the About Us page.' },
    { key: 'certificatesBanner', title: 'Certificates Banner (Footer)', description: 'ISO 22000 / HACCP / Spices Board banner above the Footer.' },
    { key: 'otherVentures', title: 'Global Divisions & Ventures', description: 'Sister divisions / partner ventures row inside the Footer.' },
    { key: 'socialMediaIcons', title: 'Social Media Icons', description: 'Social channel icons in both Get In Touch and Footer.' },
    { key: 'askForQuotation', title: 'Ask For Quotation Button', description: 'Quotation request button in the header, About Us, and Footer.' },
    { key: 'liveChatWidget', title: 'Live Chat Widget', description: 'Floating customer support chat button on public pages.' }
  ];

  const navPageControls: { key: keyof SiteVisibility; title: string; description: string }[] = [
    { key: 'navAbout', title: 'About Us', description: 'Show About Us in top navigation and Footer quick links.' },
    { key: 'navProducts', title: 'Products', description: 'Show Products catalog page in top navigation.' },
    { key: 'navCareer', title: 'Career', description: 'Show Career openings page in top navigation and Footer.' },
    { key: 'navBlog', title: 'Blog', description: 'Show Blog & Recipes community page in top navigation and Footer.' },
    { key: 'navFaq', title: 'FAQ', description: 'Show Frequently Asked Questions page in top navigation and Footer.' }
  ];

  const visibleSectionsCount = homepageSectionControls.filter(c => siteVisibility[c.key]).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#142419] tracking-tight">
            Show / Hide Sections
          </h1>
          <p className="text-xs text-[#5C6F62] mt-1">
            Turn any website section, menu page, or individual component (social icons, services, team members, categories, ventures) on or off instantly.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E4EBE5] bg-white hover:bg-[#FAFBF9] text-xs font-semibold text-[#142419] cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#007832]" />
          Show All Defaults
        </button>
      </div>

      {/* Group 1: Website Sections */}
      <div className="bg-white rounded-xl border border-[#E4EBE5] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E4EBE5] bg-[#FAFBF9] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#007832]" />
            <span className="text-xs font-bold text-[#142419] uppercase tracking-wider">
              Website Sections & Widgets
            </span>
          </div>
          <span className="text-xs font-semibold text-[#5C6F62] tabular-nums">
            {visibleSectionsCount} / {homepageSectionControls.length} Visible
          </span>
        </div>
        <div className="divide-y divide-[#E4EBE5]">
          {homepageSectionControls.map(item => (
            <ToggleRow
              key={item.key}
              title={item.title}
              description={item.description}
              enabled={siteVisibility[item.key]}
              onToggle={() => toggleFlag(item.key, item.title)}
            />
          ))}
        </div>
      </div>

      {/* Group 2: Navigation Pages */}
      <div className="bg-white rounded-xl border border-[#E4EBE5] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E4EBE5] bg-[#FAFBF9] flex items-center gap-2">
          <Navigation className="w-4 h-4 text-[#007832]" />
          <span className="text-xs font-bold text-[#142419] uppercase tracking-wider">
            Top Navigation & Footer Pages
          </span>
        </div>
        <div className="divide-y divide-[#E4EBE5]">
          {navPageControls.map(item => (
            <ToggleRow
              key={item.key}
              title={item.title}
              description={item.description}
              enabled={siteVisibility[item.key]}
              onToggle={() => toggleFlag(item.key, item.title)}
            />
          ))}
        </div>
      </div>

      {/* Group 3: Individual Section Components (Quick Toggles) */}
      <div className="bg-white rounded-xl border border-[#E4EBE5] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E4EBE5] bg-[#FAFBF9] flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#007832]" />
          <span className="text-xs font-bold text-[#142419] uppercase tracking-wider">
            Individual Component Toggles (Items Inside Sections)
          </span>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Social Media Icons */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">
              Social Media Icons
            </h3>
            <div className="border border-[#E4EBE5] rounded-lg divide-y divide-[#E4EBE5]">
              {socialLinks.map(s => (
                <div key={s.id} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#142419]">{s.label}</span>
                  <button
                    type="button"
                    onClick={() => toggleSocialLink(s.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      s.enabled
                        ? 'bg-[#EEF7F1] text-[#007832]'
                        : 'bg-[#F1F4F2] text-[#5C6F62]'
                    }`}
                  >
                    {s.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {s.enabled ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Our Categories */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">
              Our Categories Cards
            </h3>
            <div className="border border-[#E4EBE5] rounded-lg divide-y divide-[#E4EBE5]">
              {categories.map(cat => {
                const isVis = cat.visible !== false;
                return (
                  <div key={cat.id} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#142419] truncate pr-2">{cat.name}</span>
                    <button
                      type="button"
                      onClick={() => updateCategory(cat.id, { ...cat, visible: !isVis })}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold cursor-pointer shrink-0 ${
                        isVis ? 'bg-[#EEF7F1] text-[#007832]' : 'bg-[#F1F4F2] text-[#5C6F62]'
                      }`}
                    >
                      {isVis ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {isVis ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Why Richmount Services */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">
              Why Richmount Services
            </h3>
            <div className="border border-[#E4EBE5] rounded-lg divide-y divide-[#E4EBE5]">
              {siteContent.whyRichmountPillars.map(pillar => (
                <div key={pillar.id} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#142419] truncate pr-2">{pillar.title}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteContent(prev => ({
                        ...prev,
                        whyRichmountPillars: prev.whyRichmountPillars.map(p =>
                          p.id === pillar.id ? { ...p, enabled: !p.enabled } : p
                        )
                      }))
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold cursor-pointer shrink-0 ${
                      pillar.enabled
                        ? 'bg-[#EEF7F1] text-[#007832]'
                        : 'bg-[#F1F4F2] text-[#5C6F62]'
                    }`}
                  >
                    {pillar.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {pillar.enabled ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Team Members & Global Ventures */}
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">
                Team Members
              </h3>
              <div className="border border-[#E4EBE5] rounded-lg divide-y divide-[#E4EBE5]">
                {siteContent.teamMembers.map(member => (
                  <div key={member.id} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#142419] truncate pr-2">{member.name}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateSiteContent(prev => ({
                          ...prev,
                          teamMembers: prev.teamMembers.map(m =>
                            m.id === member.id ? { ...m, enabled: !m.enabled } : m
                          )
                        }))
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold cursor-pointer shrink-0 ${
                        member.enabled
                          ? 'bg-[#EEF7F1] text-[#007832]'
                          : 'bg-[#F1F4F2] text-[#5C6F62]'
                      }`}
                    >
                      {member.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {member.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">
                Global Divisions & Ventures
              </h3>
              <div className="border border-[#E4EBE5] rounded-lg divide-y divide-[#E4EBE5]">
                {siteContent.otherVentures.map(v => (
                  <div key={v.id} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#142419] truncate pr-2">{v.name}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateSiteContent(prev => ({
                          ...prev,
                          otherVentures: prev.otherVentures.map(item =>
                            item.id === v.id ? { ...item, enabled: !item.enabled } : item
                          )
                        }))
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold cursor-pointer shrink-0 ${
                        v.enabled
                          ? 'bg-[#EEF7F1] text-[#007832]'
                          : 'bg-[#F1F4F2] text-[#5C6F62]'
                      }`}
                    >
                      {v.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {v.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">
                Home Banners Slides
              </h3>
              <div className="border border-[#E4EBE5] rounded-lg divide-y divide-[#E4EBE5]">
                {banners.map(b => {
                  const isActive = b.active !== false;
                  return (
                    <div key={b.id} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#142419] truncate pr-2">{b.title}</span>
                      <button
                        type="button"
                        onClick={() => updateHeroBanner(b.id, { ...b, active: !isActive })}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold cursor-pointer shrink-0 ${
                          isActive
                            ? 'bg-[#EEF7F1] text-[#007832]'
                            : 'bg-[#F1F4F2] text-[#5C6F62]'
                        }`}
                      >
                        {isActive ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {isActive ? 'Active' : 'Hidden'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
