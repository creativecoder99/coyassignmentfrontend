'use client';

import React, { useState } from 'react';
import { UserPlus, Sparkles, ShieldCheck, Share2, Plus, Zap, CheckCircle2, Heart, ExternalLink, Lock } from 'lucide-react';

interface HomeViewProps {
  onGoToDiscover: () => void;
  onOpenAddCrush: () => void;
  onOpenExtraSlots: () => void;
  crushList: Array<{ name: string; contact: string; status: 'matched' | 'pending'; note?: string }>;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onGoToDiscover,
  onOpenAddCrush,
  onOpenExtraSlots,
  crushList,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText('https://app.getcoy.com/invite/usr_demo_me');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto p-5 bg-[#F6F4FA] select-none space-y-4">
      {/* Top Banner mirroring Coy home design */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy">
        <div className="flex items-center justify-between mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coy-lavender border border-coy-ink text-[11px] font-bold text-coy-ink">
            <Sparkles className="w-3 h-3 text-coy-pink" />
            Double-Blind Active
          </div>
          <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Encrypted
          </span>
        </div>

        <h2 className="text-xl font-black text-coy-ink tracking-tight mb-1 leading-tight">
          Find out if your crush likes you back.
        </h2>
        <p className="text-xs text-coy-muted leading-relaxed font-medium mb-4">
          They will never know you added them unless they add you too. Zero rejection. Zero risk.
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenAddCrush}
            className="flex-1 py-2.5 px-4 rounded-full bg-coy-pink text-white font-extrabold text-xs border-2 border-coy-ink shadow-coy-sm flex items-center justify-center gap-1.5 btn-coy"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Add a Crush</span>
          </button>

          <button
            onClick={onGoToDiscover}
            className="flex-1 py-2.5 px-4 rounded-full bg-coy-lavender text-coy-ink font-extrabold text-xs border-2 border-coy-ink shadow-coy-sm flex items-center justify-center gap-1.5 btn-coy hover:bg-[#d8ccff]"
          >
            <Zap className="w-3.5 h-3.5 text-coy-pink" />
            <span>Open Discover</span>
          </button>
        </div>
      </div>

      {/* Secret Crushes Slots Section */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-extrabold text-sm text-coy-ink">Your Secret Slots</h3>
            <p className="text-[10px] text-coy-muted">Private nominations stored safely</p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-coy-muted bg-[#F6F4FA] px-2 py-0.5 rounded-full border border-coy-ink/20">
              {crushList.length} / 5 Slots
            </span>
            <button
              onClick={onOpenExtraSlots}
              className="text-[10px] font-extrabold text-coy-pink bg-pink-50 border border-coy-pink/40 px-2 py-0.5 rounded-full hover:bg-pink-100 transition-colors"
            >
              + Get Extra
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {crushList.map((crush, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl border border-coy-ink/30 bg-[#F6F4FA] flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-full border border-coy-ink flex items-center justify-center text-xs font-bold text-coy-ink ${
                    crush.status === 'matched' ? 'bg-coy-mint' : 'bg-coy-peach'
                  }`}
                >
                  {crush.name.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-bold text-coy-ink">{crush.name}</p>
                  <p className="text-[10px] text-coy-muted font-medium">
                    {crush.note || crush.contact}
                  </p>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  crush.status === 'matched'
                    ? 'text-emerald-700 bg-emerald-50 border-emerald-300'
                    : 'text-coy-pink bg-pink-50 border-coy-pink/30'
                }`}
              >
                {crush.status === 'matched' ? '🎉 Matched!' : '🔒 Secret Locked'}
              </span>
            </div>
          ))}

          {/* Add Slot Trigger */}
          <button
            onClick={onOpenAddCrush}
            className="w-full p-3 rounded-2xl border-2 border-dashed border-coy-ink/30 hover:border-coy-pink hover:bg-pink-50/40 flex items-center justify-center gap-2 text-coy-ink font-bold text-xs transition-colors"
          >
            <Plus className="w-4 h-4 text-coy-pink" />
            <span>Nominate another crush ({5 - crushList.length} remaining)</span>
          </button>
        </div>
      </div>

      {/* The Invite Link Section (From assignment Part A) */}
      <div className="p-4 rounded-2xl border-2 border-coy-ink bg-white shadow-coy-sm flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-coy-lavender border border-coy-ink flex items-center justify-center text-coy-ink">
              <Share2 className="w-3.5 h-3.5" />
            </div>
            <h4 className="text-xs font-extrabold text-coy-ink">Your Secret Invite Link</h4>
          </div>
          <span className="text-[10px] text-coy-muted font-bold">Part A Flow</span>
        </div>

        <p className="text-[11px] text-coy-muted font-medium">
          Send this link to anyone or post on your Instagram story. They won&rsquo;t know it was you unless they add you too!
        </p>

        <div className="flex items-center gap-2 mt-1">
          <div className="flex-1 px-3 py-2 rounded-xl bg-[#F6F4FA] border border-coy-ink/30 text-[11px] font-mono font-medium text-coy-ink truncate">
            https://app.getcoy.com/invite/usr_demo_me
          </div>
          <button
            onClick={handleCopyInvite}
            className="px-3.5 py-2 rounded-xl bg-coy-pink text-white font-extrabold text-xs border border-coy-ink shadow-coy-sm btn-coy shrink-0"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Trust & Zero-Knowledge Guarantee Footer Card */}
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
