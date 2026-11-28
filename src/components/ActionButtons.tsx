'use client';

import React from 'react';
import { X, Heart, RotateCcw } from 'lucide-react';

interface ActionButtonsProps {
  onPass: () => void;
  onLike: () => void;
  onReset?: () => void;
  disabled?: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onPass,
  onLike,
  onReset,
  disabled = false,
}) => {
  return (
    <div className="flex items-center justify-center gap-6 py-2">
      {/* Pass Button */}
      <button
        onClick={onPass}
        disabled={disabled}
        aria-label="Pass profile (Swipe Left)"
        className="w-14 h-14 rounded-full bg-white border-[2.5px] border-coy-ink shadow-coy flex items-center justify-center text-coy-ink hover:bg-zinc-50 hover:text-red-500 hover:border-red-500 transition-all btn-coy disabled:opacity-40 disabled:pointer-events-none group"
      >
        <X className="w-7 h-7 stroke-[2.5] group-hover:scale-110 transition-transform" />
      </button>

      {/* Demo Reset Button (Convenient testing) */}
      {onReset && (
        <button
          onClick={onReset}
          disabled={disabled}
          title="Reset Deck (Demo Helper)"
          aria-label="Reset Deck Demo"
          className="w-10 h-10 rounded-full bg-coy-lavender border-2 border-coy-ink shadow-coy-sm flex items-center justify-center text-coy-ink hover:bg-[#d5c9ff] transition-all btn-coy disabled:opacity-40"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      )}

      {/* Like Button */}
      <button
        onClick={onLike}
        disabled={disabled}
        aria-label="Like profile (Swipe Right)"
        className="w-16 h-16 rounded-full bg-coy-pink border-[2.5px] border-coy-ink shadow-coy flex items-center justify-center text-white hover:bg-[#ff2570] transition-all btn-coy disabled:opacity-40 disabled:pointer-events-none group"
      >
        <Heart className="w-8 h-8 fill-current stroke-[1.5] group-hover:scale-110 transition-transform" />
      </button>
    </div>
  );
};
