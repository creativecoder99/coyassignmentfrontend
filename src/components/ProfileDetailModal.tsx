'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  MapPin, 
  GraduationCap, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  Tag, 
  Calendar, 
  Coffee, 
  Compass,
  ArrowRight
} from 'lucide-react';
import { Profile } from '../types';

interface ProfileDetailModalProps {
  profile: Profile | null;
  isOpen: boolean;
  onClose: () => void;
  onLike?: () => void;
  onPass?: () => void;
}

export const ProfileDetailModal: React.FC<ProfileDetailModalProps> = ({
  profile,
  isOpen,
  onClose,
  onLike,
  onPass,
}) => {
  if (!isOpen || !profile) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm select-none">
        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 50, opacity: 0, scale: 0.96 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-[420px] max-h-[90vh] bg-white rounded-coy-lg border-[3px] border-coy-ink shadow-[10px_10px_0px_0px_#15121D] flex flex-col overflow-hidden"
        >
          {/* Header Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border-2 border-coy-ink shadow-coy-sm flex items-center justify-center text-coy-ink hover:bg-white transition-all btn-coy"
            aria-label="Close Profile Details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Scrollable Content Container */}
          <div className="flex-1 overflow-y-auto">
            {/* Main Picture Gallery Banner */}
            <div className="relative w-full h-80 bg-zinc-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photos[0] || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-5 right-5 text-white">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coy-mint border-2 border-coy-ink text-coy-ink font-black text-[11px] shadow-coy-sm mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-coy-pink" />
                  <span>Discover Orbit</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl font-black tracking-tight">{profile.name}</h2>
                  <span className="text-2xl font-bold opacity-90">{profile.age}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200 mt-0.5">
                  <GraduationCap className="w-4 h-4 text-coy-mint" />
                  <span>{profile.collegeOrCity}</span>
                </div>
              </div>
            </div>

            {/* Profile Body Details */}
            <div className="p-5 space-y-5">
              {/* About / Bio Section */}
              <div className="p-4 rounded-2xl bg-[#F6F4FA] border-2 border-coy-ink shadow-coy-sm">
                <h3 className="font-black text-xs text-coy-ink uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Coffee className="w-4 h-4 text-coy-pink" />
                  About {profile.name}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-coy-ink leading-relaxed">
                  &ldquo;{profile.bio}&rdquo;
                </p>
              </div>

              {/* Interests & Passions */}
              <div>
                <h3 className="font-black text-xs text-coy-ink uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-coy-pink" />
                  Interests & Hobbies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-full text-xs font-bold bg-white text-coy-ink border-2 border-coy-ink shadow-coy-sm flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-coy-pink" />
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Secondary photo if exists */}
              {profile.photos.length > 1 && (
                <div>
                  <h3 className="font-black text-xs text-coy-ink uppercase tracking-wider mb-2">
                    More Photos
                  </h3>
                  <div className="h-56 rounded-2xl border-2 border-coy-ink overflow-hidden shadow-coy-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={profile.photos[1]}
                      alt={`${profile.name} secondary`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Zero-Knowledge Guarantee note */}
              <div className="p-3.5 rounded-2xl bg-coy-lavender/50 border border-coy-ink/30 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-coy-pink shrink-0 mt-0.5" />
                <p className="text-[11px] text-coy-ink font-medium leading-relaxed">
                  Viewing this profile is 100% private. {profile.name} will never be told you checked their details unless you both swipe right.
                </p>
              </div>
            </div>
          </div>

          {/* Action Bar at Bottom of Details Modal */}
          {(onPass || onLike) && (
            <div className="p-4 border-t-2 border-coy-ink bg-white flex items-center justify-center gap-4 z-20">
              {onPass && (
                <button
                  onClick={() => {
                    onPass();
                    onClose();
                  }}
                  className="flex-1 py-3 rounded-full border-2 border-coy-ink bg-white text-coy-ink font-extrabold text-xs shadow-coy-sm flex items-center justify-center gap-1.5 btn-coy hover:bg-red-50 hover:text-red-600"
                >
                  <X className="w-4 h-4" />
                  <span>Pass</span>
                </button>
              )}

              {onLike && (
                <button
                  onClick={() => {
                    onLike();
                    onClose();
                  }}
                  className="flex-1 py-3 rounded-full border-2 border-coy-ink bg-coy-pink text-white font-extrabold text-xs shadow-coy flex items-center justify-center gap-1.5 btn-coy hover:bg-[#ff2570]"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Like & Discover</span>
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
