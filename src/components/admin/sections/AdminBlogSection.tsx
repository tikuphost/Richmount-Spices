import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Sparkles, 
  Clock,
  Tag,
  Search,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Hourglass,
  Check,
  MessageSquare,
  Eye,
  UserCheck,
  Play,
  Youtube
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { BlogPost } from '../../../types';
import { AdminImageUploadInput } from '../common/AdminImageUploadInput';
import {
  extractYouTubeVideoId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  normalizeYouTubeUrl
} from '../../../utils/youtube';

const CURATED_BLOG_PRESETS = [
  { label: 'Spices & Herbs', url: '/images/categories/spices-herbs.jpg' },
  { label: 'Turmeric Harvest', url: '/images/products/sp-4.jpg?v=2' },
  { label: 'Green Cardamom', url: '/images/products/sp-3.jpg' },
  { label: 'Organic Pulses', url: '/images/categories/pulses.jpg' },
  { label: 'Specialty Spices', url: '/images/categories/specialty-products.jpg' }
];

export const AdminBlogSection: React.FC = () => {
  const { 
    blogPosts = [], 
    createBlogPost, 
    updateBlogPost, 
    deleteBlogPost, 
    approveBlogPost,
    rejectBlogPost,
    currentUser,
    addToast
  } = useApp();

  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<BlogPost | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'published' | 'rejected'>('all');
  const [playingAdminVideoId, setPlayingAdminVideoId] = useState<string | null>(null);
  
  // Rejection modal state
  const [rejectingPost, setRejectingPost] = useState<BlogPost | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const startEdit = (post: BlogPost) => {
    setEditingPostId(post.id);
    setEditForm({ ...post });
    setIsCreating(false);
  };

  const startCreate = () => {
    const newTemplate: BlogPost = {
      id: '',
      title: 'Guide to Export Quality Testing: Essential Oils & ASTA Cleanliness',
      slug: 'guide-to-export-quality-testing',
      excerpt: 'How global food processors evaluate spice authenticity, piperine percentages, and microbiological safety benchmarks.',
      content: 'Authenticity in spices requires uncompromising lab testing. Learn how Richmount Spices utilizes HPLC chromatography to ensure superior essential oil levels and volatile oil integrity.',
      coverImage: '/images/categories/spices-herbs.jpg',
      youtubeUrl: '',
      author: {
        name: currentUser.name || 'Richmount Technical Quality Desk',
        role: currentUser.role === 'super_admin' ? 'Chief Agronomist' : 'Export QA Specialist',
        avatar: currentUser.avatar || '/images/avatars/avatar-1.svg',
        email: currentUser.email || 'qa@richmountspices.com'
      },
      date: new Date().toISOString().split('T')[0],
      readTime: '5 min read',
      category: 'Quality & Science',
      tags: ['ASTA Cleanliness', 'ISO 22000', 'Essential Oils', 'Export Standards'],
      comments: [],
      likes: 12,
      views: 450,
      isRecipe: false,
      status: 'published'
    };
    setEditForm(newTemplate);
    setIsCreating(true);
    setEditingPostId('new');
  };

  const handleSave = () => {
    if (!editForm) return;

    if (editForm.youtubeUrl?.trim() && !extractYouTubeVideoId(editForm.youtubeUrl)) {
      addToast({
        type: 'error',
        title: 'Invalid YouTube Link',
        message: 'Please enter a valid YouTube link (youtube.com/watch?v=..., youtu.be/..., or Shorts).'
      });
      return;
    }

    const sanitizedPost: BlogPost = {
      ...editForm,
      youtubeUrl: normalizeYouTubeUrl(editForm.youtubeUrl)
    };

    if (isCreating) {
      const { id, date, comments, likes, views, ...rest } = sanitizedPost;
      createBlogPost(rest);
    } else if (editingPostId) {
      updateBlogPost(editingPostId, sanitizedPost);
    }

    setEditingPostId(null);
    setEditForm(null);
    setIsCreating(false);
  };

  const handleConfirmReject = () => {
    if (!rejectingPost) return;
    rejectBlogPost(rejectingPost.id, rejectionReason || 'Content does not meet export culinary and factual guidelines.');
    setRejectingPost(null);
    setRejectionReason('');
  };

  const pendingCount = blogPosts.filter(p => p.status === 'pending').length;
  const publishedCount = blogPosts.filter(p => !p.status || p.status === 'published').length;
  const rejectedCount = blogPosts.filter(p => p.status === 'rejected').length;

  const filteredPosts = blogPosts.filter(p => {
    const postStatus = p.status || 'published';
    if (statusFilter !== 'all' && postStatus !== statusFilter) {
      return false;
    }

    const matchesSearch = 
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.author.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-[#E0EBE2] shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#007832]" />
            <h2 className="text-lg font-bold text-stone-900 font-serif">
              Blog & Recipe Editorial Moderation
            </h2>
            {pendingCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white animate-pulse">
                {pendingCount} Pending Review
              </span>
            )}
          </div>
          <p className="text-xs text-stone-500 mt-1 max-w-2xl">
            Control community blog contributions, approve viewer culinary submissions, verify spice ratios, and author official Richmount market reports.
          </p>
        </div>

        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#007832] text-white text-xs font-semibold rounded-lg hover:bg-[#006028] transition-colors shadow-xs shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Publish New Article</span>
        </button>
      </div>

      {/* Rejection Modal Dialog */}
      {rejectingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="font-bold text-sm text-stone-900">Reject Submission</h3>
              </div>
              <button 
                onClick={() => setRejectingPost(null)}
                className="text-stone-400 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-stone-600">
              You are rejecting <strong>"{rejectingPost.title}"</strong> authored by <em>{rejectingPost.author.name}</em>. Provide constructive feedback so the author can improve it.
            </p>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Feedback / Rejection Reason
              </label>
              <textarea
                rows={3}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="e.g. Please provide accurate ASTA / Piperine lab citations and higher resolution photos of the spice blending steps."
                className="w-full p-2.5 rounded-lg bg-stone-50 border border-stone-300 text-xs text-stone-800 outline-none focus:border-red-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRejectingPost(null)}
                className="px-3.5 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold text-stone-600"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReject}
                className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Editor Modal */}
      {editForm && (
        <div className="bg-[#FAFDFB] border-2 border-[#007832] rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#DFEBE1] pb-3">
            <h3 className="text-sm font-bold text-stone-900 uppercase">
              {isCreating ? 'Create Article' : `Edit Article: ${editForm.title}`}
            </h3>
            <button onClick={() => setEditForm(null)} className="p-1 text-stone-400 hover:text-stone-700">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="md:col-span-2">
              <label className="font-semibold text-stone-700">Article Title</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none font-medium"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Category</label>
              <input
                type="text"
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
                placeholder="e.g. Sourcing Guide"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Publication Status</label>
              <select
                value={editForm.status || 'published'}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value as any })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none font-semibold"
              >
                <option value="published">Published (Live to World)</option>
                <option value="pending">Pending Review (In Moderation)</option>
                <option value="rejected">Rejected</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-stone-700">Author Name</label>
              <input
                type="text"
                value={editForm.author.name}
                onChange={(e) => setEditForm({ 
                  ...editForm, 
                  author: { ...editForm.author, name: e.target.value } 
                })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Author Role / Designation</label>
              <input
                type="text"
                value={editForm.author.role}
                onChange={(e) => setEditForm({ 
                  ...editForm, 
                  author: { ...editForm.author, role: e.target.value } 
                })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold text-stone-700">Short Excerpt</label>
              <textarea
                rows={2}
                value={editForm.excerpt}
                onChange={(e) => setEditForm({ ...editForm, excerpt: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold text-stone-700">Full Article Content</label>
              <textarea
                rows={4}
                value={editForm.content}
                onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 pt-2 border-t border-[#EAEFEA]">
              <AdminImageUploadInput
                label="Article Feature / Cover Image"
                value={editForm.coverImage}
                onChange={(newVal) => setEditForm({ ...editForm, coverImage: newVal })}
                presets={CURATED_BLOG_PRESETS}
                aspectRatioLabel="16:9 banner or 4:3 cover recommended"
                placeholder="https://images.unsplash.com/... or upload article cover"
                required
              />
            </div>

            <div className="md:col-span-2 pt-2 border-t border-[#EAEFEA] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="font-semibold text-stone-700 flex items-center gap-1.5">
                  <Youtube className="w-4 h-4 text-red-600" />
                  <span>YouTube Video Link (Optional — plays inline on Blog)</span>
                </label>
                {getYouTubeThumbnailUrl(editForm.youtubeUrl) && (
                  <button
                    type="button"
                    onClick={() => {
                      const thumb = getYouTubeThumbnailUrl(editForm.youtubeUrl);
                      if (thumb) setEditForm({ ...editForm, coverImage: thumb });
                    }}
                    className="text-[11px] font-semibold text-[#007832] hover:underline cursor-pointer"
                  >
                    Use YouTube Thumbnail as Cover
                  </button>
                )}
              </div>

              <input
                type="url"
                value={editForm.youtubeUrl || ''}
                onChange={(e) => setEditForm({ ...editForm, youtubeUrl: e.target.value })}
                placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />

              {editForm.youtubeUrl?.trim() && !extractYouTubeVideoId(editForm.youtubeUrl) && (
                <p className="text-[11px] text-red-600 font-medium">
                  Unrecognized YouTube URL. Paste a youtube.com/watch?v=, youtu.be/, or Shorts link.
                </p>
              )}

              {getYouTubeEmbedUrl(editForm.youtubeUrl) && (
                <div className="max-w-lg aspect-video rounded-xl overflow-hidden bg-black border border-stone-200">
                  <iframe
                    src={getYouTubeEmbedUrl(editForm.youtubeUrl) || ''}
                    title="YouTube video preview"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="font-semibold text-stone-700">Tags (comma separated)</label>
              <input
                type="text"
                value={editForm.tags.join(', ')}
                onChange={(e) => setEditForm({ 
                  ...editForm, 
                  tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) 
                })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-300 rounded focus:ring-1 focus:ring-[#007832] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-stone-700">Format</label>
              <div className="mt-2">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editForm.isRecipe}
                    onChange={(e) => setEditForm({ ...editForm, isRecipe: e.target.checked })}
                    className="w-4 h-4 rounded text-[#007832]"
                  />
                  <span>Format as Gourmet Recipe</span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-[#DFEBE1]">
            <button
              onClick={() => setEditForm(null)}
              className="px-4 py-2 border border-stone-300 text-stone-600 rounded-lg text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-[#007832] text-white rounded-lg text-xs font-semibold hover:bg-[#006028] flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Article</span>
            </button>
          </div>
        </div>
      )}

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All ({blogPosts.length})
          </button>
          <button
            onClick={() => setStatusFilter('pending')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
              statusFilter === 'pending'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-amber-700 hover:bg-amber-100/50'
            }`}
          >
            <Hourglass className="w-3 h-3" />
            <span>Pending ({pendingCount})</span>
          </button>
          <button
            onClick={() => setStatusFilter('published')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
              statusFilter === 'published'
                ? 'bg-[#007832] text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>Published ({publishedCount})</span>
          </button>
          <button
            onClick={() => setStatusFilter('rejected')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
              statusFilter === 'rejected'
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <XCircle className="w-3 h-3" />
            <span>Rejected ({rejectedCount})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative max-w-sm w-full">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="Search articles by title, author, tag..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#DFE8E0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#007832]"
          />
        </div>
      </div>

      {/* Grid of Articles with Moderation Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPosts.map((post) => {
          const postStatus = post.status || 'published';
          return (
            <div
              key={post.id}
              className={`bg-white rounded-xl border overflow-hidden shadow-xs transition-all flex flex-col group ${
                postStatus === 'pending'
                  ? 'border-amber-300 ring-2 ring-amber-100'
                  : postStatus === 'rejected'
                  ? 'border-red-200'
                  : 'border-[#E0EBE2] hover:border-[#007832]/40'
              }`}
            >
              <div className="relative h-44 bg-stone-100 overflow-hidden">
                {playingAdminVideoId === post.id && getYouTubeEmbedUrl(post.youtubeUrl, true) ? (
                  <div className="relative w-full h-full bg-black">
                    <iframe
                      src={getYouTubeEmbedUrl(post.youtubeUrl, true) || ''}
                      title={`${post.title} - YouTube video`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                    <button
                      type="button"
                      onClick={() => setPlayingAdminVideoId(null)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/80 text-white flex items-center justify-center cursor-pointer"
                      title="Close video preview"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {getYouTubeEmbedUrl(post.youtubeUrl) && (
                      <button
                        type="button"
                        onClick={() => setPlayingAdminVideoId(post.id)}
                        className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/40 transition-colors cursor-pointer"
                        title="Play YouTube video"
                      >
                        <span className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-md">
                          <Play className="w-5 h-5 fill-white ml-0.5" />
                        </span>
                      </button>
                    )}

                    {/* Category & Video Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                      <span className="px-2.5 py-0.5 bg-[#007832] text-white text-[10px] font-bold rounded-full shadow-xs w-fit">
                        {post.category}
                      </span>
                      {getYouTubeEmbedUrl(post.youtubeUrl) && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-600 text-white text-[10px] font-bold rounded-full shadow-xs w-fit">
                          <Youtube className="w-3 h-3" />
                          <span>YouTube</span>
                        </span>
                      )}
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                      {postStatus === 'pending' && (
                        <span className="px-2.5 py-0.5 bg-amber-500 text-white text-[10px] font-bold rounded-full shadow-xs flex items-center gap-1">
                          <Hourglass className="w-3 h-3" />
                          Pending Approval
                        </span>
                      )}
                      {postStatus === 'published' && (
                        <span className="px-2.5 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-full shadow-xs flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          Live
                        </span>
                      )}
                      {postStatus === 'rejected' && (
                        <span className="px-2.5 py-0.5 bg-red-600 text-white text-[10px] font-bold rounded-full shadow-xs flex items-center gap-1">
                          <XCircle className="w-3 h-3" />
                          Rejected
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-stone-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#007832]" />
                      {post.readTime} • {post.date}
                    </span>
                    <span className="font-semibold text-stone-600">
                      by {post.author.name}
                    </span>
                  </div>

                  <h4 className="font-bold text-stone-900 text-sm font-serif mt-1 line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {postStatus === 'rejected' && post.rejectionReason && (
                    <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-[10px] text-red-700">
                      <strong>Rejection Reason:</strong> {post.rejectionReason}
                    </div>
                  )}
                </div>

                {/* Moderation Controls on each card */}
                <div className="pt-3 border-t border-[#EAEFEA] space-y-2">
                  {postStatus === 'pending' && (
                    <div className="flex items-center gap-1.5 w-full">
                      <button
                        onClick={() => approveBlogPost(post.id)}
                        className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        title="Approve & Publish to Richmount Hub"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={() => {
                          setRejectingPost(post);
                          setRejectionReason('');
                        }}
                        className="flex-1 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        title="Reject with feedback"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 flex-wrap">
                      {post.tags.slice(0, 2).map((t, i) => (
                        <span key={i} className="text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1">
                      {/* If approved/live, allow one-click reject or unpublish */}
                      {postStatus === 'published' && (
                        <button
                          onClick={() => {
                            setRejectingPost(post);
                            setRejectionReason('Unpublished by administrator review.');
                          }}
                          className="p-1.5 text-stone-400 hover:text-amber-600 rounded"
                          title="Unpublish / Reject"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* If rejected, allow quick re-approval */}
                      {postStatus === 'rejected' && (
                        <button
                          onClick={() => approveBlogPost(post.id)}
                          className="p-1.5 text-stone-400 hover:text-emerald-600 rounded"
                          title="Re-approve post"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        onClick={() => startEdit(post)}
                        className="p-1.5 text-stone-600 hover:text-[#007832] rounded"
                        title="Edit Article"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`Permanently delete article "${post.title}"?`)) {
                            deleteBlogPost(post.id);
                          }
                        }}
                        className="p-1.5 text-stone-400 hover:text-red-600 rounded"
                        title="Delete Article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPosts.length === 0 && (
        <div className="bg-white rounded-xl border border-stone-200 p-12 text-center">
          <BookOpen className="w-8 h-8 text-stone-300 mx-auto mb-2" />
          <p className="text-xs font-semibold text-stone-600">No articles matching your filter criteria</p>
          <p className="text-[11px] text-stone-400 mt-1">Switch status tab or clear search query.</p>
        </div>
      )}
    </div>
  );
};
