export type IconName =
  | 'tiktok'
  | 'instagram'
  | 'youtube'
  | 'x'
  | 'discord'
  | 'share'
  | 'copy'
  | 'check'
  | 'arrow-up-right'
  | 'arrow-left'
  | 'heart'
  | 'pc'
  | 'sparkles'
  | 'globe';

export interface ProfileConfig {
  name: string;
  handle: string;
  bio: string;
  discord: string;
  banner: string;
  avatar: string;
}

export interface SocialItem {
  label: string;
  handle: string;
  url: string;
  icon: IconName;
}

export interface LinkItem {
  title: string;
  subtitle?: string;
  url: string;
  icon: IconName;
  thumbnail?: string;
  badge?: string;
  featured?: boolean;
}

export interface SiteData {
  domain: string;
  title: string;
  description: string;
  footerText: string;
  profile: ProfileConfig;
  socials: SocialItem[];
  links: LinkItem[];
}

export const siteData: SiteData = {
  domain: 'mikihub.my.id',
  title: 'Miki — mikihub',
  description:
    'Hi, I do daily gaming live on TikTok (hopefully). All links, PC specs, FAQ, and socials for Miki.',
  footerText:
    'I made it by myself, please kindly dm me on any platform available if you wanna make your own personalized link-in-bio',
  profile: {
    name: 'Miki',
    handle: '',
    bio: 'Hi, I do daily gaming live on TikTok (hopefully). For all needs, DM directly on any platform available, or via Discord.',
    discord: '@laufey_666',
    banner: '/images/banner.jpg',
    avatar: '/images/avatar.jpg',
  },
  socials: [
    {
      label: 'TikTok',
      handle: '@rzki9820',
      url: 'https://www.tiktok.com/@rzki9820',
      icon: 'tiktok',
    },
    {
      label: 'Instagram',
      handle: '@rzki9820',
      url: 'https://www.instagram.com/rzki9820',
      icon: 'instagram',
    },
    {
      label: 'YouTube',
      handle: '@laufey666',
      url: 'https://www.youtube.com/@laufey666',
      icon: 'youtube',
    },
    {
      label: 'X',
      handle: '@rzki9820',
      url: 'https://x.com/rzki9820',
      icon: 'x',
    },
  ],
  links: [
    {
      title: 'Support via Tako',
      url: 'https://tako.id/rzki9820',
      icon: 'heart',
      thumbnail: '',
      badge: 'Featured',
      featured: true,
    },
    {
      title: "Miki's PC and Setup",
      url: '/spek-pc',
      icon: 'pc',
      thumbnail: '',
    },
    {
      title: 'Ports',
      url: 'https://amiki.my.id',
      icon: 'globe',
      thumbnail: '',
    },
    {
      title: 'Frequently Asked Char Build',
      url: 'https://docs.google.com/spreadsheets/d/1gb5RlWEjPZTAoivDDnH2kzOShjLI7rjEpcqxf7xRNyc/edit?usp=sharing',
      icon: 'sparkles',
      thumbnail: '',
    },
    {
      title: 'TikTok',
      url: 'https://www.tiktok.com/@rzki9820',
      icon: 'tiktok',
      thumbnail: '',
    },
    {
      title: 'Instagram',
      url: 'https://www.instagram.com/rzki9820',
      icon: 'instagram',
      thumbnail: '',
    },
    {
      title: 'YouTube',
      url: 'https://www.youtube.com/@laufey666',
      icon: 'youtube',
      thumbnail: '',
    },
    {
      title: 'X',
      url: 'https://x.com/rzki9820',
      icon: 'x',
      thumbnail: '',
    },
  ],
};
