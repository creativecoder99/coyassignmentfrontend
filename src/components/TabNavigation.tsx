'use client';

import React from 'react';
import { Home, Compass, HeartHandshake, MessageCircle, User } from 'lucide-react';

interface TabNavigationProps {
  activeTab: 'home' | 'discover' | 'matches' | 'chats' | 'profile';
  onTabChange: (tab: 'home' | 'discover' | 'matches' | 'chats' | 'profile') => void;
  matchCount: number;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  onTabChange,
  matchCount,
}) => {
  return (
    <nav className="bg-white border-t-2 border-coy-ink px-4 py-2 flex items-center justify-around z-20 shadow-[0_-2px_10px_rgba(0,0,0,0.03)]">
      {/* 1. Home Tab */}
      <button
        onClick={() => onTabChange('home')}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-colors ${
          activeTab === 'home'
            ? 'text-coy-ink font-black'
            : 'text-coy-muted hover:text-coy-ink'
        }`}
      >
        <div
          className={`p-1.5 rounded-full ${
            activeTab === 'home' ? 'bg-coy-lavender border border-coy-ink shadow-coy-sm' : ''
          }`}
        >
          <Home className="w-4 h-4" />
        </div>
        <span className="text-[10px] font-bold tracking-wide">Home</span>
      </button>

      {/* 2. Discover Tab (Core Swipe Assignment) */}
      <button
        onClick={() => onTabChange('discover')}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-colors relative ${
          activeTab === 'discover'
            ? 'text-coy-pink font-black'
            : 'text-coy-muted hover:text-coy-ink'
        }`}
      >
        <div
          className={`p-1.5 rounded-full ${
            activeTab === 'discover'
              ? 'bg-coy-pink text-white border-2 border-coy-ink shadow-coy-sm'
              : 'border border-transparent'
          }`}
        >
          <Compass className="w-4 h-4" />
        </div>
        <span className="text-[10px] font-bold tracking-wide">Discover</span>
      </button>

      {/* 3. Matches Tab */}
      <button
        onClick={() => onTabChange('matches')}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-colors relative ${
          activeTab === 'matches'
            ? 'text-coy-ink font-black'
            : 'text-coy-muted hover:text-coy-ink'
        }`}
      >
        <div
          className={`p-1.5 rounded-full relative ${
            activeTab === 'matches' ? 'bg-coy-peach border border-coy-ink shadow-coy-sm' : ''
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          {matchCount > 0 && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-coy-pink text-white border border-coy-ink text-[8px] font-bold flex items-center justify-center">
              {matchCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold tracking-wide">Matches</span>
      </button>

      {/* 4. Chats Tab (Requested Addition) */}
      <button
        onClick={() => onTabChange('chats')}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-colors relative ${
          activeTab === 'chats'
            ? 'text-coy-ink font-black'
            : 'text-coy-muted hover:text-coy-ink'
        }`}
      >
        <div
          className={`p-1.5 rounded-full relative ${
            activeTab === 'chats' ? 'bg-coy-mint border border-coy-ink shadow-coy-sm' : ''
          }`}
        >
          <MessageCircle className="w-4 h-4" />
        </div>
        <span className="text-[10px] font-bold tracking-wide">Chats</span>
      </button>

      {/* 5. Profile Tab (Requested Addition) */}
      <button
        onClick={() => onTabChange('profile')}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-colors ${
          activeTab === 'profile'
            ? 'text-coy-ink font-black'
            : 'text-coy-muted hover:text-coy-ink'
        }`}
      >
        <div
          className={`p-1.5 rounded-full ${
            activeTab === 'profile' ? 'bg-coy-lavender border border-coy-ink shadow-coy-sm' : ''
          }`}
        >
          <User className="w-4 h-4" />
        </div>
        <span className="text-[10px] font-bold tracking-wide">Profile</span>
      </button>
    </nav>
  );
};
