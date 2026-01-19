import React, { useState } from 'react';
import { Users, Menu, CheckCircle } from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { ResourcesView } from './components/ResourcesView';
import { EventsView } from './components/EventsView';
import { CommunityView } from './components/CommunityView';
import { User, TabId, Tier } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const login = (tier: Tier) => {
    setUser({
      name: "Pengguna Demo",
      email: "demo@komuna.id",
      tier: tier,
      joinDate: "Jan 2024"
    });
    setActiveTab('dashboard');
    showNotification(`Selamat datang! Anda masuk sebagai member ${tier.toUpperCase()}`);
  };

  const logout = () => {
    setUser(null);
    setActiveTab('home');
  };

  const upgrade = () => {
    if (user) {
      setUser({ ...user, tier: 'premium' });
      showNotification("Selamat! Akun Anda telah di-upgrade ke Premium.");
    }
  };

  if (!user) {
    return (
      <>
        {notification && (
          <div className="fixed top-4 right-4 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-bounce">
            {notification}
          </div>
        )}
        <LandingPage onLogin={login} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-800">
      <Sidebar 
        user={user}
        isOpen={isSidebarOpen}
        activeTab={activeTab}
        onClose={() => setIsSidebarOpen(false)}
        onLogout={logout}
        onUpgrade={upgrade}
        onTabChange={setActiveTab}
      />
      
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white p-4 shadow-sm z-40 flex justify-between items-center">
         <div className="font-bold text-indigo-700 flex items-center gap-2">
            <Users /> Komuna.
         </div>
         <button onClick={() => setIsSidebarOpen(true)} className="text-gray-600 hover:text-gray-900">
           <Menu size={24} />
         </button>
      </div>

      <main className="flex-1 md:ml-64 p-6 pt-20 md:pt-6">
        <div className="max-w-5xl mx-auto">
          {notification && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2 shadow-sm animate-fade-in">
              <CheckCircle size={20} />
              {notification}
            </div>
          )}

          {activeTab === 'dashboard' && (
            <DashboardView user={user} onUpgrade={upgrade} onChangeTab={setActiveTab} />
          )}
          {activeTab === 'resources' && (
            <ResourcesView user={user} onUpgrade={upgrade} />
          )}
          {activeTab === 'events' && (
            <EventsView user={user} onUpgrade={upgrade} />
          )}
          {activeTab === 'community' && (
            <CommunityView />
          )}
        </div>
      </main>
    </div>
  );
}