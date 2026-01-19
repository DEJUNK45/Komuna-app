import { Resource, EventItem, Member } from './types';

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 1,
    title: "Dasar-Dasar Digital Marketing untuk UMKM",
    type: "Artikel",
    tier: "free",
    desc: "Panduan awal memulai pemasaran di media sosial.",
    readTime: "5 min baca"
  },
  {
    id: 2,
    title: "Template Pembukuan Sederhana (Excel)",
    type: "Download",
    tier: "free",
    desc: "Template siap pakai untuk mencatat arus kas harian.",
    readTime: "Download"
  },
  {
    id: 3,
    title: "Strategi Scaling Up Bisnis ke 100 Juta Pertama",
    type: "Video Course",
    tier: "premium",
    desc: "Bedah kasus mendalam tentang strategi growth hacking.",
    readTime: "45 min video"
  },
  {
    id: 4,
    title: "Database Supplier Termurah se-Indonesia",
    type: "Database",
    tier: "premium",
    desc: "Daftar kontak supplier tangan pertama yang terverifikasi.",
    readTime: "Akses List"
  },
  {
    id: 5,
    title: "Rekaman Sesi Mentoring: Legalitas Usaha",
    type: "Webinar Replay",
    tier: "premium",
    desc: "Tanya jawab dengan notaris senior tentang PT Perorangan.",
    readTime: "1 jam 20 min"
  }
];

export const MOCK_EVENTS: EventItem[] = [
  {
    id: 1,
    title: "Kopdar Online: Perkenalan Member Baru",
    date: "25 Okt 2023",
    time: "19:00 WIB",
    type: "Networking",
    tier: "free"
  },
  {
    id: 2,
    title: "Bedah Bisnis Eksklusif & Audit Akun IG",
    date: "01 Nov 2023",
    time: "20:00 WIB",
    type: "Mentoring",
    tier: "premium"
  }
];

export const MOCK_MEMBERS: Member[] = [
  { id: 1, name: "Budi Santoso", role: "Owner Kopi Senja", badge: "Premium", skills: ["F&B", "Marketing"] },
  { id: 2, name: "Siti Aminah", role: "Freelance Desainer", badge: "Free", skills: ["Design", "Canva"] },
  { id: 3, name: "Reza Rahardian", role: "Content Creator", badge: "Premium", skills: ["Video", "Copywriting"] },
  { id: 4, name: "Dina Wulandari", role: "Dropshipper", badge: "Premium", skills: ["Marketplace", "Ads"] },
];