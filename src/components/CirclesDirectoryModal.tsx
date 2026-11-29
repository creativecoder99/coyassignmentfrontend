'use client';

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Search, 
  Lock, 
  Sparkles, 
  Heart, 
  GraduationCap, 
  UserPlus, 
  Check, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Circle, CircleMember } from '../types';
import { fetchCircles, fetchCircleMembers, createNomination } from '../services/api';

interface CirclesDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNominated: () => void;
  availableSlots: number;
}

export const CirclesDirectoryModal: React.FC<CirclesDirectoryModalProps> = ({
  isOpen,
  onClose,
  onNominated,
  availableSlots,
}) => {
  const [circles, setCircles] = useState<Circle[]>([]);
  const [selectedCircle, setSelectedCircle] = useState<Circle | null>(null);
  const [members, setMembers] = useState<CircleMember[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [nominatingId, setNominatingId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadCircles();
    }
  }, [isOpen]);

  const loadCircles = async () => {
    try {
      setLoading(true);
      const data = await fetchCircles();
      setCircles(data);
      if (data.length > 0) {
        setSelectedCircle(data[0]);
        loadMembers(data[0].id, '');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const loadMembers = async (circleId: string, q: string) => {
    try {
      setLoading(true);
      const data = await fetchCircleMembers(circleId, q);
      setMembers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (selectedCircle) {
      loadMembers(selectedCircle.id, val);
    }
  };

  const handleNominateMember = async (member: CircleMember) => {
    if (availableSlots <= 0) {
      setErrorMsg('All 5 slots occupied! Free up an expiring slot to nominate.');
      setTimeout(() => setErrorMsg(null), 3000);
      return;
    }

    try {
      setNominatingId(member.id);
      await createNomination({
        name: member.name,
        contact: `${member.name.toLowerCase().replace(/\s+/g, '')}@${selectedCircle?.domain}`,
        note: `Verified ${member.department} (${member.batch})`,
        circleId: member.circleId,
      });

      setSuccessToast(`Secretly nominated ${member.name}! Locked in for 90 days.`);
      setTimeout(() => setSuccessToast(null), 2500);
      onNominated();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to nominate');
      setTimeout(() => setErrorMsg(null), 3000);
    } finally {
      setNominatingId(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm select-none">
      <div className="relative w-full max-w-[430px] h-[85vh] bg-white rounded-coy-lg border-[3px] border-coy-ink shadow-[8px_8px_0px_0px_#15121D] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b-2 border-coy-ink bg-[#F6F4FA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-coy-lavender border-2 border-coy-ink shadow-coy-sm flex items-center justify-center text-coy-ink">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-black text-sm text-coy-ink flex items-center gap-1.5">
                Verified Campus Circles
                <span className="text-[9px] bg-coy-mint px-2 py-0.5 rounded-full border border-coy-ink/30 font-bold uppercase">
                  Zero-Leak
                </span>
              </h3>
              <p className="text-[10px] text-coy-muted font-medium">
                Nominate peers without needing their private phone numbers
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full border border-coy-ink bg-white flex items-center justify-center text-xs font-black"
          >
            &times;
          </button>
        </div>

        {/* Toasts */}
        {successToast && (
          <div className="p-2.5 bg-emerald-500 text-white font-extrabold text-xs text-center border-b border-coy-ink flex items-center justify-center gap-1.5">
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{successToast}</span>
          </div>
        )}
        {errorMsg && (
          <div className="p-2.5 bg-red-500 text-white font-extrabold text-xs text-center border-b border-coy-ink flex items-center justify-center gap-1.5">
            <AlertCircle className="w-4 h-4 stroke-[3]" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Circle Selector Tabs */}
        <div className="px-4 py-2.5 border-b border-coy-ink/10 flex gap-2 overflow-x-auto bg-white">
          {circles.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCircle(c);
                loadMembers(c.id, searchQuery);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-black shrink-0 border border-coy-ink transition-all ${
                selectedCircle?.id === c.id
                  ? 'bg-coy-pink text-white shadow-coy-sm'
                  : 'bg-[#F6F4FA] text-coy-ink hover:bg-zinc-100'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="p-3 border-b border-coy-ink/10 bg-[#F6F4FA]">
          <div className="relative">
            <Search className="w-4 h-4 text-coy-muted absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by name, department, or batch..."
              value={searchQuery}
              onChange={handleSearch}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-coy-ink/30 bg-white text-xs font-bold text-coy-ink focus:outline-none focus:ring-2 focus:ring-coy-pink"
            />
          </div>
        </div>

        {/* Member Directory List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-white">
          {members.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-coy-muted">
              <GraduationCap className="w-10 h-10 mb-2 opacity-40" />
              <p className="text-xs font-bold text-coy-ink">No members found</p>
              <p className="text-[11px] text-coy-muted mt-0.5">Try searching for a name or major</p>
            </div>
          ) : (
            members.map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] shadow-coy-sm hover:shadow-coy transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full border-2 border-coy-ink overflow-hidden bg-white shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-black text-xs text-coy-ink truncate">{m.name}</h4>
                    <p className="text-[10px] text-coy-pink font-bold truncate">{m.department}</p>
                    <p className="text-[9px] text-coy-muted font-medium truncate">{m.batch}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleNominateMember(m)}
                  disabled={nominatingId === m.id}
                  className="px-3 py-1.5 rounded-full bg-coy-pink text-white font-extrabold text-[11px] border border-coy-ink shadow-coy-sm btn-coy flex items-center gap-1 shrink-0 disabled:opacity-40"
                >
                  <Heart className="w-3 h-3 fill-current" />
                  <span>{nominatingId === m.id ? 'Locking...' : 'Secret Add'}</span>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Privacy Shield Footer */}
        <div className="p-3 border-t-2 border-coy-ink bg-[#F6F4FA] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-coy-pink shrink-0" />
          <p className="text-[10px] text-coy-muted font-medium leading-tight">
            Contacts are never exposed. They will only be alerted if they independently add you back.
          </p>
        </div>
      </div>
    </div>
  );
};
