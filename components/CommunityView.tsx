import React, { useState } from 'react';
import { MessageCircle, Search, ArrowUpDown, ChevronDown } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';
import { MOCK_MEMBERS } from '../constants';

type SortOption = 'name-asc' | 'name-desc' | 'role-asc' | 'role-desc';

export const CommunityView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('name-asc');

  // 1. Filter
  const filteredMembers = MOCK_MEMBERS.filter(member => 
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // 2. Sort
  const sortedMembers = [...filteredMembers].sort((a, b) => {
    switch (sortOption) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'role-asc':
        return a.role.localeCompare(b.role);
      case 'role-desc':
        return b.role.localeCompare(a.role);
      default:
        return 0;
    }
  });

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Networking Member</h2>
            <p className="text-gray-600">Temukan partner kolaborasi di komunitas ini.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
             {/* Search Bar */}
             <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Cari member, skill..." 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
             </div>

             {/* Sort Dropdown */}
             <div className="relative w-full sm:w-48">
                <ArrowUpDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm appearance-none bg-white cursor-pointer text-gray-700"
                >
                  <option value="name-asc">Nama (A-Z)</option>
                  <option value="name-desc">Nama (Z-A)</option>
                  <option value="role-asc">Role (A-Z)</option>
                  <option value="role-desc">Role (Z-A)</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
             </div>
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 flex items-start gap-3">
          <div className="bg-indigo-200 p-2 rounded-full text-indigo-700 mt-1">
             <MessageCircle size={20} />
          </div>
          <div>
            <h4 className="font-bold text-indigo-900">Tips Networking</h4>
            <p className="text-sm text-indigo-700">Jangan ragu untuk menyapa! Anggota Premium bisa melihat kontak WhatsApp langsung.</p>
          </div>
        </div>

        {sortedMembers.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
             <p className="text-gray-500">Tidak ada member yang ditemukan untuk "{searchQuery}"</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {sortedMembers.map(member => (
              <Card key={member.id} className="p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold text-xl">
                  {member.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900">{member.name}</h3>
                      <p className="text-sm text-gray-600">{member.role}</p>
                    </div>
                    <Badge tier={member.badge.toLowerCase()} />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {member.skills.map(skill => (
                      <span key={skill} className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
    </div>
  );
};