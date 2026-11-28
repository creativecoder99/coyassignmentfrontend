'use client';

import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  ShieldCheck, 
  Lock, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles, 
  Zap, 
  CheckCircle2, 
  Heart, 
  Bell, 
  LogOut,
  Edit3
} from 'lucide-react';

interface ProfileViewProps {
  user: {
    name: string;
    phone: string;
    email: string;
  };
  matchCount: number;
  crushCount: number;
  onOpenExtraSlots: () => void;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  matchCount,
  crushCount,
  onOpenExtraSlots,
  onLogout,
}) => {
  const [college, setCollege] = useState('Stanford University');
  const [bio, setBio] = useState('CS student exploring zero-knowledge cryptography and high-contrast neo-brutalist designs.');
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex-1 flex flex-col bg-[#F6F4FA] overflow-y-auto select-none p-5 space-y-4">
      {/* Profile Card Header */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-6 shadow-coy text-center relative overflow-hidden">
        {/* Decorative badge */}
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="w-8 h-8 rounded-full border border-coy-ink/30 bg-[#F6F4FA] flex items-center justify-center text-coy-ink shadow-coy-sm btn-coy"
            title="Edit Profile"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Avatar */}
        <div className="relative w-24 h-24 mx-auto mb-3">
          <div className="w-24 h-24 rounded-full border-[3px] border-coy-ink shadow-coy overflow-hidden bg-coy-lavender flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80"
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute bottom-0 right-1 w-6 h-6 rounded-full bg-coy-pink border-2 border-coy-ink flex items-center justify-center text-white text-[10px] font-bold">
            ✓
          </span>
        </div>

        <h2 className="text-xl font-black text-coy-ink tracking-tight mb-0.5">
          {user.name}, 22
        </h2>
        <div className="flex items-center justify-center gap-1 text-xs font-semibold text-coy-muted mb-3">
          <MapPin className="w-3.5 h-3.5 text-coy-pink" />
          <span>{college}</span>
        </div>

        {isEditing ? (
          <div className="space-y-2 mt-3 text-left">
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-coy-ink bg-[#F6F4FA] text-xs font-medium"
              rows={3}
            />
            <button
              onClick={() => setIsEditing(false)}
              className="w-full py-2 rounded-full bg-coy-pink text-white font-black text-xs border border-coy-ink shadow-coy-sm btn-coy"
            >
              Save Changes
            </button>
          </div>
        ) : (
          <p className="text-xs text-coy-ink font-medium leading-relaxed bg-[#F6F4FA] p-3 rounded-2xl border border-coy-ink/20 italic">
            &ldquo;{bio}&rdquo;
          </p>
        )}
      </div>

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl border-2 border-coy-ink shadow-coy-sm text-center">
          <p className="text-2xl font-black text-coy-pink">{matchCount}</p>
          <p className="text-[11px] font-extrabold text-coy-ink uppercase tracking-wider">Mutual Matches</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border-2 border-coy-ink shadow-coy-sm text-center">
          <p className="text-2xl font-black text-coy-ink">{crushCount} / 5</p>
          <p className="text-[11px] font-extrabold text-coy-ink uppercase tracking-wider">Secret Slots</p>
        </div>
      </div>

      {/* Account & Verification Details */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy space-y-3.5">
        <h3 className="font-black text-sm text-coy-ink uppercase tracking-wider flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-coy-pink" />
          Verified Identity Credentials
        </h3>

        <div className="space-y-2.5 text-xs font-bold text-coy-ink">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F6F4FA] border border-coy-ink/20">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-coy-pink" />
              <span>{user.phone}</span>
            </div>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-300 font-extrabold">
              OTP Verified
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F6F4FA] border border-coy-ink/20">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-coy-pink" />
              <span>{user.email}</span>
            </div>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-300 font-extrabold">
              Active Circle
            </span>
          </div>
        </div>
      </div>

      {/* Extra Slots Monetization CTA Card */}
      <div className="p-4 rounded-2xl border-2 border-coy-ink bg-coy-mint shadow-coy-sm flex items-center justify-between">
        <div>
          <h4 className="text-xs font-black text-coy-ink flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-coy-pink fill-current" /> Need More Secret Slots?
          </h4>
          <p className="text-[10px] text-coy-ink/80 font-medium">Add more crushes without limits</p>
        </div>
        <button
          onClick={onOpenExtraSlots}
          className="px-3.5 py-1.5 rounded-full bg-white border-2 border-coy-ink text-[11px] font-black text-coy-ink shadow-coy-sm btn-coy shrink-0"
        >
          View Slots
        </button>
      </div>

      {/* Logout Action Button */}
      <button
        onClick={onLogout}
        className="w-full py-3 px-4 rounded-full bg-white text-red-600 font-extrabold text-xs border-2 border-coy-ink shadow-coy-sm flex items-center justify-center gap-2 btn-coy hover:bg-red-50"
      >
        <LogOut className="w-4 h-4" />
        <span>Log Out of Account</span>
      </button>
    </div>
  );
};
