import React, { useState, useRef, useEffect } from 'react';
import { 
  Accessibility, 
  Volume2, 
  VolumeX, 
  User, 
  LogOut, 
  ShieldCheck, 
  Building2, 
  Stethoscope, 
  Heart,
  Globe,
  MapPin,
  ChevronDown,
  Search,
  Check,
  Sparkles,
  X
} from 'lucide-react';
import { AccessibilitySettings, NERState, SupportedLanguage, UserProfile, UserRole } from '../types';
import { speechService } from '../utils/speech';
import { ALL_INDIAN_LANGUAGES, STATE_TO_LANGUAGES, LANGUAGE_TO_PRIMARY_STATE, getTranslation } from '../utils/i18n';
import { NER_STATES_INFO } from '../data/nerData';

interface HeaderProps {
  user: UserProfile | null;
  accessibility: AccessibilitySettings;
  setAccessibility: React.Dispatch<React.SetStateAction<AccessibilitySettings>>;
  currentLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  currentState: NERState | string;
  onStateChange: (state: NERState) => void;
  onLogout: () => void;
  onOpenLogin: () => void;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

const ALL_STATES_LIST = Object.keys(NER_STATES_INFO) as NERState[];

export const Header: React.FC<HeaderProps> = ({
  user,
  accessibility,
  setAccessibility,
  currentLanguage,
  onLanguageChange,
  currentState,
  onStateChange,
  onLogout,
  onOpenLogin,
  setCurrentTab,
}) => {
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [isStateModalOpen, setIsStateModalOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const [stateSearch, setStateSearch] = useState('');
  const [quickNotification, setQuickNotification] = useState<string | null>(null);

  const t = getTranslation(currentLanguage);

  // Active language option
  const activeLangOption = ALL_INDIAN_LANGUAGES.find(l => l.code === currentLanguage) || ALL_INDIAN_LANGUAGES[0];

  // Primary languages for the currently selected state
  const stateConfig = STATE_TO_LANGUAGES[currentState as NERState];
  const suggestedLanguages = stateConfig ? stateConfig.options : ['en', 'hi'];

  const toggleHighContrast = () => {
    setAccessibility(prev => ({ ...prev, highContrast: !prev.highContrast }));
  };

  const cycleFontSize = () => {
    setAccessibility(prev => {
      const nextSize = prev.fontSize === 'standard' ? 'large' : prev.fontSize === 'large' ? 'extralarge' : 'standard';
      return { ...prev, fontSize: nextSize };
    });
  };

  const toggleVoiceGuidance = () => {
    const nextVal = !accessibility.voiceGuidance;
    setAccessibility(prev => ({ ...prev, voiceGuidance: nextVal }));
    if (nextVal) {
      speechService.speak(t.voiceGuidance, currentLanguage);
    } else {
      speechService.stop();
    }
  };

  const handleSelectLanguage = (langCode: SupportedLanguage) => {
    onLanguageChange(langCode);
    setIsLangModalOpen(false);
    speechService.setDefaultLanguage(langCode);
    
    const selected = ALL_INDIAN_LANGUAGES.find(l => l.code === langCode);
    const notice = `${selected?.nativeLabel || langCode} selected. ${t.languageChangedNotice}`;
    setQuickNotification(notice);
    speechService.speak(notice, langCode);

    // If state doesn't match primary language state, give helpful tip
    const associatedState = LANGUAGE_TO_PRIMARY_STATE[langCode];
    if (associatedState && associatedState !== currentState) {
      setTimeout(() => {
        setQuickNotification(`Tip: ${selected?.label} is widely spoken in ${associatedState}.`);
      }, 3500);
    }

    setTimeout(() => setQuickNotification(null), 7000);
  };

  const handleSelectState = (stateName: NERState) => {
    onStateChange(stateName);
    setIsStateModalOpen(false);
    
    // Check if we should suggest the state's primary language
    const targetStateInfo = STATE_TO_LANGUAGES[stateName];
    if (targetStateInfo && targetStateInfo.primary !== currentLanguage) {
      const statePrimaryLang = ALL_INDIAN_LANGUAGES.find(l => l.code === targetStateInfo.primary);
      const notice = `State switched to ${stateName}. Cultural theme updated. Primary language: ${statePrimaryLang?.nativeLabel || statePrimaryLang?.label}.`;
      setQuickNotification(notice);
      speechService.speak(targetStateInfo.greeting || `Welcome to ${stateName}`, targetStateInfo.primary);
    } else {
      setQuickNotification(`State updated to ${stateName}.`);
    }

    setTimeout(() => setQuickNotification(null), 6000);
  };

  const getRoleBadge = (role?: UserRole) => {
    switch (role) {
      case 'elderly':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 backdrop-blur-md">
            <Heart className="w-3.5 h-3.5 text-emerald-300" /> {t.elderRole}
          </span>
        );
      case 'caregiver':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-200 border border-blue-400/40 backdrop-blur-md">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-300" /> {t.caregiverRole}
          </span>
        );
      case 'doctor':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-200 border border-indigo-400/40 backdrop-blur-md">
            <Stethoscope className="w-3.5 h-3.5 text-indigo-300" /> {t.doctorRole}
          </span>
        );
      case 'admin':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/40 backdrop-blur-md">
            <Building2 className="w-3.5 h-3.5 text-amber-300" /> {t.adminRole}
          </span>
        );
      default:
        return null;
    }
  };

  // Filter languages
  const filteredLanguages = ALL_INDIAN_LANGUAGES.filter(lang => 
    lang.label.toLowerCase().includes(langSearch.toLowerCase()) ||
    lang.nativeLabel.toLowerCase().includes(langSearch.toLowerCase()) ||
    (lang.region && lang.region.toLowerCase().includes(langSearch.toLowerCase()))
  );

  // Filter states
  const filteredStates = ALL_STATES_LIST.filter(st =>
    st.toLowerCase().includes(stateSearch.toLowerCase())
  );

  return (
    <header className="w-full shadow-lg sticky top-0 z-40 bg-slate-900/80 backdrop-blur-2xl border-b border-white/10 text-white">
      {/* Top GOI / National Unity Tricolor Band */}
      <div className="w-full bg-gradient-to-r from-amber-500 via-white to-emerald-600 h-1.5" />
      
      {/* Top National & Multilingual Banner */}
      <div className="bg-slate-950/80 text-slate-200 px-4 py-1.5 text-xs border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-amber-400">GOVERNMENT OF INDIA</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">National Cognitive Health & Multilingual Support Initiative</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <span className="hidden sm:inline text-teal-300 font-medium">
              🇮🇳 All 28 States, 8 UTs & 28+ Indian Languages Supported
            </span>
            <span className="bg-white/10 text-amber-300 px-2 py-0.5 rounded text-[11px] font-mono border border-white/15 backdrop-blur-sm">
              {t.emergencyHelpline}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation & Dynamic Language / State Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Logo */}
        <div 
          className="flex items-center gap-3.5 cursor-pointer select-none"
          onClick={() => setCurrentTab('home')}
          id="brand-logo-btn"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-600 via-emerald-700 to-teal-900 text-white flex items-center justify-center shadow-lg border border-teal-400/40 backdrop-blur-md">
            <div className="text-center leading-none">
              <span className="text-lg font-extrabold tracking-tight">SS</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-serif">
                {t.appName}
              </h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-medium">
                {activeLangOption.nativeLabel}
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium hidden sm:block">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        {/* Global Controls: State, Language & Accessibility */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-2.5">
          {/* Interactive State Selector Button */}
          <button
            type="button"
            id="global-state-selector-btn"
            onClick={() => setIsStateModalOpen(true)}
            className="px-3 py-1.5 rounded-xl border border-teal-400/40 bg-teal-950/50 hover:bg-teal-900/60 text-teal-200 text-xs font-semibold flex items-center gap-1.5 transition backdrop-blur-md shadow-md hover:scale-102"
            title="Change Indian State or Union Territory"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="font-bold text-white max-w-[110px] sm:max-w-[150px] truncate">
              {currentState}
            </span>
            <ChevronDown className="w-3 h-3 text-teal-300" />
          </button>

          {/* Interactive Language Selector Button */}
          <button
            type="button"
            id="global-language-selector-btn"
            onClick={() => setIsLangModalOpen(true)}
            className="px-3 py-1.5 rounded-xl border border-amber-400/40 bg-amber-950/40 hover:bg-amber-900/50 text-amber-200 text-xs font-semibold flex items-center gap-1.5 transition backdrop-blur-md shadow-md hover:scale-102 ring-1 ring-amber-400/30"
            title="Choose any Indian Language"
          >
            <Globe className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <div className="flex items-center gap-1">
              <span className="font-bold text-white">{activeLangOption.nativeLabel}</span>
              <span className="text-[10px] text-amber-300/80 hidden md:inline">({activeLangOption.label})</span>
            </div>
            <ChevronDown className="w-3 h-3 text-amber-300" />
          </button>

          {/* Font Scale Toggle */}
          <button
            id="font-size-toggle-btn"
            onClick={cycleFontSize}
            className="px-2.5 py-1.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 transition backdrop-blur-md shadow-sm"
            title={t.textSize}
            aria-label={t.textSize}
          >
            <span className="text-[11px] text-slate-300">{t.textSize}:</span>
            <span className={accessibility.fontSize === 'extralarge' ? 'text-amber-300 font-black text-sm' : accessibility.fontSize === 'large' ? 'text-teal-300 font-bold' : 'text-white'}>
              {accessibility.fontSize === 'standard' ? 'A' : accessibility.fontSize === 'large' ? 'A+' : 'A++'}
            </span>
          </button>

          {/* High Contrast Toggle */}
          <button
            id="high-contrast-btn"
            onClick={toggleHighContrast}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 transition backdrop-blur-md shadow-sm ${
              accessibility.highContrast 
                ? 'bg-slate-900 text-amber-300 border-amber-400' 
                : 'border-white/15 bg-white/10 hover:bg-white/20 text-white'
            }`}
            title={t.highContrast}
            aria-label={t.highContrast}
          >
            <Accessibility className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">{t.highContrast}</span>
          </button>

          {/* Voice Guidance Toggle */}
          <button
            id="voice-guidance-btn"
            onClick={toggleVoiceGuidance}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 transition backdrop-blur-md shadow-sm ${
              accessibility.voiceGuidance 
                ? 'bg-teal-600/80 text-white border-teal-400/60 shadow-teal-900/50' 
                : 'border-white/15 bg-white/10 hover:bg-white/20 text-white'
            }`}
            title={t.voiceGuidance}
            aria-label={t.voiceGuidance}
          >
            {accessibility.voiceGuidance ? <Volume2 className="w-3.5 h-3.5 text-teal-200" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
            <span className="hidden xl:inline">{t.voiceGuidance}</span>
          </button>

          {/* User Profile / Login Button */}
          {user ? (
            <div className="flex items-center gap-2 ml-1">
              {getRoleBadge(user.role)}
              <div className="hidden lg:flex flex-col text-right text-xs">
                <span className="font-semibold text-white truncate max-w-[130px]">{user.name}</span>
                <span className="text-slate-300 text-[11px]">{user.state || currentState}</span>
              </div>
              <button
                id="header-logout-btn"
                onClick={onLogout}
                className="p-1.5 text-slate-300 hover:text-red-300 hover:bg-red-500/20 rounded-xl transition border border-transparent hover:border-red-400/40"
                title={t.signOut}
                aria-label={t.signOut}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              id="header-login-btn"
              onClick={onOpenLogin}
              className="px-3.5 py-1.5 rounded-xl bg-teal-600/90 hover:bg-teal-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md border border-teal-400/40 transition backdrop-blur-md"
            >
              <User className="w-3.5 h-3.5" />
              <span>{t.signIn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Floating State / Language Change Notification Banner */}
      {quickNotification && (
        <div className="bg-gradient-to-r from-teal-900/95 via-slate-900/95 to-indigo-900/95 border-t border-teal-400/30 px-4 py-2 text-xs text-center text-teal-100 flex items-center justify-center gap-2 shadow-xl animate-fade-in backdrop-blur-xl">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="font-medium">{quickNotification}</span>
          <button 
            type="button" 
            onClick={() => setQuickNotification(null)}
            className="p-1 hover:bg-white/10 rounded-full text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: SELECT ANY INDIAN LANGUAGE (28+ LANGUAGES ACROSS INDIA)           */}
      {/* ========================================================================= */}
      {isLangModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/20 rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-white animate-scale-in">
            {/* Modal Header */}
            <div className="p-5 bg-gradient-to-r from-slate-950 via-teal-950 to-slate-950 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center border border-amber-400/30">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                    <span>{t.languagesOfIndia}</span>
                    <span className="text-xs font-sans font-normal px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
                      28 Languages
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300">
                    Select your preferred language. All screen content, reminders and voice will adapt.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLangModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input & State Suggestions */}
            <div className="p-4 bg-slate-950/60 border-b border-white/10 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  placeholder="Search by language name or state (e.g. Hindi, Tamil, বাংলা, Assam, etc.)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                />
              </div>

              {/* State Suggestion Chips */}
              {!langSearch && (
                <div className="flex items-center gap-2 flex-wrap text-xs">
                  <span className="text-teal-300 font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> For {currentState}:
                  </span>
                  {suggestedLanguages.map((code) => {
                    const l = ALL_INDIAN_LANGUAGES.find(item => item.code === code);
                    if (!l) return null;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleSelectLanguage(code as SupportedLanguage)}
                        className={`px-3 py-1 rounded-full font-bold transition flex items-center gap-1.5 border ${
                          currentLanguage === code
                            ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
                            : 'bg-white/10 text-white hover:bg-white/20 border-white/20'
                        }`}
                      >
                        <span>{l.nativeLabel}</span>
                        <span className="text-[10px] opacity-80">({l.label})</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Language Grid */}
            <div className="p-4 overflow-y-auto max-h-[50vh] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredLanguages.map((lang) => {
                const isSelected = currentLanguage === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleSelectLanguage(lang.code)}
                    className={`p-3.5 rounded-2xl border text-left transition flex items-center justify-between group backdrop-blur-md ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-white ring-2 ring-amber-400/50 shadow-lg'
                        : 'bg-white/5 hover:bg-white/15 border-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm border ${
                        isSelected 
                          ? 'bg-amber-500 text-slate-950 border-amber-300' 
                          : 'bg-white/10 text-amber-300 border-white/15 group-hover:bg-amber-500/20'
                      }`}>
                        {lang.nativeLabel.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-1.5">
                          <span>{lang.nativeLabel}</span>
                          <span className="text-xs text-slate-300 font-normal">({lang.label})</span>
                        </div>
                        <div className="text-[11px] text-teal-300/80">
                          {lang.region || 'India'}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}

              {filteredLanguages.length === 0 && (
                <div className="col-span-full py-8 text-center text-slate-400">
                  No language found matching "{langSearch}".
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-950 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>All 22 Official 8th Schedule + Regional Indian Languages</span>
              <button
                type="button"
                onClick={() => setIsLangModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: SELECT ANY INDIAN STATE / UNION TERRITORY (36 STATES & UTS)      */}
      {/* ========================================================================= */}
      {isStateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/20 rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-white animate-scale-in">
            {/* Modal Header */}
            <div className="p-5 bg-gradient-to-r from-slate-950 via-teal-950 to-slate-950 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center border border-teal-400/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                    <span>{t.allStatesOfIndia}</span>
                    <span className="text-xs font-sans font-normal px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30">
                      28 States • 8 UTs
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300">
                    Choose your state. Cultural landmarks, festivals, reminders, and regional languages will adjust.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsStateModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="p-4 bg-slate-950/60 border-b border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={stateSearch}
                  onChange={(e) => setStateSearch(e.target.value)}
                  placeholder="Search state or union territory (e.g. Assam, Tamil Nadu, Maharashtra, Punjab, etc.)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50"
                />
              </div>
            </div>

            {/* State Grid */}
            <div className="p-4 overflow-y-auto max-h-[50vh] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredStates.map((st) => {
                const isSelected = currentState === st;
                const config = STATE_TO_LANGUAGES[st];
                const primaryLang = ALL_INDIAN_LANGUAGES.find(l => l.code === config?.primary);
                const info = NER_STATES_INFO[st];

                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleSelectState(st)}
                    className={`p-3.5 rounded-2xl border text-left transition flex items-center justify-between group backdrop-blur-md ${
                      isSelected
                        ? 'bg-teal-500/25 border-teal-400 text-white ring-2 ring-teal-400/50 shadow-lg'
                        : 'bg-white/5 hover:bg-white/15 border-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm border shrink-0 ${
                        isSelected 
                          ? 'bg-teal-500 text-white border-teal-300 shadow' 
                          : 'bg-white/10 text-teal-300 border-white/15 group-hover:bg-teal-500/20'
                      }`}>
                        📍
                      </div>
                      <div className="overflow-hidden">
                        <div className="text-sm font-bold text-white truncate">
                          {st}
                        </div>
                        <div className="text-[11px] text-amber-300 truncate">
                          Language: {primaryLang?.nativeLabel || primaryLang?.label || 'Hindi / English'}
                        </div>
                        {info && (
                          <div className="text-[10px] text-slate-300 truncate">
                            {info.capital}
                          </div>
                        )}
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-7 h-7 rounded-full bg-teal-400 text-slate-950 flex items-center justify-center shrink-0 shadow ml-2">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}

              {filteredStates.length === 0 && (
                <div className="col-span-full py-8 text-center text-slate-400">
                  No state found matching "{stateSearch}".
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-950 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>All 28 Indian States & 8 Union Territories</span>
              <button
                type="button"
                onClick={() => setIsStateModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
