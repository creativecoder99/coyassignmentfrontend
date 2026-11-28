'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Mail, Phone, CheckCircle2, User, Sparkles } from 'lucide-react';

interface FullRegisterPageProps {
  onRegisterSuccess: (userData: { name: string; phone: string; email: string }) => void;
  onGoToLogin: () => void;
  onBackToLanding: () => void;
}

export const FullRegisterPage: React.FC<FullRegisterPageProps> = ({
  onRegisterSuccess,
  onGoToLogin,
  onBackToLanding,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState('Anurag');
  const [phone, setPhone] = useState('+1 (555) 382-9014');
  const [email, setEmail] = useState('anurag@stanford.edu');
  const [otp, setOtp] = useState(['4', '8', '2', '9']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
    }, 400);
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
    }, 400);
  };

  const handleStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onRegisterSuccess({ name, phone, email });
    }, 400);
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center p-6 bg-[#F6F4FA]">
      <div className="w-full max-w-md bg-white rounded-coy-lg border-[3px] border-coy-ink shadow-coy-lg p-8 select-none">
        {/* Header Bar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={step === 1 ? onBackToLanding : () => setStep((step - 1) as any)}
            className="w-9 h-9 rounded-full border-2 border-coy-ink bg-[#F6F4FA] shadow-coy-sm flex items-center justify-center text-coy-ink btn-coy"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="font-extrabold text-xs text-coy-muted uppercase tracking-wider">
            Step {step} of 3
          </span>
        </div>

        {/* STEP 1: Name & Phone Entry */}
        {step === 1 && (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-coy-lavender border-2 border-coy-ink shadow-coy flex items-center justify-center text-coy-ink mb-4">
              <User className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-black text-coy-ink tracking-tight mb-1">
              Create Your Coy Account
            </h2>
            <p className="text-xs text-coy-muted font-medium mb-6">
              Enter your details to claim your double-blind secret nominations.
            </p>

            <form onSubmit={handleStep1} className="space-y-4">
              <div>
                <label className="block text-[11px] font-black text-coy-ink uppercase tracking-wider mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anurag Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] font-bold text-sm text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black text-coy-ink uppercase tracking-wider mb-1">
                  Mobile Number (For OTP Verification)
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] font-bold text-sm text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-full bg-coy-pink text-white font-black text-sm border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy disabled:opacity-50 mt-4"
              >
                <span>{isSubmitting ? 'Sending SMS OTP...' : 'Send OTP Verification'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: Phone OTP Verification */}
        {step === 2 && (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-coy-mint border-2 border-coy-ink shadow-coy flex items-center justify-center text-coy-ink mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-black text-coy-ink tracking-tight mb-1">
              Verify Phone Number
            </h2>
            <p className="text-xs text-coy-muted font-medium mb-6">
              Enter the 4-digit code sent to <span className="font-bold text-coy-ink">{phone}</span>. (Demo prefilled)
            </p>

            <form onSubmit={handleStep2} className="space-y-6">
              <div className="flex items-center justify-center gap-3">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const next = [...otp];
                      next[idx] = e.target.value;
                      setOtp(next);
                    }}
                    className="w-12 h-14 rounded-2xl border-2 border-coy-ink text-center text-xl font-black text-coy-ink bg-[#F6F4FA] shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-full bg-coy-pink text-white font-black text-sm border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Confirming Code...' : 'Verify Phone Code'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>

              <p className="text-center text-xs text-coy-muted font-medium">
                Didn&rsquo;t get code?{' '}
                <button
                  type="button"
                  onClick={() => alert('Demo code re-sent: 4829')}
                  className="font-bold text-coy-pink underline"
                >
                  Resend OTP
                </button>
              </p>
            </form>
          </div>
        )}

        {/* STEP 3: Email Verification (From Part A Prompt) */}
        {step === 3 && (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-coy-peach border-2 border-coy-ink shadow-coy flex items-center justify-center text-coy-ink mb-4">
              <Mail className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-black text-coy-ink tracking-tight mb-1">
              Verify Campus or Personal Email
            </h2>
            <p className="text-xs text-coy-muted font-medium mb-6">
              As tested in Part A: email verification unlocks your college circles and mutual notifications.
            </p>

            <form onSubmit={handleStep3} className="space-y-4">
              <div>
                <label className="block text-[11px] font-black text-coy-ink uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. yourname@stanford.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] font-bold text-sm text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
                />
              </div>

              <div className="p-3 rounded-2xl bg-[#F6F4FA] border border-coy-ink/20 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-coy-pink shrink-0 mt-0.5" />
                <p className="text-[11px] text-coy-muted font-medium leading-snug">
                  Your email is cryptographically hashed with SHA-256 and never shared with other users.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-full bg-coy-pink text-white font-black text-sm border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy disabled:opacity-50 mt-4"
              >
                <span>{isSubmitting ? 'Entering Coy...' : 'Complete & Enter App'}</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-coy-ink/10 text-center">
          <p className="text-xs text-coy-muted font-medium">
            Already registered?{' '}
            <button
              onClick={onGoToLogin}
              className="font-bold text-coy-pink hover:underline"
            >
              Sign In with OTP
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
