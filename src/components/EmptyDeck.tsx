'use client';

import React from 'react';
import { RotateCcw, Sparkles, Compass } from 'lucide-react';

interface EmptyDeckProps {
  onReset: () => void;
  isLoading?: boolean;
}

export const EmptyDeck: React.FC<EmptyDeckProps> = ({ onReset, isLoading = false }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="relative mb-5">
        <div className="w-20 h-20 rounded-full bg-coy-lavender border-[2.5px] border-coy-ink shadow-coy flex items-center justify-center text-coy-ink">
          <Compass className="w-10 h-10 animate-spin-slow" />
        </div>
        <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-coy-pink border-2 border-coy-ink flex items-center justify-center text-white">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>

      <h3 className="text-xl font-black text-coy-ink mb-1.5 tracking-tight">
        You&rsquo;ve explored everyone!
      </h3>
      <p className="text-xs text-coy-muted max-w-[260px] font-medium leading-relaxed mb-6">
        No new profiles in your orbit right now. As more people join your circle, new cards will appear here automatically.
      </p>

      <button
        onClick={onReset}
        disabled={isLoading}
        className="px-5 py-2.5 rounded-full bg-coy-pink text-white font-black text-xs border-2 border-coy-ink shadow-coy flex items-center gap-2 btn-coy disabled:opacity-50"
      >
        <RotateCcw className="w-4 h-4" />
        <span>{isLoading ? 'Resetting Deck...' : 'Reset Demo Profiles'}</span>
      </button>
    </div>
  );
};
