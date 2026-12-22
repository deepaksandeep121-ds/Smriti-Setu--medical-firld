export type UserRole = 'elderly' | 'caregiver' | 'doctor' | 'admin';

// All 28 States & 8 Union Territories of India
export type NERState = 
  | 'Andhra Pradesh'
  | 'Arunachal Pradesh'
  | 'Assam'
  | 'Bihar'
  | 'Chhattisgarh'
  | 'Goa'
  | 'Gujarat'
  | 'Haryana'
  | 'Himachal Pradesh'
  | 'Jharkhand'
  | 'Karnataka'
  | 'Kerala'
  | 'Madhya Pradesh'
  | 'Maharashtra'
  | 'Manipur'
  | 'Meghalaya'
  | 'Mizoram'
  | 'Nagaland'
  | 'Odisha'
  | 'Punjab'
  | 'Rajasthan'
  | 'Sikkim'
  | 'Tamil Nadu'
  | 'Telangana'
  | 'Tripura'
  | 'Uttar Pradesh'
  | 'Uttarakhand'
  | 'West Bengal'
  | 'Andaman and Nicobar Islands'
  | 'Chandigarh'
  | 'Dadra and Nagar Haveli and Daman and Diu'
  | 'Delhi (NCT)'
  | 'Jammu and Kashmir'
  | 'Ladakh'
  | 'Lakshadweep'
  | 'Puducherry';

// All Major Languages of India (22 Scheduled + Regional/Northeast Languages)
export type SupportedLanguage = 
  | 'en'       // English
  | 'hi'       // Hindi हिन्दी
  | 'as'       // Assamese অসমীয়া
  | 'bn'       // Bengali বাংলা
  | 'brx'      // Bodo बड़ो
  | 'doi'      // Dogri डोगरी
  | 'gu'       // Gujarati ગુજરાતી
  | 'kn'       // Kannada ಕನ್ನಡ
  | 'ks'       // Kashmiri कॉशुर / کٲشُر
  | 'kok'      // Konkani कोंकणी
  | 'mai'      // Maithili मैथिली
  | 'ml'       // Malayalam മലയാളം
  | 'mni'      // Manipuri / Meitei ꯃꯤꯇꯩꯂꯣꯟ / মণিপুরী
  | 'mr'       // Marathi मराठी
  | 'ne'       // Nepali नेपाली
  | 'or'       // Odia ଓଡ଼ିଆ
  | 'pa'       // Punjabi ਪੰਜਾਬੀ
  | 'sa'       // Sanskrit संस्कृतम्
  | 'sat'      // Santali ᱥᱟᱱᱛᱟᱲᱤ
  | 'sd'       // Sindhi सिन्धी / سنڌي
  | 'ta'       // Tamil தமிழ்
  | 'te'       // Telugu తెలుగు
  | 'ur'       // Urdu اُردُو
  | 'kha'      // Khasi Ka Ktien Khasi
  | 'grt'      // Garo A·chik Ku·sik
  | 'lus'      // Mizo Mizo ṭawng
  | 'kok_borok'// Kokborok Kokborok
  | 'nag';     // Nagamese Nagamese

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  script: string;
  region?: string;
  speechCode?: string;
}

export interface UserAlarm {
  id: string;
  title: string;
  nativeTitle?: string;
  time: string; // "HH:MM" 24hr format e.g. "07:30"
  period?: 'morning' | 'afternoon' | 'evening' | 'night';
  category: 'tea_prayer' | 'medication' | 'games' | 'walk_rest' | 'meal' | 'custom';
  isEnabled: boolean;
  repeatDays: ('Everyday' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[];
  soundType: 'temple_bell' | 'gentle_chime' | 'flute' | 'wake_gong' | 'soothing_chord';
  voiceAnnouncement: boolean;
  voiceMessage?: string;
  icon?: string;
  snoozedUntil?: number | null; // timestamp
}

export interface TimerPreset {
  id: string;
  label: string;
  nativeLabel: string;
  seconds: number;
  icon: string;
  category: 'tea' | 'rest' | 'exercise' | 'reading' | 'nap' | 'custom';
}

export interface UserProfile {
  phone: string;
  username?: string;
  role: UserRole;
  name: string;
  age?: number;
  gender?: string;
  bloodGroup?: string;
  state: NERState | string;
  district?: string;
  language?: SupportedLanguage | string;
  caregiverName?: string;
  caregiverPhone?: string;
  caregiverRelation?: string;
  diagnosisStage?: string;
  avatar?: string;
  homeTown?: string;
  fullAddress?: string;
  primaryDoctor?: string;
  doctorPhone?: string;
  doctorAge?: number; // Youth medical clinician age bracket: strictly 25 to 50
  hospital?: string;
  emergencyContact?: string;
  interests?: string[];
  allergies?: string[];
  dailyRoutineSummary?: string;
  specialNotes?: string;
  designation?: string;
  institution?: string;
  registrationNo?: string;
  department?: string;
  patientName?: string;
  patientAge?: number;
  patientId?: string;
  relationship?: string;
}

export interface MemoryVaultItem {
  id: string;
  title: string;
  category: 'family' | 'place' | 'festival' | 'youth' | 'hobby' | 'spiritual';
  image: string;
  caption: string;
  dateOrEra?: string;
  location?: string;
  audioPrompt?: string;
  promptQuestion?: string;
  answers?: string[];
}

export interface MedicationReminder {
  id: string;
  name: string;
  dosage: string;
  time: string;
  period: 'Morning' | 'Afternoon' | 'Evening' | 'Night';
  taken: boolean;
  notes?: string;
  color: string;
}

export interface CognitiveGameSession {
  gameId: string;
  gameName: string;
  score: number;
  maxScore: number;
  accuracy: number;
  durationSeconds: number;
  timestamp: string;
  completed: boolean;
  difficulty: 'gentle' | 'moderate' | 'challenging';
}

export interface AccessibilitySettings {
  fontSize: 'standard' | 'large' | 'extralarge';
  highContrast: boolean;
  voiceGuidance: boolean;
  hapticFeedback: boolean;
  simplifiedMode: boolean;
}

export interface ClinicalCognitiveReport {
  compositeCognitiveScore: number;
  statusCategory: string;
  domainBreakdown: {
    visualMemory: number;
    executiveFunction: number;
    spatialOrientation: number;
    auditoryAttention: number;
  };
  clinicalObservation: string;
  caregiverGuidance: string[];
  recommendedGames: string[];
  generatedAt: string;
}
