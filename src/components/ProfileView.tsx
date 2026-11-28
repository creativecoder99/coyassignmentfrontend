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
  Edit3,
  Camera,
  Plus,
  Trash2,
  Check
} from 'lucide-react';

export interface UserAccountData {
  name: string;
  age: number;
  phone: string;
  email: string;
  collegeOrCity: string;
  bio: string;
  photos: string[];
  interests: string[];
}

interface ProfileViewProps {
  user: UserAccountData;
  onUpdateUser: (updated: UserAccountData) => void;
  matchCount: number;
  crushCount: number;
  onOpenExtraSlots: () => void;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  onUpdateUser,
  matchCount,
  crushCount,
  onOpenExtraSlots,
  onLogout,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserAccountData>({ ...user });
  const [newInterest, setNewInterest] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(formData);
    setIsEditing(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleAddInterest = () => {
    if (!newInterest.trim()) return;
    if (!formData.interests.includes(newInterest.trim())) {
      setFormData((prev) => ({
        ...prev,
        interests: [...prev.interests, newInterest.trim()],
      }));
    }
    setNewInterest('');
  };

  const handleRemoveInterest = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.filter((i) => i !== tag),
    }));
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F4FA] overflow-y-auto select-none p-5 space-y-4">
      {/* Save Toast Notification */}
      {savedToast && (
        <div className="p-3 bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-coy flex items-center justify-center gap-2 border-2 border-coy-ink animate-bounce">
          <Check className="w-4 h-4 stroke-[3]" />
          <span>Profile & Discovery Card Updated!</span>
        </div>
      )}

      {/* Main Profile Card Header */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-6 shadow-coy text-center relative overflow-hidden">
        {/* Edit Button */}
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-3 py-1.5 rounded-full border-2 border-coy-ink flex items-center gap-1.5 text-xs font-black shadow-coy-sm btn-coy ${
              isEditing ? 'bg-coy-mint text-coy-ink' : 'bg-[#F6F4FA] text-coy-ink hover:bg-white'
            }`}
            title="Edit Profile Card Fields"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel' : 'Edit Card'}</span>
          </button>
        </div>

        {/* Profile Avatar / Photo */}
        <div className="relative w-24 h-24 mx-auto mb-3">
          <div className="w-24 h-24 rounded-full border-[3px] border-coy-ink shadow-coy overflow-hidden bg-coy-lavender flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={formData.photos[0] || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80'}
              alt={formData.name}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute bottom-0 right-1 w-6 h-6 rounded-full bg-coy-pink border-2 border-coy-ink flex items-center justify-center text-white text-[10px] font-bold">
            ✓
          </span>
        </div>

        <h2 className="text-xl font-black text-coy-ink tracking-tight mb-0.5">
          {formData.name}, {formData.age}
        </h2>
        <div className="flex items-center justify-center gap-1 text-xs font-semibold text-coy-muted mb-3">
          <MapPin className="w-3.5 h-3.5 text-coy-pink" />
          <span>{formData.collegeOrCity}</span>
        </div>

        <p className="text-xs text-coy-ink font-medium leading-relaxed bg-[#F6F4FA] p-3 rounded-2xl border border-coy-ink/20 italic">
          &ldquo;{formData.bio}&rdquo;
        </p>

        {/* Interests Pills */}
        <div className="flex flex-wrap justify-center gap-1.5 mt-3">
          {formData.interests.map((interest, idx) => (
            <span
              key={idx}
              className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-coy-ink border border-coy-ink/30 shadow-coy-sm"
            >
              #{interest}
            </span>
          ))}
        </div>
      </div>

      {/* EDITABLE FORM CONTAINER */}
      {isEditing && (
        <form onSubmit={handleSave} className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-coy-ink/10">
            <h3 className="font-black text-xs text-coy-ink uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-coy-pink" />
              Edit Details Shown on Your Card
            </h3>
            <span className="text-[10px] font-bold text-coy-muted">Live sync</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-black text-coy-ink uppercase mb-1">
                Display Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink focus:outline-none focus:ring-2 focus:ring-coy-pink"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-coy-ink uppercase mb-1">
                Age
              </label>
              <input
                type="number"
                required
                min={18}
                max={99}
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 18 })}
                className="w-full px-3 py-2 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink focus:outline-none focus:ring-2 focus:ring-coy-pink"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-black text-coy-ink uppercase mb-1">
              Campus / City
            </label>
            <input
              type="text"
              required
              value={formData.collegeOrCity}
              onChange={(e) => setFormData({ ...formData, collegeOrCity: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink focus:outline-none focus:ring-2 focus:ring-coy-pink"
            />
          </div>

          <div>
            <label className="block text-[11px] font-black text-coy-ink uppercase mb-1">
              Card Bio
            </label>
            <textarea
              required
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-medium text-coy-ink focus:outline-none focus:ring-2 focus:ring-coy-pink"
            />
          </div>

          <div>
            <label className="block text-[11px] font-black text-coy-ink uppercase mb-1">
              Photo URL (Image shown on Discovery cards)
            </label>
            <input
              type="url"
              required
              value={formData.photos[0]}
              onChange={(e) => setFormData({ ...formData, photos: [e.target.value] })}
              className="w-full px-3 py-2 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink focus:outline-none focus:ring-2 focus:ring-coy-pink"
            />
          </div>

          {/* Interests Editor */}
          <div>
            <label className="block text-[11px] font-black text-coy-ink uppercase mb-1">
              Your Interests & Tags
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Add an interest (e.g. Film, Rock Climbing)"
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddInterest();
                  }
                }}
                className="flex-1 px-3 py-2 rounded-xl border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink focus:outline-none focus:ring-2 focus:ring-coy-pink"
              />
              <button
                type="button"
                onClick={handleAddInterest}
                className="px-3.5 py-2 rounded-xl bg-coy-lavender border-2 border-coy-ink text-coy-ink font-black text-xs btn-coy"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {formData.interests.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F6F4FA] border border-coy-ink flex items-center gap-1.5"
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveInterest(tag)}
                    className="text-coy-muted hover:text-red-500"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="flex-1 py-2.5 rounded-full border-2 border-coy-ink bg-white text-coy-ink font-bold text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-full border-2 border-coy-ink bg-coy-pink text-white font-black text-xs shadow-coy btn-coy"
            >
              Save Card Profile
            </button>
          </div>
        </form>
      )}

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

      {/* Account & Verification Credentials */}
      <div className="bg-white rounded-coy-card border-2 border-coy-ink p-5 shadow-coy space-y-3">
        <h3 className="font-black text-sm text-coy-ink uppercase tracking-wider flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-coy-pink" />
          Verified Identity Credentials
        </h3>

        <div className="space-y-2 text-xs font-bold text-coy-ink">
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

      {/* Extra Slots CTA */}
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

      {/* Logout Button */}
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
