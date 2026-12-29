import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Milestone,
  Users,
  Building2,
  Plus,
  Trash2,
  Save,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import type {
  WhyRichmountPillar,
  StoryItem,
  HeritageMilestone,
  TeamMember,
  VentureItem
} from '../../../types';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';

type SubTab = 'services' | 'stories' | 'milestones' | 'team' | 'ventures';

export const AdminHeritageSection: React.FC = () => {
  const { siteContent, updateSiteContent, addToast } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('services');

  // Local draft copies for section headers & sourcing stats
  const [whyTitle, setWhyTitle] = useState(siteContent.whyRichmountTitle);
  const [whySub, setWhySub] = useState(siteContent.whyRichmountSubtitle);
  const [storiesTitle, setStoriesTitle] = useState(siteContent.storiesTitle);
  const [storiesSub, setStoriesSub] = useState(siteContent.storiesSubtitle);
  const [stats, setStats] = useState(siteContent.sourcingStats);

  // Add item form states
  const [newPillar, setNewPillar] = useState<Omit<WhyRichmountPillar, 'id'>>({
    icon: 'Award',
    title: '',
    desc: '',
    stat: '100%',
    statLabel: 'Verified',
    badge: 'Export Grade',
    enabled: true
  });

  const [newStory, setNewStory] = useState<Omit<StoryItem, 'id'>>({
    title: '',
    excerpt: '',
    image: '/images/banners/kerala-plantation.jpg',
    tag: 'Farm Origins',
    author: 'Richmount Editorial',
    readTime: '5 min read',
    enabled: true
  });

  const [newMilestone, setNewMilestone] = useState<Omit<HeritageMilestone, 'id'>>({
    year: new Date().getFullYear().toString(),
    title: '',
    description: '',
    location: 'Kerala, India',
    imageUrl: '/images/banners/kerala-plantation.jpg',
    enabled: true
  });

  const [newTeam, setNewTeam] = useState<Omit<TeamMember, 'id'>>({
    name: '',
    role: '',
    bio: '',
    avatar: '/images/avatars/avatar-1.svg',
    enabled: true
  });

  const [newVenture, setNewVenture] = useState<Omit<VentureItem, 'id'>>({
    name: '',
    tagline: '',
    url: 'https://richmountexim.com',
    description: '',
    category: 'Global Division',
    enabled: true
  });

  const saveHeadersAndStats = () => {
    updateSiteContent(prev => ({
      ...prev,
      whyRichmountTitle: whyTitle,
      whyRichmountSubtitle: whySub,
      storiesTitle,
      storiesSubtitle: storiesSub,
      sourcingStats: stats
    }));
    addToast({
      type: 'success',
      title: 'Section Content Saved to SQL',
      message: 'Live website headings and sourcing figures updated immediately.'
    });
  };

  const tabs: { id: SubTab; label: string; icon: React.FC<{ className?: string }>; count: number }[] = [
    { id: 'services', label: 'Why Richmount (Services)', icon: Sparkles, count: siteContent.whyRichmountPillars.length },
    { id: 'stories', label: 'Our Stories & Farm Origins', icon: BookOpen, count: siteContent.stories.length },
    { id: 'milestones', label: 'About Us Milestones', icon: Milestone, count: siteContent.milestones.length },
    { id: 'team', label: 'Team Members', icon: Users, count: siteContent.teamMembers.length },
    { id: 'ventures', label: 'Global Divisions / Ventures', icon: Building2, count: siteContent.otherVentures.length }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#142419] tracking-tight">
            Why Richmount, Stories, About Us & Team
          </h1>
          <p className="text-xs text-[#5C6F62] mt-1">
            Edit, add, remove, or enable/disable services, farm origin stories, milestones, team members, and global divisions. All updates save directly to SQL.
          </p>
        </div>
        <button
          type="button"
          onClick={saveHeadersAndStats}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007832] hover:bg-[#005E27] text-white text-xs font-semibold cursor-pointer self-start sm:self-auto"
        >
          <Save className="w-3.5 h-3.5" />
          Save Headings & Stats
        </button>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E4EBE5] pb-3">
        {tabs.map(t => {
          const Icon = t.icon;
          const active = activeSubTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveSubTab(t.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#007832] text-white'
                  : 'bg-white text-[#5C6F62] border border-[#E4EBE5] hover:text-[#142419]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded tabular-nums ${
                  active ? 'bg-white/20 text-white' : 'bg-[#F1F4F2] text-[#5C6F62]'
                }`}
              >
                {t.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: Why Richmount (Services) */}
      {activeSubTab === 'services' && (
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-[#E4EBE5] p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">
                Section Heading
              </label>
              <input
                type="text"
                value={whyTitle}
                onChange={e => setWhyTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs text-[#142419]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">
                Section Subtitle
              </label>
              <input
                type="text"
                value={whySub}
                onChange={e => setWhySub(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs text-[#142419]"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E4EBE5] divide-y divide-[#E4EBE5]">
            {siteContent.whyRichmountPillars.map(pillar => (
              <div key={pillar.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#142419]">{pillar.title}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EEF7F1] text-[#007832]">
                      {pillar.stat} • {pillar.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C6F62]">{pillar.desc}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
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
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      pillar.enabled ? 'bg-[#EEF7F1] text-[#007832]' : 'bg-[#F1F4F2] text-[#5C6F62]'
                    }`}
                  >
                    {pillar.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {pillar.enabled ? 'Enabled' : 'Disabled'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteContent(prev => ({
                        ...prev,
                        whyRichmountPillars: prev.whyRichmountPillars.filter(p => p.id !== pillar.id)
                      }))
                    }
                    className="p-1.5 rounded-lg border border-[#E4EBE5] text-[#5C6F62] hover:text-red-600 cursor-pointer"
                    title="Delete service pillar"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add new service pillar */}
          <div className="bg-white rounded-xl border border-[#E4EBE5] p-5 space-y-3">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">
              Add New Why Richmount Service / Pillar
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Service Title *"
                value={newPillar.title}
                onChange={e => setNewPillar({ ...newPillar, title: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="text"
                placeholder="Highlight Metric (e.g. 100%)"
                value={newPillar.stat}
                onChange={e => setNewPillar({ ...newPillar, stat: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="text"
                placeholder="Badge Text (e.g. ISO 22000)"
                value={newPillar.badge}
                onChange={e => setNewPillar({ ...newPillar, badge: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Short description..."
              value={newPillar.desc}
              onChange={e => setNewPillar({ ...newPillar, desc: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (!newPillar.title.trim()) return;
                updateSiteContent(prev => ({
                  ...prev,
                  whyRichmountPillars: [
                    ...prev.whyRichmountPillars,
                    { ...newPillar, id: `wr-${Date.now()}` }
                  ]
                }));
                setNewPillar({ icon: 'Award', title: '', desc: '', stat: '100%', statLabel: 'Verified', badge: 'Export Grade', enabled: true });
                addToast({ type: 'success', title: 'Service Pillar Added', message: 'Saved to SQL and visible on Why Richmount.' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007832] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Service Pillar
            </button>
          </div>
        </div>
      )}

      {/* SUBTAB 2: Our Stories & Farm Origins */}
      {activeSubTab === 'stories' && (
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-[#E4EBE5] p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">Stories Heading</label>
              <input
                type="text"
                value={storiesTitle}
                onChange={e => setStoriesTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">Stories Subtitle</label>
              <input
                type="text"
                value={storiesSub}
                onChange={e => setStoriesSub(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {siteContent.stories.map(story => (
              <div key={story.id} className="bg-white rounded-xl border border-[#E4EBE5] overflow-hidden flex flex-col justify-between">
                <div>
                  <img src={story.image} alt={story.title} className="w-full h-36 object-cover bg-[#F1F4F2]" />
                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] font-semibold uppercase text-[#007832]">{story.tag} • {story.readTime}</span>
                    <h4 className="text-sm font-bold text-[#142419] leading-snug">{story.title}</h4>
                    <p className="text-xs text-[#5C6F62] line-clamp-3">{story.excerpt}</p>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#E4EBE5] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteContent(prev => ({
                        ...prev,
                        stories: prev.stories.map(s =>
                          s.id === story.id ? { ...s, enabled: !s.enabled } : s
                        )
                      }))
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                      story.enabled ? 'bg-[#EEF7F1] text-[#007832]' : 'bg-[#F1F4F2] text-[#5C6F62]'
                    }`}
                  >
                    {story.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {story.enabled ? 'Visible' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteContent(prev => ({
                        ...prev,
                        stories: prev.stories.filter(s => s.id !== story.id)
                      }))
                    }
                    className="p-1.5 text-[#5C6F62] hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-[#E4EBE5] p-5 space-y-3">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">Add New Origin Story</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Story Title *"
                value={newStory.title}
                onChange={e => setNewStory({ ...newStory, title: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="text"
                placeholder="Tag (e.g. Sustainability)"
                value={newStory.tag}
                onChange={e => setNewStory({ ...newStory, tag: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="text"
                placeholder="Author Name"
                value={newStory.author}
                onChange={e => setNewStory({ ...newStory, author: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Short excerpt..."
              value={newStory.excerpt}
              onChange={e => setNewStory({ ...newStory, excerpt: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
            />
            <AdminImageUploadInput
              label="Story Cover Photo"
              value={newStory.image}
              onChange={(url) => setNewStory({ ...newStory, image: url })}
            />
            <button
              type="button"
              onClick={() => {
                if (!newStory.title.trim()) return;
                updateSiteContent(prev => ({
                  ...prev,
                  stories: [...prev.stories, { ...newStory, id: `st-${Date.now()}` }]
                }));
                setNewStory({ title: '', excerpt: '', image: '/images/banners/kerala-plantation.jpg', tag: 'Farm Origins', author: 'Richmount Editorial', readTime: '5 min read', enabled: true });
                addToast({ type: 'success', title: 'Story Added', message: 'Saved to SQL and visible on Our Stories.' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007832] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Origin Story
            </button>
          </div>
        </div>
      )}

      {/* SUBTAB 3: About Us Milestones & Sourcing Stats */}
      {activeSubTab === 'milestones' && (
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-[#E4EBE5] p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">Partner Farms</label>
              <input
                type="number"
                value={stats.totalPartnerFarms}
                onChange={e => setStats({ ...stats, totalPartnerFarms: Number(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">Countries Exported</label>
              <input
                type="number"
                value={stats.countriesExported}
                onChange={e => setStats({ ...stats, countriesExported: Number(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">Annual Export Volume</label>
              <input
                type="text"
                value={stats.annualMetricTons}
                onChange={e => setStats({ ...stats, annualMetricTons: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142419] mb-1">Direct Farmers</label>
              <input
                type="number"
                value={stats.directFarmersSupported}
                onChange={e => setStats({ ...stats, directFarmersSupported: Number(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs tabular-nums"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E4EBE5] divide-y divide-[#E4EBE5]">
            {siteContent.milestones.map(m => (
              <div key={m.id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-[#007832]">{m.year} • {m.location}</span>
                  <h4 className="text-sm font-bold text-[#142419] mt-0.5">{m.title}</h4>
                  <p className="text-xs text-[#5C6F62] mt-0.5">{m.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteContent(prev => ({
                        ...prev,
                        milestones: prev.milestones.map(item =>
                          item.id === m.id ? { ...item, enabled: !item.enabled } : item
                        )
                      }))
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      m.enabled ? 'bg-[#EEF7F1] text-[#007832]' : 'bg-[#F1F4F2] text-[#5C6F62]'
                    }`}
                  >
                    {m.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {m.enabled ? 'Visible' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteContent(prev => ({
                        ...prev,
                        milestones: prev.milestones.filter(item => item.id !== m.id)
                      }))
                    }
                    className="p-1.5 rounded-lg border border-[#E4EBE5] text-[#5C6F62] hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-[#E4EBE5] p-5 space-y-3">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">Add Milestone</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Year (e.g. 2025)"
                value={newMilestone.year}
                onChange={e => setNewMilestone({ ...newMilestone, year: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="text"
                placeholder="Milestone Title *"
                value={newMilestone.title}
                onChange={e => setNewMilestone({ ...newMilestone, title: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="text"
                placeholder="Location"
                value={newMilestone.location}
                onChange={e => setNewMilestone({ ...newMilestone, location: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Description..."
              value={newMilestone.description}
              onChange={e => setNewMilestone({ ...newMilestone, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (!newMilestone.title.trim()) return;
                updateSiteContent(prev => ({
                  ...prev,
                  milestones: [...prev.milestones, { ...newMilestone, id: `m-${Date.now()}` }]
                }));
                setNewMilestone({ year: new Date().getFullYear().toString(), title: '', description: '', location: 'Kerala, India', imageUrl: '/images/banners/kerala-plantation.jpg', enabled: true });
                addToast({ type: 'success', title: 'Milestone Added', message: 'Saved to SQL and visible on About Us.' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007832] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Milestone
            </button>
          </div>
        </div>
      )}

      {/* SUBTAB 4: Team Members */}
      {activeSubTab === 'team' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {siteContent.teamMembers.map(member => (
              <div key={member.id} className="bg-white rounded-xl border border-[#E4EBE5] p-4 flex items-start gap-4">
                <img
                  src={member.avatar || '/images/avatars/avatar-1.svg'}
                  alt={member.name}
                  className="w-12 h-12 rounded-full object-cover border border-[#E4EBE5] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-[#142419]">{member.name}</h4>
                  <p className="text-xs font-semibold text-[#007832]">{member.role}</p>
                  <p className="text-xs text-[#5C6F62] mt-1">{member.bio}</p>
                  <div className="flex items-center gap-2 mt-3">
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
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                        member.enabled ? 'bg-[#EEF7F1] text-[#007832]' : 'bg-[#F1F4F2] text-[#5C6F62]'
                      }`}
                    >
                      {member.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {member.enabled ? 'Visible' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateSiteContent(prev => ({
                          ...prev,
                          teamMembers: prev.teamMembers.filter(m => m.id !== member.id)
                        }))
                      }
                      className="p-1.5 text-[#5C6F62] hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-[#E4EBE5] p-5 space-y-3">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">Add Team Member</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full Name *"
                value={newTeam.name}
                onChange={e => setNewTeam({ ...newTeam, name: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="text"
                placeholder="Role / Title *"
                value={newTeam.role}
                onChange={e => setNewTeam({ ...newTeam, role: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Short bio..."
              value={newTeam.bio}
              onChange={e => setNewTeam({ ...newTeam, bio: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
            />
            <AdminImageUploadInput
              label="Member Avatar / Photo"
              value={newTeam.avatar}
              onChange={(url) => setNewTeam({ ...newTeam, avatar: url })}
            />
            <button
              type="button"
              onClick={() => {
                if (!newTeam.name.trim()) return;
                updateSiteContent(prev => ({
                  ...prev,
                  teamMembers: [...prev.teamMembers, { ...newTeam, id: `tm-${Date.now()}` }]
                }));
                setNewTeam({ name: '', role: '', bio: '', avatar: '/images/avatars/avatar-1.svg', enabled: true });
                addToast({ type: 'success', title: 'Team Member Added', message: 'Saved to SQL and visible on About Us.' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007832] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Team Member
            </button>
          </div>
        </div>
      )}

      {/* SUBTAB 5: Global Divisions / Ventures */}
      {activeSubTab === 'ventures' && (
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-[#E4EBE5] divide-y divide-[#E4EBE5]">
            {siteContent.otherVentures.map(v => (
              <div key={v.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase text-[#007832]">{v.category}</span>
                  <h4 className="text-sm font-bold text-[#142419]">{v.name}</h4>
                  <p className="text-xs text-[#5C6F62]">{v.tagline} — {v.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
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
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      v.enabled ? 'bg-[#EEF7F1] text-[#007832]' : 'bg-[#F1F4F2] text-[#5C6F62]'
                    }`}
                  >
                    {v.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {v.enabled ? 'Visible' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteContent(prev => ({
                        ...prev,
                        otherVentures: prev.otherVentures.filter(item => item.id !== v.id)
                      }))
                    }
                    className="p-1.5 rounded-lg border border-[#E4EBE5] text-[#5C6F62] hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-[#E4EBE5] p-5 space-y-3">
            <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider">Add Global Division / Venture</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Division / Venture Name *"
                value={newVenture.name}
                onChange={e => setNewVenture({ ...newVenture, name: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="text"
                placeholder="Tagline"
                value={newVenture.tagline}
                onChange={e => setNewVenture({ ...newVenture, tagline: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
              <input
                type="url"
                placeholder="Website URL"
                value={newVenture.url}
                onChange={e => setNewVenture({ ...newVenture, url: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Short description..."
              value={newVenture.description}
              onChange={e => setNewVenture({ ...newVenture, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#FAFBF9] border border-[#E4EBE5] text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (!newVenture.name.trim()) return;
                updateSiteContent(prev => ({
                  ...prev,
                  otherVentures: [...prev.otherVentures, { ...newVenture, id: `ven-${Date.now()}` }]
                }));
                setNewVenture({ name: '', tagline: '', url: 'https://richmountexim.com', description: '', category: 'Global Division', enabled: true });
                addToast({ type: 'success', title: 'Division Added', message: 'Saved to SQL and visible in Footer.' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007832] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Global Division
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
