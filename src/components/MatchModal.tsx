'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, MessageCircle, ArrowRight, Heart } from 'lucide-react';
import { Profile } from '../types';

interface MatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  matchedProfile: Profile | null;
  onGoToMatches: () => void;
}

export const MatchModal: React.FC<MatchModalProps> = ({
  isOpen,
  onClose,
  matchedProfile,
  onGoToMatches,
}) => {
  useEffect(() => {
    if (isOpen) {
      // Fire festive neo-brutalist confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF3D81', '#15121D', '#CBF4E0', '#E7E0FF', '#FFE1CF'],
        });
      } catch (e) {
        console.error('Confetti execution:', e);
      }
    }
  }, [isOpen]);

  if (!isOpen || !matchedProfile) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 22, stiffness: 300 }}
          className="relative w-full max-w-[360px] bg-white rounded-coy-lg border-[3px] border-coy-ink shadow-[10px_10px_0px_0px_#15121D] p-6 text-center overflow-hidden"
        >
          {/* Decorative Background Glow */}
          <div className="absolute -top-16 -left-16 w-36 h-36 bg-coy-pink/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-36 h-36 bg-coy-lavender/40 rounded-full blur-2xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coy-mint border-2 border-coy-ink text-coy-ink font-black text-xs shadow-coy-sm mb-3 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-coy-ink" />
            Mutual Attraction!
          </div>

          <h2 className="text-3xl font-black text-coy-ink tracking-tight mb-1">
            It&rsquo;s a Match!
          </h2>
          <p className="text-xs font-semibold text-coy-muted mb-6">
            You and <span className="text-coy-pink font-bold">{matchedProfile.name}</span> both liked each other in secret.
          </p>

          {/* Dual Avatar Presentation */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {/* User Avatar */}
            <div className="w-20 h-20 rounded-full border-[3px] border-coy-ink shadow-coy-sm overflow-hidden bg-coy-lavender flex items-center justify-center relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80"
                alt="You"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Glowing Heart Junction */}
            <div className="w-10 h-10 rounded-full bg-coy-pink border-2 border-coy-ink shadow-coy-sm flex items-center justify-center text-white z-10 -mx-3 animate-bounce">
              <Heart className="w-5 h-5 fill-current" />
            </div>

            {/* Matched Partner Avatar */}
            <div className="w-20 h-20 rounded-full border-[3px] border-coy-ink shadow-coy-sm overflow-hidden bg-coy-peach flex items-center justify-center relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={matchedProfile.photos[0]}
                alt={matchedProfile.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <p className="text-xs text-coy-ink font-medium bg-[#F6F4FA] p-3 rounded-2xl border border-coy-ink/20 mb-6">
            &ldquo;{matchedProfile.bio}&rdquo;
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col gap-2.5">
            <button
              onClick={onGoToMatches}
              className="w-full py-3 px-4 rounded-full bg-coy-pink text-white font-black text-sm border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Say Hello in Matches</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-full bg-white text-coy-ink font-bold text-xs border-2 border-coy-ink hover:bg-zinc-50 transition-colors"
            >
              Keep Swiping
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
