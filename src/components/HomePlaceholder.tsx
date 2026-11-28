'use client';

import React from 'react';
import { UserPlus, Sparkles, ShieldCheck, Share2, Plus } from 'lucide-react';

interface HomePlaceholderProps {
  onGoToDiscover: () => void;
}

export const HomePlaceholder: React.FC<HomePlaceholderProps> = ({ onGoToDiscover }) => {
  return (
    <div className="flex-1 flex flex-col overflow-y-auto p-5 bg-[#F6F4FA]">
      {/* Top Banner mirroring Coy home design */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy mb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coy-lavender border border-coy-ink text-[11px] font-bold text-coy-ink mb-3">
          <Sparkles className="w-3 h-3 text-coy-pink" />
          Double-Blind Interest
        </div>
        <h2 className="text-xl font-black text-coy-ink tracking-tight mb-1 leading-tight">
          Find out if your crush likes you back.
        </h2>
        <p className="text-xs text-coy-muted leading-relaxed font-medium mb-4">
          They will never know you added them unless they add you too. Zero rejection. Zero risk.
        </p>

        <button
          onClick={onGoToDiscover}
          className="w-full py-2.5 px-4 rounded-full bg-coy-pink text-white font-extrabold text-xs border-2 border-coy-ink shadow-coy-sm flex items-center justify-center gap-2 btn-coy"
        >
          <span>Explore Discover Tab</span>
          <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
            &rarr;
          </span>
        </button>
      </div>

      {/* Secret Crushes Slots Section */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-extrabold text-sm text-coy-ink flex items-center gap-1.5">
            Your Secret Slots
          </h3>
          <span className="text-[11px] font-bold text-coy-muted bg-[#F6F4FA] px-2 py-0.5 rounded-full border border-coy-ink/20">
            2 / 5 Used
          </span>
        </div>

        <div className="space-y-2.5">
          {/* Active slot 1 */}
          <div className="p-3 rounded-2xl border border-coy-ink/30 bg-[#F6F4FA] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-coy-peach border border-coy-ink flex items-center justify-center text-xs font-bold text-coy-ink">
                R
              </div>
              <div>
                <p className="text-xs font-bold text-coy-ink">Rhea (Architecture)</p>
                <p className="text-[10px] text-coy-muted font-medium">Invited via direct link</p>
              </div>
            </div>
            <span className="text-[10px] font-bold text-coy-pink bg-pink-50 border border-coy-pink/30 px-2 py-0.5 rounded-full">
              Pending
            </span>
          </div>

          {/* Active slot 2 */}
          <div className="p-3 rounded-2xl border border-coy-ink/30 bg-[#F6F4FA] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-coy-lavender border border-coy-ink flex items-center justify-center text-xs font-bold text-coy-ink">
                A
              </div>
              <div>
                <p className="text-xs font-bold text-coy-ink">Ananya (NYU Stern)</p>
                <p className="text-[10px] text-coy-muted font-medium">Phone verification match</p>
              </div>
            </div>
            <span className="text-[10px] font-bold text-coy-like bg-emerald-50 border border-coy-like/30 px-2 py-0.5 rounded-full">
              Matched!
            </span>
          </div>

          {/* Empty Add Slot */}
          <button
            onClick={() => alert('Home Tab placeholder: To test swipe discovery, open the Discover tab!')}
            className="w-full p-3 rounded-2xl border-2 border-dashed border-coy-ink/30 hover:border-coy-pink flex items-center justify-center gap-2 text-coy-ink font-bold text-xs transition-colors"
          >
            <Plus className="w-4 h-4 text-coy-pink" />
            <span>Nominate another crush</span>
          </button>
        </div>
      </div>

      {/* Trust & Privacy Guarantee Card */}
      <div className="p-4 rounded-2xl border-2 border-coy-ink bg-coy-mint shadow-coy-sm flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-coy-ink shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-extrabold text-coy-ink">The Coy Privacy Guarantee</h4>
          <p className="text-[11px] text-coy-ink/80 font-medium leading-relaxed mt-0.5">
            Your nominations and swipes are mathematically encrypted. Neither party is ever alerted unless reciprocal interest occurs.
          </p>
        </div>
      </div>
    </div>
  );
};
