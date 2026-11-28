'use client';

import React from 'react';
import { HeartHandshake, LogOut, Sparkles } from 'lucide-react';

interface HeaderProps {
  matchCount: number;
  onOpenMatches: () => void;
  activeTab: string;
  isLoggedIn: boolean;
  onLogout?: () => void;
  userPhone?: string;
}

export const Header: React.FC<HeaderProps> = ({
  matchCount,
  onOpenMatches,
  activeTab,
  isLoggedIn,
  onLogout,
  userPhone,
}) => {
  return (
    <header className="px-5 pt-3.5 pb-3 flex items-center justify-between bg-white border-b-2 border-coy-ink z-20">
      {/* Brand logo & tagline */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-coy-pink border-2 border-coy-ink shadow-coy-sm flex items-center justify-center font-black text-white text-base">
          c
        </div>
        <div>
          <h1 className="font-extrabold text-lg text-coy-ink leading-tight tracking-tight flex items-center gap-1.5">
            coy
            <span className="text-[9px] bg-coy-lavender px-2 py-0.5 rounded-full border border-coy-ink font-bold uppercase tracking-wider text-coy-ink">
              Discover
            </span>
          </h1>
          <p className="text-[10px] text-coy-muted font-medium">zero-rejection matching</p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        {isLoggedIn && (
          <>
            <button
              onClick={onOpenMatches}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-coy-ink font-bold text-xs btn-coy ${
                activeTab === 'matches'
                  ? 'bg-coy-pink text-white shadow-coy-sm'
                  : 'bg-coy-lavender text-coy-ink shadow-coy-sm hover:bg-[#d8cfff]'
              }`}
              title="View Mutual Matches"
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Matches</span>
              {matchCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-coy-pink text-white border border-coy-ink flex items-center justify-center text-[9px] font-extrabold ml-0.5 animate-pulse">
                  {matchCount}
                </span>
              )}
            </button>

            {onLogout && (
              <button
                onClick={onLogout}
                title="Log Out (Switch to Landing / Demo Login)"
                className="w-7 h-7 rounded-full border border-coy-ink/30 bg-[#F6F4FA] flex items-center justify-center text-coy-muted hover:text-coy-ink hover:border-coy-ink transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </>
        )}
      </div>
    </header>
  );
};
