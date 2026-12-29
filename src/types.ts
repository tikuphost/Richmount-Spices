export type UserRole = 'customer' | 'blog_contributor' | 'export_manager' | 'super_admin' | 'viewer' | 'b2b_client' | 'farmer_partner';

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  title?: string;
  password?: string;
  status?: 'active' | 'pending' | 'suspended' | 'blocked';
  company?: string;
  country?: string;
  phone?: string;
  website?: string;
  bio?: string;
  joinedDate?: string;
  postsCount?: number;
  savedLots?: string[];
  viewedLots?: string[];
}

export type User = CurrentUser;

export interface SpiceProduct {
  id: string;
  name: string;
  botanicalName: string;
  categoryId: string;
  categoryName: string;
  shortDesc: string;
  fullDesc: string;
  origin: string;
  grade: string;
  harvestSeason: string;
  aromaNotes: string[];
  heatLevel: number; // 0 to 5
  grindOptions: ('Whole' | 'Cracked' | 'Coarse' | 'Fine Powder' | 'Granules')[];
  certifications: string[];
  pricePerKgEstimate: number;
  minOrderQtyKg: number;
  inStock: boolean;
  featured: boolean;
  imageUrl: string;
  essentialOilContent: string;
  moistureMax: string;
  culinaryUses: string[];
  pairingNotes: string;
  shelfLife: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  productCount: number;
  heroTag: string;
  featured: boolean;
  number?: string;
  subtitle?: string;
  highlights?: string[];
  visible?: boolean;
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  highlightBadge: string;
  ctaText: string;
  ctaAction: 'explore' | 'quote' | 'story' | 'products' | 'about' | 'contact' | 'categories' | 'faq';
  secondaryCtaText?: string;
  secondaryCtaAction?: 'about' | 'contact' | 'certificates' | 'faq' | 'quote' | 'story' | 'products' | 'categories';
  imageUrl: string;
  videoUrl?: string;
  mediaType?: 'image' | 'video';
  originTag: string;
  aromaTag: string;
  tagline?: string;
  active?: boolean;
  categoryLink?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuingBody: string;
  credentialId: string;
  issueDate: string;
  validUntil: string;
  badgeCode: string;
  description: string;
  scope: string;
  verificationUrl: string;
  status: 'Active' | 'Verified' | 'Annual Audit Passed';
  certificateImageUrl?: string;
}

export interface BlogComment {
  id: string;
  postId: string;
  authorName: string;
  authorEmail: string;
  authorRole: UserRole;
  authorAvatar?: string;
  content: string;
  createdAt: string;
  likes: number;
  approved: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  youtubeUrl?: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    email: string;
  };
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  comments: BlogComment[];
  likes: number;
  views: number;
  isRecipe: boolean;
  prepTime?: string;
  cookTime?: string;
  servings?: string;
  difficulty?: 'Easy' | 'Intermediate' | 'Master Chef';
  ingredients?: string[];
  instructions?: string[];
  spiceNotes?: string;
  status?: 'published' | 'pending' | 'rejected' | 'draft';
  rejectionReason?: string;
  submittedByUserId?: string;
  submittedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
}

export interface QuotationItem {
  productId: string;
  productName: string;
  origin: string;
  quantityKg: number;
  packagingType: string;
  grindPreference: string;
  estimatedUnitPrice: number;
  negotiatedUnitPrice?: number;
  totalPrice?: number;
}

export interface QuotationRequest {
  id: string;
  clientName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  businessType: string;
  items: QuotationItem[];
  customRequirements: string;
  targetDeliveryDate: string;
  status: 'Pending' | 'Reviewing' | 'Quoted' | 'Approved' | 'Dispatched' | 'Archived';
  createdAt: string;
  quotedTotal?: number;
  subtotal?: number;
  freightCharges?: number;
  insuranceCharges?: number;
  discountPercentage?: number;
  taxAmount?: number;
  adminNotes?: string;
  quoteSentAt?: string;
  validUntilDate?: string;
  paymentTerms?: string;
  shippingTerms?: 'FOB' | 'CIF' | 'CFR' | 'EXW';
  loadingPort?: string;
  destinationPort?: string;
}

export interface CompanySettings {
  companyName: string;
  tagline: string;
  logoUrl?: string;
  exportEmail: string;
  salesEmail: string;
  infoEmail?: string;
  websiteUrl?: string;
  googleMapsUrl?: string;
  phone: string;
  whatsapp: string;
  address: string;
  gstin: string;
  iecCode: string;
  spicesBoardRegNo: string;
  defaultLoadingPort: string;
  defaultPaymentTerms: string;
  currency: string;
}

export type SocialPlatform =
  | 'linkedin'
  | 'twitter'
  | 'instagram'
  | 'youtube'
  | 'facebook'
  | 'whatsapp'
  | 'pinterest'
  | 'website';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  enabled: boolean;
  sortOrder: number;
}

export interface SiteVisibility {
  heroBanner: boolean;
  categoriesSection: boolean;
  productShowcase: boolean;
  whyRichmount: boolean;
  ourStories: boolean;
  getInTouch: boolean;
  certificatesBanner: boolean;
  otherVentures: boolean;
  socialMediaIcons: boolean;
  liveChatWidget: boolean;
  askForQuotation: boolean;
  teamSection: boolean;
  navAbout: boolean;
  navProducts: boolean;
  navCareer: boolean;
  navBlog: boolean;
  navFaq: boolean;
}

export interface WhyRichmountPillar {
  id: string;
  icon: 'Award' | 'Package' | 'Layers' | 'Truck' | 'Boxes' | 'Factory' | 'SearchCheck' | 'Leaf' | 'ShieldCheck' | 'Globe2';
  title: string;
  desc: string;
  stat: string;
  statLabel: string;
  badge: string;
  enabled: boolean;
}

export interface StoryItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  tag: string;
  author: string;
  readTime: string;
  enabled: boolean;
}

export interface HeritageMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  location: string;
  imageUrl?: string;
  enabled: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  enabled: boolean;
}

export interface VentureItem {
  id: string;
  name: string;
  tagline: string;
  url: string;
  description: string;
  category: string;
  enabled: boolean;
}

export interface SourcingStats {
  totalPartnerFarms: number;
  countriesExported: number;
  annualMetricTons: string;
  directFarmersSupported: number;
}

export interface SiteContent {
  whyRichmountTitle: string;
  whyRichmountSubtitle: string;
  whyRichmountPillars: WhyRichmountPillar[];
  storiesTitle: string;
  storiesSubtitle: string;
  stories: StoryItem[];
  milestones: HeritageMilestone[];
  sourcingStats: SourcingStats;
  teamMembers: TeamMember[];
  otherVentures: VentureItem[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  featured: boolean;
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Remote / Hybrid' | 'Contract';
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  perks: string[];
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  sender: 'customer' | 'admin' | 'system';
  senderName: string;
  senderAvatar?: string;
  message: string;
  timestamp: string;
  attachments?: { name: string; url: string; size?: string }[];
  read: boolean;
}

export interface ChatSession {
  id: string;
  contactIdentifier: string; // Email or Mobile Number used as reference
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  customerCompany?: string;
  customerCountry?: string;
  status: 'open' | 'pending' | 'resolved' | 'archived';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  tags: string[];
  adminNotes?: string;
  assignedAgent?: string;
  createdAt: string;
  updatedAt: string;
  lastMessageText: string;
  lastMessageTime: string;
  unreadAdminCount: number;
  unreadCustomerCount: number;
}

export interface OtherVenture {
  name: string;
  tagline: string;
  url: string;
  description: string;
  category: string;
}

export interface PushNotification {
  id: string;
  title: string;
  body: string;
  icon?: string;
  category: 'Harvest Alert' | 'Price Update' | 'Freight Discount' | 'Quality Cert Broadcast' | 'General Trade Notice';
  targetAudience: 'All Buyers & Importers' | 'VIP Importers' | 'Active Chat Inquiries' | 'Sample Requesters';
  actionUrl?: string;
  priority: 'Normal' | 'High' | 'Urgent';
  sentAt: string;
  sentBy: string;
  deliveredCount: number;
  clickRate: string;
  status: 'Sent' | 'Scheduled' | 'Draft';
}

export interface AdminAccount {
  id: string;
  userId: string;
  name: string;
  email: string;
  password?: string; // only sent when creating/updating password, never returned from server
  role: 'super_admin' | 'export_manager' | 'blog_contributor';
  title: string;
  avatar: string;
  lastLogin?: string;
  active: boolean;
}

export interface JobApplication {
  id: string;
  openingId: string;
  openingTitle: string;
  candidateName: string;
  email: string;
  phone: string;
  linkedinUrl?: string;
  experienceYears: string;
  coverLetter?: string;
  appliedDate: string;
  status: 'New' | 'Under Review' | 'Shortlisted' | 'Interview Scheduled' | 'Rejected' | 'Hired';
}

