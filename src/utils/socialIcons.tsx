import React from 'react';
import {
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Facebook,
  MessageCircle,
  Globe2,
  Share2
} from 'lucide-react';
import type { SocialPlatform } from '../types';

export const SOCIAL_PLATFORM_OPTIONS: { value: SocialPlatform; label: string; placeholder: string }[] = [
  { value: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/company/richmountexim' },
  { value: 'twitter', label: 'X (Twitter)', placeholder: 'https://x.com/richmountexim' },
  { value: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/richmountexim' },
  { value: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@richmountexim' },
  { value: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/richmountexim' },
  { value: 'whatsapp', label: 'WhatsApp', placeholder: 'https://wa.me/919447012345' },
  { value: 'pinterest', label: 'Pinterest', placeholder: 'https://pinterest.com/richmountexim' },
  { value: 'website', label: 'Website / Other', placeholder: 'https://richmountexim.com' }
];

export function getSocialIcon(platform: SocialPlatform): React.FC<{ className?: string }> {
  switch (platform) {
    case 'linkedin':
      return Linkedin;
    case 'twitter':
      return Twitter;
    case 'instagram':
      return Instagram;
    case 'youtube':
      return Youtube;
    case 'facebook':
      return Facebook;
    case 'whatsapp':
      return MessageCircle;
    case 'pinterest':
      return Share2;
    default:
      return Globe2;
  }
}

export function getSafeExternalHref(url: string | undefined | null): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed) || /^tel:/i.test(trimmed)) {
    return trimmed;
  }
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return '#';
}
