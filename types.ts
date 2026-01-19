export type Tier = 'free' | 'premium';

export interface User {
  name: string;
  email: string;
  tier: Tier;
  joinDate: string;
}

export interface Resource {
  id: number;
  title: string;
  type: string;
  tier: Tier;
  desc: string;
  readTime: string;
}

export interface EventItem {
  id: number;
  title: string;
  date: string;
  time: string;
  type: string;
  tier: Tier;
}

export interface Member {
  id: number;
  name: string;
  role: string;
  badge: string; // Keeping as string to match mock data complexity, could be Tier
  skills: string[];
}

export type TabId = 'home' | 'dashboard' | 'resources' | 'events' | 'community';