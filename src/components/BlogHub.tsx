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
  Linkedin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BlogPost, BlogComment } from '../types';

export const BlogHub: React.FC = () => {
  const { 
    blogPosts, 
    selectedBlogPost, 
    setSelectedBlogPost, 
    likePost, 
    addCommentToPost, 
    currentUser, 
    createBlogPost,
    addToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'recipes' | 'articles'>('all');
  const [commentText, setCommentText] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // New Post Draft State
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostExcerpt, setNewPostExcerpt] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Gourmet Recipes');
  const [newPostTags, setNewPostTags] = useState('Ceylon Cinnamon, Baking, Organic');
  const [newPostIsRecipe, setNewPostIsRecipe] = useState(true);
  const [newPostPrepTime, setNewPostPrepTime] = useState('20 mins');
  const [newPostCookTime, setNewPostCookTime] = useState('45 mins');
  const [newPostDifficulty, setNewPostDifficulty] = useState<'Easy' | 'Intermediate' | 'Master Chef'>('Intermediate');
  const [newPostIngredients, setNewPostIngredients] = useState('2 tbsp Richmount Ceylon Cinnamon\n1 cup Organic Oat Flour\n0.5g Kashmiri Mogra Saffron');
  const [newPostInstructions, setNewPostInstructions] = useState('Preheat oven to 180°C.\nFold spices into wet ingredients gently.\nBake for 40 minutes and serve warm.');

  const displayedPosts = blogPosts.filter(p => {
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

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    createBlogPost({
      title: newPostTitle,
      slug: newPostTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      excerpt: newPostExcerpt || newPostContent.substring(0, 140) + '...',
      content: newPostContent,
      coverImage: newPostIsRecipe 
        ? 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80'
        : 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1200&q=80',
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
              </div>
            </div>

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

              {/* Cover Image */}
              <div className="relative h-[360px] sm:h-[460px] w-full rounded-2xl overflow-hidden bg-[#E2ECE5]">
                <img
                  src={selectedBlogPost.coverImage}
                  alt={selectedBlogPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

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
                            src={c.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                            alt={c.authorName}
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
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DFEAE2] pb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#007832] uppercase tracking-wider mb-2">
                  <ChefHat className="w-4 h-4 text-[#76BD1F]" />
                  <span>The Culinary Atelier & Research Hub</span>
                </div>
                <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142419]">
                  Spice Knowledge & Master Recipes
                </h1>
                <p className="text-sm text-[#4B6353] mt-2 max-w-2xl">
                  Explore botanical extraction science, health guides, and gourmet chef formulas crafted with single-origin spices.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsWriteModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Write Blog / Recipe</span>
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-[#007832] text-white'
                    : 'bg-white text-[#4B6353] hover:text-[#007832] border border-[#DFEAE2]'
                }`}
              >
                All Posts ({blogPosts.length})
              </button>
              <button
                onClick={() => setActiveTab('recipes')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'recipes'
                    ? 'bg-[#007832] text-white'
                    : 'bg-white text-[#4B6353] hover:text-[#007832] border border-[#DFEAE2]'
                }`}
              >
                Chef Recipes ({blogPosts.filter(p => p.isRecipe).length})
              </button>
              <button
                onClick={() => setActiveTab('articles')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'articles'
                    ? 'bg-[#007832] text-white'
                    : 'bg-white text-[#4B6353] hover:text-[#007832] border border-[#DFEAE2]'
                }`}
              >
                Botanical Knowledge ({blogPosts.filter(p => !p.isRecipe).length})
              </button>
            </div>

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
                  className="group bg-white rounded-2xl border border-[#DFEAE2] overflow-hidden hover:shadow-xl hover:border-[#76BD1F]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-[#E2ECE5]">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#007832] text-white shadow-xs">
                        {post.category}
                      </span>
                    </div>
                    {post.isRecipe && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#76BD1F] text-[#142419] shadow-xs">
                          Chef Recipe
                        </span>
                      </div>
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
                      Author as: {currentUser.name} ({currentUser.role.replace('_', ' ').toUpperCase()})
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsWriteModalOpen(false)}
                  className="w-9 h-9 rounded-full bg-white text-[#142419] flex items-center justify-center border border-[#DFEAE2]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handlePublishPost} className="p-6 sm:p-8 space-y-4">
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
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FBFDF9] border border-[#DFEAE2] text-sm text-[#142419] outline-none"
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
                    className="w-full py-3.5 rounded-xl bg-[#007832] hover:bg-[#76BD1F] text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                  >
                    Publish Post to Community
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
