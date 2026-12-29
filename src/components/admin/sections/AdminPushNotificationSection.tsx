import React, { useState } from 'react';
import { 
  Bell, 
  Send, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Users, 
  AlertTriangle, 
  Sparkles, 
  TrendingUp, 
  ExternalLink,
  Smartphone,
  Globe,
  Radio,
  X,
  Plus
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { PushNotification } from '../../../types';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';

const NOTIFICATION_ICON_PRESETS = [
  { label: 'Spices & Herbs', url: '/images/categories/spices-herbs.jpg' },
  { label: 'Alleppey Turmeric', url: '/images/products/sp-3.jpg' },
  { label: 'Malabar Pepper', url: '/images/products/sp-7.jpg' }
];

export const AdminPushNotificationSection: React.FC = () => {
  const {
    pushNotifications = [],
    sendPushNotification,
    deletePushNotification,
    currentUser,
    addToast
  } = useApp();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState<PushNotification['category']>('Price Update');
  const [targetAudience, setTargetAudience] = useState<PushNotification['targetAudience']>('All Buyers & Importers');
  const [priority, setPriority] = useState<PushNotification['priority']>('Normal');
  const [actionUrl, setActionUrl] = useState('');
  const [notificationIcon, setNotificationIcon] = useState('');
  const [isBroadcasting, setIsBroadcasting] = useState(false);

  // Quick templates for fast notifications
  const TEMPLATES = [
    {
      title: '🌿 New Season Wayanad Black Pepper Harvest Available',
      body: 'Export Grade 550g/l - 600g/l Tellicherry Garbled Extra Bold now available for container booking with lab assay reports.',
      category: 'Harvest Alert' as const,
      audience: 'All Buyers & Importers' as const,
      priority: 'High' as const,
      url: '/products'
    },
    {
      title: '📉 FOB Price Adjustment - Organic Alleppey Turmeric 5.5% Curcumin',
      body: 'Bulk export pricing updated for 20ft / 40ft FCL shipments to Jebel Ali & Rotterdam. Request updated proforma today.',
      category: 'Price Update' as const,
      audience: 'VIP Importers' as const,
      priority: 'Normal' as const,
      url: '/quotation'
    },
    {
      title: '📜 USDA Organic & EU BRCGS Annual Audit Renewal Passed',
      body: 'Verified batch audit documentation, microbiological COA & heavy metal clearance certificates uploaded to accreditation desk.',
      category: 'Quality Cert Broadcast' as const,
      audience: 'All Buyers & Importers' as const,
      priority: 'Normal' as const,
      url: '/certificates'
    },
    {
      title: '🚢 Special Ocean Freight Subsidy on Combined Spice & Basmati Rice Shipments',
      body: 'Avail discounted mixed container stuffing from Mundra & Cochin ports valid for next 14 days.',
      category: 'Freight Discount' as const,
      audience: 'Active Chat Inquiries' as const,
      priority: 'High' as const,
      url: '/chat'
    }
  ];

  const handleApplyTemplate = (tpl: typeof TEMPLATES[0]) => {
    setTitle(tpl.title);
    setBody(tpl.body);
    setCategory(tpl.category);
    setTargetAudience(tpl.audience);
    setPriority(tpl.priority);
    setActionUrl(tpl.url);
    addToast({
      type: 'info',
      title: 'Template Applied',
      message: `Loaded draft for "${tpl.category}".`
    });
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Please provide both a notification title and message body.'
      });
      return;
    }

    setIsBroadcasting(true);

    setTimeout(() => {
      sendPushNotification({
        title: title.trim(),
        body: body.trim(),
        category,
        targetAudience,
        priority,
        actionUrl: actionUrl.trim() || undefined,
        icon: notificationIcon.trim() || undefined
      });

      setIsBroadcasting(false);
      setTitle('');
      setBody('');
      setActionUrl('');
      setNotificationIcon('');
    }, 500);
  };

  // Metrics
  const totalSent = pushNotifications.length;
  const totalDelivered = pushNotifications.reduce((acc, n) => acc + (n.deliveredCount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#142419] flex items-center gap-2">
            <Radio className="w-5 h-5 text-[#007832] animate-pulse" />
            Global Trade Push Notifications & Broadcast Center
          </h2>
          <p className="text-xs text-[#4B6353] mt-0.5">
            Broadcast harvest updates, spot price discounts, and shipping advisories directly to buyers' mobile devices and browsers.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-[#F3F8F4] px-3 py-1.5 rounded-xl border border-[#DFEAE2] flex items-center gap-2">
            <span className="text-[#4B6353]">Broadcasts:</span>
            <strong className="text-[#007832]">{totalSent}</strong>
          </div>
          <div className="bg-[#F3F8F4] px-3 py-1.5 rounded-xl border border-[#DFEAE2] flex items-center gap-2">
            <span className="text-[#4B6353]">Total Delivered:</span>
            <strong className="text-[#007832]">{totalDelivered.toLocaleString()} recipients</strong>
          </div>
        </div>
      </div>

      {/* Main 2-Column Split: Broadcast Composer vs Live Device Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form Composer (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Quick Pre-made Templates */}
          <div className="bg-white p-4 rounded-2xl border border-[#DFEAE2] shadow-xs space-y-2.5">
            <span className="text-xs font-bold text-[#142419] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#007832]" />
              Quick Notification Presets:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TEMPLATES.map((tpl, idx) => (
                <button
                  key={idx}
                  onClick={() => handleApplyTemplate(tpl)}
                  className="p-2.5 text-left rounded-xl bg-[#FBFDF9] hover:bg-[#EBF3ED] border border-[#DFEAE2] transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#007832] mb-1">
                    <span>{tpl.category}</span>
                    <span className="text-stone-400 group-hover:text-[#007832]">Use &rarr;</span>
                  </div>
                  <p className="text-xs font-bold text-[#142419] line-clamp-1">{tpl.title}</p>
                  <p className="text-[11px] text-[#4B6353] line-clamp-1 mt-0.5">{tpl.body}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Composer Form */}
          <form onSubmit={handleSendBroadcast} className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#007832]">
              Compose Push Broadcast
            </h3>

            <div>
              <label className="block text-xs font-bold text-[#142419] mb-1">Notification Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 🌿 New Season Alleppey Turmeric 5.5% Curcumin Available"
                className="w-full p-2.5 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832] font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#142419] mb-1">Message Content / Body *</label>
              <textarea
                required
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Brief, high-impact announcement for international spice importers and procurement managers..."
                className="w-full p-2.5 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832] leading-relaxed"
              />
              <div className="flex justify-between items-center text-[10px] text-stone-400 mt-1">
                <span>Recommended: under 120 characters for optimal lockscreen display.</span>
                <span>{body.length} chars</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#142419] mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full p-2 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                >
                  <option value="Price Update">Price Update</option>
                  <option value="Harvest Alert">Harvest Alert</option>
                  <option value="Freight Discount">Freight Discount</option>
                  <option value="Quality Cert Broadcast">Quality Cert Broadcast</option>
                  <option value="General Trade Notice">General Trade Notice</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#142419] mb-1">Target Audience</label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value as any)}
                  className="w-full p-2 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                >
                  <option value="All Buyers & Importers">All Buyers & Importers</option>
                  <option value="VIP Importers">VIP Importers</option>
                  <option value="Active Chat Inquiries">Active Chat Inquiries</option>
                  <option value="Sample Requesters">Sample Requesters</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#142419] mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full p-2 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High Priority</option>
                  <option value="Urgent">Urgent / Flash</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#142419] mb-1">Action Link (Optional URL)</label>
              <input
                type="text"
                value={actionUrl}
                onChange={(e) => setActionUrl(e.target.value)}
                placeholder="e.g. /products or https://richmountspices.com/quote"
                className="w-full p-2 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl outline-none focus:border-[#007832]"
              />
            </div>

            <div className="pt-2 border-t border-[#DFEAE2]">
              <AdminImageUploadInput
                label="Notification Thumbnail / Product Badge (Optional)"
                value={notificationIcon}
                onChange={(newVal) => setNotificationIcon(newVal)}
                presets={NOTIFICATION_ICON_PRESETS}
                aspectRatioLabel="Square icon recommended"
                placeholder="https://... or upload thumbnail"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[11px] text-stone-500">
                Dispatching as: <strong className="text-[#007832]">{currentUser.name}</strong>
              </span>

              <button
                type="submit"
                disabled={isBroadcasting || !title.trim() || !body.trim()}
                className={`px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-xs ${
                  isBroadcasting || !title.trim() || !body.trim()
                    ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                    : 'bg-[#007832] hover:bg-[#006028] text-white'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>{isBroadcasting ? 'Broadcasting to Network...' : 'Send Push Notification Now'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Live Mockup Previews (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-[#DFEAE2] shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-[#142419] flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#007832]" />
              Live Device Lockscreen Preview
            </h3>

            {/* Simulated Phone Lock Screen Card */}
            <div className="bg-stone-900 text-white rounded-2xl p-4 shadow-xl border border-stone-800 space-y-3 font-sans">
              <div className="flex items-center justify-between text-[10px] text-stone-400 pb-2 border-b border-stone-800">
                <span>RICHMOUNT SPICES • NOW</span>
                <span className="bg-[#007832] text-white text-[9px] px-1.5 py-0.2 rounded font-bold">{priority}</span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#007832] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                  R
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-white line-clamp-1">
                    {title || 'Richmount Spices Export Alert'}
                  </h4>
                  <p className="text-[11px] text-stone-300 mt-0.5 line-clamp-2 leading-relaxed">
                    {body || 'Configure your title and message on the left to see the live lockscreen notification rendering.'}
                  </p>
                  {actionUrl && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#76BD1F] mt-1 font-semibold">
                      <span>Tap to view ({actionUrl})</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Simulated Desktop Web Push Notification */}
            <div className="pt-2">
              <h4 className="text-[11px] font-bold text-[#4B6353] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#007832]" />
                Browser Web Push Banner:
              </h4>
              <div className="bg-[#F8FAF8] border border-[#DFEAE2] rounded-xl p-3 shadow-xs flex items-start gap-3">
                <div className="w-7 h-7 rounded-md bg-[#007832] text-white font-bold text-xs flex items-center justify-center shrink-0">
                  R
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#007832]">richmountspices.com</span>
                    <span className="text-[9px] text-stone-400">Just now</span>
                  </div>
                  <p className="text-xs font-bold text-[#142419] truncate">{title || 'Spice Export Rate Notification'}</p>
                  <p className="text-[11px] text-[#4B6353] line-clamp-2 mt-0.5">{body || 'Real-time agro-commodity intelligence.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Broadcast History Logs Table */}
      <div className="bg-white rounded-2xl border border-[#DFEAE2] shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#DFEAE2] flex items-center justify-between">
          <h3 className="text-xs font-bold text-[#142419] uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#007832]" />
            Broadcast Transmission Logs & Analytics ({pushNotifications.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAF8] border-b border-[#DFEAE2] text-[#4B6353] uppercase font-bold text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Notification Title & Content</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Target Audience</th>
                <th className="p-3.5">Delivered</th>
                <th className="p-3.5">CTR</th>
                <th className="p-3.5">Sent At / Dispatcher</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFEAE2]">
              {pushNotifications.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#4B6353]">
                    No push notifications dispatched yet.
                  </td>
                </tr>
              ) : (
                pushNotifications.map((notif) => (
                  <tr key={notif.id} className="hover:bg-[#FBFDF9] transition-colors">
                    <td className="p-3.5 max-w-sm">
                      <div className="font-bold text-[#142419] line-clamp-1">{notif.title}</div>
                      <p className="text-[11px] text-[#4B6353] line-clamp-1 mt-0.5">{notif.body}</p>
                      {notif.actionUrl && (
                        <span className="text-[10px] text-[#007832] font-mono mt-0.5 block">
                          Link: {notif.actionUrl}
                        </span>
                      )}
                    </td>
                    <td className="p-3.5">
                      <span className="text-[10px] font-semibold bg-[#EBF3ED] text-[#007832] px-2 py-0.5 rounded">
                        {notif.category}
                      </span>
                    </td>
                    <td className="p-3.5 text-stone-700 font-medium">
                      {notif.targetAudience}
                    </td>
                    <td className="p-3.5 font-mono text-stone-900 font-bold">
                      {notif.deliveredCount?.toLocaleString() || '1,200'}
                    </td>
                    <td className="p-3.5">
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {notif.clickRate || '8.4%'}
                      </span>
                    </td>
                    <td className="p-3.5 text-stone-500 font-mono text-[11px]">
                      <div>{notif.sentAt}</div>
                      <div className="text-[10px] text-stone-400">by {notif.sentBy}</div>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => {
                          if (confirm('Delete this broadcast transmission record?')) {
                            deletePushNotification(notif.id);
                          }
                        }}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
