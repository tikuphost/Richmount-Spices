import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Search, 
  Filter, 
  Tag as TagIcon, 
  Plus, 
  X, 
  Send, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ShieldAlert, 
  Trash2, 
  Download, 
  User, 
  Building2, 
  Globe2, 
  Mail, 
  Phone, 
  Edit3, 
  Save, 
  Sparkles,
  ArrowRight,
  FileText,
  UserCheck,
  Check,
  MoreVertical,
  RefreshCw,
  Calendar,
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ChatSession, ChatMessage } from '../../types';

export const AdminChatSection: React.FC = () => {
  const {
    chatSessions = [],
    chatMessages = [],
    currentUser,
    adminAccounts = [],
    assignChatSession,
    sendAdminMessage,
    updateSessionStatus,
    updateSessionPriority,
    addSessionTag,
    removeSessionTag,
    updateSessionAdminNotes,
    deleteChatSession,
    availableTags,
    addGlobalTag,
    markSessionAsReadByAdmin,
    addToast
  } = useApp();

  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'pending' | 'resolved' | 'archived'>('all');
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'normal' | 'high' | 'urgent'>('all');
  const [agentFilter, setAgentFilter] = useState<string>('all');

  // Active Selected Session
  const [selectedSessionId, setSelectedSessionId] = useState<string>(() => {
    return chatSessions[0]?.id || '';
  });

  // Keep selected session synced if list changes
  useEffect(() => {
    if (!selectedSessionId && chatSessions.length > 0) {
      setSelectedSessionId(chatSessions[0].id);
    }
  }, [chatSessions, selectedSessionId]);

  const activeSession = chatSessions.find(s => s.id === selectedSessionId) || chatSessions[0] || null;

  // Mark as read when selected
  useEffect(() => {
    if (activeSession && activeSession.unreadAdminCount > 0) {
      markSessionAsReadByAdmin(activeSession.id);
    }
  }, [activeSession?.id]);

  // Reply Input & Custom Tag Input
  const [adminReplyText, setAdminReplyText] = useState('');
  const [customTagInput, setCustomTagInput] = useState('');
  const [isAddingCustomTag, setIsAddingCustomTag] = useState(false);

  // Admin Notes local editing
  const [notesEditing, setNotesEditing] = useState(false);
  const [notesDraft, setNotesDraft] = useState('');

  useEffect(() => {
    if (activeSession) {
      setNotesDraft(activeSession.adminNotes || '');
    }
  }, [activeSession?.id]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Filtered session list
  const filteredSessions = chatSessions.filter(session => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      session.contactIdentifier.toLowerCase().includes(q) ||
      session.customerName.toLowerCase().includes(q) ||
      (session.customerEmail && session.customerEmail.toLowerCase().includes(q)) ||
      (session.customerPhone && session.customerPhone.toLowerCase().includes(q)) ||
      (session.customerCompany && session.customerCompany.toLowerCase().includes(q)) ||
      (session.lastMessageText && session.lastMessageText.toLowerCase().includes(q)) ||
      (session.assignedAgent && session.assignedAgent.toLowerCase().includes(q));

    const matchesStatus = statusFilter === 'all' || session.status === statusFilter;
    const matchesTag = tagFilter === 'all' || session.tags.includes(tagFilter);
    const matchesPriority = priorityFilter === 'all' || session.priority === priorityFilter;
    const matchesAgent = agentFilter === 'all' || 
      (agentFilter === 'unassigned' ? (!session.assignedAgent || session.assignedAgent === 'Unassigned') : session.assignedAgent === agentFilter);

    return matchesSearch && matchesStatus && matchesTag && matchesPriority && matchesAgent;
  });

  // Active session messages
  const activeSessionMessages = activeSession
    ? chatMessages.filter(m => m.sessionId === activeSession.id)
    : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSessionMessages.length]);

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminReplyText.trim() || !activeSession) return;
    sendAdminMessage(activeSession.id, adminReplyText.trim());
    setAdminReplyText('');
  };

  const handleAddCustomTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTagInput.trim() || !activeSession) return;
    addSessionTag(activeSession.id, customTagInput.trim());
    setCustomTagInput('');
    setIsAddingCustomTag(false);
  };

  const handleSaveNotes = () => {
    if (!activeSession) return;
    updateSessionAdminNotes(activeSession.id, notesDraft);
    setNotesEditing(false);
    addToast({
      type: 'success',
      title: 'Notes Saved',
      message: 'Internal admin notes updated successfully.'
    });
  };

  // Canned Responses for fast support
  const CANNED_RESPONSES = [
    { label: 'COA & Test Specs', text: 'We have dispatched the latest Certificate of Analysis (COA) with Curcumin / Piperine titration assay and heavy metal lab reports to your registered email.' },
    { label: 'FOB Rate Acknowledgement', text: 'Thank you for your inquiry. Our export logistics desk is calculating current FOB Mundra / Cochin rates and ocean freight to your destination port.' },
    { label: 'Sample Courier Info', text: 'We have registered your sample request. 500g vacuum-sealed export evaluation packs will be dispatched via DHL Express with tracking.' },
    { label: 'Private Label Specs', text: 'We offer full OEM standup pouch packaging (100g, 250g, 500g, 1kg) with custom multi-color rotogravure printing. Minimum order is 5,000 pouches.' }
  ];

  const handleExportTranscript = () => {
    if (!activeSession) return;
    const header = `RICHMOUNT SPICES EXPORT DESK - CHAT TRANSCRIPT\nSession ID: ${activeSession.id}\nCustomer: ${activeSession.customerName} (${activeSession.contactIdentifier})\nCompany: ${activeSession.customerCompany || 'N/A'}\nCountry: ${activeSession.customerCountry || 'N/A'}\nAssigned Agent: ${activeSession.assignedAgent || 'Unassigned'}\nTags: ${activeSession.tags.join(', ')}\nStatus: ${activeSession.status}\nExport Date: ${new Date().toLocaleString()}\n--------------------------------------------------\n\n`;
    const body = activeSessionMessages.map(m => `[${new Date(m.timestamp).toLocaleString()}] ${m.sender.toUpperCase()} (${m.senderName}): ${m.message}`).join('\n\n');
    
    const blob = new Blob([header + body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `richmount_chat_${activeSession.contactIdentifier.replace(/[^a-zA-Z0-9]/g, '_')}_transcript.txt`;
    link.click();
    URL.revokeObjectURL(url);
    addToast({
      type: 'success',
      title: 'Transcript Exported',
      message: 'Chat history transcript downloaded.'
    });
  };

  // Metrics summary
  const totalChats = chatSessions.length;
  const openChats = chatSessions.filter(s => s.status === 'open').length;
  const pendingChats = chatSessions.filter(s => s.status === 'pending').length;
  const resolvedChats = chatSessions.filter(s => s.status === 'resolved').length;
  const unreadCount = chatSessions.reduce((acc, s) => acc + (s.unreadAdminCount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-[#DFEAE2] shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#4B6353] mb-1 font-semibold">
            <span>Total Inquiries</span>
            <MessageSquare className="w-4 h-4 text-[#007832]" />
          </div>
          <span className="font-mono text-2xl font-bold text-[#142419]">{totalChats}</span>
          <span className="text-[10px] text-[#007832] block mt-0.5">All customer sessions</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#DFEAE2] shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#4B6353] mb-1 font-semibold">
            <span>Open Inquiries</span>
            <AlertCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="font-mono text-2xl font-bold text-emerald-600">{openChats}</span>
          <span className="text-[10px] text-[#4B6353] block mt-0.5">Awaiting reply</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#DFEAE2] shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#4B6353] mb-1 font-semibold">
            <span>Pending Follow-up</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <span className="font-mono text-2xl font-bold text-amber-600">{pendingChats}</span>
          <span className="text-[10px] text-[#4B6353] block mt-0.5">Quotation in progress</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#DFEAE2] shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#4B6353] mb-1 font-semibold">
            <span>Resolved</span>
            <CheckCircle2 className="w-4 h-4 text-[#4A9A6B]" />
          </div>
          <span className="font-mono text-2xl font-bold text-[#142419]">{resolvedChats}</span>
          <span className="text-[10px] text-[#4B6353] block mt-0.5">Closed deals / queries</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#DFEAE2] shadow-xs col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-xs text-[#4B6353] mb-1 font-semibold">
            <span>Unread Messages</span>
            <Sparkles className="w-4 h-4 text-red-500" />
          </div>
          <span className="font-mono text-2xl font-bold text-red-600">{unreadCount}</span>
          <span className="text-[10px] text-red-500 font-medium block mt-0.5">Requires attention</span>
        </div>
      </div>

      {/* Main Split Chat Workspace */}
      <div className="bg-white rounded-2xl border border-[#DFEAE2] shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        
        {/* Left Column: Chat Inquiries List (4 cols) */}
        <div className="lg:col-span-4 border-r border-[#DFEAE2] flex flex-col bg-[#FBFDF9]">
          {/* Header & Search */}
          <div className="p-4 border-b border-[#DFEAE2] space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#142419] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#007832]" />
                Customer Inquiries
              </h3>
              <span className="text-xs bg-[#EBF3ED] text-[#007832] font-mono px-2 py-0.5 rounded-full font-bold">
                {filteredSessions.length} active
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search email, mobile, name, tags..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl focus:border-[#007832] outline-none"
              />
              <Search className="w-3.5 h-3.5 text-[#4B6353] absolute left-2.5 top-2.5" />
            </div>

            {/* Status Filter Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
              {(['all', 'open', 'pending', 'resolved'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg uppercase whitespace-nowrap transition-colors cursor-pointer ${
                    statusFilter === status
                      ? 'bg-[#007832] text-white'
                      : 'bg-[#F3F8F4] text-[#4B6353] hover:text-[#007832] hover:bg-[#E2ECE5]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {/* Agent Assigning Filter & Tag Filter */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 bg-[#FBFDF9] border border-[#DFEAE2] rounded-lg px-2 py-1">
                <Users className="w-3 h-3 text-[#007832] shrink-0" />
                <select
                  value={agentFilter}
                  onChange={(e) => setAgentFilter(e.target.value)}
                  className="w-full text-[11px] bg-transparent text-[#142419] outline-none cursor-pointer truncate"
                >
                  <option value="all">All Agents</option>
                  <option value="unassigned">Unassigned</option>
                  {adminAccounts.map(acc => (
                    <option key={acc.id} value={acc.name}>{acc.name}</option>
                  ))}
                  <option value="Richmount Export Desk">Export Desk</option>
                  <option value="Richmount Admin">Richmount Admin</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-[#FBFDF9] border border-[#DFEAE2] rounded-lg px-2 py-1">
                <TagIcon className="w-3 h-3 text-[#007832] shrink-0" />
                <select
                  value={tagFilter}
                  onChange={(e) => setTagFilter(e.target.value)}
                  className="w-full text-[11px] bg-transparent text-[#142419] outline-none cursor-pointer truncate"
                >
                  <option value="all">All Tags</option>
                  {availableTags.map(tag => (
                    <option key={tag} value={tag}>{tag}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Session List Feed */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#DFEAE2]">
            {filteredSessions.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#4B6353]">
                No chat inquiries found matching your filters.
              </div>
            ) : (
              filteredSessions.map((session) => {
                const isSelected = activeSession?.id === session.id;
                const hasUnread = session.unreadAdminCount > 0;

                return (
                  <div
                    key={session.id}
                    onClick={() => setSelectedSessionId(session.id)}
                    className={`p-3.5 cursor-pointer transition-colors relative ${
                      isSelected
                        ? 'bg-[#EBF3ED] border-l-4 border-[#007832]'
                        : 'hover:bg-[#F3F8F4] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-[#007832]/10 text-[#007832] font-bold text-xs flex items-center justify-center shrink-0">
                          {session.customerName.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-xs text-[#142419] truncate">
                              {session.customerName}
                            </span>
                            {session.priority === 'urgent' && (
                              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" title="Urgent" />
                            )}
                          </div>
                          <span className="text-[10px] text-[#4B6353] block truncate font-mono">
                            {session.contactIdentifier}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="text-[9px] text-[#4B6353]">
                          {new Date(session.lastMessageTime || session.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {hasUnread && (
                          <span className="bg-red-500 text-white font-bold text-[9px] px-1.5 py-0.2 rounded-full">
                            {session.unreadAdminCount} new
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Assigned Agent pill */}
                    <div className="flex items-center gap-1 text-[10px] text-[#4B6353] mb-1.5">
                      <UserCheck className="w-3 h-3 text-[#007832]" />
                      <span className="truncate">Assigned: <strong className="text-[#142419]">{session.assignedAgent || 'Unassigned'}</strong></span>
                    </div>

                    {/* Last message snippet */}
                    <p className="text-xs text-[#4B6353] line-clamp-1 mb-2">
                      {session.lastMessageText || 'No messages yet.'}
                    </p>

                    {/* Tags preview */}
                    <div className="flex flex-wrap gap-1 items-center">
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                        session.status === 'open'
                          ? 'bg-emerald-100 text-emerald-800'
                          : session.status === 'pending'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {session.status}
                      </span>

                      {session.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] bg-white border border-[#DFEAE2] text-[#007832] px-1.5 py-0.5 rounded font-medium truncate max-w-[110px]"
                        >
                          #{tag}
                        </span>
                      ))}

                      {session.tags.length > 2 && (
                        <span className="text-[9px] text-[#4B6353]">
                          +{session.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Active Conversation & Management (8 cols) */}
        {activeSession ? (
          <div className="lg:col-span-8 flex flex-col bg-white">
            {/* Top Customer Info Bar & Assignment */}
            <div className="p-4 border-b border-[#DFEAE2] bg-[#FBFDF9] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#007832] text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {activeSession.customerName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-[#142419]">
                      {activeSession.customerName}
                    </h4>
                    {activeSession.customerCompany && (
                      <span className="text-xs text-[#4B6353] flex items-center gap-1">
                        <Building2 className="w-3 h-3 text-[#007832]" />
                        {activeSession.customerCompany}
                      </span>
                    )}
                    {activeSession.customerCountry && (
                      <span className="text-xs text-[#4B6353] flex items-center gap-1">
                        <Globe2 className="w-3 h-3 text-[#007832]" />
                        {activeSession.customerCountry}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#4B6353] mt-0.5">
                    <span className="font-mono text-[#007832] font-semibold">
                      Ref: {activeSession.contactIdentifier}
                    </span>
                    <span>• Started: {new Date(activeSession.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Chat Assigning Section & Status & Priority Controls */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Chat Assigning Dropdown (HIGHLIGHTED FEATURE) */}
                <div className="flex items-center gap-1.5 bg-white border border-[#007832]/30 px-2.5 py-1 rounded-xl shadow-2xs">
                  <UserCheck className="w-3.5 h-3.5 text-[#007832]" />
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-[#4B6353] uppercase leading-none">Assign Agent:</span>
                    <select
                      value={activeSession.assignedAgent || 'Richmount Export Desk'}
                      onChange={(e) => assignChatSession(activeSession.id, e.target.value)}
                      className="text-xs font-semibold text-[#142419] bg-transparent outline-none cursor-pointer"
                    >
                      <option value="Unassigned">Unassigned</option>
                      <option value="Richmount Export Desk">Richmount Export Desk</option>
                      <option value="Richmount Admin">Richmount Admin</option>
                      {adminAccounts.map(acc => (
                        <option key={acc.id} value={acc.name}>
                          {acc.name} ({acc.title || acc.role})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <select
                  value={activeSession.status}
                  onChange={(e) => updateSessionStatus(activeSession.id, e.target.value as any)}
                  className={`text-xs font-bold px-2.5 py-1.5 rounded-xl border outline-none cursor-pointer ${
                    activeSession.status === 'open'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : activeSession.status === 'pending'
                      ? 'bg-amber-50 text-amber-800 border-amber-300'
                      : 'bg-gray-50 text-gray-800 border-gray-300'
                  }`}
                >
                  <option value="open">STATUS: OPEN</option>
                  <option value="pending">STATUS: PENDING</option>
                  <option value="resolved">STATUS: RESOLVED</option>
                  <option value="archived">STATUS: ARCHIVED</option>
                </select>

                <select
                  value={activeSession.priority}
                  onChange={(e) => updateSessionPriority(activeSession.id, e.target.value as any)}
                  className="text-xs bg-white text-[#142419] border border-[#DFEAE2] px-2.5 py-1.5 rounded-xl outline-none cursor-pointer"
                >
                  <option value="low">Priority: Low</option>
                  <option value="normal">Priority: Normal</option>
                  <option value="high">Priority: High</option>
                  <option value="urgent">Priority: URGENT</option>
                </select>

                <button
                  onClick={handleExportTranscript}
                  title="Export Transcript (.txt)"
                  className="p-2 text-[#4B6353] hover:text-[#007832] hover:bg-[#E2ECE5] rounded-xl border border-[#DFEAE2] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    if (confirm(`Delete chat inquiry from ${activeSession.customerName}? This cannot be undone.`)) {
                      deleteChatSession(activeSession.id);
                    }
                  }}
                  title="Delete Chat Inquiry"
                  className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl border border-red-200 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Admin Reference Tags & Internal Notes Bar (HIGHLIGHTED USER FEATURE) */}
            <div className="bg-[#F3F8F4] border-b border-[#DFEAE2] p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-[#142419] flex items-center gap-1 mr-1">
                    <TagIcon className="w-3.5 h-3.5 text-[#007832]" />
                    Admin Reference Tags:
                  </span>

                  {/* Active Tags Pills */}
                  {activeSession.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-[#007832] border border-[#DFEAE2] px-2 py-0.5 rounded-md shadow-2xs"
                    >
                      <span>#{tag}</span>
                      <button
                        onClick={() => removeSessionTag(activeSession.id, tag)}
                        className="hover:text-red-600 p-0.5 rounded cursor-pointer"
                        title="Remove tag"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}

                  {/* Quick Add Custom Tag Input / Button */}
                  {isAddingCustomTag ? (
                    <form onSubmit={handleAddCustomTag} className="inline-flex items-center gap-1">
                      <input
                        type="text"
                        autoFocus
                        value={customTagInput}
                        onChange={(e) => setCustomTagInput(e.target.value)}
                        placeholder="Tag name (e.g. VIP Buyer)..."
                        className="text-[11px] bg-white border border-[#007832] rounded-md px-2 py-0.5 outline-none w-32"
                      />
                      <button
                        type="submit"
                        className="p-1 bg-[#007832] text-white rounded text-xs hover:bg-[#006028] cursor-pointer"
                      >
                        <Check className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAddingCustomTag(false)}
                        className="p-1 text-[#4B6353] hover:text-[#142419] rounded text-xs cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </form>
                  ) : (
                    <button
                      onClick={() => setIsAddingCustomTag(true)}
                      className="inline-flex items-center gap-1 text-[11px] text-[#007832] hover:bg-[#E2ECE5] bg-white/60 border border-dashed border-[#007832]/50 px-2 py-0.5 rounded-md cursor-pointer font-medium transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Tag</span>
                    </button>
                  )}
                </div>

                {/* Quick available tags suggestions */}
                <div className="flex items-center gap-1 overflow-x-auto text-[10px] text-[#4B6353]">
                  <span className="shrink-0 font-medium">Quick attach:</span>
                  {availableTags
                    .filter(t => !activeSession.tags.includes(t))
                    .slice(0, 4)
                    .map(tag => (
                      <button
                        key={tag}
                        onClick={() => addSessionTag(activeSession.id, tag)}
                        className="bg-white hover:bg-[#007832] hover:text-white text-[#4B6353] border border-[#DFEAE2] px-1.5 py-0.5 rounded cursor-pointer transition-colors whitespace-nowrap"
                      >
                        +{tag}
                      </button>
                    ))}
                </div>
              </div>

              {/* Admin Private Internal Notes Toggle */}
              <div className="pt-1 flex items-start justify-between gap-2">
                <div className="flex-1">
                  {notesEditing ? (
                    <div className="space-y-1.5">
                      <textarea
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Add private export notes, custom pricing, payment terms, or shipping instructions (internal only)..."
                        rows={2}
                        className="w-full text-xs p-2 bg-white border border-[#DFEAE2] rounded-lg focus:border-[#007832] outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleSaveNotes}
                          className="px-2.5 py-1 bg-[#007832] text-white text-[10px] font-bold rounded-md hover:bg-[#006028] cursor-pointer"
                        >
                          Save Notes
                        </button>
                        <button
                          onClick={() => {
                            setNotesDraft(activeSession.adminNotes || '');
                            setNotesEditing(false);
                          }}
                          className="px-2.5 py-1 bg-gray-200 text-gray-700 text-[10px] rounded-md cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[11px] text-[#4B6353] leading-relaxed flex items-center gap-1.5">
                      <span className="font-bold text-[#142419]">Internal Notes:</span>
                      <span>{activeSession.adminNotes || 'No internal notes added yet.'}</span>
                      <button
                        onClick={() => setNotesEditing(true)}
                        className="text-[#007832] hover:underline font-semibold text-[10px] ml-1 cursor-pointer"
                      >
                        [Edit]
                      </button>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Conversation Messages Timeline */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[380px] bg-[#FBFDF9]">
              {activeSessionMessages.length === 0 ? (
                <div className="text-center py-12 text-xs text-[#4B6353]">
                  No messages recorded in this inquiry yet.
                </div>
              ) : (
                activeSessionMessages.map((msg) => {
                  const isCustomer = msg.sender === 'customer';
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${isCustomer ? 'items-start' : 'items-end'}`}
                    >
                      <div className="flex items-start gap-2 max-w-[80%]">
                        {isCustomer && (
                          <div className="w-7 h-7 rounded-full bg-[#007832]/20 text-[#007832] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {msg.senderName.charAt(0).toUpperCase()}
                          </div>
                        )}

                        <div
                          className={`p-3 rounded-2xl text-xs leading-relaxed ${
                            isCustomer
                              ? 'bg-white text-[#142419] border border-[#DFEAE2] rounded-tl-xs shadow-xs'
                              : 'bg-[#007832] text-white rounded-tr-xs shadow-xs'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-4 mb-1">
                            <span className={`text-[10px] font-bold ${isCustomer ? 'text-[#007832]' : 'text-[#E2F7D8]'}`}>
                              {isCustomer ? `${msg.senderName} (Buyer)` : `${msg.senderName} (${activeSession.assignedAgent || 'Export Desk'})`}
                            </span>
                            <span className={`text-[9px] ${isCustomer ? 'text-[#4B6353]' : 'text-white/80'}`}>
                              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>

                          <p className="whitespace-pre-wrap">{msg.message}</p>
                        </div>

                        {!isCustomer && (
                          <img
                            src={msg.senderAvatar || currentUser.avatar}
                            alt="Admin"
                            className="w-7 h-7 rounded-full object-cover border border-[#007832] shrink-0 mt-0.5"
                          />
                        )}
                      </div>
                    </motion.div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Canned Responses */}
            <div className="px-4 py-2 bg-white border-t border-[#DFEAE2] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-bold text-[#4B6353] shrink-0 uppercase">
                ⚡ Quick Reply:
              </span>
              {CANNED_RESPONSES.map((canned, idx) => (
                <button
                  key={idx}
                  onClick={() => setAdminReplyText(canned.text)}
                  className="text-[10px] whitespace-nowrap bg-[#F3F8F4] hover:bg-[#E2ECE5] text-[#007832] border border-[#DFEAE2] px-2.5 py-1 rounded-lg transition-colors cursor-pointer font-medium shrink-0"
                >
                  {canned.label}
                </button>
              ))}
            </div>

            {/* Admin Message Composer Form */}
            <form onSubmit={handleSendReply} className="p-4 bg-white border-t border-[#DFEAE2] flex items-center gap-3">
              <input
                type="text"
                value={adminReplyText}
                onChange={(e) => setAdminReplyText(e.target.value)}
                placeholder={`Reply to ${activeSession.customerName} as ${currentUser.name}...`}
                className="flex-1 px-4 py-2.5 text-xs bg-[#FBFDF9] border border-[#DFEAE2] rounded-xl focus:border-[#007832] focus:bg-white outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!adminReplyText.trim()}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                  adminReplyText.trim()
                    ? 'bg-[#007832] hover:bg-[#006028] text-white shadow-xs cursor-pointer'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <span>Send Response</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        ) : (
          <div className="lg:col-span-8 p-12 text-center text-[#4B6353] flex flex-col items-center justify-center">
            <MessageSquare className="w-12 h-12 text-[#DFEAE2] mb-3" />
            <h4 className="font-bold text-sm text-[#142419]">No Inquiries Selected</h4>
            <p className="text-xs text-[#4B6353] mt-1">
              Select an inquiry on the left to view customer communication, assign agents, and manage tags.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

