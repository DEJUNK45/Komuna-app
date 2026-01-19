import React from 'react';
import { Calendar, Lock } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { Badge } from './Badge';
import { User } from '../types';
import { MOCK_EVENTS } from '../constants';

interface EventsViewProps {
  user: User;
  onUpgrade: () => void;
}

export const EventsView: React.FC<EventsViewProps> = ({ user, onUpgrade }) => (
  <div className="space-y-6">
     <div>
        <h2 className="text-2xl font-bold text-gray-900">Kalender Kegiatan</h2>
        <p className="text-gray-600">Jangan lewatkan sesi sharing dan mentoring bulanan.</p>
      </div>

      <div className="space-y-4">
        {MOCK_EVENTS.map(evt => {
           const isLocked = evt.tier === 'premium' && user.tier === 'free';
           return (
            <Card key={evt.id} className={`p-6 ${isLocked ? 'border-l-4 border-gray-300 bg-gray-50' : 'border-l-4 border-indigo-500'}`}>
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex flex-row md:flex-col items-center gap-2 md:gap-0 min-w-[80px] text-center">
                  <span className="text-red-500 font-bold text-sm uppercase tracking-wider">{evt.date.split(' ')[1]}</span>
                  <span className="text-gray-900 font-bold text-3xl">{evt.date.split(' ')[0]}</span>
                  <span className="text-gray-500 text-xs">{evt.date.split(' ')[2]}</span>
                </div>
                
                <div className="flex-1 border-l md:border-l-0 border-gray-200 pl-4 md:pl-0">
                   <div className="flex items-center gap-2 mb-1">
                     <Badge tier={evt.tier} />
                     <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{evt.type}</span>
                   </div>
                   <h3 className="text-xl font-bold text-gray-900 mb-2">{evt.title}</h3>
                   <p className="text-gray-600 flex items-center gap-2 text-sm">
                     <Calendar size={16} /> {evt.time} 
                     <span className="mx-2">•</span>
                     Via Zoom Meeting
                   </p>
                </div>

                <div className="flex items-center">
                  {isLocked ? (
                    <div className="text-center">
                      <Button variant="outline" className="w-full md:w-auto" disabled>
                        <Lock size={16} /> Locked
                      </Button>
                      <p className="text-xs text-amber-600 mt-2 cursor-pointer hover:underline" onClick={onUpgrade}>Upgrade to Join</p>
                    </div>
                  ) : (
                    <Button variant="primary" className="w-full md:w-auto">
                      Daftar Event
                    </Button>
                  )}
                </div>
              </div>
            </Card>
           );
        })}
      </div>
  </div>
);