import React from 'react';
import { Users, BookOpen, Calendar, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { Tier } from '../types';

interface LandingPageProps {
  onLogin: (tier: Tier) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
    {/* Hero */}
    <nav className="p-6 flex justify-between items-center max-w-6xl mx-auto">
      <div className="flex items-center gap-2 text-indigo-700 font-bold text-2xl">
        <Users size={28} />
        <span>Komuna.</span>
      </div>
      <div className="flex gap-4">
        <Button variant="secondary" onClick={() => onLogin('free')}>Masuk (Free)</Button>
        <Button onClick={() => onLogin('premium')}>Join Premium</Button>
      </div>
    </nav>

    <div className="max-w-4xl mx-auto text-center pt-20 pb-12 px-4">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
        Tumbuh Bersama <span className="text-indigo-600">Komunitas UMKM</span> Terbaik
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        Dapatkan akses ke materi eksklusif, mentoring bulanan, dan jaringan pengusaha sukses untuk mengakselerasi bisnis Anda.
      </p>
      <div className="flex justify-center gap-4">
        <Button variant="primary" className="px-8 py-4 text-lg" onClick={() => onLogin('free')}>
          Mulai Gratis Sekarang
        </Button>
      </div>
      <p className="mt-4 text-sm text-gray-500">Tanpa kartu kredit. Batalkan kapan saja.</p>
    </div>

    {/* Value Props */}
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6 py-12">
      {[
        { icon: BookOpen, title: "Materi Terkurasi", desc: "Akses modul bisnis, template keuangan, dan strategi marketing yang valid." },
        { icon: Users, title: "Networking Kuat", desc: "Berjejaring dengan ratusan pelaku usaha lain untuk kolaborasi." },
        { icon: Calendar, title: "Event Rutin", desc: "Sesi Q&A dan webinar bulanan dengan para ahli industri." }
      ].map((item, idx) => (
        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:-translate-y-1 transition-transform">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <item.icon />
          </div>
          <h3 className="font-bold text-lg mb-2">{item.title}</h3>
          <p className="text-gray-600">{item.desc}</p>
        </div>
      ))}
    </div>

    {/* Pricing Teaser */}
    <div className="bg-indigo-900 text-white py-16 px-6 mt-12">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Pilih Jalur Suksesmu</h2>
        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="bg-indigo-800 p-8 rounded-2xl border border-indigo-700">
            <h3 className="text-xl font-bold mb-2">Member Gratis</h3>
            <p className="text-indigo-200 mb-6">Untuk pemula yang ingin belajar dasar.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-2"><CheckCircle size={20} /> Akses Artikel Dasar</li>
              <li className="flex gap-2"><CheckCircle size={20} /> Forum Diskusi Umum</li>
              <li className="flex gap-2"><CheckCircle size={20} /> Event Networking Terbatas</li>
            </ul>
            <Button variant="secondary" className="w-full" onClick={() => onLogin('free')}>Daftar Gratis</Button>
          </div>
          <div className="bg-white text-gray-900 p-8 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-amber-400 text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
            <h3 className="text-xl font-bold mb-2">Member Premium</h3>
            <p className="text-gray-500 mb-6">Untuk pebisnis yang serius bertumbuh.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-2"><CheckCircle size={20} className="text-green-500" /> Semua Benefit Gratis</li>
              <li className="flex gap-2"><CheckCircle size={20} className="text-green-500" /> Akses Video Course Lengkap</li>
              <li className="flex gap-2"><CheckCircle size={20} className="text-green-500" /> Database Supplier & Template</li>
              <li className="flex gap-2"><CheckCircle size={20} className="text-green-500" /> Mentoring Bulanan Eksklusif</li>
            </ul>
            <Button variant="primary" className="w-full" onClick={() => onLogin('premium')}>Join Rp 99rb/bulan</Button>
          </div>
        </div>
      </div>
    </div>
  </div>
);