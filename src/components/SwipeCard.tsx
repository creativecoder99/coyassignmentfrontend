'use client';

import React from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { MapPin, GraduationCap, Sparkles, Heart, X, Info } from 'lucide-react';
import { Profile } from '../types';

interface SwipeCardProps {
  profile: Profile;
  onSwipe: (direction: 'like' | 'pass') => void;
  isFront: boolean;
  onCardClick?: () => void;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({ 
  profile, 
  onSwipe, 
  isFront,
  onCardClick 
}) => {
  const x = useMotionValue(0);

  // Dynamic transforms based on drag displacement
  const rotate = useTransform(x, [-250, 250], [-18, 18]);
  const likeOpacity = useTransform(x, [20, 120], [0, 1]);
  const passOpacity = useTransform(x, [-20, -120], [0, 1]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!isFront) return;
    const threshold = 100;
    if (info.offset.x > threshold) {
      onSwipe('like');
    } else if (info.offset.x < -threshold) {
      onSwipe('pass');
    } else if (Math.abs(info.offset.x) < 10 && Math.abs(info.offset.y) < 10) {
      // If user tapped without dragging, open details
      if (onCardClick) onCardClick();
    }
  };

  return (
    <motion.div
      style={{
        x: isFront ? x : 0,
        rotate: isFront ? rotate : 0,
        zIndex: isFront ? 10 : 5,
      }}
      drag={isFront ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      onClick={() => {
        if (isFront && onCardClick) {
          onCardClick();
        }
      }}
      initial={{ scale: isFront ? 1 : 0.94, y: isFront ? 0 : 12, opacity: 1 }}
      animate={{ scale: isFront ? 1 : 0.94, y: isFront ? 0 : 12, opacity: 1 }}
      exit={{
        x: x.get() > 0 ? 400 : -400,
        opacity: 0,
        scale: 0.85,
        transition: { duration: 0.22 },
      }}
      className="absolute inset-0 w-full h-full rounded-coy-card border-[2.5px] border-coy-ink bg-white shadow-coy-lg overflow-hidden select-none cursor-grab active:cursor-grabbing flex flex-col group"
    >
      {/* Visual Feedback Badges Overlay during Drag */}
      {isFront && (
        <>
          <motion.div
            style={{ opacity: likeOpacity }}
            className="absolute top-6 left-6 z-30 pointer-events-none transform -rotate-12 bg-coy-like text-white font-black text-xl px-4 py-1.5 rounded-xl border-2 border-coy-ink shadow-coy-sm flex items-center gap-1.5 tracking-wider uppercase"
          >
            <Heart className="w-5 h-5 fill-current" /> LIKE
          </motion.div>

          <motion.div
            style={{ opacity: passOpacity }}
            className="absolute top-6 right-6 z-30 pointer-events-none transform rotate-12 bg-coy-pass text-white font-black text-xl px-4 py-1.5 rounded-xl border-2 border-coy-ink shadow-coy-sm flex items-center gap-1.5 tracking-wider uppercase"
          >
            <X className="w-5 h-5" /> PASS
          </motion.div>
        </>
      )}

      {/* Card Image Container */}
      <div className="relative w-full h-[62%] bg-zinc-900 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.photos[0] || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
          alt={profile.name}
          className="w-full h-full object-cover pointer-events-none group-hover:scale-105 transition-transform duration-300"
        />

        {/* Gradient Scrim for readable text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Quick Identity Overlay over image */}
        <div className="absolute bottom-3 left-4 right-4 text-white pointer-events-none">
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-black drop-shadow-md tracking-tight">
              {profile.name}
            </h2>
            <span className="text-xl font-bold opacity-90 drop-shadow-md">
              {profile.age}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold text-zinc-200 mt-0.5">
            <GraduationCap className="w-3.5 h-3.5 text-coy-mint" />
            <span className="truncate">{profile.collegeOrCity}</span>
          </div>
        </div>

        {/* Info Indicator Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (onCardClick) onCardClick();
          }}
          className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border-2 border-coy-ink flex items-center gap-1 text-coy-ink shadow-coy-sm hover:bg-white transition-all pointer-events-auto"
          title="Tap card to view full details"
        >
          <Info className="w-3.5 h-3.5" />
          <span className="text-[10px] font-extrabold uppercase">Details</span>
        </button>
      </div>

      {/* Card Body & Details */}
      <div className="flex-1 p-4 flex flex-col justify-between bg-white">
        <div>
          {/* Bio text */}
          <p className="text-xs sm:text-sm font-medium text-coy-ink/90 leading-relaxed line-clamp-3">
            &ldquo;{profile.bio}&rdquo;
          </p>

          {/* Interests Pill Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {profile.interests.slice(0, 4).map((interest, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F6F4FA] text-coy-ink border border-coy-ink/30"
              >
                <Sparkles className="w-2.5 h-2.5 text-coy-pink" />
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Tap to View Full Bio Tease Footer */}
        <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[10px] text-coy-muted font-medium">
          <span className="font-bold text-coy-pink underline">Tap card for full profile</span>
          <span className="font-bold text-coy-ink">Double-Blind</span>
        </div>
      </div>
    </motion.div>
  );
};
