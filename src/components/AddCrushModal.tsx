'use client';

import React, { useState } from 'react';
import { ArrowLeft, UserPlus, Lock, Sparkles, Check, Share2, Building2 } from 'lucide-react';

interface AddCrushModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSuccess: (crush: { name: string; contact: string; note: string }) => void;
  onOpenCircles: () => void;
}

export const AddCrushModal: React.FC<AddCrushModalProps> = ({
  isOpen,
  onClose,
  onAddSuccess,
  onOpenCircles,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onAddSuccess({ name, contact: contact || 'Direct Secret', note });
      setName('');
      setContact('');
      setNote('');
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm select-none">
      <div className="relative w-full max-w-[380px] bg-white rounded-coy-lg border-[3px] border-coy-ink shadow-[8px_8px_0px_0px_#15121D] p-6 text-left">
        <div className="flex items-center justify-between mb-3">
          <div className="w-10 h-10 rounded-full bg-coy-pink text-white border-2 border-coy-ink shadow-coy-sm flex items-center justify-center">
            <UserPlus className="w-5 h-5" />
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border-2 border-coy-ink bg-[#F6F4FA] flex items-center justify-center text-xs font-black"
          >
            &times;
          </button>
        </div>

        <h3 className="text-xl font-black text-coy-ink tracking-tight mb-1">
          Add a Secret Crush
        </h3>
        <p className="text-xs text-coy-muted font-medium leading-relaxed mb-4">
          Locked in for 90 days. If they independently add you back, you will both get matched!
        </p>

        {/* Feature 1 Nudge: Don't have their number? Browse campus circles! */}
        <div className="p-3 rounded-2xl bg-coy-mint/40 border border-coy-ink/30 flex items-center justify-between gap-2 mb-4">
          <div>
            <p className="text-[11px] font-black text-coy-ink">Don&rsquo;t have their number?</p>
            <p className="text-[10px] text-coy-muted font-medium">Browse verified campus circles</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCircles();
            }}
            className="px-2.5 py-1 rounded-full bg-white border border-coy-ink text-[10px] font-black text-coy-ink shadow-coy-sm btn-coy shrink-0"
          >
            Open Circles
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-extrabold text-coy-ink uppercase tracking-wider mb-1">
              Their Name or Nickname
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Maya Chen"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
            />
          </div>

          <div>
            <label className="block text-[11px] font-extrabold text-coy-ink uppercase tracking-wider mb-1">
              Phone Number or Campus Email
            </label>
            <input
              type="text"
              placeholder="e.g. +1 (555) 234-5678 or maya@stanford.edu"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
            />
          </div>

          <div>
            <label className="block text-[11px] font-extrabold text-coy-ink uppercase tracking-wider mb-1">
              Context Note (Only visible to you)
            </label>
            <input
              type="text"
              placeholder="e.g. Met in CS106B class"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
            />
          </div>

          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-full border-2 border-coy-ink bg-white font-bold text-xs text-coy-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-2.5 rounded-full border-2 border-coy-ink bg-coy-pink text-white font-black text-xs shadow-coy-sm btn-coy disabled:opacity-50"
            >
              {isSubmitting ? 'Locking In...' : 'Lock In Crush (90d)'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
