import React from 'react';
import { Users, X, User as UserIcon, BookOpen, Calendar, LogOut } from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';
import { User, TabId } from '../types';

interface SidebarProps {
  user: User;
  isOpen: boolean;
  activeTab: TabId;
  onClose: () => void;
  onLogout: () => void;
  onUpgrade: () => void;
  onTabChange: (tab: TabId) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  user, 
  isOpen, 
  activeTab, 
  onClose, 
  onLogout, 
  onUpgrade,
  onTabChange
}) => {
  return (
    <div className={`fixed inset-y-0 left-0 bg-white w-64 shadow-xl transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 z-50 border-r border-gray-100`}>
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <div className="font-bold text-xl text-indigo-700 flex items-center gap-2">
          <Users /> Komuna.
        </div>
        <button onClick={onClose} className="md:hidden text-gray-500 hover:text-gray-800">
          <X size={24} />
        </button>
      </div>

      <div className="p-4">
        <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700">
              <UserIcon size={20} />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">{user.name}</p>
              <Badge tier={user.tier} />
            </div>
          </div>
          {user.tier === 'free' && (
            <Button onClick={onUpgrade} variant="primary" className="w-full text-xs mt-2 py-1.5">
              Upgrade Premium
            </Button>
          )}
        </div>

        <nav className="space-y-1">
          {[
            { id: 'dashboard', icon: BookOpen, label: 'Dashboard' },
            { id: 'resources', icon: BookOpen, label: 'Materi Belajar' },
            { id: 'events', icon: Calendar, label: 'Jadwal Event' },
            { id: 'community', icon: Users, label: 'Networking' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { onTabChange(item.id as TabId); onClose(); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="absolute bottom-0 w-full p-4 border-t border-gray-100">
        <button onClick={onLogout} className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-red-600 w-full rounded-lg transition-colors">
          <LogOut size={20} />
          Keluar
        </button>
      </div>
    </div>
  );
};