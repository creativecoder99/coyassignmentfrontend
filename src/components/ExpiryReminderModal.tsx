'use client';

import React, { useState } from 'react';
import { 
  Clock, 
  RotateCw, 
  Archive, 
  ShieldAlert, 
  Sparkles, 
  Check, 
  AlertTriangle,
  Heart
} from 'lucide-react';
import { Nomination } from '../types';
import { renewNomination, archiveNomination } from '../services/api';

interface ExpiryReminderModalProps {
  nomination: Nomination | null;
  isOpen: boolean;
  onClose: () => void;
  onActionComplete: () => void;
}

export const ExpiryReminderModal: React.FC<ExpiryReminderModalProps> = ({
  nomination,
  isOpen,
  onClose,
  onActionComplete,
}) => {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  if (!isOpen || !nomination) return null;

  const handleRenew = async () => {
    try {
      setLoading(true);
      await renewNomination(nomination.id);
      setToast('Nomination renewed for another 90 days in complete secrecy!');
      setTimeout(() => {
        setToast(null);
        onActionComplete();
        onClose();
      }, 1500);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleArchive = async () => {
    try {
      setLoading(true);
      await archiveNomination(nomination.id);
      setToast('Nomination archived. Occupied slot successfully recycled and freed up!');
      setTimeout(() => {
        setToast(null);
        onActionComplete();
        onClose();
      }, 1500);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm select-none">
      <div className="relative w-full max-w-[360px] bg-white rounded-coy-lg border-[3px] border-coy-ink shadow-[8px_8px_0px_0px_#15121D] p-6 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 rounded-full border-2 border-coy-ink bg-[#F6F4FA] flex items-center justify-center text-xs font-black"
        >
          &times;
        </button>

        {/* Status Icon */}
        <div className="w-13 h-13 rounded-2xl bg-amber-100 border-2 border-coy-ink shadow-coy flex items-center justify-center text-amber-700 mx-auto mb-3">
          <Clock className="w-7 h-7" />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-[11px] font-black text-amber-800 uppercase tracking-wider mb-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
          Nomination Approaching Expiry
        </div>

        <h3 className="text-xl font-black text-coy-ink tracking-tight mb-1.5">
          Coy &ndash; Private Reminder
        </h3>
        <p className="text-xs text-coy-muted font-medium leading-relaxed mb-4">
          Your secret nomination for <span className="font-extrabold text-coy-ink">{nomination.nomineeName}</span> will expire in <span className="text-amber-600 font-black">{nomination.daysRemaining} days</span>.
        </p>

        {/* Notice of Secrecy */}
        <div className="p-3 rounded-2xl bg-[#F6F4FA] border border-coy-ink/20 text-left text-[11px] font-medium text-coy-muted mb-5 leading-snug">
          🔒 <strong className="text-coy-ink">Zero Notification Guarantee:</strong> {nomination.nomineeName} will <em>never</em> know if you renew or archive this slot.
        </div>

        {toast && (
          <div className="p-2.5 bg-emerald-500 text-white font-extrabold text-xs rounded-xl mb-4 border border-coy-ink flex items-center justify-center gap-1.5">
            <Check className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2.5">
          <button
            onClick={handleRenew}
            disabled={loading}
            className="w-full py-3 px-4 rounded-full bg-coy-pink text-white font-black text-xs border-2 border-coy-ink shadow-coy flex items-center justify-center gap-2 btn-coy disabled:opacity-50"
          >
            <RotateCw className="w-4 h-4" />
            <span>Renew for 90 Days</span>
          </button>

          <button
            onClick={handleArchive}
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-full bg-white text-coy-ink font-extrabold text-xs border-2 border-coy-ink shadow-coy-sm flex items-center justify-center gap-2 btn-coy hover:bg-zinc-50 disabled:opacity-50"
          >
            <Archive className="w-4 h-4 text-coy-muted" />
            <span>Archive & Free Up Slot</span>
          </button>
        </div>
      </div>
    </div>
  );
};
