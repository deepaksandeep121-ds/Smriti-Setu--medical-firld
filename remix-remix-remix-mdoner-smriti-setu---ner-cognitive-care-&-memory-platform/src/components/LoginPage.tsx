import React, { useState, useEffect, useRef } from 'react';
import { 
  KeyRound, 
  ShieldCheck, 
  Sparkles, 
  Heart, 
  Stethoscope, 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  RefreshCw, 
  Info,
  MapPin,
  Smartphone,
  Fingerprint,
  Lock,
  User,
  Eye,
  EyeOff,
  Bell,
  Copy,
  Check,
  X,
  MessageSquare
} from 'lucide-react';
import { NERState, UserProfile, UserRole } from '../types';
import { NER_STATES_INFO } from '../data/nerData';
import { speechService } from '../utils/speech';
import { chimeSynth } from '../utils/audioSynth';

interface LoginPageProps {
  onLoginSuccess: (user: UserProfile) => void;
  onCancel?: () => void;
}

type AuthMode = 'password' | 'otp';

interface IncomingOtpNotification {
  id: string;
  phone: string;
  otp: string;
  timestamp: string;
  role: UserRole;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onCancel }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('elderly');
  const [authMode, setAuthMode] = useState<AuthMode>('password');
  
  // Username & Password state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [doctorRegNo, setDoctorRegNo] = useState('MCI/NER-NEURO-7842');
  const [doctorInstitution, setDoctorInstitution] = useState('NEIGRIHMS Shillong & GMC');

  // Mobile & OTP state
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [selectedState, setSelectedState] = useState<NERState>('Assam');
  const [selectedDistrict, setSelectedDistrict] = useState('Jorhat');
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState<number>(74);
  const [caregiverPhone, setCaregiverPhone] = useState('+91 98765 43211');
  
  // Status states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [demoOtpHint, setDemoOtpHint] = useState<string | null>(null);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Phone OTP Push Notification Banner State
  const [incomingNotification, setIncomingNotification] = useState<IncomingOtpNotification | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Update district list when state changes
  useEffect(() => {
    const stateObj = NER_STATES_INFO[selectedState];
    if (stateObj && stateObj.majorCities.length > 0) {
      setSelectedDistrict(stateObj.majorCities[0]);
    }
  }, [selectedState]);

  // Timer countdown for OTP
  useEffect(() => {
    let interval: any;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Clear errors when switching roles or modes
  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    setErrorMessage('');
    // Set role defaults for convenience
    if (role === 'elderly') {
      setUsername('elder123');
      setPassword('password123');
      setPhone('9876543210');
      setSelectedState('Assam');
      setSelectedDistrict('Jorhat');
      setAge(74);
    } else if (role === 'doctor') {
      setUsername('dr_jamatia');
      setPassword('doctorpass');
      setDoctorRegNo('MCI/NER-NEURO-7842');
      setPhone('9876543212');
      setSelectedState('Meghalaya');
      setSelectedDistrict('East Khasi Hills (Shillong)');
      setAge(34); // Youth doctor age (between 25 and 50)
    } else if (role === 'caregiver') {
      setUsername('priyanka');
      setPassword('password123');
      setPhone('9876543211');
      setAge(42);
    } else if (role === 'admin') {
      setUsername('admin');
      setPassword('adminpass');
      setPhone('9876543213');
      setAge(45);
    }
  };

  // 1. Submit Username & Password Login
  const handlePasswordLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!username.trim()) {
      setErrorMessage('Please enter your username or ID');
      return;
    }
    if (!password.trim()) {
      setErrorMessage('Please enter your password');
      return;
    }

    if (selectedRole === 'doctor') {
      if (age < 25 || age > 50) {
        setErrorMessage('Doctor age must be within youth medical clinician range (25 to 50 years old)');
        return;
      }
    }

    setErrorMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
          role: selectedRole,
          state: selectedState,
          district: selectedDistrict,
          doctorRegNo: selectedRole === 'doctor' ? doctorRegNo : undefined,
          doctorInstitution: selectedRole === 'doctor' ? doctorInstitution : undefined,
          doctorAge: selectedRole === 'doctor' ? age : undefined,
          elderName: selectedRole === 'elderly' ? fullName || 'Bhaben Barua' : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      chimeSynth.playSuccessChord();
      speechService.speak(`Welcome ${data.user?.name || 'to Smriti Setu'}. Access granted.`);
      onLoginSuccess(data.user);
    } catch (err: any) {
      setErrorMessage(err.message || 'Invalid username or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Request OTP on Phone with Realistic Push Notification
  const handleSendOtp = async (overridePhone?: string, roleOverride?: UserRole) => {
    const targetPhone = overridePhone || phone;
    const cleanPhone = targetPhone.replace(/\D/g, '');

    if (cleanPhone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number');
      return;
    }

    setErrorMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, role: roleOverride || selectedRole }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send OTP');
      }

      const receivedOtp = data.demoOtp || '123456';
      setDemoOtpHint(receivedOtp);
      setStep('otp');
      setTimer(60);
      setCanResend(false);

      // Trigger realistic Phone Incoming SMS / Push Notification Banner
      const notifObj: IncomingOtpNotification = {
        id: `notif_${Date.now()}`,
        phone: cleanPhone,
        otp: receivedOtp,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        role: roleOverride || selectedRole,
      };
      setIncomingNotification(notifObj);

      // Play soft incoming message chime
      chimeSynth.playCheerChime();

      // Trigger Web Notification API if permitted
      if (typeof window !== 'undefined' && 'Notification' in window) {
        if (Notification.permission === 'granted') {
          new Notification('MDoNER Smriti Setu - Verification Code', {
            body: `Your OTP for +91 ${cleanPhone} is ${receivedOtp}. Valid for 5 minutes.`,
            icon: '/favicon.ico',
          });
        } else if (Notification.permission !== 'denied') {
          Notification.requestPermission().then((perm) => {
            if (perm === 'granted') {
              new Notification('MDoNER Smriti Setu - Verification Code', {
                body: `Your OTP for +91 ${cleanPhone} is ${receivedOtp}. Valid for 5 minutes.`,
              });
            }
          });
        }
      }

      // Voice announcement of incoming OTP
      speechService.speak(
        `New message received on phone +91 ${cleanPhone}. Your OTP verification code is ${receivedOtp.split('').join(' ')}.`
      );
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Verify OTP
  const handleVerifyOtp = async (inputOtp?: string) => {
    const enteredOtp = inputOtp || otpValues.join('');
    if (enteredOtp.length !== 6) {
      setErrorMessage('Please enter complete 6-digit OTP');
      return;
    }

    setErrorMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: phone.replace(/\D/g, ''),
          otp: enteredOtp,
          selectedRole,
          patientProfile: {
            name: fullName || (selectedRole === 'elderly' ? 'Bhaben Barua' : selectedRole === 'doctor' ? 'Dr. L. Jamatia, MD' : 'User'),
            age: age || 74,
            state: selectedState,
            district: selectedDistrict,
            language: 'en',
            caregiverPhone,
          }
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Verification failed');
      }

      chimeSynth.playSuccessChord();
      speechService.speak(`Welcome ${data.user?.name || 'to Smriti Setu'}. Opening your platform.`);
      onLoginSuccess(data.user);
    } catch (err: any) {
      setErrorMessage(err.message || 'Invalid OTP. Please check and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle OTP digit entry
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste
      const pasted = value.slice(0, 6).split('');
      const newOtp = [...otpValues];
      pasted.forEach((char, i) => {
        if (i < 6) newOtp[i] = char;
      });
      setOtpValues(newOtp);
      if (pasted.length === 6) {
        handleVerifyOtp(pasted.join(''));
      }
      return;
    }

    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }

    // Auto verify if all filled
    if (newOtp.every(d => d !== '') && newOtp.join('').length === 6) {
      handleVerifyOtp(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Auto-fill from incoming notification
  const handleAutoFillFromNotification = (otpCode: string) => {
    const splitDigits = otpCode.split('').slice(0, 6);
    setOtpValues(splitDigits);
    handleVerifyOtp(otpCode);
  };

  // Copy code to clipboard
  const handleCopyCode = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  // Quick Preset Credentials Fillers
  const fillElderCredentials = () => {
    setSelectedRole('elderly');
    setAuthMode('password');
    setUsername('elder123');
    setPassword('password123');
    setSelectedState('Assam');
    setSelectedDistrict('Jorhat');
  };

  const fillDoctorCredentials = () => {
    setSelectedRole('doctor');
    setAuthMode('password');
    setUsername('dr_jamatia');
    setPassword('doctorpass');
    setDoctorRegNo('MCI/NER-NEURO-7842');
    setSelectedState('Meghalaya');
    setSelectedDistrict('East Khasi Hills (Shillong)');
  };

  const fillCaregiverCredentials = () => {
    setSelectedRole('caregiver');
    setAuthMode('password');
    setUsername('priyanka');
    setPassword('password123');
    setSelectedState('Assam');
  };

  const fillAdminCredentials = () => {
    setSelectedRole('admin');
    setAuthMode('password');
    setUsername('admin');
    setPassword('adminpass');
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center p-4 sm:p-6 relative">
      
      {/* ----------------- REALISTIC PHONE INCOMING NOTIFICATION BANNER ----------------- */}
      {incomingNotification && (
        <div 
          id="incoming-phone-otp-notification"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4 animate-in slide-in-from-top-6 duration-300"
        >
          <div className="bg-slate-900/95 text-white backdrop-blur-2xl rounded-2xl shadow-2xl border-2 border-teal-400/70 p-4 shadow-teal-950/80">
            {/* Header: OS Message style */}
            <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
              <div className="flex items-center gap-2 text-teal-300 font-semibold">
                <div className="w-5 h-5 rounded-md bg-teal-500 flex items-center justify-center text-white text-[11px] shadow">
                  💬
                </div>
                <span>Phone Notification • Messages (SMS)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                <span>{incomingNotification.timestamp}</span>
                <button
                  type="button"
                  onClick={() => setIncomingNotification(null)}
                  className="text-slate-400 hover:text-white p-0.5 rounded-md transition"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Notification Body */}
            <div className="py-2.5 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-400/40 flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-teal-200">
                  MDoNER Smriti Setu • +91 {incomingNotification.phone}
                </div>
                <div className="text-sm font-medium text-slate-100 mt-0.5">
                  Your verification code is{' '}
                  <span className="font-mono font-extrabold text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded border border-amber-400/40 text-base">
                    {incomingNotification.otp}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Valid for 5 minutes. Do not share with anyone.
                </div>
              </div>
            </div>

            {/* Interactive Actions in Notification */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                id="copy-otp-from-notif-btn"
                onClick={() => handleCopyCode(incomingNotification.otp)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 font-semibold transition flex items-center gap-1.5 border border-white/10"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{isCopied ? 'Copied!' : 'Copy Code'}</span>
              </button>

              <button
                type="button"
                id="autofill-otp-from-notif-btn"
                onClick={() => handleAutoFillFromNotification(incomingNotification.otp)}
                className="px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold transition flex items-center gap-1.5 shadow-md border border-teal-400/50"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Auto-Fill & Verify</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Login Card */}
      <div className="w-full max-w-2xl bg-slate-900/65 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden text-white">
        
        {/* Top MDoNER Flag & Portal Bar */}
        <div className="bg-slate-950/80 px-6 py-4 text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 flex items-center justify-center text-white font-bold text-lg shadow-md border border-teal-400/40 backdrop-blur-md">
              SS
            </div>
            <div>
              <div className="text-xs text-amber-400 font-semibold tracking-wide uppercase">
                Ministry of Development of North Eastern Region (MDoNER)
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white font-serif">
                Smriti Setu Portal Login
              </h2>
            </div>
          </div>
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-[11px] text-teal-300 font-mono">NER Digital Health Mission</span>
            <span className="text-[10px] text-slate-300">Username & Mobile OTP Access</span>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8">
          {errorMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-red-500/20 border border-red-400/50 text-red-200 text-sm flex items-start gap-2.5 backdrop-blur-md animate-in fade-in">
              <Info className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* 1. ROLE SELECTION */}
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-teal-200 mb-2.5">
              1. Select Your Role
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Elder */}
              <button
                type="button"
                id="role-select-elderly"
                onClick={() => handleRoleChange('elderly')}
                className={`p-4 rounded-2xl border text-left transition flex items-center gap-3.5 backdrop-blur-md ${
                  selectedRole === 'elderly'
                    ? 'border-emerald-400 bg-emerald-500/25 shadow-lg text-white ring-2 ring-emerald-400/50'
                    : 'border-white/15 hover:border-white/30 bg-white/5 text-slate-200'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center border border-emerald-400/40 shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Elder / Patient</div>
                  <div className="text-xs text-emerald-200">Username, Password or Phone OTP</div>
                </div>
              </button>

              {/* Doctor */}
              <button
                type="button"
                id="role-select-doctor"
                onClick={() => handleRoleChange('doctor')}
                className={`p-4 rounded-2xl border text-left transition flex items-center gap-3.5 backdrop-blur-md ${
                  selectedRole === 'doctor'
                    ? 'border-indigo-400 bg-indigo-500/25 shadow-lg text-white ring-2 ring-indigo-400/50'
                    : 'border-white/15 hover:border-white/30 bg-white/5 text-slate-200'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-500/30 text-indigo-300 flex items-center justify-center border border-indigo-400/40 shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Doctor / Neurologist</div>
                  <div className="text-xs text-indigo-200">Medical ID & Password Portal</div>
                </div>
              </button>
            </div>
          </div>

          {/* 2. AUTHENTICATION MODE TOGGLE (Username & Password vs Phone OTP) */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-teal-200">
                2. Choose Login Method
              </label>
              <span className="text-[11px] text-teal-300 font-medium">
                {selectedRole === 'elderly' ? '👵 Elder Login' : selectedRole === 'doctor' ? '🩺 Doctor Login' : 'User Login'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
              <button
                type="button"
                id="auth-mode-password-btn"
                onClick={() => { setAuthMode('password'); setErrorMessage(''); }}
                className={`py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition ${
                  authMode === 'password'
                    ? 'bg-teal-600 text-white shadow-md border border-teal-400/50'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Lock className="w-4 h-4 text-teal-300" />
                <span>Username & Password</span>
              </button>

              <button
                type="button"
                id="auth-mode-otp-btn"
                onClick={() => { setAuthMode('otp'); setErrorMessage(''); }}
                className={`py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition ${
                  authMode === 'otp'
                    ? 'bg-teal-600 text-white shadow-md border border-teal-400/50'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Smartphone className="w-4 h-4 text-teal-300" />
                <span>Mobile Number OTP</span>
              </button>
            </div>
          </div>

          {/* 3. AUTH FORM BODY */}
          {authMode === 'password' ? (
            /* ---------------- USERNAME & PASSWORD FORM ---------------- */
            <form onSubmit={handlePasswordLogin} className="space-y-4 animate-in fade-in">
              {/* Username field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-teal-200 mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-teal-400" />
                  {selectedRole === 'elderly' 
                    ? 'Elder Username or Patient ID' 
                    : selectedRole === 'doctor' 
                    ? 'Doctor Username / Medical Registration ID' 
                    : 'Username'}
                </label>
                <div className="relative">
                  <input
                    id="login-username-input"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={
                      selectedRole === 'elderly'
                        ? 'e.g. elder123 or bhaben_barua'
                        : selectedRole === 'doctor'
                        ? 'e.g. dr_jamatia or doctor123'
                        : 'Enter username'
                    }
                    className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white text-base font-medium focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none placeholder:text-slate-400 backdrop-blur-md"
                  />
                </div>
              </div>

              {/* Password field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-teal-200 mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-teal-400" />
                    Password
                  </span>
                  <span className="text-[11px] text-slate-400 font-normal">
                    {selectedRole === 'doctor' ? 'Secure Doctor Portal Key' : 'Elder Security PIN / Password'}
                  </span>
                </label>
                <div className="relative">
                  <input
                    id="login-password-input"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      selectedRole === 'doctor' 
                        ? 'Enter doctor password (demo: doctorpass)' 
                        : 'Enter password (demo: password123)'
                    }
                    className="w-full px-4 py-3 pr-11 rounded-xl border border-white/20 bg-white/10 text-white text-base font-medium focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none placeholder:text-slate-400 backdrop-blur-md"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Doctor Registration No., Hospital & Youth Age (If Doctor) */}
              {selectedRole === 'doctor' && (
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-indigo-200 mb-1">
                        MCI / State Medical Reg No.
                      </label>
                      <input
                        type="text"
                        value={doctorRegNo}
                        onChange={(e) => setDoctorRegNo(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-indigo-400/30 bg-indigo-950/30 text-white text-xs font-mono outline-none"
                        placeholder="MCI/NER-NEURO-7842"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-indigo-200 mb-1">
                        Medical Hospital / Institute
                      </label>
                      <input
                        type="text"
                        value={doctorInstitution}
                        onChange={(e) => setDoctorInstitution(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-indigo-400/30 bg-indigo-950/30 text-white text-xs outline-none"
                        placeholder="NEIGRIHMS Shillong"
                      />
                    </div>
                  </div>

                  {/* Doctor Youth Age Input (Strictly 25 to 50) */}
                  <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-400/30 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold uppercase tracking-wider text-indigo-200">
                        Doctor Age (Youth Medical Practitioner)
                      </label>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                        Youth: 25–50 Years Only
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={25}
                        max={50}
                        value={age >= 25 && age <= 50 ? age : 34}
                        onChange={(e) => setAge(Number(e.target.value))}
                        className="flex-1 accent-indigo-400 cursor-pointer"
                      />
                      <div className="px-3 py-1 bg-white/10 rounded-lg border border-white/20 text-white text-xs font-bold font-mono min-w-16 text-center">
                        {age} yrs
                      </div>
                    </div>
                    <p className="text-[11px] text-indigo-300/80">
                      Doctor clinician age is strictly between 25 and 50 years.
                    </p>
                  </div>
                </div>
              )}

              {/* State and District Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-teal-200 mb-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-teal-400" />
                    State
                  </label>
                  <select
                    id="login-state-select"
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value as NERState)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white text-sm font-medium focus:ring-2 focus:ring-teal-400 focus:bg-slate-900 outline-none backdrop-blur-md"
                  >
                    {Object.keys(NER_STATES_INFO).map((st) => (
                      <option key={st} value={st} className="bg-slate-900 text-white">{st}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-teal-200 mb-1">
                    District
                  </label>
                  <input
                    type="text"
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white text-sm font-medium focus:ring-2 focus:ring-teal-400 focus:bg-slate-900 outline-none backdrop-blur-md"
                    placeholder="Enter district or city"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="password-login-submit-btn"
                type="submit"
                disabled={isLoading || !username.trim() || !password.trim()}
                className="w-full mt-2 py-3.5 px-6 rounded-2xl bg-teal-600 hover:bg-teal-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold text-base shadow-lg border border-teal-400/40 hover:shadow-teal-900/40 transition flex items-center justify-center gap-2 backdrop-blur-md"
              >
                {isLoading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-amber-300" />
                    <span>
                      {selectedRole === 'elderly' 
                        ? 'Login as Elder' 
                        : selectedRole === 'doctor' 
                        ? 'Login as Doctor' 
                        : `Login as ${selectedRole}`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* ---------------- MOBILE PHONE NUMBER + OTP FORM ---------------- */
            step === 'phone' ? (
              <div className="space-y-4 animate-in fade-in">
                {/* State and District */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-200 mb-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-teal-400" />
                      State
                    </label>
                    <select
                      id="otp-login-ner-state"
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value as NERState)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white text-sm font-medium focus:ring-2 focus:ring-teal-400 focus:bg-slate-900 outline-none backdrop-blur-md"
                    >
                      {Object.keys(NER_STATES_INFO).map((st) => (
                        <option key={st} value={st} className="bg-slate-900 text-white">{st}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-teal-200 mb-1">
                      District
                    </label>
                    <input
                      id="otp-login-district-input"
                      type="text"
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white text-sm font-medium focus:ring-2 focus:ring-teal-400 focus:bg-slate-900 outline-none backdrop-blur-md"
                      placeholder="Enter district"
                    />
                  </div>
                </div>

                {/* Mobile Number Entry */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-teal-200 mb-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Smartphone className="w-3.5 h-3.5 text-teal-400" />
                      Mobile Phone Number
                    </span>
                    <span className="text-[11px] text-teal-300 font-normal">
                      OTP will be sent directly with instant notification
                    </span>
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="px-3.5 py-3 rounded-xl border border-white/20 bg-white/10 text-slate-200 font-semibold text-sm flex items-center gap-1.5 shrink-0 backdrop-blur-md">
                      <span>🇮🇳</span>
                      <span>+91</span>
                    </div>
                    <input
                      id="login-mobile-number-input"
                      type="tel"
                      maxLength={10}
                      placeholder="Enter 10-digit phone (e.g. 9876543210)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white text-base font-medium tracking-wider focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none placeholder:text-slate-400 placeholder:tracking-normal backdrop-blur-md"
                    />
                  </div>
                </div>

                {/* Submit Send OTP Button */}
                <button
                  id="send-otp-submit-btn"
                  type="button"
                  onClick={() => handleSendOtp()}
                  disabled={isLoading || phone.length < 10}
                  className="w-full py-3.5 px-6 rounded-2xl bg-teal-600 hover:bg-teal-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold text-base shadow-lg border border-teal-400/40 hover:shadow-teal-900/40 transition flex items-center justify-center gap-2 backdrop-blur-md"
                >
                  {isLoading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Bell className="w-4 h-4 text-amber-300" />
                      <span>Send OTP with Phone Notification</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            ) : (
              /* OTP Verification Screen */
              <div className="space-y-5 animate-in fade-in">
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-300 border border-teal-400/40 flex items-center justify-center mx-auto shadow-inner backdrop-blur-md">
                    <KeyRound className="w-6 h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Enter Verification Code
                  </h3>
                  <p className="text-xs text-slate-300">
                    Sent via SMS Notification to <span className="font-semibold text-teal-200">+91 {phone}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep('phone')}
                    className="text-xs text-teal-400 hover:underline font-medium"
                  >
                    Change phone number
                  </button>
                </div>

                {/* Live Notification Indicator */}
                {demoOtpHint && (
                  <div className="p-3 rounded-2xl bg-teal-500/20 border border-teal-400/40 text-xs text-teal-200 flex items-center justify-between backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Notification OTP: <strong className="font-mono text-white text-sm bg-white/10 px-2 py-0.5 rounded">{demoOtpHint}</strong></span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAutoFillFromNotification(demoOtpHint)}
                      className="px-2.5 py-1 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-[11px] font-bold transition border border-teal-400/40"
                    >
                      Auto-Fill Code
                    </button>
                  </div>
                )}

                {/* 6 Digit Input Boxes */}
                <div>
                  <label className="block text-center text-xs font-semibold text-slate-300 mb-3">
                    Enter 6-digit Code
                  </label>
                  <div className="flex justify-center gap-2 sm:gap-3">
                    {otpValues.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => { otpInputRefs.current[idx] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        className="w-11 h-14 sm:w-13 sm:h-16 text-center text-2xl font-bold rounded-xl border-2 border-white/25 bg-white/10 text-white focus:border-teal-400 focus:bg-white/20 outline-none shadow-inner backdrop-blur-md transition"
                      />
                    ))}
                  </div>
                </div>

                {/* Verify Button */}
                <button
                  id="verify-otp-submit-btn"
                  type="button"
                  onClick={() => handleVerifyOtp()}
                  disabled={isLoading || otpValues.join('').length !== 6}
                  className="w-full py-3.5 px-6 rounded-2xl bg-teal-600 hover:bg-teal-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold text-base shadow-lg border border-teal-400/40 transition flex items-center justify-center gap-2 backdrop-blur-md"
                >
                  {isLoading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      <span>Verify & Enter Smriti Setu</span>
                    </>
                  )}
                </button>

                {/* Resend Timer */}
                <div className="text-center text-xs text-slate-400">
                  {timer > 0 ? (
                    <span>Resend OTP in <strong className="text-slate-200">{timer}s</strong></span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSendOtp()}
                      className="text-teal-400 font-bold hover:underline"
                    >
                      Resend OTP with notification
                    </button>
                  )}
                </div>
              </div>
            )
          )}

          {/* 4. FAST 1-CLICK CREDENTIALS HELPERS */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center justify-between">
              <span>Quick Test Logins (Click to Autofill)</span>
              <span className="text-teal-400">Username & Password Ready</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Elder Autofill */}
              <button
                type="button"
                id="quick-fill-elder-btn"
                onClick={fillElderCredentials}
                className={`p-3 rounded-xl border text-left transition flex items-center justify-between backdrop-blur-md ${
                  selectedRole === 'elderly' && authMode === 'password'
                    ? 'border-emerald-400/60 bg-emerald-950/40 shadow-md'
                    : 'border-emerald-500/20 bg-emerald-950/20 hover:bg-emerald-900/30'
                }`}
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/30 text-emerald-200 flex items-center justify-center font-bold text-sm shrink-0">
                    👵
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold text-emerald-100 truncate">Elder: elder123</div>
                    <div className="text-[10px] text-emerald-300 truncate">Pass: password123 • Bhaben Barua</div>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-300 font-bold bg-emerald-500/20 px-2.5 py-1 rounded-md border border-emerald-400/30">
                  Autofill
                </span>
              </button>

              {/* Doctor Autofill */}
              <button
                type="button"
                id="quick-fill-doctor-btn"
                onClick={fillDoctorCredentials}
                className={`p-3 rounded-xl border text-left transition flex items-center justify-between backdrop-blur-md ${
                  selectedRole === 'doctor' && authMode === 'password'
                    ? 'border-indigo-400/60 bg-indigo-950/40 shadow-md'
                    : 'border-indigo-500/20 bg-indigo-950/20 hover:bg-indigo-900/30'
                }`}
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/30 text-indigo-200 flex items-center justify-center font-bold text-sm shrink-0">
                    🩺
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold text-indigo-100 truncate">Doctor: dr_jamatia</div>
                    <div className="text-[10px] text-indigo-300 truncate">Pass: doctorpass • Youth Neurologist (Age 34)</div>
                  </div>
                </div>
                <span className="text-[10px] text-indigo-300 font-bold bg-indigo-500/20 px-2.5 py-1 rounded-md border border-indigo-400/30">
                  Autofill
                </span>
              </button>
            </div>
          </div>

          {/* Ayushman Bharat ABHA Health ID Badge */}
          <div className="mt-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs text-slate-300 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Fingerprint className="w-4 h-4 text-teal-400" />
              <span>Ayushman Bharat Digital Health Mission (ABHA) Linked</span>
            </div>
            <span className="text-emerald-300 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Verified Secure
            </span>
          </div>

          {/* Cancel button if modal */}
          {onCancel && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={onCancel}
                className="text-xs text-slate-400 hover:text-white underline"
              >
                Return to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
