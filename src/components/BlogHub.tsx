import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Utensils, 
  Clock, 
  User, 
  MessageSquare, 
  Heart, 
  Share2, 
  Plus, 
  Copy, 
  Check, 
  Send, 
  Sparkles,
  ChevronRight,
  Flame,
  ChefHat,
  ArrowLeft,
  X,
  MessageCircle,
  Twitter,
  Facebook,
  Linkedin,
  LogIn,
  AlertTriangle,
  CheckCircle2,
  Hourglass,
  Filter,
  Info,
  Play,
  Youtube
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BlogPost, BlogComment } from '../types';
import { AdminImageUploadInput } from './admin/common/AdminImageUploadInput';
import {
  extractYouTubeVideoId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  normalizeYouTubeUrl
} from '../utils/youtube';

export const BlogHub: React.FC = () => {
  const { 
    blogPosts, 
    selectedBlogPost, 
    setSelectedBlogPost, 
    likePost, 
    addCommentToPost, 
    currentUser, 
    createBlogPost,
    setIsAuthModalOpen,
    addToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'recipes' | 'articles' | 'my-submissions'>('all');
  const [commentText, setCommentText] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [playingCardVideoId, setPlayingCardVideoId] = useState<string | null>(null);

  // New Post Draft State
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostExcerpt, setNewPostExcerpt] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Gourmet Recipes');
  const [newPostTags, setNewPostTags] = useState('Ceylon Cinnamon, Baking, Organic');
  const [newPostCoverImage, setNewPostCoverImage] = useState('/images/categories/spices-herbs.jpg');
  const [newPostYoutubeUrl, setNewPostYoutubeUrl] = useState('');
  const [newPostIsRecipe, setNewPostIsRecipe] = useState(true);
  const [newPostPrepTime, setNewPostPrepTime] = useState('20 mins');
  const [newPostCookTime, setNewPostCookTime] = useState('45 mins');
  const [newPostDifficulty, setNewPostDifficulty] = useState<'Easy' | 'Intermediate' | 'Master Chef'>('Intermediate');
  const [newPostIngredients, setNewPostIngredients] = useState('2 tbsp Richmount Ceylon Cinnamon\n1 cup Organic Oat Flour\n0.5g Kashmiri Mogra Saffron');
  const [newPostInstructions, setNewPostInstructions] = useState('Preheat oven to 180°C.\nFold spices into wet ingredients gently.\nBake for 40 minutes and serve warm.');

  const isUserPost = (post: BlogPost) => {
    return post.submittedByUserId === currentUser.id || 
           (post.author.email && currentUser.email && post.author.email.toLowerCase() === currentUser.email.toLowerCase());
  };

  const userSubmissions = blogPosts.filter(isUserPost);

  const displayedPosts = blogPosts.filter(p => {
    if (activeTab === 'my-submissions') {
      return isUserPost(p);
    }
    
    // For general public tabs, only show published posts (or author's own pending preview)
    const isApprovedOrMine = (!p.status || p.status === 'published' || isUserPost(p));
    if (!isApprovedOrMine) return false;

    if (activeTab === 'recipes') return p.isRecipe;
    if (activeTab === 'articles') return !p.isRecipe;
    return true;
  });

  const handleShare = (platform: string, post: BlogPost) => {
    const postUrl = window.location.href;
    const postTitle = encodeURIComponent(post.title);

    let shareUrl = '';
    if (platform === 'whatsapp') {
      shareUrl = `https://api.whatsapp.com/send?text=${postTitle}%20${encodeURIComponent(postUrl)}`;
    } else if (platform === 'twitter') {
      shareUrl = `https://twitter.com/intent/tweet?text=${postTitle}&url=${encodeURIComponent(postUrl)}`;
    } else if (platform === 'facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`;
    } else if (platform === 'linkedin') {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`;
    } else if (platform === 'pinterest') {
      shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(postUrl)}&media=${encodeURIComponent(post.coverImage)}&description=${postTitle}`;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=500');
    }

    addToast({
      type: 'info',
      title: 'Sharing Recipe',
      message: `Opening ${platform.toUpperCase()} share interface.`
    });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
    addToast({
      type: 'success',
      title: 'Link Copied',
      message: 'Recipe link copied to your clipboard!'
    });
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedBlogPost) return;
    addCommentToPost(selectedBlogPost.id, commentText);
    setCommentText('');
  };

  const handleOpenWriteModal = () => {
    if (!currentUser || currentUser.name === 'Guest Viewer' || currentUser.id.startsWith('usr-guest')) {
      addToast({
        type: 'info',
        title: 'Sign In to Contribute',
        message: 'Please sign in or register to submit your spice recipes and articles.'
      });
      setIsAuthModalOpen(true);
      return;
    }
    setIsWriteModalOpen(true);
  };

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    if (newPostYoutubeUrl.trim() && !extractYouTubeVideoId(newPostYoutubeUrl)) {
      addToast({
        type: 'error',
        title: 'Invalid YouTube Link',
        message: 'Please paste a valid YouTube link (e.g. https://www.youtube.com/watch?v=... or https://youtu.be/...).'
      });
      return;
    }

    const cleanYoutubeUrl = normalizeYouTubeUrl(newPostYoutubeUrl);
    const ytThumb = getYouTubeThumbnailUrl(cleanYoutubeUrl);

    createBlogPost({
      title: newPostTitle,
      slug: newPostTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      excerpt: newPostExcerpt || newPostContent.substring(0, 140) + '...',
      content: newPostContent,
      coverImage: newPostCoverImage || ytThumb || (newPostIsRecipe
        ? '/images/products/sp-4.jpg?v=2'
        : '/images/categories/spices-herbs.jpg'),
      youtubeUrl: cleanYoutubeUrl,
      author: {
        name: currentUser.name,
        role: currentUser.title || currentUser.role.replace('_', ' ').toUpperCase(),
        avatar: currentUser.avatar,
        email: currentUser.email
      },
      category: newPostCategory,
      tags: newPostTags.split(',').map(t => t.trim()).filter(Boolean),
      isRecipe: newPostIsRecipe,
      prepTime: newPostPrepTime,
      cookTime: newPostCookTime,
      servings: '4 Portions',
      difficulty: newPostDifficulty,
      readTime: '4 min read',
      ingredients: newPostIngredients.split('\n').filter(Boolean),
      instructions: newPostInstructions.split('\n').filter(Boolean),
      spiceNotes: 'Freshly ground spices offer triple volatile flavor retention.'
    });

    setIsWriteModalOpen(false);
    // Reset form fields
    setNewPostTitle('');
    setNewPostExcerpt('');
    setNewPostContent('');
    setNewPostYoutubeUrl('');
  };

  return (
    <div className="py-12 bg-[#FBFDF9] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* If viewing a single Post / Recipe */}
        {selectedBlogPost ? (
          <div className="space-y-8">
            
            {/* Back Button & Metadata */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedBlogPost(null)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#007832] hover:text-[#76BD1F] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Culinary Stories & Recipes</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E2ECE5] text-[#007832]">
                  {selectedBlogPost.category}
                </span>
                {selectedBlogPost.isRecipe && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#007832] text-white">
                    Chef Recipe
                  </span>
                )}
                {selectedBlogPost.status === 'pending' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1">
                    <Hourglass className="w-3 h-3" />
                    Pending Review
                  </span>
                )}
                {selectedBlogPost.status === 'rejected' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-300 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Rejected
                  </span>
                )}
              </div>
            </div>

            {/* Moderation Status Banner (if not published) */}
            {selectedBlogPost.status === 'pending' && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
                <Hourglass className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h5 className="font-bold text-amber-900">Submitted for Editorial Quality Review</h5>
                  <p className="text-amber-800 mt-0.5">
                    This article was authored by a community member and is currently in the Richmount moderation queue. Only you and Richmount administrators can preview this article until approved.
                  </p>
                </div>
              </div>
            )}

            {selectedBlogPost.status === 'rejected' && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h5 className="font-bold text-red-900">Submission Rejected by Moderator</h5>
                  <p className="text-red-800 mt-0.5">
                    Reason: {selectedBlogPost.rejectionReason || 'Does not meet culinary guidelines or flavor verification standards.'}
                  </p>
                </div>
              </div>
            )}

            {/* Article / Recipe Header */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DFEAE2] shadow-xs space-y-6">
              <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142419] leading-tight">
                {selectedBlogPost.title}
              </h1>

              {/* Author & Stats Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-6 border-b border-[#DFEAE2]">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedBlogPost.author.avatar}
                    alt={selectedBlogPost.author.name}
                    className="w-11 h-11 rounded-full object-cover border border-[#DFEAE2]"
                  />
                  <div>
                    <span className="text-sm font-bold text-[#142419] block">
                      {selectedBlogPost.author.name}
                    </span>
                    <span className="text-xs text-[#4A9A6B]">
                      {selectedBlogPost.author.role} • {selectedBlogPost.date}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#4B6353]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#76BD1F]" />
                    {selectedBlogPost.readTime}
                  </span>
                  <span>•</span>
                  <button
                    onClick={() => likePost(selectedBlogPost.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F8F4] hover:bg-[#E2ECE5] text-[#007832] font-semibold transition-colors cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                    <span>{selectedBlogPost.likes} Likes</span>
                  </button>
                </div>
              </div>

              {/* Featured YouTube Video Player (Plays directly inside blog post) OR Cover Image */}
              {getYouTubeEmbedUrl(selectedBlogPost.youtubeUrl) ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-[#142419]">
                      <Youtube className="w-4 h-4 text-red-600" />
                      <span>Featured Video</span>
                    </div>
                    <span className="text-[11px] text-[#5A6E60]">Plays directly in blog</span>
                  </div>
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-[#DFEAE2]">
                    <iframe
                      src={getYouTubeEmbedUrl(selectedBlogPost.youtubeUrl) || ''}
                      title={`${selectedBlogPost.title} - YouTube video`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                </div>
              ) : (
                <div className="relative h-[360px] sm:h-[460px] w-full rounded-2xl overflow-hidden bg-[#E2ECE5]">
                  <img
                    src={selectedBlogPost.coverImage}
                    alt={selectedBlogPost.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Social Media Sharing Bar on every single recipe/article page */}
              <div className="bg-[#F3F8F4] p-4 sm:p-5 rounded-2xl border border-[#DFEAE2] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#007832] uppercase tracking-wider">
                  <Share2 className="w-4 h-4 text-[#76BD1F]" />
                  <span>Share This Culinary Guide / Recipe:</span>
                </div>

                <div className="flex items-center flex-wrap gap-2">
                  {[
                    { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, bg: 'bg-[#25D366] hover:bg-[#1EBE5D]' },
                    { id: 'twitter', label: 'X (Twitter)', icon: Twitter, bg: 'bg-[#000000] hover:bg-[#333333]' },
                    { id: 'facebook', label: 'Facebook', icon: Facebook, bg: 'bg-[#1877F2] hover:bg-[#1565C0]' },
                    { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, bg: 'bg-[#0A66C2] hover:bg-[#084E96]' },
                  ].map((s) => {
                    const IconComponent = s.icon;
                    return (
                      <button
                        key={s.id}
                        onClick={() => handleShare(s.id, selectedBlogPost)}
                        className={`w-8 h-8 rounded-lg text-white flex items-center justify-center transition-colors cursor-pointer ${s.bg}`}
                        title={s.label}
                        aria-label={s.label}
                      >
                        <IconComponent className="w-4 h-4" />
                      </button>
                    );
                  })}

                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DFEAE2] text-xs font-semibold text-[#142419] hover:bg-[#E2ECE5] transition-colors cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-[#007832]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Copied Link' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>

              {/* Recipe Ingredients & Method Box (If Recipe) */}
              {selectedBlogPost.isRecipe && (
                <div className="bg-[#FBFDF9] p-6 sm:p-8 rounded-2xl border border-[#007832]/30 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFEAE2] pb-4">
                    <div className="flex items-center gap-2">
                      <ChefHat className="w-6 h-6 text-[#007832]" />
                      <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                        Chef Culinary Formula & Ingredients
                      </h3>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold text-[#4B6353]">
                      <span>Prep: <strong>{selectedBlogPost.prepTime}</strong></span>
                      <span>Cook: <strong>{selectedBlogPost.cookTime}</strong></span>
                      <span>Difficulty: <strong>{selectedBlogPost.difficulty}</strong></span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Ingredients List */}
                    <div className="md:col-span-5 space-y-3">
                      <h4 className="text-xs font-bold text-[#007832] uppercase tracking-wider">
                        Required Spices & Ingredients:
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#142419]">
                        {selectedBlogPost.ingredients?.map((ing, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#76BD1F] mt-2 shrink-0" />
                            <span>{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Step-by-Step Instructions */}
                    <div className="md:col-span-7 space-y-3">
                      <h4 className="text-xs font-bold text-[#007832] uppercase tracking-wider">
                        Preparation Steps:
                      </h4>
                      <ol className="space-y-3 text-xs sm:text-sm text-[#4B6353]">
                        {selectedBlogPost.instructions?.map((inst, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="w-5 h-5 rounded-full bg-[#007832] text-white font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                              {i + 1}
                            </span>
                            <span className="leading-relaxed">{inst}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {/* Main Article Prose Content */}
              <div className="prose max-w-none text-[#142419] text-sm sm:text-base leading-relaxed space-y-4 pt-4 whitespace-pre-line">
                {selectedBlogPost.content}
              </div>

              {/* Tags */}
              <div className="pt-6 border-t border-[#DFEAE2] flex flex-wrap gap-2">
                {selectedBlogPost.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 rounded-md text-xs font-medium bg-[#F3F8F4] text-[#007832] border border-[#DFEAE2]">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Robust Comment Section for Reader Engagement */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DFEAE2] shadow-xs space-y-8">
              <div className="flex items-center justify-between border-b border-[#DFEAE2] pb-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#007832]" />
                  <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                    Community Dialogue & Feedback ({selectedBlogPost.comments.length})
                  </h3>
                </div>
                <span className="text-xs text-[#4A9A6B] font-semibold">
                  Posting as: <strong className="text-[#007832]">{currentUser.name}</strong>
                </span>
              </div>

              {/* Post Comment Form */}
              <form onSubmit={handleCommentSubmit} className="space-y-3">
                <div className="flex items-start gap-3">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#DFEAE2] shrink-0"
                  />
                  <div className="flex-1">
                    <textarea
                      rows={3}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share your culinary variations, flavor pairings, or ask the master blender a question..."
                      className="w-full p-3.5 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] focus:border-[#007832] focus:ring-1 focus:ring-[#76BD1F] outline-none text-xs sm:text-sm text-[#142419]"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!commentText.trim()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#007832] hover:bg-[#76BD1F] disabled:opacity-50 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publish Comment</span>
                  </button>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-4 pt-4">
                {selectedBlogPost.comments.length === 0 ? (
                  <p className="text-xs text-[#4B6353] italic">
                    Be the first culinary enthusiast to leave a review or question on this post.
                  </p>
                ) : (
                  selectedBlogPost.comments.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-xl bg-[#FBFDF9] border border-[#DFEAE2] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={c.authorAvatar || '/images/avatars/avatar-6.svg'}
                            alt={c.authorName}
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <span className="text-xs font-bold text-[#142419] block">
                              {c.authorName}
                            </span>
                            <span className="text-[10px] text-[#4A9A6B]">
                              {c.createdAt}
                            </span>
                          </div>
                        </div>

                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#E2ECE5] text-[#007832]">
                          {c.authorRole.replace('_', ' ')}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#4B6353] leading-relaxed pl-10">
                        {c.content}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        ) : (
          /* Main Blog Feed & Write Blog Modal Trigger */
          <div className="space-y-8">
            
            {/* Header & Write CTA */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#DFEAE2] pb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#007832] uppercase tracking-wider mb-2">
                  <ChefHat className="w-4 h-4 text-[#76BD1F]" />
                  <span>The Culinary Atelier & Community Hub</span>
                </div>
                <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142419]">
                  Spice Knowledge & Master Recipes
                </h1>
                <p className="text-sm text-[#4B6353] mt-2 max-w-2xl">
                  Explore botanical extraction science, health guides, and gourmet chef formulas. Viewers and chefs are invited to sign in and publish their stories.
                </p>
              </div>

              {/* Author Status Card & Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                {/* User Status Chip */}
                <div 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="p-2 sm:px-3 sm:py-2 rounded-xl bg-white border border-[#DFEAE2] hover:border-[#007832] transition-all cursor-pointer flex items-center gap-2.5 shadow-xs"
                  title="Click to switch user or sign in"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#DFEAE2] shrink-0"
                  />
                  <div className="text-left">
                    <span className="text-xs font-bold text-[#142419] block leading-tight">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-[#4A9A6B] block">
                      {currentUser.role === 'super_admin' ? 'Super Admin' : currentUser.role === 'blog_contributor' ? 'Culinary Author' : 'Reader / Contributor'}
                    </span>
                  </div>
                  <div className="pl-1 text-stone-400">
                    <LogIn className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Write Button */}
                <button
                  onClick={handleOpenWriteModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Write Blog / Recipe</span>
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-[#007832] text-white'
                    : 'bg-white text-[#4B6353] hover:text-[#007832] border border-[#DFEAE2]'
                }`}
              >
                All Community Stories ({blogPosts.filter(p => !p.status || p.status === 'published').length})
              </button>
              <button
                onClick={() => setActiveTab('recipes')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'recipes'
                    ? 'bg-[#007832] text-white'
                    : 'bg-white text-[#4B6353] hover:text-[#007832] border border-[#DFEAE2]'
                }`}
              >
                Chef Recipes ({blogPosts.filter(p => p.isRecipe && (!p.status || p.status === 'published')).length})
              </button>
              <button
                onClick={() => setActiveTab('articles')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'articles'
                    ? 'bg-[#007832] text-white'
                    : 'bg-white text-[#4B6353] hover:text-[#007832] border border-[#DFEAE2]'
                }`}
              >
                Botanical Knowledge ({blogPosts.filter(p => !p.isRecipe && (!p.status || p.status === 'published')).length})
              </button>
              <button
                onClick={() => setActiveTab('my-submissions')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'my-submissions'
                    ? 'bg-[#007832] text-white'
                    : 'bg-white text-[#4B6353] hover:text-[#007832] border border-[#DFEAE2]'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>My Submissions ({userSubmissions.length})</span>
              </button>
            </div>

            {/* If My Submissions Tab has 0 posts */}
            {activeTab === 'my-submissions' && userSubmissions.length === 0 && (
              <div className="bg-white rounded-2xl border border-[#DFEAE2] p-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#E2ECE5] text-[#007832] flex items-center justify-center mx-auto">
                  <ChefHat className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#142419]">No Articles Submitted Yet</h4>
                  <p className="text-xs text-[#4B6353] max-w-md mx-auto mt-1">
                    You haven't authored any recipes or articles under the account <strong>{currentUser.email}</strong>. Share your culinary secret or spice knowledge with our global audience.
                  </p>
                </div>
                <button
                  onClick={handleOpenWriteModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white text-xs font-bold transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Submit Your First Recipe</span>
                </button>
              </div>
            )}

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedPosts.map((post) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => {
                    setSelectedBlogPost(post);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group bg-white rounded-2xl border border-[#DFEAE2] overflow-hidden hover:shadow-xl hover:border-[#76BD1F]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between relative"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-[#E2ECE5]">
                    {playingCardVideoId === post.id && getYouTubeEmbedUrl(post.youtubeUrl, true) ? (
                      <div
                        className="relative w-full h-full bg-black"
                        onClick={(e) => e.stopPropagation()}
                      >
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
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlayingCardVideoId(null);
                          }}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-center cursor-pointer z-10"
                          title="Close video player"
                          aria-label="Close video player"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                        />

                        {getYouTubeEmbedUrl(post.youtubeUrl) && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPlayingCardVideoId(post.id);
                            }}
                            className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/40 transition-colors cursor-pointer"
                            title="Play YouTube video right here"
                            aria-label={`Play video for ${post.title}`}
                          >
                            <span className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                              <Play className="w-6 h-6 fill-white ml-0.5" />
                            </span>
                          </button>
                        )}

                        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#007832] text-white shadow-xs">
                            {post.category}
                          </span>
                          {getYouTubeEmbedUrl(post.youtubeUrl) && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-red-600 text-white shadow-xs w-fit">
                              <Youtube className="w-3.5 h-3.5" />
                              <span>Video</span>
                            </span>
                          )}
                        </div>

                        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                          {post.isRecipe && (
                            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#76BD1F] text-[#142419] shadow-xs">
                              Chef Recipe
                            </span>
                          )}

                          {post.status === 'pending' && (
                            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-amber-500 text-white shadow-xs flex items-center gap-1">
                              <Hourglass className="w-3 h-3" />
                              Pending Approval
                            </span>
                          )}
                          {post.status === 'rejected' && (
                            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-red-600 text-white shadow-xs flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              Rejected
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#4A9A6B] font-medium mb-2">
                        <span>{post.author.name}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="font-serif-title text-xl font-bold text-[#142419] group-hover:text-[#007832] transition-colors mb-3 leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#4B6353] line-clamp-3 leading-relaxed mb-4">
                        {post.excerpt}
                      </p>

                      {post.status === 'rejected' && post.rejectionReason && (
                        <div className="mb-4 p-2.5 rounded-lg bg-red-50 border border-red-200 text-[11px] text-red-800">
                          <strong>Admin Feedback:</strong> {post.rejectionReason}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#DFEAE2] flex items-center justify-between text-xs font-bold text-[#007832]">
                      <div className="flex items-center gap-3 text-[#4B6353]">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5" />
                          {post.comments.length}
                        </span>
                      </div>

                      <span className="group-hover:text-[#76BD1F] flex items-center gap-1">
                        Read Story <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        )}

      </div>

      {/* Write Blog & Secret Recipe Modal */}
      <AnimatePresence>
        {isWriteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#DFEAE2] relative"
            >
              <div className="p-6 border-b border-[#DFEAE2] flex items-center justify-between bg-[#F3F8F4] sticky top-0 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#007832] text-white flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-[#76BD1F]" />
                  </div>
                  <div>
                    <h3 className="font-serif-title text-xl font-bold text-[#142419]">
                      Contribute to Richmount Culinary Hub
                    </h3>
                    <p className="text-xs text-[#4B6353]">
                      Author: <strong className="text-[#007832]">{currentUser.name}</strong> ({currentUser.email})
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsWriteModalOpen(false)}
                  className="w-9 h-9 rounded-full bg-white text-[#142419] flex items-center justify-center border border-[#DFEAE2] hover:bg-[#E2ECE5] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handlePublishPost} className="p-6 sm:p-8 space-y-4">
                
                {/* Editorial notice */}
                <div className="p-3.5 bg-[#F3F8F4] rounded-xl border border-[#DFEAE2] flex items-start gap-2.5 text-xs text-[#4B6353]">
                  <Info className="w-4 h-4 text-[#007832] shrink-0 mt-0.5" />
                  <p>
                    <strong>Editorial Quality Review:</strong> Submissions from community members are automatically queued for administrator review and will appear live once approved.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1">
                    Post Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    placeholder="e.g. Saffron Infused Honey Glazed Salmon with Cardamom"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-sm text-[#142419] outline-none focus:border-[#007832]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142419] mb-1">
                      Post Category
                    </label>
                    <select
                      value={newPostCategory}
                      onChange={(e) => setNewPostCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs text-[#142419]"
                    >
                      <option value="Gourmet Recipes">Gourmet Recipes</option>
                      <option value="Botanical Knowledge">Botanical Knowledge</option>
                      <option value="Processing Technology">Processing Technology</option>
                      <option value="Health & Wellness">Health & Wellness</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-4 pt-6">
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#007832] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newPostIsRecipe}
                        onChange={(e) => setNewPostIsRecipe(e.target.checked)}
                        className="w-4 h-4 rounded text-[#007832]"
                      />
                      <span>Format as Step-by-Step Recipe</span>
                    </label>
                  </div>
                </div>

                {/* Dual Mode Cover Image Upload */}
                <div>
                  <AdminImageUploadInput
                    label="Article / Recipe Cover Photo"
                    value={newPostCoverImage}
                    onChange={setNewPostCoverImage}
                    placeholder="Enter image URL or upload high-res photo..."
                    helperText="Upload your culinary photography or select a recipe template."
                    presets={[
                      { label: 'Biryani Spice Blend', url: '/images/products/sp-4.jpg?v=2' },
                      { label: 'Golden Turmeric Harvest', url: '/images/products/sp-3.jpg' },
                      { label: 'Ceylon Cinnamon Quills', url: '/images/products/sp-2.jpg' },
                      { label: 'Spices & Herbs Collection', url: '/images/categories/spices-herbs.jpg' }
                    ]}
                  />
                </div>

                {/* YouTube Video Link (Optional — plays directly in blog) */}
                <div className="p-4 rounded-xl bg-[#FAFDFB] border border-[#DFEAE2] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-semibold text-[#142419] flex items-center gap-1.5">
                      <Youtube className="w-4 h-4 text-red-600" />
                      <span>YouTube Video Link (Optional — plays directly in blog)</span>
                    </label>
                    {getYouTubeThumbnailUrl(newPostYoutubeUrl) && (
                      <button
                        type="button"
                        onClick={() => {
                          const thumb = getYouTubeThumbnailUrl(newPostYoutubeUrl);
                          if (thumb) setNewPostCoverImage(thumb);
                        }}
                        className="text-[11px] font-semibold text-[#007832] hover:underline cursor-pointer"
                      >
                        Use YouTube Thumbnail as Cover
                      </button>
                    )}
                  </div>

                  <input
                    type="url"
                    value={newPostYoutubeUrl}
                    onChange={(e) => setNewPostYoutubeUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] outline-none focus:border-[#007832]"
                  />

                  {newPostYoutubeUrl.trim() && !extractYouTubeVideoId(newPostYoutubeUrl) && (
                    <p className="text-[11px] text-red-600 font-medium">
                      Unrecognized YouTube URL. Paste a standard youtube.com/watch?v=, youtu.be/, or youtube.com/shorts/ link.
                    </p>
                  )}

                  {getYouTubeEmbedUrl(newPostYoutubeUrl) && (
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-semibold text-[#007832] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Live Video Preview — will play right inside your published blog post</span>
                      </p>
                      <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-[#DFEAE2]">
                        <iframe
                          src={getYouTubeEmbedUrl(newPostYoutubeUrl) || ''}
                          title="YouTube video preview"
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {newPostIsRecipe && (
                  <div className="bg-[#F3F8F4] p-4 rounded-xl border border-[#DFEAE2] space-y-3 text-xs">
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">Prep Time</label>
                        <input
                          type="text"
                          value={newPostPrepTime}
                          onChange={(e) => setNewPostPrepTime(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded bg-white border border-[#DFEAE2]"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Cook Time</label>
                        <input
                          type="text"
                          value={newPostCookTime}
                          onChange={(e) => setNewPostCookTime(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded bg-white border border-[#DFEAE2]"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Difficulty</label>
                        <select
                          value={newPostDifficulty}
                          onChange={(e) => setNewPostDifficulty(e.target.value as any)}
                          className="w-full px-2.5 py-1.5 rounded bg-white border border-[#DFEAE2]"
                        >
                          <option value="Easy">Easy</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Master Chef">Master Chef</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Ingredients (One per line):</label>
                      <textarea
                        rows={3}
                        value={newPostIngredients}
                        onChange={(e) => setNewPostIngredients(e.target.value)}
                        className="w-full p-2 rounded bg-white border border-[#DFEAE2]"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Instructions (One step per line):</label>
                      <textarea
                        rows={3}
                        value={newPostInstructions}
                        onChange={(e) => setNewPostInstructions(e.target.value)}
                        className="w-full p-2 rounded bg-white border border-[#DFEAE2]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#142419] mb-1">
                    Article Narrative & Chef Notes *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Write the culinary history, chemical aroma profile, pairing tips..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-xs sm:text-sm text-[#142419] outline-none"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Post for Publication</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

