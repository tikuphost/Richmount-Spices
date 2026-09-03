export type UserRole = 'customer' | 'blog_contributor' | 'export_manager' | 'super_admin';

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  title?: string;
}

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
}

export interface QuotationItem {
  productId: string;
  productName: string;
  origin: string;
  quantityKg: number;
  packagingType: string;
  grindPreference: string;
  estimatedUnitPrice: number;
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
  status: 'Pending' | 'Reviewing' | 'Quoted' | 'Approved' | 'Dispatched';
  createdAt: string;
  quotedTotal?: number;
  adminNotes?: string;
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

export interface OtherVenture {
  name: string;
  tagline: string;
  url: string;
  description: string;
  category: string;
}
