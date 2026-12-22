import React from 'react';
import { 
  X, 
  ShieldCheck, 
  Phone, 
  MapPin, 
  Heart, 
  Stethoscope, 
  Volume2, 
  Printer, 
  AlertTriangle,
  QrCode,
  Calendar,
  Sparkles
} from 'lucide-react';
import { UserProfile, SupportedLanguage } from '../types';
import { speechService } from '../utils/speech';
import { getTranslation } from '../utils/i18n';

interface MedicalIdCardModalProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  currentLanguage?: SupportedLanguage;
}

export const MedicalIdCardModal: React.FC<MedicalIdCardModalProps> = ({
  user,
  isOpen,
  onClose,
  currentLanguage = 'en'
}) => {
  if (!isOpen) return null;

  const t = getTranslation(currentLanguage);

  const handleSpeakMedicalId = () => {
    const speech = `Emergency Medical ID Card. Name: ${user.name}. Age: ${user.age || 74} years old. Blood group: ${user.bloodGroup || 'B+'}. Diagnosis: ${user.diagnosisStage || 'Mild Cognitive Impairment'}. Primary family contact: ${user.caregiverName || 'Priyanka Barua'}, phone: ${user.caregiverPhone || '+91 98765 43211'}. Doctor: ${user.primaryDoctor || 'Dr. L. Jamatia'}, phone: ${user.doctorPhone || '+91 376 230 4500'}. Home address: ${user.fullAddress || user.state}. If found confused or lost, please contact family immediately.`;
    speechService.speak(speech, currentLanguage);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border-2 border-amber-400/40 rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-white animate-scale-in">
        {/* Header Bar */}
        <div className="p-5 bg-gradient-to-r from-red-950 via-slate-950 to-amber-950 border-b border-white/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center border border-red-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-red-500/30 text-red-200 border border-red-400/30">
                  Official Medical & Safe Haven ID
                </span>
                <span className="text-xs text-amber-300 font-semibold">• Sathi Care Certified</span>
              </div>
              <h3 className="text-lg font-bold font-serif text-white mt-0.5">
                Emergency & Orientation Health Card
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Card Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Top Identity Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-white/20 shadow-xl flex flex-col sm:flex-row items-center gap-5">
            <div className="w-24 h-24 rounded-2xl bg-teal-500/20 border-2 border-amber-400/50 flex flex-col items-center justify-center text-4xl shadow-inner shrink-0">
              👴
            </div>
            <div className="space-y-1.5 text-center sm:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="text-2xl font-bold font-serif text-white">{user.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold">
                  Blood: {user.bloodGroup || 'B+'}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {user.age || 74} Years Old • {user.gender || 'Male'} • Spoken Language: {user.language || 'Assamese/English'}
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-950/60 border border-red-400/40 text-red-200 text-xs font-semibold">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span>Diagnosis: {user.diagnosisStage || 'Mild Cognitive Impairment (MCI)'}</span>
              </div>
            </div>
          </div>

          {/* 2 Column Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Primary Caregiver Contact */}
            <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30 space-y-2">
              <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                <span>Primary Family Caregiver</span>
              </div>
              <div className="text-base font-bold text-white">
                {user.caregiverName || 'Priyanka Barua'}
              </div>
              <div className="text-xs text-rose-200">
                {user.caregiverRelation || 'Daughter'}
              </div>
              <div className="pt-2 flex items-center justify-between text-xs text-white">
                <span className="font-mono">{user.caregiverPhone || '+91 98765 43211'}</span>
                <a
                  href={`tel:${user.caregiverPhone || '+919876543211'}`}
                  className="px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-bold text-[11px] flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" /> Call
                </a>
              </div>
            </div>

            {/* Neurologist / Doctor */}
            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-2">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                <Stethoscope className="w-4 h-4 text-indigo-400" />
                <span>Attending Neurologist</span>
              </div>
              <div className="text-base font-bold text-white">
                {user.primaryDoctor || 'Dr. L. Jamatia, MD'}
              </div>
              <div className="text-xs text-indigo-200 line-clamp-1">
                {user.hospital || 'Jorhat Medical College & Neuro Clinic'}
              </div>
              <div className="pt-2 flex items-center justify-between text-xs text-white">
                <span className="font-mono">{user.doctorPhone || '+91 376 230 4500'}</span>
                <a
                  href={`tel:${user.doctorPhone || '+913762304500'}`}
                  className="px-2.5 py-1 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-[11px] flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" /> Doctor
                </a>
              </div>
            </div>
          </div>

          {/* Residence & Safe Address */}
          <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-400/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Safe Residence & Return Address</span>
            </div>
            <p className="text-sm text-white font-medium">
              {user.fullAddress || 'House #14, Green Tea Estate Enclave, Tarajan, Jorhat, Assam - 785001'}
            </p>
            <div className="text-xs text-slate-300">
              District: {user.district || 'Jorhat'} • State: {user.state} • Safe Zone Geo-fenced
            </div>
          </div>

          {/* Allergies & Special Instructions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-xs text-red-300 font-bold uppercase tracking-wider">Medical Allergies</span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(user.allergies && user.allergies.length > 0 ? user.allergies : ['Seasonal Pollen', 'Penicillin']).map((alg, i) => (
                  <span key={i} className="px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-200 border border-red-500/40 text-xs font-semibold">
                    {alg}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-xs text-teal-300 font-bold uppercase tracking-wider">Orientation & Care Notes</span>
              <p className="text-xs text-slate-200 leading-relaxed">
                {user.specialNotes || 'Prefers gentle voice prompts. In case of confusion, offer a cup of warm tea and call daughter.'}
              </p>
            </div>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="p-5 bg-slate-950 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSpeakMedicalId}
            className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition shadow-lg"
          >
            <Volume2 className="w-4 h-4 text-amber-300" />
            <span>Read ID Card Aloud</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
