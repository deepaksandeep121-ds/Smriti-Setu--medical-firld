import React, { useEffect, useState } from 'react';
import { 
  Heart, 
  Sparkles, 
  MessageSquareHeart, 
  Volume2, 
  Sun, 
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Globe,
  User,
  Stethoscope,
  Clock,
  Pill,
  Brain,
  Edit3,
  FileText,
  Lock,
  Phone,
  AlertTriangle,
  Info
} from 'lucide-react';
import { NERState, SupportedLanguage, UserProfile } from '../types';
import { speechService } from '../utils/speech';
import { APP_IMAGES, NER_STATES_INFO } from '../data/nerData';
import { getTranslation, STATE_TO_LANGUAGES, ALL_INDIAN_LANGUAGES } from '../utils/i18n';
import { EditProfileModal } from './EditProfileModal';
import { MedicalIdCardModal } from './MedicalIdCardModal';

interface ElderlyHomeProps {
  user: UserProfile | null;
  onNavigateTab: (tab: string) => void;
  accessibilityFontSize: string;
  currentLanguage?: SupportedLanguage;
  currentState?: NERState | string;
  onUpdateUser?: (updatedUser: UserProfile) => void;
}

export const ElderlyHome: React.FC<ElderlyHomeProps> = ({
  user,
  onNavigateTab,
  accessibilityFontSize,
  currentLanguage = 'en',
  currentState = 'Assam',
  onUpdateUser,
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isMedicalIdModalOpen, setIsMedicalIdModalOpen] = useState(false);

  const t = getTranslation(currentLanguage);
  const greetingName = user?.name || t.elderRole;
  const activeState = (user?.state || currentState || 'Assam') as NERState;
  const stateInfo = NER_STATES_INFO[activeState] || NER_STATES_INFO['Assam'];
  const stateConfig = STATE_TO_LANGUAGES[activeState];
  const langObj = ALL_INDIAN_LANGUAGES.find(l => l.code === currentLanguage);

  // Fallback enriched data for Bhaben Barua / Elder
  const elderData: UserProfile = {
    phone: user?.phone || '9876543210',
    role: user?.role || 'elderly',
    name: user?.name || 'Bhaben Barua',
    age: user?.age || 74,
    gender: user?.gender || 'Male',
    bloodGroup: user?.bloodGroup || 'B+ Positive',
    state: activeState,
    district: user?.district || 'Jorhat',
    language: currentLanguage,
    caregiverName: user?.caregiverName || 'Priyanka Barua',
    caregiverPhone: user?.caregiverPhone || '+91 98765 43211',
    caregiverRelation: user?.caregiverRelation || 'Daughter (Primary Caregiver)',
    diagnosisStage: user?.diagnosisStage || 'Mild Cognitive Impairment (MCI) - Early Stage',
    homeTown: user?.homeTown || 'Jorhat Tea Estate Area',
    fullAddress: user?.fullAddress || 'House #14, Green Tea Estate Enclave, Tarajan, Jorhat, Assam - 785001',
    primaryDoctor: user?.primaryDoctor || 'Dr. L. Jamatia, MD (Neurology)',
    doctorPhone: user?.doctorPhone || '+91 376 230 4500',
    hospital: user?.hospital || 'Jorhat Medical College & Regional Neuro Clinic',
    emergencyContact: user?.emergencyContact || '+91 98765 43211 (Priyanka) / 112',
    interests: user?.interests && user?.interests.length > 0
      ? user?.interests
      : ['Bihu folk songs', 'Assam Tea Gardening', 'Classical Ankia Naat', 'Chess', 'Courtyard walk'],
    allergies: user?.allergies && user?.allergies.length > 0
      ? user?.allergies
      : ['Seasonal Pollen', 'Penicillin'],
    dailyRoutineSummary: user?.dailyRoutineSummary || 'Wakes at 6:00 AM • Morning Assam Tea with Daughter • 8:00 AM BP Pill • Evening Bihu music & courtyard walk',
    specialNotes: user?.specialNotes || 'Prefers gentle voice reminders in Assamese/English. Safe zone established around home courtyard.',
  };

  useEffect(() => {
    // Speak a gentle welcome greeting in user's language
    const welcomeText = `${t.goodMorning}, ${greetingName}! ${t.safeAtHomeNotice}`;
    speechService.speak(welcomeText, currentLanguage);
  }, [greetingName, currentLanguage, t.goodMorning, t.safeAtHomeNotice]);

  const handleSpeakGreeting = () => {
    const welcomeText = `${t.goodMorning}, ${greetingName}! ${t.safeAtHomeNotice}. Today is a peaceful day in ${elderData.district || stateInfo?.capital || activeState}, ${activeState}.`;
    speechService.speak(welcomeText, currentLanguage);
  };

  const handleSafeAnchor = () => {
    const safeText = `${t.safeAtHomeNotice}. ${t.withCaregiver} ${elderData.caregiverName}.`;
    speechService.speak(safeText, currentLanguage);
    onNavigateTab('vault');
  };

  const handleSpeakCompleteIdentity = () => {
    const text = `Here are your complete details. You are ${elderData.name}, ${elderData.age} years old. You live in ${elderData.district}, ${elderData.state} at ${elderData.fullAddress}. You are safe at home with your loving daughter and caregiver, ${elderData.caregiverName}. Your attending doctor is ${elderData.primaryDoctor} at ${elderData.hospital}. Everything is well, and you are surrounded by care and love.`;
    speechService.speak(text, currentLanguage);
  };

  const handleSpeakSathiInfo = () => {
    const text = `About Sathi. Sathi is your friendly AI companion designed especially for you. Sathi remembers your daily medicine schedule, sets soothing alarms for your morning tea and prayer, offers gentle brain exercises to keep your mind sharp, and keeps your family photo memories safe. Your privacy is always fully protected.`;
    speechService.speak(text, currentLanguage);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-8">
      {/* Top Warm Photographic Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl bg-slate-950 text-white">
        {/* Background Landscape Photo with gradient scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src={APP_IMAGES.teaLandscape}
            alt={`${activeState} Landscape`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-40 scale-105 filter saturate-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-black/30" />
        </div>

        {/* Banner Content */}
        <div className="relative z-10 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 text-amber-300 text-xs font-semibold backdrop-blur-md border border-amber-300/30 shadow-lg">
                <Sun className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>{elderData.district || stateInfo?.capital || activeState}, {activeState} • 22°C Pleasant & Serene</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-950/60 text-teal-200 text-xs font-semibold backdrop-blur-md border border-teal-400/30">
                <Globe className="w-3.5 h-3.5 text-teal-300" />
                <span>{langObj?.nativeLabel || 'Language'}</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold font-serif leading-tight text-white drop-shadow-md">
              {t.goodMorning}, <span className="text-amber-300">{greetingName}</span>!
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans max-w-xl">
              {t.welcomeBack}. {t.safeAtHomeNotice}. Everything you need today is right here.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                id="elder-hear-aloud-btn"
                onClick={handleSpeakGreeting}
                className="px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 border border-teal-300/40 text-white text-xs sm:text-sm font-bold flex items-center gap-2.5 transition backdrop-blur-md shadow-xl hover:scale-102"
              >
                <Volume2 className="w-5 h-5 text-amber-300" />
                <span>{t.hearAloud}</span>
              </button>

              <button
                type="button"
                id="elder-talk-sathi-btn"
                onClick={() => onNavigateTab('chat')}
                className="px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition backdrop-blur-md shadow-lg"
              >
                <MessageSquareHeart className="w-5 h-5 text-emerald-300" />
                <span>{t.talkWithSathi}</span>
              </button>
            </div>
          </div>

          {/* Safe Anchor & Family Photo Card */}
          <div className="bg-slate-900/80 backdrop-blur-2xl rounded-3xl p-5 border border-white/20 text-center space-y-4 shrink-0 w-full sm:w-72 shadow-2xl">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 aspect-4/3 shadow-inner">
              <img
                src={APP_IMAGES.elderFamily}
                alt="Family Love"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-black/60 text-emerald-300 text-[10px] font-bold backdrop-blur-md border border-emerald-400/40 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> {t.safeZone}
              </div>
            </div>

            <div>
              <div className="text-xs text-amber-300 font-bold uppercase tracking-wider">{t.safeAtHome}</div>
              <div className="text-sm font-bold text-white font-serif mt-0.5">{t.withCaregiver} {elderData.caregiverName}</div>
              <div className="text-xs text-slate-300 mt-1">{elderData.district || stateInfo?.capital || 'Home'}, {activeState}</div>
            </div>

            <button
              type="button"
              id="elder-see-memories-btn"
              onClick={handleSafeAnchor}
              className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg flex items-center justify-center gap-2 hover:scale-102"
            >
              <Heart className="w-4 h-4 text-rose-600 fill-rose-600" />
              <span>{t.seeFamilyMemories}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Visual Action Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold font-serif text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>{t.todayActivities}</span>
          </h2>
          <span className="text-xs text-teal-200 font-medium">One-touch access</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Cognitive Memory Games */}
          <div
            id="elderly-action-games"
            onClick={() => onNavigateTab('games')}
            className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-teal-400/60 shadow-xl hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-teal-500/20 text-teal-300 border border-teal-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                  🧠
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-teal-500/20 text-teal-200 border border-teal-400/30">
                  {t.gamesTab}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">Brain Exercises</span>
                <h3 className="text-xl font-bold text-white font-serif mt-1">
                  {t.gamesTab}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Gentle pattern matching, soothing chimes, and everyday sequence puzzles.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-teal-300 font-bold text-sm">
              <span>{t.playGames}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* 2. Reminiscence & Family Vault */}
          <div
            id="elderly-action-vault"
            onClick={() => onNavigateTab('vault')}
            className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-amber-400/60 shadow-xl hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                  📷
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/30">
                  {t.vaultTab}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Photo Album</span>
                <h3 className="text-xl font-bold text-white font-serif mt-1">
                  {t.vaultTab}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Cherished family moments, familiar landmarks, and nostalgic heritage photos across {activeState}.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-amber-300 font-bold text-sm">
              <span>{t.openAlbum}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* 3. AI Sathi Companion */}
          <div
            id="elderly-action-chat"
            onClick={() => onNavigateTab('chat')}
            className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-emerald-400/60 shadow-xl hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                  💬
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                  {t.chatTab}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Voice & Text</span>
                <h3 className="text-xl font-bold text-white font-serif mt-1">
                  {t.chatTab}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Friendly conversations, peaceful memories, and gentle companionship in {langObj?.nativeLabel || 'your language'}.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-emerald-300 font-bold text-sm">
              <span>{t.talkWithSathi}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* 4. Medicines & Schedule */}
          <div
            id="elderly-action-meds"
            onClick={() => onNavigateTab('meds')}
            className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-blue-400/60 shadow-xl hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                  💊
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30">
                  {t.medsTab}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">Health Reminders</span>
                <h3 className="text-xl font-bold text-white font-serif mt-1">
                  {t.medsTab}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Clear pictures of your daily pills with simple check-boxes for peace of mind.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-blue-300 font-bold text-sm">
              <span>{t.viewRoutine}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* 5. Timers & Alarms */}
          <div
            id="elderly-action-timer"
            onClick={() => onNavigateTab('timer')}
            className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-amber-400/60 shadow-xl hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                  ⏰
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/30">
                  {t.timerTab}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Schedule & Rest</span>
                <h3 className="text-xl font-bold text-white font-serif mt-1">
                  {t.timerTab}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Set peaceful daily alarms for tea, prayer, medicine reminders, and use calming rest countdown timers.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-amber-300 font-bold text-sm">
              <span>{t.openAlarms}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* 6. Emergency Call / Caregiver Connect */}
          <div
            id="elderly-action-call"
            onClick={() => {
              const callMsg = `Calling your caregiver ${elderData.caregiverName} at ${elderData.caregiverPhone}. She will answer shortly.`;
              speechService.speak(callMsg, currentLanguage);
            }}
            className="group relative overflow-hidden bg-rose-950/50 hover:bg-rose-950/70 backdrop-blur-xl rounded-3xl p-6 border border-rose-500/30 hover:border-rose-400/60 shadow-xl hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-300 border border-rose-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                  📞
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/30">
                  Instant Connect
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-rose-300 uppercase tracking-wider">Family Emergency</span>
                <h3 className="text-xl font-bold text-white font-serif mt-1">
                  {elderData.caregiverName}
                </h3>
                <p className="text-xs text-rose-200/80 mt-2 leading-relaxed">
                  Tap to immediately call your family caregiver or emergency contact.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-rose-500/20 flex items-center justify-between text-rose-200 font-bold text-sm">
              <span>{t.callFamily}</span>
              <PhoneCall className="w-5 h-5 text-rose-300" />
            </div>
          </div>
        </div>
      </div>

      {/* NEW SECTION 1: ABOUT YOU & COMPLETE PERSONAL INFORMATION */}
      <div id="elderly-profile-details-section" className="bg-slate-900/80 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
        {/* Section Header with Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/30 to-teal-400/30 border border-amber-400/40 flex items-center justify-center text-2xl shadow-inner">
              🪪
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Your Personal Profile & Identity
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-400/30">
                  Safe & Verified
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-white mt-0.5">
                About You — Complete Details & Safe Haven
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              id="elder-read-identity-btn"
              onClick={handleSpeakCompleteIdentity}
              className="px-3.5 py-2 rounded-xl bg-teal-600/90 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-md hover:scale-102"
              title="Listen to your identity and safe orientation aloud"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>Read Aloud</span>
            </button>

            <button
              type="button"
              id="elder-view-medical-card-btn"
              onClick={() => setIsMedicalIdModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>Emergency Health Card</span>
            </button>

            <button
              type="button"
              id="elder-edit-profile-btn"
              onClick={() => setIsEditModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Edit3 className="w-4 h-4 text-teal-300" />
              <span>Edit Details</span>
            </button>
          </div>
        </div>

        {/* Profile Card Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Identity & Demographics Block */}
          <div className="bg-slate-950/70 rounded-2xl p-5 border border-white/15 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-teal-500/20 border-2 border-amber-400/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
                👴
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif text-white">{elderData.name}</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  {elderData.age} Years Old • {elderData.gender || 'Male'}
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold border border-amber-400/30">
                  Blood Group: {elderData.bloodGroup || 'B+'}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>Primary Language:</span>
                <span className="font-bold text-white">{langObj?.label || 'Assamese & English'}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Phone:</span>
                <span className="font-mono font-bold text-teal-300">{elderData.phone}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>State & District:</span>
                <span className="font-bold text-white">{elderData.district}, {activeState}</span>
              </div>
            </div>
          </div>

          {/* Residence & Safe Zone Block */}
          <div className="bg-slate-950/70 rounded-2xl p-5 border border-white/15 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Safe Residence & Address</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
              {elderData.fullAddress}
            </p>

            <div className="pt-2 border-t border-white/10 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Courtyard Safe Zone Active (500m radius)</span>
              </div>
              <div className="text-slate-400 text-[11px]">
                Home Town: {elderData.homeTown || 'Jorhat Tea Estate Area'}
              </div>
            </div>
          </div>

          {/* Family Caregiver & Neurologist Block */}
          <div className="bg-slate-950/70 rounded-2xl p-5 border border-white/15 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" /> Caregiver
                </span>
                <a
                  href={`tel:${elderData.caregiverPhone}`}
                  className="px-2 py-0.5 rounded bg-rose-500 hover:bg-rose-400 text-white text-[10px] font-bold flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" /> Call
                </a>
              </div>
              <div className="text-sm font-bold text-white">{elderData.caregiverName}</div>
              <div className="text-xs text-slate-300">{elderData.caregiverRelation} • {elderData.caregiverPhone}</div>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5 text-indigo-400" /> Attending Doctor
                </span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-[10px] font-bold">
                  Youth Specialist (Age {elderData.doctorAge || 34})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-white">{elderData.primaryDoctor}</div>
                <a
                  href={`tel:${elderData.doctorPhone}`}
                  className="px-2 py-0.5 rounded bg-indigo-500 hover:bg-indigo-400 text-white text-[10px] font-bold flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" /> Clinic
                </a>
              </div>
              <div className="text-xs text-slate-300 line-clamp-1">{elderData.hospital} • Age: {elderData.doctorAge || 34} yrs (Youth 25–50)</div>
            </div>
          </div>
        </div>

        {/* Secondary Details Strip: Routine, Interests, Notes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Daily Routine Summary */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Daily Routine Milestones
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">
              {elderData.dailyRoutineSummary}
            </p>
          </div>

          {/* Familiar Topics & Interests */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Cherished Interests
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(elderData.interests || []).map((interest, i) => (
                <span key={i} className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-400/30 text-xs font-medium">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Allergies & Special Care Notes */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" /> Allergies & Notes
            </span>
            <div className="flex flex-wrap gap-1 pt-0.5">
              {(elderData.allergies || []).map((alg, i) => (
                <span key={i} className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 text-[11px] font-semibold border border-rose-500/30">
                  {alg}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-slate-300 mt-1 leading-snug">
              {elderData.specialNotes}
            </p>
          </div>
        </div>
      </div>

      {/* NEW SECTION 2: ABOUT SATHI & WHAT INFORMATION SATHI HOLDS */}
      <div id="about-sathi-information-section" className="bg-gradient-to-br from-slate-900/90 via-teal-950/50 to-slate-900/90 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-teal-400/30 shadow-2xl space-y-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-teal-400/20 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/30 border border-teal-300/50 flex items-center justify-center text-2xl shadow-inner">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                  Your AI Care Companion
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[10px] font-bold border border-amber-400/30">
                  Empathetic & Multilingual
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-white mt-0.5">
                About Sathi — What I Do & What Information I Hold For You
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              id="elder-hear-sathi-btn"
              onClick={handleSpeakSathiInfo}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-lg hover:scale-102"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>Hear What Sathi Does</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('chat')}
              className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <MessageSquareHeart className="w-4 h-4 text-emerald-300" />
              <span>Talk to Sathi</span>
            </button>
          </div>
        </div>

        {/* 4 Feature Pillars of What Sathi Remembers & Protects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Pillar 1: Medications */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-teal-400/20 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center text-xl">
              💊
            </div>
            <h4 className="text-sm font-bold text-white font-serif">Pills & Prescriptions</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Sathi remembers your exact morning, afternoon, and night medicines with easy pictures so you never miss a dose.
            </p>
          </div>

          {/* Pillar 2: Routine Alarms */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-teal-400/20 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center text-xl">
              ⏰
            </div>
            <h4 className="text-sm font-bold text-white font-serif">Daily Alarms & Rest</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Gentle temple bells and flute chimes remind you of morning tea, daily prayers, walking, and calming afternoon rests.
            </p>
          </div>

          {/* Pillar 3: Brain Health */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-teal-400/20 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xl">
              🧠
            </div>
            <h4 className="text-sm font-bold text-white font-serif">Brain Stimulation</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Gentle Indian folk games, pattern matching, and reminiscence exercises designed to keep your cognitive vitality high.
            </p>
          </div>

          {/* Pillar 4: Privacy & Safe Records */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-teal-400/20 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center text-xl">
              🔒
            </div>
            <h4 className="text-sm font-bold text-white font-serif">Privacy & Protection</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your photo memories, health history, and private conversations are safeguarded exclusively for you and your family.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Heritage & Reminiscence Photo Strip */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-4 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs text-amber-300 font-bold uppercase tracking-wider">Cultural Reminiscence Moments</span>
            <h3 className="text-xl font-bold text-white font-serif mt-0.5">
              Cherished Landscapes & Heritage of {activeState} and India
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('vault')}
            className="text-xs font-bold text-teal-300 hover:text-teal-200 hover:underline flex items-center gap-1"
          >
            <span>View All Photos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Photo 1: Tea Gardens */}
          <div
            onClick={() => {
              speechService.speak("Lush green tea gardens of Assam with golden morning sunlight.", currentLanguage);
              onNavigateTab('vault');
            }}
            className="group relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950 aspect-4/3 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-102 transition"
          >
            <img
              src={APP_IMAGES.teaLandscape}
              alt="Assam Tea Estate"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent p-3 flex flex-col justify-end">
              <span className="text-[11px] font-bold text-amber-300">Jorhat Tea Estate</span>
              <span className="text-[10px] text-slate-300 line-clamp-1">Fresh morning breeze & golden tea leaves</span>
            </div>
          </div>

          {/* Photo 2: Family Moments */}
          <div
            onClick={() => {
              speechService.speak("Family gathering in our sunny courtyard with daughter and grandchild.", currentLanguage);
              onNavigateTab('vault');
            }}
            className="group relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950 aspect-4/3 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-102 transition"
          >
            <img
              src={APP_IMAGES.elderFamily}
              alt="Courtyard Family"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent p-3 flex flex-col justify-end">
              <span className="text-[11px] font-bold text-rose-300">Courtyard Family Love</span>
              <span className="text-[10px] text-slate-300 line-clamp-1">Warm laughter and shared hot tea</span>
            </div>
          </div>

          {/* Photo 3: Root Bridge */}
          <div
            onClick={() => {
              speechService.speak("Living root bridges of Cherrapunji Meghalaya across clear streams.", currentLanguage);
              onNavigateTab('vault');
            }}
            className="group relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950 aspect-4/3 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-102 transition"
          >
            <img
              src={APP_IMAGES.rootBridge}
              alt="Living Root Bridge"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent p-3 flex flex-col justify-end">
              <span className="text-[11px] font-bold text-emerald-300">Meghalaya Root Bridge</span>
              <span className="text-[10px] text-slate-300 line-clamp-1">Ancient natural wonder in rainforest</span>
            </div>
          </div>

          {/* Photo 4: Tawang Monastery */}
          <div
            onClick={() => {
              speechService.speak("Tawang Monastery in Arunachal Pradesh with golden roofs and mountain wind.", currentLanguage);
              onNavigateTab('vault');
            }}
            className="group relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950 aspect-4/3 cursor-pointer shadow-lg hover:shadow-2xl hover:scale-102 transition"
          >
            <img
              src={APP_IMAGES.tawangMonastery}
              alt="Tawang Monastery"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent p-3 flex flex-col justify-end">
              <span className="text-[11px] font-bold text-indigo-300">Tawang Monastery</span>
              <span className="text-[10px] text-slate-300 line-clamp-1">Peaceful chanting bells in Himalayas</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Details Modal */}
      <EditProfileModal
        user={elderData}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={(updated) => {
          if (onUpdateUser) {
            onUpdateUser(updated);
          }
        }}
      />

      {/* Emergency Medical ID Card Modal */}
      <MedicalIdCardModal
        user={elderData}
        isOpen={isMedicalIdModalOpen}
        onClose={() => setIsMedicalIdModalOpen(false)}
        currentLanguage={currentLanguage}
      />
    </div>
  );
};
