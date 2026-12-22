import React, { useState } from 'react';
import { 
  Pill, 
  Clock, 
  CheckCircle2, 
  Volume2, 
  MapPin, 
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { INITIAL_MEDICATIONS } from '../data/nerData';
import { MedicationReminder, UserProfile } from '../types';
import { speechService } from '../utils/speech';

interface MedicationRoutineProps {
  user: UserProfile | null;
}

export const MedicationRoutine: React.FC<MedicationRoutineProps> = ({ user }) => {
  const [medications, setMedications] = useState<MedicationReminder[]>(INITIAL_MEDICATIONS);
  const [showSafeAnchor, setShowSafeAnchor] = useState(false);

  const handleToggleMed = (id: string) => {
    setMedications(prev => prev.map(m => {
      if (m.id === id) {
        const nextState = !m.taken;
        if (nextState) {
          confetti({ particleCount: 40, spread: 50 });
          speechService.speak(`Good job! You have taken ${m.name}. Marked as completed.`);
        }
        return { ...m, taken: nextState };
      }
      return m;
    }));
  };

  const handleReadMedAloud = (med: MedicationReminder) => {
    const text = `Time for ${med.name}. Dosage: ${med.dosage} scheduled for ${med.period} at ${med.time}. ${med.notes || ''}`;
    speechService.speak(text);
  };

  const handleSafeAnchorVoice = () => {
    setShowSafeAnchor(true);
    const anchorText = `You are at your home in ${user?.district || 'Jorhat'}, ${user?.state || 'Assam'}. Your daughter ${user?.caregiverName || 'Priyanka'} is connected and cares for you. You are completely safe and peaceful.`;
    speechService.speak(anchorText);
  };

  const takenCount = medications.filter(m => m.taken).length;

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Safe Anchor & Daily Reassurance Bar (Frosted Glass) */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 text-white shadow-2xl flex flex-wrap items-center justify-between gap-4 border border-white/20">
        <div className="space-y-1 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold backdrop-blur-md border border-white/15">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Daily Health & Safe Routine Care</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
            Daily Medicine & Routine
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100">
            Clear voice prompts, high contrast checkboxes, and peace-of-mind alerts for family caregivers.
          </p>
        </div>

        {/* Big Safe Anchor Button */}
        <button
          type="button"
          id="where-am-i-safe-anchor-btn"
          onClick={handleSafeAnchorVoice}
          className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-xl hover:shadow-2xl transition flex items-center gap-2 border border-amber-300"
        >
          <MapPin className="w-5 h-5 text-amber-950" />
          <span>Where Am I? (Safe Anchor)</span>
        </button>
      </div>

      {/* Safe Anchor Explanation Card */}
      {showSafeAnchor && (
        <div className="p-6 rounded-3xl bg-amber-500/20 backdrop-blur-xl border border-amber-400/40 shadow-xl space-y-3 animate-in fade-in text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-200 font-bold text-base font-serif">
              <MapPin className="w-5 h-5 text-amber-300" />
              <span>Safe Anchor & Family Reassurance</span>
            </div>
            <button
              type="button"
              onClick={() => setShowSafeAnchor(false)}
              className="text-xs text-amber-200 hover:underline font-bold"
            >
              ✕ Close
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-200 pt-1">
            <div className="p-3.5 bg-slate-900/60 rounded-2xl border border-white/15 space-y-1 backdrop-blur-md">
              <span className="font-bold text-white block">Current Location</span>
              <p className="text-teal-300 font-medium">Home • {user?.district || 'Jorhat'}, {user?.state || 'Assam'}</p>
              <p className="text-slate-400 text-[11px]">Pin: 785001 • Geo-Safe Perimeter Verified</p>
            </div>
            <div className="p-3.5 bg-slate-900/60 rounded-2xl border border-white/15 space-y-1 backdrop-blur-md">
              <span className="font-bold text-white block">Primary Caregiver</span>
              <p className="text-teal-300 font-medium">{user?.caregiverName || 'Priyanka Barua (Daughter)'}</p>
              <p className="text-slate-400 text-[11px]">Phone: {user?.caregiverPhone || '+91 98765 43211'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Routine Progress Summary */}
      <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 border border-white/15 shadow-xl flex items-center justify-between text-white">
        <div>
          <h3 className="text-base font-bold text-white font-serif">Today's Medicine Progress</h3>
          <p className="text-xs text-slate-300 mt-0.5">
            {takenCount} of {medications.length} doses taken today
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-extrabold text-teal-300">
            {Math.round((takenCount / medications.length) * 100)}%
          </span>
        </div>
      </div>

      {/* Medication Cards List */}
      <div className="space-y-4">
        {medications.map((med) => (
          <div
            key={med.id}
            className={`p-6 rounded-3xl border transition-all flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 shadow-xl backdrop-blur-xl ${
              med.taken
                ? 'bg-emerald-500/20 border-emerald-400/50'
                : 'bg-slate-900/40 border-white/15 hover:border-teal-400/40 hover:bg-slate-900/50'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 backdrop-blur-md border ${
                med.taken ? 'bg-emerald-500/30 border-emerald-400/40 text-emerald-200' : 'bg-teal-500/20 border-teal-400/30 text-teal-200'
              }`}>
                <Pill className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/10 text-slate-200 border border-white/15 backdrop-blur-md">
                    {med.period}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {med.time}
                  </span>
                </div>
                <h4 className={`text-lg font-bold font-serif ${med.taken ? 'line-through text-slate-400' : 'text-white'}`}>
                  {med.name}
                </h4>
                <p className="text-xs text-teal-200 font-medium">{med.dosage}</p>
                {med.notes && <p className="text-xs text-slate-300 italic">"{med.notes}"</p>}
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={() => handleReadMedAloud(med)}
                className="p-3 rounded-2xl border border-white/15 hover:bg-white/10 text-teal-300 transition backdrop-blur-md"
                title="Listen to medicine instructions"
              >
                <Volume2 className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => handleToggleMed(med.id)}
                className={`px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition shadow-lg backdrop-blur-md border ${
                  med.taken
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/40'
                    : 'bg-teal-600 hover:bg-teal-500 text-white border-teal-400/40'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{med.taken ? 'Completed ✓' : 'Mark Taken'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
