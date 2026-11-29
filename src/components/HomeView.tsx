'use client';

import React, { useState } from 'react';
import { 
  UserPlus, 
  Sparkles, 
  ShieldCheck, 
  Share2, 
  Plus, 
  Zap, 
  CheckCircle2, 
  Heart, 
  Clock, 
  Building2, 
  RotateCw, 
  Archive,
  AlertTriangle
} from 'lucide-react';
import { Nomination } from '../types';

interface HomeViewProps {
  onGoToDiscover: () => void;
  onOpenAddCrush: () => void;
  onOpenExtraSlots: () => void;
  onOpenCircles: () => void;
  onOpenExpiryReminder: (nom: Nomination) => void;
  nominations: Nomination[];
  availableSlots: number;
  usedSlots: number;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onGoToDiscover,
  onOpenAddCrush,
  onOpenExtraSlots,
  onOpenCircles,
  onOpenExpiryReminder,
  nominations,
  availableSlots,
  usedSlots,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText('https://app.getcoy.com/invite/usr_demo_me');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto p-5 bg-[#F6F4FA] select-none space-y-4">
      {/* Top Banner */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy">
        <div className="flex items-center justify-between mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coy-lavender border border-coy-ink text-[11px] font-bold text-coy-ink">
            <Sparkles className="w-3 h-3 text-coy-pink" />
            Double-Blind Active
          </div>
          <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Zero-Knowledge Vault
          </span>
        </div>

        <h2 className="text-xl font-black text-coy-ink tracking-tight mb-1 leading-tight">
          Find out if your crush likes you back.
        </h2>
        <p className="text-xs text-coy-muted leading-relaxed font-medium mb-4">
          They will never know you added them unless they add you too. Zero rejection. Zero risk.
        </p>

        <div className="grid grid-cols-2 gap-2">
          {/* Feature 1 CTA: Verified Circles */}
          <button
            onClick={onOpenCircles}
            className="py-2.5 px-3 rounded-full bg-coy-mint text-coy-ink font-black text-xs border-2 border-coy-ink shadow-coy-sm flex items-center justify-center gap-1.5 btn-coy hover:bg-[#b0ebd0]"
          >
            <Building2 className="w-3.5 h-3.5 text-coy-pink" />
            <span>Campus Circles</span>
          </button>

          {/* Direct Secret Nomination */}
          <button
            onClick={onOpenAddCrush}
            className="py-2.5 px-3 rounded-full bg-coy-pink text-white font-black text-xs border-2 border-coy-ink shadow-coy-sm flex items-center justify-center gap-1.5 btn-coy hover:bg-[#ff2570]"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Secret Add</span>
          </button>
        </div>
      </div>

      {/* Secret Crushes Slots Section with Expiry Lifecycle Badges */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-extrabold text-sm text-coy-ink">Your Secret Slots</h3>
            <p className="text-[10px] text-coy-muted">Auto-recycles on 90-day expiry</p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-coy-muted bg-[#F6F4FA] px-2 py-0.5 rounded-full border border-coy-ink/20">
              {usedSlots} / 5 Used
            </span>
            <button
              onClick={onOpenExtraSlots}
              className="text-[10px] font-extrabold text-coy-pink bg-pink-50 border border-coy-pink/40 px-2 py-0.5 rounded-full hover:bg-pink-100 transition-colors"
            >
              + Extra Slots
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {nominations.map((nom) => (
            <div
              key={nom.id}
              className={`p-3 rounded-2xl border-2 border-coy-ink flex items-center justify-between ${
                nom.status === 'EXPIRING'
                  ? 'bg-amber-50/70 border-amber-500 shadow-coy-sm'
                  : 'bg-[#F6F4FA]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-coy-peach border border-coy-ink flex items-center justify-center text-xs font-black text-coy-ink shrink-0">
                  {nom.nomineeName.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black text-coy-ink truncate">{nom.nomineeName}</p>
                  <p className="text-[10px] text-coy-muted font-medium truncate">
                    {nom.contextNote || nom.nomineeContact}
                  </p>
                </div>
              </div>

              {/* Status Badges & Lifecycle Actions */}
              <div className="flex items-center gap-2 shrink-0">
                {nom.status === 'EXPIRING' ? (
                  <button
                    onClick={() => onOpenExpiryReminder(nom)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white font-black text-[10px] border border-coy-ink shadow-coy-sm animate-pulse btn-coy"
                    title="Click to Renew or Archive"
                  >
                    <Clock className="w-3 h-3" />
                    <span>{nom.daysRemaining}d left &bull; Renew?</span>
                  </button>
                ) : (
                  <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5 text-emerald-600" />
                    <span>{nom.daysRemaining}d</span>
                  </span>
                )}
              </div>
            </div>
          ))}

          {/* Add Slot Trigger */}
          {availableSlots > 0 ? (
            <button
              onClick={onOpenAddCrush}
              className="w-full p-3 rounded-2xl border-2 border-dashed border-coy-ink/30 hover:border-coy-pink hover:bg-pink-50/40 flex items-center justify-center gap-2 text-coy-ink font-bold text-xs transition-colors"
            >
              <Plus className="w-4 h-4 text-coy-pink" />
              <span>Nominate another crush ({availableSlots} free slots)</span>
            </button>
          ) : (
            <div className="p-3 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/40 text-center text-xs font-bold text-amber-800">
              All 5 slots in use. Archive an expiring nomination to free a slot!
            </div>
          )}
        </div>
      </div>

      {/* Secret Invite Link Section */}
      <div className="p-4 rounded-2xl border-2 border-coy-ink bg-white shadow-coy-sm flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-coy-lavender border border-coy-ink flex items-center justify-center text-coy-ink">
              <Share2 className="w-3.5 h-3.5" />
            </div>
            <h4 className="text-xs font-extrabold text-coy-ink">Your Secret Invite Link</h4>
          </div>
          <span className="text-[10px] text-coy-muted font-bold">Encrypted</span>
        </div>

        <p className="text-[11px] text-coy-muted font-medium">
          Post or send this link to anyone. They will never know it was you unless they add you too!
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

      {/* Privacy Guarantee Note */}
      <div className="p-4 rounded-2xl border-2 border-coy-ink bg-coy-mint shadow-coy-sm flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-coy-ink shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-extrabold text-coy-ink">Double-Blind Secrecy & Cooldown</h4>
          <p className="text-[11px] text-coy-ink/80 font-medium leading-relaxed mt-0.5">
            Nominations expire quietly after 90 days with reciprocal cooldown. If someone adds you after your nomination has expired, no match is generated.
          </p>
        </div>
      </div>
    </div>
  );
};
