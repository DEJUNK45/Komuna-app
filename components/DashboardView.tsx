import React from 'react';
import { BookOpen, Star, Lock } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { Badge } from './Badge';
import { User, TabId } from '../types';
import { MOCK_RESOURCES, MOCK_EVENTS } from '../constants';

interface DashboardViewProps {
  user: User;
  onUpgrade: () => void;
  onChangeTab: (tab: TabId) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ user, onUpgrade, onChangeTab }) => (
  <div className="space-y-6">
    <header className="mb-8">
      <h1 className="text-2xl font-bold text-gray-900">Halo, {user.name}! 👋</h1>
      <p className="text-gray-600">Berikut perkembangan terbaru di komunitas.</p>
    </header>

    {/* Stats / Highlight */}
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="p-6 border-l-4 border-indigo-500">
        <h3 className="text-gray-500 text-sm font-medium mb-1">Status Keanggotaan</h3>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-gray-800 uppercase">{user.tier}</span>
          {user.tier === 'free' && <span className="text-xs text-indigo-600 underline cursor-pointer hover:text-indigo-800" onClick={onUpgrade}>Upgrade</span>}
        </div>
      </Card>
      <Card className="p-6">
        <h3 className="text-gray-500 text-sm font-medium mb-1">Materi Tersedia</h3>
        <p className="text-2xl font-bold text-gray-800">{user.tier === 'free' ? '2' : '5'} Modul</p>
      </Card>
      <Card className="p-6">
        <h3 className="text-gray-500 text-sm font-medium mb-1">Event Mendatang</h3>
        <p className="text-2xl font-bold text-gray-800">2 Event</p>
      </Card>
    </div>

    {/* Featured Content */}
    <div className="grid md:grid-cols-2 gap-6">
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Materi Terbaru</h2>
          <button onClick={() => onChangeTab('resources')} className="text-sm text-indigo-600 hover:underline">Lihat Semua</button>
        </div>
        <div className="space-y-4">
          {MOCK_RESOURCES.slice(0, 3).map(res => (
            <Card key={res.id} className="p-4 flex gap-4 items-start hover:shadow-md transition-shadow cursor-pointer">
              <div className={`p-3 rounded-lg ${res.tier === 'premium' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                {res.tier === 'premium' ? <Star size={20} /> : <BookOpen size={20} />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-gray-800 line-clamp-1">{res.title}</h4>
                  {res.tier === 'premium' && user.tier === 'free' && <Lock size={14} className="text-gray-400 mt-1" />}
                </div>
                <p className="text-sm text-gray-500 mb-2 line-clamp-1">{res.desc}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span className="bg-gray-100 px-2 py-0.5 rounded">{res.type}</span>
                  <span>• {res.readTime}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
         <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Jadwal Event</h2>
          <button onClick={() => onChangeTab('events')} className="text-sm text-indigo-600 hover:underline">Lihat Kalender</button>
        </div>
        <div className="space-y-4">
          {MOCK_EVENTS.map(evt => (
             <Card key={evt.id} className="p-4 flex gap-4 items-center">
               <div className="bg-indigo-50 text-indigo-700 p-3 rounded-lg text-center min-w-[60px]">
                 <span className="block text-xs font-bold uppercase">{evt.date.split(' ')[1]}</span>
                 <span className="block text-xl font-bold">{evt.date.split(' ')[0]}</span>
               </div>
               <div className="flex-1">
                 <h4 className="font-bold text-gray-800">{evt.title}</h4>
                 <p className="text-sm text-gray-500">{evt.time} • Via Zoom</p>
               </div>
               {evt.tier === 'premium' && user.tier === 'free' ? (
                 <Button variant="outline" className="text-xs px-2 py-1" disabled>Locked</Button>
               ) : (
                 <Button variant="secondary" className="text-xs px-3 py-1">Join</Button>
               )}
             </Card>
          ))}
        </div>
      </section>
    </div>
  </div>
);