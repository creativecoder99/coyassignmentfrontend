'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Phone, CheckCircle2 } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (phoneNumber: string) => void;
  onBackToLanding: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onBackToLanding }) => {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('+1 (555) 382-9014');
  const [otp, setOtp] = useState(['4', '8', '2', '9']);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 600);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess(phone);
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white select-none">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={step === 'otp' ? () => setStep('phone') : onBackToLanding}
            className="w-9 h-9 rounded-full border-2 border-coy-ink bg-white shadow-coy-sm flex items-center justify-center text-coy-ink btn-coy"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="font-extrabold text-xs text-coy-muted uppercase tracking-wider">
            {step === 'phone' ? 'Step 1 of 2' : 'Step 2 of 2'}
          </span>
        </div>

        {step === 'phone' ? (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-coy-lavender border-2 border-coy-ink shadow-coy flex items-center justify-center text-coy-ink mb-5">
              <Phone className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-black text-coy-ink tracking-tight mb-2">
              What&rsquo;s your phone number?
            </h2>
            <p className="text-xs text-coy-muted font-medium leading-relaxed mb-6">
              We use your number solely for authentication and secure zero-knowledge matching. We will never spam or sell your details.
            </p>

            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-coy-ink uppercase tracking-wider mb-1.5">
                  Mobile Number
                </label>
                <div className="flex items-center gap-2">
                  <div className="px-3.5 py-3 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] font-bold text-sm text-coy-ink shadow-coy-sm">
                    🇺🇸 +1
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="(555) 000-0000"
                    className="flex-1 px-4 py-3 rounded-2xl border-2 border-coy-ink bg-white font-bold text-sm text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-full bg-coy-pink text-white font-black text-sm border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy disabled:opacity-50 mt-4"
              >
                <span>{loading ? 'Sending code...' : 'Continue with OTP'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-coy-mint border-2 border-coy-ink shadow-coy flex items-center justify-center text-coy-ink mb-5">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-black text-coy-ink tracking-tight mb-2">
              Enter verification code
            </h2>
            <p className="text-xs text-coy-muted font-medium leading-relaxed mb-6">
              A 4-digit code was sent to <span className="font-bold text-coy-ink">{phone}</span>. (Demo code prefilled)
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
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-full bg-coy-pink text-white font-black text-sm border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy disabled:opacity-50"
              >
                <span>{loading ? 'Verifying...' : 'Verify & Enter Coy'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>

              <p className="text-center text-xs text-coy-muted font-medium">
                Didn&rsquo;t get code?{' '}
                <button
                  type="button"
                  onClick={() => alert('Demo OTP re-sent: 4829')}
                  className="font-bold text-coy-pink underline"
                >
                  Resend OTP
                </button>
              </p>
            </form>
          </div>
        )}
      </div>

      {/* Security Footer */}
      <div className="p-3.5 rounded-2xl bg-[#F6F4FA] border border-coy-ink/20 flex items-center gap-2.5 text-left">
        <ShieldCheck className="w-5 h-5 text-coy-pink shrink-0" />
        <p className="text-[11px] text-coy-muted font-medium leading-tight">
          Coy uses client-side salting & SHA-256 phone hashing. Your phone number is never exposed.
        </p>
      </div>
    </div>
  );
};
