'use client';

import React from 'react';
import { Sparkles, MessageCircle, MapPin, Heart } from 'lucide-react';
import { MatchRecord } from '../types';

interface MatchesViewProps {
  matches: MatchRecord[];
  onBackToDiscover: () => void;
}

export const MatchesView: React.FC<MatchesViewProps> = ({ matches, onBackToDiscover }) => {
  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      {/* Subheader */}
      <div className="px-5 py-3 border-b border-zinc-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-black text-coy-ink tracking-tight flex items-center gap-1.5">
            Your Matches
            <span className="text-xs bg-coy-pink text-white px-2 py-0.5 rounded-full font-bold">
              {matches.length}
            </span>
          </h2>
          <p className="text-[11px] text-coy-muted">Mutual crushes who liked you back</p>
        </div>
      </div>

      {/* Matches List Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {matches.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-coy-muted">
            <div className="w-16 h-16 rounded-full bg-[#F6F4FA] border-2 border-coy-ink shadow-coy-sm flex items-center justify-center text-coy-muted mb-3">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-sm font-extrabold text-coy-ink mb-1">No mutual matches yet</h3>
            <p className="text-xs leading-relaxed max-w-[240px] mb-4">
              Swipe right on profiles in the Discover tab. When someone likes you back, they&rsquo;ll appear right here.
            </p>
            <button
              onClick={onBackToDiscover}
              className="px-4 py-2 rounded-full bg-coy-pink text-white text-xs font-bold border-2 border-coy-ink shadow-coy-sm btn-coy"
            >
              Start Discovering
            </button>
          </div>
        ) : (
          matches.map((m) => (
            <div
              key={m.id}
              className="p-3.5 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] shadow-coy-sm hover:shadow-coy transition-all flex items-center gap-3.5"
            >
              {/* Profile Thumbnail */}
              <div className="w-14 h-14 rounded-full border-2 border-coy-ink overflow-hidden shrink-0 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.matchedProfile.photos[0]}
                  alt={m.matchedProfile.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Match Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-coy-ink truncate">
                    {m.matchedProfile.name}, {m.matchedProfile.age}
                  </h4>
                  <span className="text-[10px] text-coy-pink font-bold uppercase tracking-wider bg-white px-2 py-0.5 rounded-full border border-coy-ink/20">
                    Mutual
                  </span>
                </div>
                <p className="text-[11px] text-coy-muted font-medium truncate mt-0.5">
                  {m.matchedProfile.collegeOrCity}
                </p>
                <p className="text-[11px] text-coy-ink/80 truncate mt-1 italic">
                  &ldquo;{m.matchedProfile.bio}&rdquo;
                </p>
              </div>

              {/* Chat action button */}
              <button
                onClick={() => alert(`Starting conversation with ${m.matchedProfile.name}!`)}
                className="w-9 h-9 rounded-full bg-white border-2 border-coy-ink shadow-coy-sm flex items-center justify-center text-coy-ink hover:bg-coy-lavender transition-all btn-coy shrink-0"
                title="Chat"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
