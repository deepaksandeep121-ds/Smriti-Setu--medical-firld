import React, { useState, useEffect } from 'react';
import { 
  Header 
} from './components/Header';
import { 
  LoginPage 
} from './components/LoginPage';
import { 
  ElderlyHome 
} from './components/ElderlyHome';
import { 
  CognitiveGamesHub 
} from './components/CognitiveGamesHub';
import { 
  MemoryVault 
} from './components/MemoryVault';
import { 
  ReminiscenceAIChat 
} from './components/ReminiscenceAIChat';
import { 
  MedicationRoutine 
} from './components/MedicationRoutine';
import { 
  CaregiverDashboard 
} from './components/CaregiverDashboard';
import { 
  DoctorClinicalPortal 
} from './components/DoctorClinicalPortal';
import { 
  AdminNERDashboard 
} from './components/AdminNERDashboard';
import { 
  TimerAndAlarmHub 
} from './components/TimerAndAlarmHub';
import { 
  ActiveAlarmAlertModal 
} from './components/ActiveAlarmAlertModal';
import { 
  AccessibilitySettings, 
  CognitiveGameSession, 
  UserProfile, 
  UserRole,
  UserAlarm,
  NERState,
  SupportedLanguage
} from './types';
import { 
  DEFAULT_USER_ALARMS
} from './data/nerData';
import { 
  Home, 
  BrainCircuit, 
  Heart, 
  MessageSquareHeart, 
  Pill, 
  PhoneCall, 
  ArrowLeftRight,
  Clock,
  Globe,
  MapPin
} from 'lucide-react';
import { speechService } from './utils/speech';
import { getTranslation, ALL_INDIAN_LANGUAGES, STATE_TO_LANGUAGES } from './utils/i18n';

export default function App() {
  // Global Language & State Locale Selection
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('en');
  const [currentState, setCurrentState] = useState<NERState>('Assam');

  // Authentication & User State
  const [user, setUser] = useState<UserProfile | null>(() => {
    // Default to senior elder Bhaben Barua for immediate rich exploration
    return {
      phone: '9876543210',
      role: 'elderly',
      name: 'Bhaben Barua',
      age: 74,
      gender: 'Male',
      bloodGroup: 'B+ Positive',
      state: 'Assam',
      district: 'Jorhat',
      language: 'en',
      caregiverName: 'Priyanka Barua',
      caregiverRelation: 'Daughter & Primary Caregiver',
      caregiverPhone: '+91 98765 43211',
      emergencyContact: '+91 98765 43211 / +91 94350 11223 (Son - Guwahati)',
      primaryDoctor: 'Dr. Debajit Sharma, MD (Age 34 • Youth Geriatrician)',
      doctorAge: 34,
      doctorPhone: '+91 94350 88776',
      hospital: 'Jorhat Medical College & Hospital (JMCH)',
      allergies: ['Penicillin', 'Dust / High Pollen', 'Shellfish'],
      diagnosisStage: 'Mild Cognitive Impairment (MCI) - Early Stage',
      homeTown: 'Jorhat Tea Estate Area, Assam',
      fullAddress: 'House No. 14, Borbheta Tea Garden Road, Jorhat, Assam 785004',
      interests: ['Bihu folk songs', 'Assam Tea Gardening', 'Classical Ankia Naat', 'Chess', 'North East History'],
      dailyRoutineSummary: 'Morning Assam red tea & courtyard walk (7:00 AM), memory recall games (11:00 AM), evening family video call with grandchildren (6:30 PM).',
      specialNotes: 'Prefers spoken Assamese/Hindi audio voice assistance. Keep reading font large. Needs gentle reminder for blood pressure medicine after lunch.',
    };
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState<string>('home');

  // Translations
  const t = getTranslation(currentLanguage);

  // Alarms & Timers State
  const [alarms, setAlarms] = useState<UserAlarm[]>(DEFAULT_USER_ALARMS);
  const [activeRingingAlarm, setActiveRingingAlarm] = useState<UserAlarm | null>(null);
  const [lastRungTimeKey, setLastRungTimeKey] = useState<string>('');

  // Synchronize speech synthesis language with current app language
  useEffect(() => {
    speechService.setDefaultLanguage(currentLanguage);
  }, [currentLanguage]);

  // Live Alarm Monitor (checks every 5 seconds)
  useEffect(() => {
    const alarmInterval = setInterval(() => {
      const now = new Date();
      const currentHours = now.getHours().toString().padStart(2, '0');
      const currentMinutes = now.getMinutes().toString().padStart(2, '0');
      const timeKey = `${currentHours}:${currentMinutes}`;

      if (timeKey === lastRungTimeKey) return; // already triggered for this minute

      const matchingAlarm = alarms.find(a => a.isEnabled && a.time === timeKey);
      if (matchingAlarm) {
        setLastRungTimeKey(timeKey);
        setActiveRingingAlarm(matchingAlarm);
      }
    }, 5000);

    return () => clearInterval(alarmInterval);
  }, [alarms, lastRungTimeKey]);

  // Accessibility State
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>({
    fontSize: 'standard',
    highContrast: false,
    voiceGuidance: true,
    hapticFeedback: true,
    simplifiedMode: true,
  });

  // Recorded cognitive test telemetry
  const [gameSessions, setGameSessions] = useState<CognitiveGameSession[]>([]);

  const handleRecordGameSession = (session: CognitiveGameSession) => {
    setGameSessions(prev => [session, ...prev]);
  };

  const handleLogout = () => {
    speechService.stop();
    setUser(null);
    setIsLoginModalOpen(true);
  };

  const handleLoginSuccess = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    if (loggedInUser.language) {
      setCurrentLanguage(loggedInUser.language);
    }
    if (loggedInUser.state) {
      setCurrentState(loggedInUser.state);
    }
    setIsLoginModalOpen(false);
    setCurrentTab('home');
  };

  // Language Change Handler
  const handleLanguageChange = (newLang: SupportedLanguage) => {
    setCurrentLanguage(newLang);
    if (user) {
      setUser({ ...user, language: newLang });
    }
  };

  // State Change Handler
  const handleStateChange = (newState: NERState) => {
    setCurrentState(newState);
    if (user) {
      setUser({ ...user, state: newState });
    }
  };

  // Switch between Elder and Doctor roles
  const handleSwitchRole = (newRole: UserRole) => {
    if (!user) return;
    if (newRole === 'doctor') {
      setUser({
        ...user,
        role: 'doctor',
        name: 'Dr. L. Jamatia, MD',
        age: 34, // Youth medical clinician age (between 25 and 50)
        doctorAge: 34,
        designation: 'Senior Consultant Neuro-Geriatrician (Youth Specialist)',
        institution: 'NEIGRIHMS Shillong & Guwahati Medical College',
      });
    } else {
      setUser({
        ...user,
        role: 'elderly',
        name: 'Bhaben Barua',
        age: 74,
      });
    }
    setCurrentTab('home');
    speechService.speak(`Switched to ${newRole === 'elderly' ? 'Elder' : 'Doctor'} perspective.`, currentLanguage);
  };

  // Dynamic font scaling classes
  const getFontSizeClass = () => {
    if (accessibility.fontSize === 'large') return 'text-lg';
    if (accessibility.fontSize === 'extralarge') return 'text-xl';
    return 'text-base';
  };

  const activeLangOption = ALL_INDIAN_LANGUAGES.find(l => l.code === currentLanguage) || ALL_INDIAN_LANGUAGES[0];

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 relative overflow-x-hidden ${
      accessibility.highContrast 
        ? 'bg-slate-950 text-slate-100' 
        : 'bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 text-slate-100'
    } ${getFontSizeClass()}`}>
      
      {/* Frosted Glass Ambient Lighting Glows */}
      {!accessibility.highContrast && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-teal-500/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-indigo-500/15 rounded-full blur-3xl" />
        </div>
      )}

      <div className="relative z-10 flex flex-col flex-1">
        {/* Top Application & Accessibility Header with Multilingual & State Selectors */}
        <Header
          user={user}
          accessibility={accessibility}
          setAccessibility={setAccessibility}
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
          currentState={currentState}
          onStateChange={handleStateChange}
          onLogout={handleLogout}
          onOpenLogin={() => setIsLoginModalOpen(true)}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
        />

        {/* Perspective Switcher Ribbon (Elder & Doctor Only) */}
        {user && (
          <div className="bg-slate-900/50 backdrop-blur-xl border-b border-white/10 px-4 py-2 text-xs">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-teal-200 font-semibold">
                <ArrowLeftRight className="w-3.5 h-3.5 text-teal-400" />
                <span>Perspective:</span>
                <span className="text-slate-400">|</span>
                <span className="text-amber-300 font-mono text-[11px] flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {currentState}
                </span>
                <span className="text-slate-400">|</span>
                <span className="text-teal-300 font-mono text-[11px] flex items-center gap-1">
                  <Globe className="w-3 h-3" /> {activeLangOption.nativeLabel} ({activeLangOption.label})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="role-switch-elder"
                  onClick={() => handleSwitchRole('elderly')}
                  className={`px-3.5 py-1 rounded-full font-bold transition flex items-center gap-1.5 text-xs backdrop-blur-md ${
                    user.role === 'elderly' 
                      ? 'bg-emerald-600 text-white shadow-lg border border-emerald-400/60 ring-2 ring-emerald-400/40' 
                      : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15'
                  }`}
                >
                  <span>👵 {t.elderRole}</span>
                </button>

                <button
                  type="button"
                  id="role-switch-doctor"
                  onClick={() => handleSwitchRole('doctor')}
                  className={`px-3.5 py-1 rounded-full font-bold transition flex items-center gap-1.5 text-xs backdrop-blur-md ${
                    user.role === 'doctor' 
                      ? 'bg-indigo-600 text-white shadow-lg border border-indigo-400/60 ring-2 ring-indigo-400/40' 
                      : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15'
                  }`}
                >
                  <span>🩺 {t.doctorRole}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 py-6">
          {!user || isLoginModalOpen ? (
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
              onCancel={user ? () => setIsLoginModalOpen(false) : undefined}
            />
          ) : (
            <div>
              {/* View based on User Role */}
              {user.role === 'elderly' && (
                <div className="space-y-6">
                  {/* Secondary In-app Navigation Tabs for Elder */}
                  <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="bg-slate-900/50 backdrop-blur-xl border border-white/15 rounded-2xl p-1.5 flex items-center gap-2 overflow-x-auto shadow-lg">
                      <button
                        type="button"
                        id="nav-home-tab"
                        onClick={() => setCurrentTab('home')}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition whitespace-nowrap ${
                          currentTab === 'home'
                            ? 'bg-gradient-to-r from-teal-500/40 to-emerald-500/40 text-teal-100 border border-teal-400/50 shadow-md backdrop-blur-md'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <Home className="w-4 h-4 text-teal-300" />
                        <span>{t.homeTab}</span>
                      </button>

                      <button
                        type="button"
                        id="nav-games-tab"
                        onClick={() => setCurrentTab('games')}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition whitespace-nowrap ${
                          currentTab === 'games'
                            ? 'bg-gradient-to-r from-teal-500/40 to-emerald-500/40 text-teal-100 border border-teal-400/50 shadow-md backdrop-blur-md'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <BrainCircuit className="w-4 h-4 text-teal-300" />
                        <span>{t.gamesTab}</span>
                      </button>

                      <button
                        type="button"
                        id="nav-vault-tab"
                        onClick={() => setCurrentTab('vault')}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition whitespace-nowrap ${
                          currentTab === 'vault'
                            ? 'bg-gradient-to-r from-amber-500/40 to-teal-500/40 text-amber-100 border border-amber-400/50 shadow-md backdrop-blur-md'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <Heart className="w-4 h-4 text-amber-300" />
                        <span>{t.vaultTab}</span>
                      </button>

                      <button
                        type="button"
                        id="nav-chat-tab"
                        onClick={() => setCurrentTab('chat')}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition whitespace-nowrap ${
                          currentTab === 'chat'
                            ? 'bg-gradient-to-r from-emerald-500/40 to-teal-500/40 text-emerald-100 border border-emerald-400/50 shadow-md backdrop-blur-md'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <MessageSquareHeart className="w-4 h-4 text-emerald-300" />
                        <span>{t.chatTab}</span>
                      </button>

                      <button
                        type="button"
                        id="nav-meds-tab"
                        onClick={() => setCurrentTab('meds')}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition whitespace-nowrap ${
                          currentTab === 'meds'
                            ? 'bg-gradient-to-r from-blue-500/40 to-teal-500/40 text-blue-100 border border-blue-400/50 shadow-md backdrop-blur-md'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <Pill className="w-4 h-4 text-blue-300" />
                        <span>{t.medsTab}</span>
                      </button>

                      <button
                        type="button"
                        id="nav-timer-alarms-tab"
                        onClick={() => setCurrentTab('timer')}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition whitespace-nowrap ${
                          currentTab === 'timer'
                            ? 'bg-gradient-to-r from-amber-500/40 to-orange-500/40 text-amber-100 border border-amber-400/50 shadow-md backdrop-blur-md'
                            : 'text-slate-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <Clock className="w-4 h-4 text-amber-300" />
                        <span>{t.timerTab}</span>
                      </button>
                    </div>
                  </div>

                {/* Elder Sub-views */}
                {currentTab === 'home' && (
                  <ElderlyHome
                    user={user}
                    onNavigateTab={(tab) => setCurrentTab(tab)}
                    accessibilityFontSize={accessibility.fontSize}
                    currentLanguage={currentLanguage}
                    currentState={currentState}
                    onUpdateUser={(updated) => setUser(updated)}
                  />
                )}
                {currentTab === 'games' && (
                  <CognitiveGamesHub
                    onRecordGameSession={handleRecordGameSession}
                    accessibilityFontSize={accessibility.fontSize}
                  />
                )}
                {currentTab === 'vault' && (
                  <MemoryVault
                    user={user}
                  />
                )}
                {currentTab === 'chat' && (
                  <ReminiscenceAIChat
                    user={user}
                  />
                )}
                {currentTab === 'meds' && (
                  <MedicationRoutine
                    user={user}
                  />
                )}
                {currentTab === 'timer' && (
                  <TimerAndAlarmHub
                    user={user}
                    alarms={alarms}
                    setAlarms={setAlarms}
                    onStateSelect={(newState: NERState) => {
                      handleStateChange(newState);
                    }}
                  />
                )}
              </div>
            )}

            {user.role === 'caregiver' && (
              <CaregiverDashboard
                user={user}
                gameSessions={gameSessions}
              />
            )}

            {user.role === 'doctor' && (
              <DoctorClinicalPortal
                user={user}
              />
            )}

            {user.role === 'admin' && (
              <AdminNERDashboard
                user={user}
              />
            )}
          </div>
        )}
      </main>

      {/* Active Ringing Alarm Dialog with gentle audio and snooze/dismiss */}
      {activeRingingAlarm && (
        <ActiveAlarmAlertModal
          alarm={activeRingingAlarm}
          onDismiss={() => setActiveRingingAlarm(null)}
          onSnooze={() => {
            setActiveRingingAlarm(null);
            // Re-trigger alarm in 5 minutes
            const now = new Date();
            now.setMinutes(now.getMinutes() + 5);
            const snoozedHour = now.getHours().toString().padStart(2, '0');
            const snoozedMinute = now.getMinutes().toString().padStart(2, '0');
            const snoozedTimeKey = `${snoozedHour}:${snoozedMinute}`;

            const snoozedAlarm: UserAlarm = {
              ...activeRingingAlarm,
              id: `snooze_${Date.now()}`,
              time: snoozedTimeKey,
              title: `[Snoozed 5m] ${activeRingingAlarm.title}`,
              isEnabled: true
            };
            setAlarms(prev => [snoozedAlarm, ...prev]);
            speechService.speak("Alarm snoozed for 5 minutes.", currentLanguage);
          }}
        />
      )}

        {/* Official Government of India Multilingual Care Footer */}
        <footer className="bg-slate-950/80 backdrop-blur-2xl text-slate-300 border-t border-white/10 text-xs py-8 px-4 sm:px-6 mt-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-600/90 text-white flex items-center justify-center font-bold text-sm shadow-md border border-teal-400/30">
                  SS
                </div>
                <h3 className="text-base font-bold text-white font-serif">{t.appName}</h3>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                An inclusive national cognitive assistive platform supporting elders, families, and clinicians across all 28 States, 8 Union Territories and 28+ Indian languages.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {t.allStatesOfIndia} & Languages
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Current State: <strong className="text-white">{currentState}</strong> • Language: <strong className="text-teal-300">{activeLangOption.nativeLabel} ({activeLangOption.label})</strong>
              </p>
              <div className="text-[11px] text-teal-300">
                National Digital Health Mission & Accessible Elder Care
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                24x7 Elder & Dementia Support
              </h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2 text-white">
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-bold">{t.emergencyHelpline}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <span>National Health Toll-Free: 1800-11-2026</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  National Emergency: 112 / 108
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-slate-500">
            <div>© 2026 Government of India • National Cognitive Health Mission</div>
            <div className="flex gap-4 mt-2 sm:mt-0">
              <span>Accessibility Statement (WCAG AA)</span>
              <span>All 28 States & 28+ Languages</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
