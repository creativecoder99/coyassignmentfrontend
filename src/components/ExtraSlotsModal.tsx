'use client';

import React from 'react';
import { Sparkles, Check, Zap, Shield, Heart } from 'lucide-react';

interface ExtraSlotsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExtraSlotsModal: React.FC<ExtraSlotsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-[360px] bg-white rounded-coy-lg border-[3px] border-coy-ink shadow-[8px_8px_0px_0px_#15121D] p-6 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 rounded-full border-2 border-coy-ink bg-[#F6F4FA] flex items-center justify-center text-xs font-black"
        >
          &times;
        </button>

        <div className="w-12 h-12 rounded-2xl bg-coy-pink border-2 border-coy-ink shadow-coy flex items-center justify-center text-white mx-auto mb-3">
          <Zap className="w-6 h-6 fill-current" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coy-lavender border border-coy-ink text-[11px] font-black text-coy-ink uppercase tracking-wider mb-2">
          Assignment Demo Note
        </div>

        <h3 className="text-xl font-black text-coy-ink tracking-tight mb-1.5">
          Unlock Extra Crush Slots
        </h3>
        <p className="text-xs text-coy-muted font-medium leading-relaxed mb-5">
          As stated in the assignment instructions: &ldquo;look, but don&rsquo;t buy; you don&rsquo;t need to pay for this assignment&rdquo;.
        </p>

        {/* Pricing Cards */}
        <div className="space-y-3 mb-6 text-left">
          <div className="p-3.5 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] shadow-coy-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-black text-coy-ink">+3 Extra Secret Slots</p>
              <p className="text-[10px] text-coy-muted font-medium">Lifetime unreciprocated protection</p>
            </div>
            <span className="text-xs font-black text-coy-pink bg-white px-2.5 py-1 rounded-xl border border-coy-ink/30">
              $4.99
            </span>
          </div>

          <div className="p-3.5 rounded-2xl border-2 border-coy-ink bg-coy-mint/30 shadow-coy-sm flex items-center justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-black text-coy-ink">Unlimited Circle Pass</p>
                <span className="text-[9px] bg-coy-pink text-white px-1.5 py-0.2 rounded font-extrabold uppercase">
                  Popular
                </span>
              </div>
              <p className="text-[10px] text-coy-muted font-medium">Campus micro-network matching</p>
            </div>
            <span className="text-xs font-black text-coy-ink bg-white px-2.5 py-1 rounded-xl border border-coy-ink/30">
              $9.99
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 px-4 rounded-full bg-coy-ink text-white font-extrabold text-xs border-2 border-coy-ink shadow-coy btn-coy"
        >
          Got It, Return to App
        </button>
      </div>
    </div>
  );
};
