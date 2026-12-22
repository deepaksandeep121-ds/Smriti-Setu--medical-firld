import React, { useEffect } from 'react';
import { Bell, Check, Clock, Volume2 } from 'lucide-react';
import { UserAlarm } from '../types';
import { chimeSynth } from '../utils/audioSynth';
import { speechService } from '../utils/speech';

interface ActiveAlarmAlertModalProps {
  alarm: UserAlarm;
  onDismiss: () => void;
  onSnooze: () => void;
}

export const ActiveAlarmAlertModal: React.FC<ActiveAlarmAlertModalProps> = ({
  alarm,
  onDismiss,
  onSnooze,
}) => {
  useEffect(() => {
    // Start gentle looping alarm audio
    chimeSynth.startRingingAlarm(alarm.soundType);

    // Speak aloud with voice guidance
    if (alarm.voiceAnnouncement) {
      const msg = alarm.voiceMessage || `Attention: It is time for ${alarm.title}`;
      speechService.speak(msg);
    }

    return () => {
      chimeSynth.stopRingingAlarm();
      speechService.stop();
    };
  }, [alarm]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/80 rounded-3xl p-8 max-w-lg w-full shadow-2xl shadow-amber-500/20 text-center space-y-6 text-white relative overflow-hidden">
        {/* Glowing Background Pulse */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-orange-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

        {/* Animated Alarm Icon */}
        <div className="relative inline-flex items-center justify-center">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center shadow-xl shadow-amber-500/30 text-white animate-bounce duration-1000">
            <span className="text-4xl">{alarm.icon || '⏰'}</span>
          </div>
          <span className="absolute -top-1 -right-1 flex h-6 w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-6 w-6 bg-amber-500 items-center justify-center text-xs font-bold">!</span>
          </span>
        </div>

        {/* Alarm Time & Details */}
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/40">
            <Bell className="w-3.5 h-3.5 animate-spin" /> Daily Scheduled Reminder
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight pt-1">{alarm.title}</h2>
          {alarm.voiceMessage && (
            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-xs text-amber-200 flex items-center justify-center gap-2">
              <Volume2 className="w-4 h-4 shrink-0 text-amber-400" />
              <span>"{alarm.voiceMessage}"</span>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          <button
            id="btn-alarm-snooze"
            onClick={() => {
              chimeSynth.stopRingingAlarm();
              onSnooze();
            }}
            className="w-full py-4 px-5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition-colors flex items-center justify-center gap-2 shadow-md"
          >
            <Clock className="w-4 h-4 text-slate-400" />
            <span>Snooze (+5 Mins)</span>
          </button>

          <button
            id="btn-alarm-dismiss"
            onClick={() => {
              chimeSynth.stopRingingAlarm();
              onDismiss();
            }}
            className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25"
          >
            <Check className="w-5 h-5 stroke-[3]" />
            <span>Done / Turn Off</span>
          </button>
        </div>
      </div>
    </div>
  );
};
