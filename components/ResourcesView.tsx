import React, { useState } from 'react';
import { Users, BookOpen, Lock, ChevronRight, Search } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';
import { User } from '../types';
import { MOCK_RESOURCES } from '../constants';

interface ResourcesViewProps {
  user: User;
  onUpgrade: () => void;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({ user, onUpgrade }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = MOCK_RESOURCES.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Materi & Aset</h2>
          <p className="text-gray-600">Tingkatkan ilmu bisnis Anda dengan modul terkurasi.</p>
        </div>
        <div className="relative w-full md:w-64">
           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
           <input 
             type="text" 
             placeholder="Cari materi..." 
             className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
           />
        </div>
      </div>

      {filteredResources.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
           <p className="text-gray-500">Tidak ada materi yang ditemukan untuk "{searchQuery}"</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((item) => {
            const isLocked = item.tier === 'premium' && user.tier === 'free';
            return (
              <Card key={item.id} className={`flex flex-col h-full ${isLocked ? 'opacity-75 grayscale-[0.5]' : ''}`}>
                <div className={`h-32 ${isLocked ? 'bg-gray-200' : 'bg-indigo-100'} flex items-center justify-center relative`}>
                  {item.type === 'Video Course' ? <Users size={40} className={isLocked ? 'text-gray-400' : 'text-indigo-400'} /> : <BookOpen size={40} className={isLocked ? 'text-gray-400' : 'text-indigo-400'} />}
                  {isLocked && (
                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center backdrop-blur-[1px]">
                      <div className="bg-white p-2 rounded-full shadow-lg">
                        <Lock size={20} className="text-gray-600" />
                      </div>
                    </div>
                  )}
                  <div className="absolute top-2 right-2">
                    <Badge tier={item.tier} />
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex-1">
                    <span className="text-xs font-bold text-indigo-600 mb-1 block uppercase tracking-wide">{item.type}</span>
                    <h3 className="font-bold text-lg text-gray-900 mb-2 leading-snug">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                  </div>
                  <div className="border-t pt-4 mt-2 flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-medium">{item.readTime}</span>
                    {isLocked ? (
                      <button onClick={onUpgrade} className="text-sm font-bold text-amber-600 flex items-center gap-1 hover:underline">
                        Upgrade to Unlock <Lock size={12} />
                      </button>
                    ) : (
                      <button className="text-sm font-bold text-indigo-600 flex items-center gap-1 hover:underline">
                        Akses Sekarang <ChevronRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};