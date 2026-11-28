'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Phone, CheckCircle2 } from 'lucide-react';

interface FullLoginPageProps {
  onLoginSuccess: (phone: string) => void;
  onGoToRegister: () => void;
  onBackToLanding: () => void;
}

export const FullLoginPage: React.FC<FullLoginPageProps> = ({
  onLoginSuccess,
  onGoToRegister,
  onBackToLanding,
}) => {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('+1 (555) 382-9014');
  const [otp, setOtp] = useState(['4', '8', '2', '9']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('otp');
    }, 400);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess(phone);
    }, 400);
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center p-6 bg-[#F6F4FA]">
      <div className="w-full max-w-md bg-white rounded-coy-lg border-[3px] border-coy-ink shadow-coy-lg p-8 select-none">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={step === 'otp' ? () => setStep('phone') : onBackToLanding}
            className="w-9 h-9 rounded-full border-2 border-coy-ink bg-[#F6F4FA] shadow-coy-sm flex items-center justify-center text-coy-ink btn-coy"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="font-extrabold text-xs text-coy-muted uppercase tracking-wider">
            {step === 'phone' ? 'Step 1 of 2' : 'Step 2 of 2'}
          </span>
        </div>

        {step === 'phone' ? (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-coy-lavender border-2 border-coy-ink shadow-coy flex items-center justify-center text-coy-ink mb-4">
              <Phone className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-black text-coy-ink tracking-tight mb-1">
              Sign In to Coy
            </h2>
            <p className="text-xs text-coy-muted font-medium mb-6">
              Enter your mobile phone number to log in via one-time SMS verification.
            </p>

            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-[11px] font-black text-coy-ink uppercase tracking-wider mb-1">
                  Mobile Number
                </label>
                <div className="flex items-center gap-2">
                  <div className="px-3.5 py-3 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] font-bold text-sm text-coy-ink shadow-coy-sm">
                    🇺🇸 +1
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 000-0000"
                    className="flex-1 px-4 py-3 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] font-bold text-sm text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-full bg-coy-pink text-white font-black text-sm border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy disabled:opacity-50 mt-4"
              >
                <span>{isSubmitting ? 'Sending SMS...' : 'Send Login OTP'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-coy-mint border-2 border-coy-ink shadow-coy flex items-center justify-center text-coy-ink mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-black text-coy-ink tracking-tight mb-1">
              Enter 4-Digit Code
            </h2>
            <p className="text-xs text-coy-muted font-medium mb-6">
              Code dispatched to <span className="font-bold text-coy-ink">{phone}</span>. (Demo code prefilled)
            </p>

            <form onSubmit={handleVerifyOtp} className="space-y-6">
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
                <span>{isSubmitting ? 'Verifying...' : 'Verify & Enter Account'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </form>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-coy-ink/10 text-center">
          <p className="text-xs text-coy-muted font-medium">
            Don&rsquo;t have an account yet?{' '}
            <button
              onClick={onGoToRegister}
              className="font-bold text-coy-pink hover:underline"
            >
              Sign up free
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
