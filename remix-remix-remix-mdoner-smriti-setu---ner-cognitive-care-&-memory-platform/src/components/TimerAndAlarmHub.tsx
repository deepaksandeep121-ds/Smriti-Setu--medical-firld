import React, { useState, useEffect, useRef } from 'react';
import { 
  Bell, 
  Clock, 
  Plus, 
  Play, 
  Pause, 
  RotateCcw, 
  Check, 
  Volume2, 
  Trash2, 
  Sparkles, 
  MapPin, 
  Globe, 
  ChevronRight,
  Search
} from 'lucide-react';
import { UserAlarm, TimerPreset, NERState, UserProfile } from '../types';
import { NER_STATES_INFO, DEFAULT_TIMER_PRESETS } from '../data/nerData';
import { chimeSynth } from '../utils/audioSynth';
import { speechService } from '../utils/speech';

interface TimerAndAlarmHubProps {
  user: UserProfile | null;
  alarms: UserAlarm[];
  setAlarms: React.Dispatch<React.SetStateAction<UserAlarm[]>>;
  onStateSelect?: (state: NERState) => void;
  onClose?: () => void;
  initialTab?: 'alarms' | 'timer' | 'states';
}

export const TimerAndAlarmHub: React.FC<TimerAndAlarmHubProps> = ({
  user,
  alarms,
  setAlarms,
  onStateSelect,
  initialTab = 'alarms'
}) => {
  const [activeTab, setActiveTab] = useState<'alarms' | 'timer' | 'states'>(initialTab);

  // Current live clock
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- ALARM STATES ---
  const [showAddAlarmModal, setShowAddAlarmModal] = useState(false);
  const [alarmHour, setAlarmHour] = useState('08');
  const [alarmMinute, setAlarmMinute] = useState('00');
  const [alarmAmPm, setAlarmAmPm] = useState<'AM' | 'PM'>('AM');
  const [alarmTitle, setAlarmTitle] = useState('Morning Chai & Medicine');
  const [alarmCategory, setAlarmCategory] = useState<UserAlarm['category']>('tea_prayer');
  const [alarmSound, setAlarmSound] = useState<UserAlarm['soundType']>('temple_bell');
  const [alarmVoice, setAlarmVoice] = useState(true);

  // --- TIMER STATES ---
  const [timerSeconds, setTimerSeconds] = useState<number>(300); // 5 mins default
  const [totalTimerSeconds, setTotalTimerSeconds] = useState<number>(300);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [timerLabel, setTimerLabel] = useState<string>('5 Mins: Calming Breathing & Rest');
  const [isTimerFinished, setIsTimerFinished] = useState<boolean>(false);
  const timerIntervalRef = useRef<any>(null);

  // --- STATES BROWSER STATES ---
  const [stateSearchQuery, setStateSearchQuery] = useState('');
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('All');
  const [selectedStateDetail, setSelectedStateDetail] = useState<NERState | null>(
    (user?.state as NERState) || 'Assam'
  );

  // Handle countdown timer
  useEffect(() => {
    if (isTimerRunning && timerSeconds > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            setIsTimerRunning(false);
            setIsTimerFinished(true);
            chimeSynth.playSuccessChord();
            speechService.speak(`Your timer for ${timerLabel} is complete! Wonderful!`);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isTimerRunning, timerSeconds, timerLabel]);

  // Start preset timer
  const handleSelectPreset = (preset: TimerPreset) => {
    setIsTimerRunning(false);
    setIsTimerFinished(false);
    setTimerSeconds(preset.seconds);
    setTotalTimerSeconds(preset.seconds);
    setTimerLabel(preset.label);
    speechService.speak(`Selected ${preset.label}`);
  };

  const handleStartTimer = () => {
    if (timerSeconds === 0) {
      setTimerSeconds(totalTimerSeconds);
    }
    setIsTimerFinished(false);
    setIsTimerRunning(true);
    chimeSynth.playChime(440, 0.4);
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(false);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setIsTimerFinished(false);
    setTimerSeconds(totalTimerSeconds);
  };

  const handleAddTimerMinutes = (mins: number) => {
    setTimerSeconds(prev => {
      const next = Math.max(60, prev + mins * 60);
      setTotalTimerSeconds(next);
      return next;
    });
  };

  // Add custom alarm
  const handleCreateAlarm = () => {
    let hourNum = parseInt(alarmHour, 10);
    if (alarmAmPm === 'PM' && hourNum < 12) hourNum += 12;
    if (alarmAmPm === 'AM' && hourNum === 12) hourNum = 0;
    const formattedHour = hourNum.toString().padStart(2, '0');
    const time24 = `${formattedHour}:${alarmMinute.padStart(2, '0')}`;

    const newAlarm: UserAlarm = {
      id: `alarm_${Date.now()}`,
      title: alarmTitle || 'Daily Reminder',
      time: time24,
      period: hourNum < 12 ? 'morning' : hourNum < 17 ? 'afternoon' : hourNum < 20 ? 'evening' : 'night',
      category: alarmCategory,
      isEnabled: true,
      repeatDays: ['Everyday'],
      soundType: alarmSound,
      voiceAnnouncement: alarmVoice,
      voiceMessage: `Time for your ${alarmTitle}. Stay calm and peaceful.`,
      icon: alarmCategory === 'tea_prayer' ? '🍵' : alarmCategory === 'medication' ? '💊' : alarmCategory === 'games' ? '🧠' : '⏰'
    };

    setAlarms(prev => [newAlarm, ...prev]);
    setShowAddAlarmModal(false);
    chimeSynth.playAlarmSound(alarmSound);
    speechService.speak(`Alarm set for ${alarmHour}:${alarmMinute} ${alarmAmPm}`);
  };

  // Toggle alarm
  const handleToggleAlarm = (id: string) => {
    setAlarms(prev => prev.map(a => {
      if (a.id === id) {
        const nextState = !a.isEnabled;
        if (nextState) {
          chimeSynth.playChime(523.25, 0.4);
        }
        return { ...a, isEnabled: nextState };
      }
      return a;
    }));
  };

  // Delete alarm
  const handleDeleteAlarm = (id: string) => {
    setAlarms(prev => prev.filter(a => a.id !== id));
  };

  // Quick 1-tap alarms
  const handleQuickAddAlarm = (time: string, title: string, category: UserAlarm['category'], sound: UserAlarm['soundType'], icon: string) => {
    const existing = alarms.find(a => a.time === time && a.title === title);
    if (existing) {
      handleToggleAlarm(existing.id);
      return;
    }
    const newAlarm: UserAlarm = {
      id: `alarm_quick_${Date.now()}`,
      title,
      time,
      period: parseInt(time.split(':')[0], 10) < 12 ? 'morning' : parseInt(time.split(':')[0], 10) < 17 ? 'afternoon' : 'evening',
      category,
      isEnabled: true,
      repeatDays: ['Everyday'],
      soundType: sound,
      voiceAnnouncement: true,
      voiceMessage: `It is time for ${title}.`,
      icon
    };
    setAlarms(prev => [newAlarm, ...prev]);
    chimeSynth.playAlarmSound(sound);
    speechService.speak(`Alarm activated for ${title}`);
  };

  // Format time helpers
  const formatTimerDigits = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const formatAlarmTime12Hr = (time24: string) => {
    const [hStr, mStr] = time24.split(':');
    const h = parseInt(hStr, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12.toString().padStart(2, '0')}:${mStr} ${ampm}`;
  };

  // Filter States
  const stateKeys = Object.keys(NER_STATES_INFO) as NERState[];
  const filteredStates = stateKeys.filter(st => {
    const info = NER_STATES_INFO[st];
    const matchQuery = st.toLowerCase().includes(stateSearchQuery.toLowerCase()) ||
      info.capital.toLowerCase().includes(stateSearchQuery.toLowerCase()) ||
      info.majorCities.some(c => c.toLowerCase().includes(stateSearchQuery.toLowerCase()));
    
    if (selectedRegionFilter === 'All') return matchQuery;
    if (selectedRegionFilter === 'North East') {
      return matchQuery && ['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'].includes(st);
    }
    if (selectedRegionFilter === 'South') {
      return matchQuery && ['Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Karnataka', 'Kerala', 'Puducherry', 'Lakshadweep'].includes(st);
    }
    if (selectedRegionFilter === 'North & Central') {
      return matchQuery && ['Uttar Pradesh', 'Madhya Pradesh', 'Bihar', 'Rajasthan', 'Punjab', 'Haryana', 'Himachal Pradesh', 'Uttarakhand', 'Delhi (NCT)', 'Jammu and Kashmir', 'Ladakh', 'Chandigarh'].includes(st);
    }
    if (selectedRegionFilter === 'West & East') {
      return matchQuery && ['Maharashtra', 'Gujarat', 'Goa', 'West Bengal', 'Odisha', 'Jharkhand', 'Chhattisgarh', 'Andaman and Nicobar Islands', 'Dadra and Nagar Haveli and Daman and Diu'].includes(st);
    }
    return matchQuery;
  });

  const timerProgress = totalTimerSeconds > 0 ? (timerSeconds / totalTimerSeconds) * 100 : 0;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Top Banner with Live Clock & Tab Switcher */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center shadow-lg shadow-amber-500/20 text-white font-bold">
              <Clock className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold tracking-tight">
                  {activeTab === 'alarms' ? 'Daily Alarms & Reminders' : activeTab === 'timer' ? 'Gentle Activity Timer' : 'All States of India & Heritage'}
                </h2>
              </div>
              <p className="text-sm text-slate-400">
                {activeTab === 'alarms' 
                  ? 'Personal daily schedule, tea alarms, prayer bells, and medicine alerts for seniors' 
                  : activeTab === 'timer' 
                  ? 'Gentle countdown timer with soothing chime sounds for tea, nap, and rest'
                  : 'Explore all 28 States & 8 UTs with cultural memories and landmarks'}
              </p>
            </div>
          </div>

          {/* Current Live Digital Time */}
          <div className="bg-slate-800/80 border border-slate-700 px-5 py-2.5 rounded-2xl flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
            <div className="text-right">
              <div className="text-xl font-bold font-mono text-emerald-300">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
              </div>
              <div className="text-xs text-slate-400">
                {currentTime.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
          </div>
        </div>

        {/* Primary Tabs Navigation */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-daily-alarms"
            onClick={() => {
              setActiveTab('alarms');
              speechService.speak('Daily Alarms and Reminders');
            }}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl font-semibold text-sm transition-all shadow-sm ${
              activeTab === 'alarms'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-amber-500/25 scale-[1.02]'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Daily Alarms ({alarms.filter(a => a.isEnabled).length} Active)</span>
          </button>

          <button
            id="tab-activity-timer"
            onClick={() => {
              setActiveTab('timer');
              speechService.speak('Activity Timer');
            }}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl font-semibold text-sm transition-all shadow-sm ${
              activeTab === 'timer'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-emerald-500/25 scale-[1.02]'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Gentle Timer</span>
          </button>

          <button
            id="tab-all-states"
            onClick={() => {
              setActiveTab('states');
              speechService.speak('All States of India Explorer');
            }}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl font-semibold text-sm transition-all shadow-sm ${
              activeTab === 'states'
                ? 'bg-blue-500 text-slate-950 font-bold shadow-blue-500/25 scale-[1.02]'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>All States of India (36 States & UTs)</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: DAILY ALARMS & REMINDERS */}
      {/* ========================================================================= */}
      {activeTab === 'alarms' && (
        <div className="space-y-6">
          {/* Quick 1-Tap Alarm Setters */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Quick 1-Tap Daily Routine Alarms
                </h3>
                <p className="text-xs text-slate-400">Tap any routine to immediately set or toggle an alarm for that time</p>
              </div>

              <button
                id="btn-add-custom-alarm"
                onClick={() => setShowAddAlarmModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow-md shadow-amber-500/20 transition-transform active:scale-95"
              >
                <Plus className="w-4 h-4" />
                Set Custom Alarm
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { time: '07:00', title: 'Morning Tea & Prayers', category: 'tea_prayer' as const, sound: 'temple_bell' as const, icon: '🍵', timeLabel: '7:00 AM' },
                { time: '09:00', title: 'Morning Medicine & BP', category: 'medication' as const, sound: 'gentle_chime' as const, icon: '💊', timeLabel: '9:00 AM' },
                { time: '11:30', title: 'Memory Game Session', category: 'games' as const, sound: 'soothing_chord' as const, icon: '🧠', timeLabel: '11:30 AM' },
                { time: '14:00', title: 'Afternoon Rest & Nap', category: 'walk_rest' as const, sound: 'flute' as const, icon: '😴', timeLabel: '2:00 PM' },
                { time: '18:30', title: 'Evening Diya & Chai', category: 'tea_prayer' as const, sound: 'temple_bell' as const, icon: '🪔', timeLabel: '6:30 PM' },
              ].map(preset => {
                const isActive = alarms.some(a => a.time === preset.time && a.isEnabled);
                return (
                  <button
                    key={preset.time}
                    id={`quick-alarm-${preset.time.replace(':', '-')}`}
                    onClick={() => handleQuickAddAlarm(preset.time, preset.title, preset.category, preset.sound, preset.icon)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      isActive 
                        ? 'bg-amber-500/20 border-amber-500/50 shadow-md shadow-amber-500/10' 
                        : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-2xl">{preset.icon}</span>
                      <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-slate-300'
                      }`}>
                        {preset.timeLabel}
                      </span>
                    </div>
                    <div className="font-semibold text-white text-xs line-clamp-1">{preset.title}</div>
                    <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                      {isActive ? <Check className="w-3 h-3 text-amber-400" /> : <Plus className="w-3 h-3" />}
                      {isActive ? 'Alarm Active' : 'Tap to Activate'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Alarms List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-400" />
                Scheduled Daily Alarms ({alarms.length})
              </h3>
              <span className="text-xs text-slate-400">
                Alarms ring automatically with gentle chimes and voice guidance
              </span>
            </div>

            {alarms.length === 0 ? (
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-10 text-center text-slate-400">
                <Bell className="w-12 h-12 mx-auto text-slate-600 mb-3" />
                <h4 className="text-base font-semibold text-slate-300">No Alarms Configured Yet</h4>
                <p className="text-xs mt-1 max-w-sm mx-auto">Tap the "Set Custom Alarm" button or choose any 1-tap routine above to set gentle reminders.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {alarms.map(alarm => (
                  <div
                    key={alarm.id}
                    id={`alarm-card-${alarm.id}`}
                    className={`p-5 rounded-3xl border transition-all flex items-start justify-between gap-4 ${
                      alarm.isEnabled 
                        ? 'bg-slate-800/90 border-slate-700/80 shadow-lg' 
                        : 'bg-slate-900/40 border-slate-800/50 opacity-60'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md ${
                        alarm.isEnabled ? 'bg-amber-500/20 border border-amber-400/30' : 'bg-slate-800 border border-slate-700'
                      }`}>
                        {alarm.icon || '⏰'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold font-mono text-white tracking-tight">
                            {formatAlarmTime12Hr(alarm.time)}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 capitalize">
                            {alarm.period || 'Routine'}
                          </span>
                        </div>
                        <h4 className="font-semibold text-slate-200 text-sm mt-0.5">{alarm.title}</h4>
                        
                        <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                          <button
                            id={`test-sound-${alarm.id}`}
                            onClick={() => {
                              chimeSynth.playAlarmSound(alarm.soundType);
                              if (alarm.voiceAnnouncement) {
                                speechService.speak(alarm.voiceMessage || alarm.title);
                              }
                            }}
                            className="hover:text-amber-300 flex items-center gap-1 bg-slate-700/60 px-2.5 py-1 rounded-lg transition-colors"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                            <span>Preview Sound</span>
                          </button>

                          <span>Sound: {alarm.soundType.replace('_', ' ')}</span>
                        </div>
                      </div>
                    </div>

                    {/* Toggle and Delete Buttons */}
                    <div className="flex flex-col items-end gap-3">
                      <button
                        id={`toggle-alarm-${alarm.id}`}
                        onClick={() => handleToggleAlarm(alarm.id)}
                        className={`w-14 h-8 rounded-full p-1 transition-colors duration-200 ease-in-out focus:outline-none ${
                          alarm.isEnabled ? 'bg-amber-500' : 'bg-slate-700'
                        }`}
                        aria-label="Toggle Alarm"
                      >
                        <div className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out ${
                          alarm.isEnabled ? 'translate-x-6' : 'translate-x-0'
                        }`} />
                      </button>

                      <button
                        id={`delete-alarm-${alarm.id}`}
                        onClick={() => handleDeleteAlarm(alarm.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Delete Alarm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: GENTLE ACTIVITY & REST TIMER */}
      {/* ========================================================================= */}
      {activeTab === 'timer' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Huge Display Countdown Wheel */}
            <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-8 backdrop-blur-md flex flex-col items-center justify-center text-center shadow-xl relative overflow-hidden">
              <div className="text-xs uppercase tracking-widest text-emerald-400 font-bold mb-2">
                {timerLabel}
              </div>

              {/* Huge Digital Clock Timer Display */}
              <div className="relative my-4 flex items-center justify-center">
                {/* SVG Progress Ring */}
                <svg className="w-64 h-64 sm:w-72 sm:h-72 transform -rotate-90">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="42%"
                    className="stroke-slate-800"
                    strokeWidth="12"
                    fill="transparent"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r="42%"
                    className="stroke-emerald-400 transition-all duration-1000 ease-linear"
                    strokeWidth="12"
                    strokeDasharray="264"
                    strokeDashoffset={`${264 - (264 * timerProgress) / 100}`}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl sm:text-6xl font-bold font-mono text-white tracking-wider drop-shadow-md">
                    {formatTimerDigits(timerSeconds)}
                  </span>
                  <span className="text-xs text-slate-400 mt-2 font-medium">
                    {isTimerRunning ? 'Counting Down...' : isTimerFinished ? 'Completed! 🎉' : 'Ready'}
                  </span>
                </div>
              </div>

              {/* Timer Controls */}
              <div className="flex items-center gap-4 mt-4">
                {!isTimerRunning ? (
                  <button
                    id="btn-start-timer"
                    onClick={handleStartTimer}
                    className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-lg shadow-lg shadow-emerald-500/25 transition-transform active:scale-95"
                  >
                    <Play className="w-6 h-6 fill-current" />
                    <span>{timerSeconds === totalTimerSeconds ? 'Start Timer' : 'Resume'}</span>
                  </button>
                ) : (
                  <button
                    id="btn-pause-timer"
                    onClick={handlePauseTimer}
                    className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-lg shadow-lg shadow-amber-500/25 transition-transform active:scale-95"
                  >
                    <Pause className="w-6 h-6 fill-current" />
                    <span>Pause</span>
                  </button>
                )}

                <button
                  id="btn-reset-timer"
                  onClick={handleResetTimer}
                  className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-6 h-6" />
                </button>
              </div>

              {/* Quick Add Time Buttons */}
              <div className="flex items-center gap-2 mt-6">
                <button
                  id="btn-add-1m"
                  onClick={() => handleAddTimerMinutes(1)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 transition-colors"
                >
                  +1 Min
                </button>
                <button
                  id="btn-add-5m"
                  onClick={() => handleAddTimerMinutes(5)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 transition-colors"
                >
                  +5 Mins
                </button>
                <button
                  id="btn-add-10m"
                  onClick={() => handleAddTimerMinutes(10)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 transition-colors"
                >
                  +10 Mins
                </button>
              </div>
            </div>

            {/* Right: Quick Activity Presets */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2 px-1">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Select Activity Duration
              </h3>

              <div className="space-y-2.5">
                {DEFAULT_TIMER_PRESETS.map(preset => {
                  const isSelected = totalTimerSeconds === preset.seconds;
                  return (
                    <button
                      key={preset.id}
                      id={`preset-${preset.id}`}
                      onClick={() => handleSelectPreset(preset)}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                        isSelected 
                          ? 'bg-emerald-500/20 border-emerald-500/60 shadow-md text-white' 
                          : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{preset.icon}</span>
                        <div>
                          <div className="font-semibold text-sm">{preset.label}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold bg-slate-800 px-2.5 py-1 rounded-lg text-emerald-300">
                          {Math.floor(preset.seconds / 60)} min
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: ALL STATES OF INDIA EXPLORER */}
      {/* ========================================================================= */}
      {activeTab === 'states' && (
        <div className="space-y-6">
          {/* All 28 States & 8 UTs Explorer */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 backdrop-blur-md space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  All 28 States & 8 Union Territories of India
                </h3>
                <p className="text-xs text-slate-400">Discover heritage, native greetings, traditional festivals, and landmarks for reminiscing</p>
              </div>

              {/* Search Box */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="search-state-input"
                  type="text"
                  placeholder="Search state, city, capital..."
                  value={stateSearchQuery}
                  onChange={(e) => setStateSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-blue-500 w-full sm:w-64"
                />
              </div>
            </div>

            {/* Region Filter Buttons */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
              {['All', 'North East', 'South', 'North & Central', 'West & East'].map(region => (
                <button
                  key={region}
                  id={`filter-region-${region.toLowerCase().replace(/[^a-z]/g, '-')}`}
                  onClick={() => setSelectedRegionFilter(region)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedRegionFilter === region 
                      ? 'bg-emerald-500 text-slate-950 font-bold' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            {/* States Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[500px] overflow-y-auto pr-1">
              {filteredStates.map(stateName => {
                const info = NER_STATES_INFO[stateName];
                const isSelected = selectedStateDetail === stateName;
                const isUserHome = user?.state === stateName;

                return (
                  <div
                    key={stateName}
                    id={`state-card-${stateName.toLowerCase().replace(/[^a-z]/g, '-')}`}
                    onClick={() => {
                      setSelectedStateDetail(stateName);
                      speechService.speak(`${stateName}. Capital is ${info.capital}. Greeting: ${info.traditionalGreetings}`);
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-blue-900/30 border-blue-500/80 shadow-md ring-1 ring-blue-400' 
                        : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-white text-sm">{stateName}</h4>
                          {isUserHome && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-400/30">
                              My Home
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">Capital: {info.capital}</p>
                      </div>

                      <button
                        id={`set-home-${stateName.toLowerCase().replace(/[^a-z]/g, '-')}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onStateSelect) onStateSelect(stateName);
                          speechService.speak(`Home state updated to ${stateName}`);
                        }}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-emerald-600 text-slate-200 hover:text-white transition-colors"
                        title="Set as My Home State"
                      >
                        Set Home
                      </button>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-700/50 space-y-1.5 text-xs">
                      <div>
                        <span className="text-slate-400">Greeting: </span>
                        <span className="text-amber-300 font-medium">{info.traditionalGreetings}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Festivals: </span>
                        <span className="text-slate-200">{info.keyFestivals.slice(0, 3).join(', ')}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 italic line-clamp-2 mt-1">
                        "{info.reminiscenceTheme}"
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ADD CUSTOM ALARM MODAL */}
      {/* ========================================================================= */}
      {showAddAlarmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5 text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-400" />
                Set New Daily Alarm
              </h3>
              <button
                id="btn-close-add-alarm"
                onClick={() => setShowAddAlarmModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            {/* Time Picker Controls */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">Select Alarm Time (HH : MM)</label>
              <div className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
                {/* Hour */}
                <select
                  id="alarm-hour-select"
                  value={alarmHour}
                  onChange={(e) => setAlarmHour(e.target.value)}
                  className="bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-2xl font-bold font-mono text-white text-center focus:outline-none focus:border-amber-400"
                >
                  {Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0')).map(h => (
                    <option key={h} value={h}>{h}</option>
                  ))}
                </select>

                <span className="text-2xl font-bold text-slate-400">:</span>

                {/* Minute */}
                <select
                  id="alarm-minute-select"
                  value={alarmMinute}
                  onChange={(e) => setAlarmMinute(e.target.value)}
                  className="bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-2xl font-bold font-mono text-white text-center focus:outline-none focus:border-amber-400"
                >
                  {['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'].map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>

                {/* AM / PM Toggle */}
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    id="btn-ampm-am"
                    onClick={() => setAlarmAmPm('AM')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      alarmAmPm === 'AM' ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    AM
                  </button>
                  <button
                    type="button"
                    id="btn-ampm-pm"
                    onClick={() => setAlarmAmPm('PM')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      alarmAmPm === 'PM' ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    PM
                  </button>
                </div>
              </div>
            </div>

            {/* Alarm Title & Category */}
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Alarm Name / Routine</label>
                <input
                  id="input-alarm-title"
                  type="text"
                  value={alarmTitle}
                  onChange={(e) => setAlarmTitle(e.target.value)}
                  placeholder="e.g. Morning Tea, Prayer, Medicine, Walk"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Sound Selection */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Chime Sound Tone</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'temple_bell', name: '🔔 Temple Bell', func: () => chimeSynth.playTempleBell() },
                    { id: 'gentle_chime', name: '✨ Gentle Chime', func: () => chimeSynth.playSuccessChord() },
                    { id: 'flute', name: '🎵 Soft Flute', func: () => chimeSynth.playFluteTone() },
                    { id: 'wake_gong', name: '☀️ Wake Gong', func: () => chimeSynth.playWakeGong() },
                  ].map(s => (
                    <button
                      key={s.id}
                      type="button"
                      id={`sound-choice-${s.id}`}
                      onClick={() => {
                        setAlarmSound(s.id as any);
                        s.func();
                      }}
                      className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                        alarmSound === s.id 
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300' 
                          : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      <span>{s.name}</span>
                      <Volume2 className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice guidance toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-medium text-slate-200">Speak Message Aloud when Alarm Rings</span>
                </div>
                <input
                  type="checkbox"
                  checked={alarmVoice}
                  onChange={(e) => setAlarmVoice(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowAddAlarmModal(false)}
                className="px-4 py-2 rounded-xl text-slate-400 hover:text-white text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                id="btn-save-alarm-confirm"
                onClick={handleCreateAlarm}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow-md"
              >
                Save Alarm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
