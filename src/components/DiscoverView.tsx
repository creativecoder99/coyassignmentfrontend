'use client';

import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SwipeCard } from './SwipeCard';
import { ActionButtons } from './ActionButtons';
import { EmptyDeck } from './EmptyDeck';
import { ProfileDetailModal } from './ProfileDetailModal';
import { Profile } from '../types';

interface DiscoverViewProps {
  profiles: Profile[];
  onSwipe: (direction: 'like' | 'pass') => void;
  onReset: () => void;
  isLoading: boolean;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  profiles,
  onSwipe,
  onReset,
  isLoading,
}) => {
  const [selectedDetailProfile, setSelectedDetailProfile] = useState<Profile | null>(null);

  const currentProfile = profiles[0];
  const nextProfile = profiles[1];

  if (profiles.length === 0) {
    return <EmptyDeck onReset={onReset} isLoading={isLoading} />;
  }

  return (
    <div className="flex-1 flex flex-col justify-between p-4 relative overflow-hidden">
      {/* Card Deck Viewport */}
      <div className="relative flex-1 w-full max-h-[580px] my-auto">
        <AnimatePresence>
          {/* Background Card Preview for 3D depth */}
          {nextProfile && (
            <SwipeCard
              key={nextProfile.id}
              profile={nextProfile}
              onSwipe={() => {}}
              isFront={false}
            />
          )}

          {/* Active Front Swipable Card */}
          {currentProfile && (
            <SwipeCard
              key={currentProfile.id}
              profile={currentProfile}
              onSwipe={onSwipe}
              isFront={true}
              onCardClick={() => setSelectedDetailProfile(currentProfile)}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Tactile Action Buttons at bottom */}
      <div className="pt-2 z-20">
        <ActionButtons
          onPass={() => onSwipe('pass')}
          onLike={() => onSwipe('like')}
          onReset={onReset}
          disabled={!currentProfile || isLoading}
        />
        <p className="text-center text-[10px] font-semibold text-coy-muted mt-1">
          Click card to view details &bull; Drag or keyboard: <span className="font-bold text-coy-ink">&larr; Pass</span> / <span className="font-bold text-coy-pink">Like &rarr;</span>
        </p>
      </div>

      {/* Detailed Profile View Modal when Card is Clicked */}
      <ProfileDetailModal
        profile={selectedDetailProfile}
        isOpen={!!selectedDetailProfile}
        onClose={() => setSelectedDetailProfile(null)}
        onLike={() => {
          if (selectedDetailProfile) onSwipe('like');
        }}
        onPass={() => {
          if (selectedDetailProfile) onSwipe('pass');
        }}
      />
    </div>
  );
};
