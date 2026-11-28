'use client';

import React from 'react';
import { ArrowRight, ShieldCheck, Heart, Sparkles, Lock, Users, Zap } from 'lucide-react';

interface LandingViewProps {
  onGetStarted: () => void;
  onExploreDiscover: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onGetStarted, onExploreDiscover }) => {
  return (
    <div className="flex-1 flex flex-col overflow-y-auto bg-white select-none">
      {/* Top Navbar */}
      <nav className="px-6 py-4 flex items-center justify-between border-b-2 border-coy-ink bg-white sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-coy-pink border-2 border-coy-ink shadow-coy-sm flex items-center justify-center font-black text-white text-base">
            c
          </div>
          <span className="font-black text-xl text-coy-ink tracking-tight">coy</span>
        </div>

        <button
          onClick={onGetStarted}
          className="px-4 py-1.5 rounded-full bg-coy-pink text-white font-extrabold text-xs border-2 border-coy-ink shadow-coy-sm btn-coy"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <div className="px-6 pt-8 pb-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-coy-lavender border-2 border-coy-ink text-xs font-black text-coy-ink shadow-coy-sm mb-5">
          <Sparkles className="w-3.5 h-3.5 text-coy-pink" />
          <span>ZERO REJECTION. 100% PRIVATE.</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-coy-ink tracking-tight leading-[1.15] mb-4">
          Find out if your <br />
          <span className="text-coy-pink relative inline-block">
            crush likes you back
            <span className="absolute bottom-1 left-0 right-0 h-2 bg-coy-lavender -z-10 rounded-full opacity-60" />
          </span>
        </h1>

        <p className="text-xs sm:text-sm font-medium text-coy-muted max-w-[340px] leading-relaxed mb-6">
          Add the people you have feelings for in total secrecy. They will never know you added them unless they add you too.
        </p>

        {/* Primary CTA Buttons */}
        <div className="w-full flex flex-col gap-3 max-w-[340px] mb-8">
          <button
            onClick={onGetStarted}
            className="w-full py-3.5 px-6 rounded-full bg-coy-pink text-white font-black text-sm border-[2.5px] border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy"
          >
            <span>Get Started with Phone OTP</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>

          <button
            onClick={onExploreDiscover}
            className="w-full py-3 px-6 rounded-full bg-coy-lavender text-coy-ink font-extrabold text-xs border-2 border-coy-ink shadow-coy-sm flex items-center justify-center gap-2 btn-coy hover:bg-[#d8cdff]"
          >
            <Zap className="w-4 h-4 text-coy-pink" />
            <span>Try the New Discover Tab</span>
          </button>
        </div>

        {/* 3 Step Visual Card */}
        <div className="w-full max-w-[360px] bg-[#F6F4FA] rounded-coy-card border-2 border-coy-ink p-5 shadow-coy text-left mb-6">
          <h3 className="font-black text-sm text-coy-ink mb-4 uppercase tracking-wider flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-coy-pink" />
            How Coy Protects You
          </h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-coy-pink text-white font-black text-xs flex items-center justify-center border border-coy-ink shrink-0 mt-0.5">
                1
              </div>
              <div>
                <h4 className="text-xs font-bold text-coy-ink">Add them in secret</h4>
                <p className="text-[11px] text-coy-muted font-medium leading-snug">
                  Enter their phone number or campus handle. No notifications or clues are sent.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-coy-lavender text-coy-ink font-black text-xs flex items-center justify-center border border-coy-ink shrink-0 mt-0.5">
                2
              </div>
              <div>
                <h4 className="text-xs font-bold text-coy-ink">We match independently</h4>
                <p className="text-[11px] text-coy-muted font-medium leading-snug">
                  Our double-blind zero-knowledge engine compares entries without human review.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-coy-mint text-coy-ink font-black text-xs flex items-center justify-center border border-coy-ink shrink-0 mt-0.5">
                3
              </div>
              <div>
                <h4 className="text-xs font-bold text-coy-ink">Only mutual reveals</h4>
                <p className="text-[11px] text-coy-muted font-medium leading-snug">
                  Both of you are notified only if the attraction is mutual. Otherwise, silence forever.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial / Social Proof */}
        <div className="w-full max-w-[360px] bg-white rounded-2xl border-2 border-coy-ink p-4 shadow-coy-sm text-left">
          <div className="flex items-center gap-1 text-coy-pink mb-1.5">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <Heart className="w-3.5 h-3.5 fill-current" />
            <Heart className="w-3.5 h-3.5 fill-current" />
            <Heart className="w-3.5 h-3.5 fill-current" />
            <Heart className="w-3.5 h-3.5 fill-current" />
          </div>
          <p className="text-[11px] font-semibold text-coy-ink italic mb-2">
            &ldquo;I found out my best friend from college liked me since freshman year. We never would have confessed without Coy.&rdquo;
          </p>
          <p className="text-[10px] font-bold text-coy-muted">&mdash; Stanford Junior</p>
        </div>
      </div>
    </div>
  );
};
