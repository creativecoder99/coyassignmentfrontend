'use client';

import React from 'react';
import { ArrowRight, ShieldCheck, Heart, Sparkles, Lock, Zap, CheckCircle2, Star, EyeOff } from 'lucide-react';

interface FullLandingPageProps {
  onGoToRegister: () => void;
  onGoToLogin: () => void;
  onGoToApp: () => void;
}

export const FullLandingPage: React.FC<FullLandingPageProps> = ({
  onGoToRegister,
  onGoToLogin,
  onGoToApp,
}) => {
  return (
    <div className="w-full flex-1 flex flex-col bg-white">
      {/* Top Navigation Bar */}
      <nav className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between border-b-2 border-coy-ink">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-coy-pink border-2 border-coy-ink shadow-coy-sm flex items-center justify-center font-black text-white text-lg tracking-wider">
            c
          </div>
          <span className="font-extrabold text-2xl text-coy-ink tracking-tight">coy</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onGoToLogin}
            className="px-5 py-2 rounded-full border-2 border-coy-ink bg-white font-extrabold text-xs text-coy-ink shadow-coy-sm hover:bg-zinc-50 transition-all btn-coy"
          >
            Log In
          </button>
          <button
            onClick={onGoToRegister}
            className="px-5 py-2 rounded-full border-2 border-coy-ink bg-coy-pink font-extrabold text-xs text-white shadow-coy-sm hover:bg-[#ff2570] transition-all btn-coy"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Hero Container */}
      <main className="w-full max-w-5xl mx-auto px-6 pt-12 pb-16 flex flex-col items-center text-center">
        {/* Trust Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-coy-lavender border-2 border-coy-ink text-xs font-black text-coy-ink shadow-coy-sm mb-6">
          <Sparkles className="w-4 h-4 text-coy-pink" />
          <span>ZERO REJECTION. 100% PRIVATE & ENCRYPTED.</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-black text-coy-ink tracking-tight leading-[1.12] max-w-3xl mb-6">
          Find out if your <br />
          <span className="text-coy-pink relative inline-block">
            crush likes you back
            <span className="absolute bottom-1.5 left-0 right-0 h-3 bg-coy-lavender -z-10 rounded-full opacity-70" />
          </span>
        </h1>

        <p className="text-base sm:text-lg font-medium text-coy-muted max-w-xl leading-relaxed mb-8">
          Add the people you have feelings for in total secrecy. They will never know you added them unless they add you too. Zero risk. Zero awkwardness.
        </p>

        {/* Primary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md mb-16">
          <button
            onClick={onGoToRegister}
            className="w-full py-4 px-8 rounded-full bg-coy-pink text-white font-black text-base border-[2.5px] border-coy-ink shadow-coy-lg flex items-center justify-center gap-2.5 btn-coy hover:bg-[#ff2570]"
          >
            <span>Start Free with Phone OTP</span>
            <ArrowRight className="w-5 h-5 stroke-[3]" />
          </button>

          <button
            onClick={onGoToApp}
            className="w-full py-4 px-8 rounded-full bg-coy-mint text-coy-ink font-black text-base border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy hover:bg-[#b2ebd0]"
          >
            <Zap className="w-5 h-5 text-coy-pink" />
            <span>Launch Discover Tab</span>
          </button>
        </div>

        {/* 3 Step Visual Explainer (Coy Neo-Brutalist Cards) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-16">
          <div className="p-6 rounded-coy-card border-[2.5px] border-coy-ink bg-[#F6F4FA] shadow-coy hover:shadow-coy-lg transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-coy-pink text-white font-black text-base flex items-center justify-center border-2 border-coy-ink shadow-coy-sm mb-4">
                1
              </div>
              <h3 className="text-lg font-black text-coy-ink mb-2">Add them in secret</h3>
              <p className="text-xs text-coy-muted font-medium leading-relaxed">
                Add your crush by their phone number, email, or direct invite link. No alert or notification is ever sent to them.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-coy-ink/10 flex items-center gap-1.5 text-[11px] font-bold text-coy-ink">
              <EyeOff className="w-3.5 h-3.5 text-coy-pink" /> Total Secrecy
            </div>
          </div>

          <div className="p-6 rounded-coy-card border-[2.5px] border-coy-ink bg-[#F6F4FA] shadow-coy hover:shadow-coy-lg transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-coy-lavender text-coy-ink font-black text-base flex items-center justify-center border-2 border-coy-ink shadow-coy-sm mb-4">
                2
              </div>
              <h3 className="text-lg font-black text-coy-ink mb-2">Double-blind matching</h3>
              <p className="text-xs text-coy-muted font-medium leading-relaxed">
                Our cryptographic zero-knowledge engine hashes entries independently. Nobody on staff can ever view your nominations.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-coy-ink/10 flex items-center gap-1.5 text-[11px] font-bold text-coy-ink">
              <Lock className="w-3.5 h-3.5 text-coy-pink" /> Zero-Knowledge
            </div>
          </div>

          <div className="p-6 rounded-coy-card border-[2.5px] border-coy-ink bg-[#F6F4FA] shadow-coy hover:shadow-coy-lg transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-coy-mint text-coy-ink font-black text-base flex items-center justify-center border-2 border-coy-ink shadow-coy-sm mb-4">
                3
              </div>
              <h3 className="text-lg font-black text-coy-ink mb-2">Only mutual reveals</h3>
              <p className="text-xs text-coy-muted font-medium leading-relaxed">
                You are both only notified if the feeling is 100% mutual. If they don&rsquo;t add you back, your secret stays completely safe.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-coy-ink/10 flex items-center gap-1.5 text-[11px] font-bold text-coy-ink">
              <Heart className="w-3.5 h-3.5 text-coy-pink fill-current" /> Zero Rejection
            </div>
          </div>
        </div>

        {/* Real Testimonial & Social Proof Banner */}
        <div className="w-full bg-[#F6F4FA] rounded-coy-lg border-[2.5px] border-coy-ink p-8 shadow-coy text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-1 text-coy-pink mb-2">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <p className="text-sm sm:text-base font-bold text-coy-ink italic mb-2">
              &ldquo;I found out my best friend from college liked me since freshman year. We never would have had the courage to confess without Coy.&rdquo;
            </p>
            <p className="text-xs font-black text-coy-muted">&mdash; Stanford University Junior</p>
          </div>

          <button
            onClick={onGoToRegister}
            className="px-6 py-3 rounded-full bg-coy-pink text-white font-black text-xs border-2 border-coy-ink shadow-coy-sm btn-coy shrink-0"
          >
            Create Your Account
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t-2 border-coy-ink py-6 px-6 bg-white text-center text-xs text-coy-muted font-medium">
        <p>&copy; {new Date().getFullYear()} Coy (getcoy.com). Built with privacy-first zero-knowledge architecture.</p>
      </footer>
    </div>
  );
};
