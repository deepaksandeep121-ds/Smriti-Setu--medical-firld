import React, { useState } from 'react';
import { 
  Stethoscope, 
  Users, 
  BrainCircuit, 
  Search, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  Activity, 
  TrendingUp, 
  Calendar,
  Download,
  AlertCircle
} from 'lucide-react';
import { UserProfile } from '../types';

interface DoctorClinicalPortalProps {
  user: UserProfile | null;
}

export const DoctorClinicalPortal: React.FC<DoctorClinicalPortalProps> = ({ user }) => {
  const [selectedPatientId, setSelectedPatientId] = useState('p1');

  const patients = [
    {
      id: 'p1',
      name: 'Bhaben Barua',
      age: 74,
      state: 'Assam',
      district: 'Jorhat',
      stage: 'Mild Cognitive Impairment (MCI)',
      mmseScore: 24, // out of 30
      mocaScore: 22, // out of 30
      recentGameAccuracy: 92,
      lastActive: 'Today, 09:15 AM',
      adherence: 98,
      riskTrend: 'Stable / Improving',
      notes: 'Engages well with Assamese tea garden reminiscence stimuli. Good executive sequencing for morning tea and medications.'
    },
    {
      id: 'p2',
      name: 'Lalmuana Sailo',
      age: 78,
      state: 'Mizoram',
      district: 'Aizawl',
      stage: 'Early Dementia - Amnestic',
      mmseScore: 21,
      mocaScore: 19,
      recentGameAccuracy: 78,
      lastActive: 'Yesterday',
      adherence: 90,
      riskTrend: 'Needs Routine Anchors',
      notes: 'Responds warmly to Cheraw bamboo rhythmic patterns. Caregiver advised to maintain daily photo album prompts.'
    },
    {
      id: 'p3',
      name: 'Tongbram Ibohal Singh',
      age: 71,
      state: 'Manipur',
      district: 'Imphal West',
      stage: 'Mild Cognitive Impairment',
      mmseScore: 26,
      mocaScore: 24,
      recentGameAccuracy: 95,
      lastActive: '2 hrs ago',
      adherence: 100,
      riskTrend: 'Robust & Active',
      notes: 'High spatial orientation recall for Loktak Lake and Kangla Fort. Continue bi-weekly cognitive games.'
    },
    {
      id: 'p4',
      name: 'Dr. (Retd.) K. Lyngdoh',
      age: 82,
      state: 'Meghalaya',
      district: 'East Khasi Hills (Shillong)',
      stage: 'Moderate Dementia',
      mmseScore: 18,
      mocaScore: 15,
      recentGameAccuracy: 65,
      lastActive: '3 days ago',
      adherence: 84,
      riskTrend: 'Attention Required',
      notes: 'Recommending ASHA home visit in Shillong for direct caregiver assistance and simplified 4-card memory game mode.'
    }
  ];

  const currentPatient = patients.find(p => p.id === selectedPatientId) || patients[0];
  const doctorAge = user?.doctorAge || (user?.age && user.age >= 25 && user.age <= 50 ? user.age : 34);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Banner (Frosted Glass) */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 text-white shadow-2xl flex flex-wrap items-center justify-between gap-4 border border-white/20">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold backdrop-blur-md border border-white/15">
              <Stethoscope className="w-4 h-4 text-indigo-300" />
              <span>MDoNER Regional Tele-Neurology Console</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/30">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>Youth Specialist: Age {doctorAge} (Range: 25–50)</span>
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white flex items-center gap-3">
            <span>{user?.name || 'Dr. L. Jamatia, MD (Neurology)'}</span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/40 font-normal">
              MCI: {user?.registrationNo || 'MCI/NER-NEURO-7842'}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-indigo-200">
            {user?.designation || 'Consultant Neuro-Geriatrician (Youth Specialist)'} • {user?.institution || 'NEIGRIHMS Shillong & GMC Guwahati'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-right text-xs backdrop-blur-md">
            <div className="text-indigo-200 font-medium">Youth Clinician Age</div>
            <div className="text-lg font-bold text-emerald-300">{doctorAge} Years (25–50)</div>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-right text-xs backdrop-blur-md">
            <div className="text-indigo-200 font-medium">Assigned NER Cohort</div>
            <div className="text-lg font-bold text-white">38 Patients</div>
          </div>
        </div>
      </div>

      {/* Patient Selection Roster & Clinical Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Patient Roster */}
        <div className="space-y-3 lg:col-span-1">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-200">
              Active NER Dementia Cohort
            </h3>
            <span className="text-[11px] text-teal-300 font-bold">4 Monitored</span>
          </div>

          <div className="space-y-2.5">
            {patients.map((pat) => {
              const isSelected = pat.id === selectedPatientId;
              return (
                <div
                  key={pat.id}
                  onClick={() => setSelectedPatientId(pat.id)}
                  className={`p-4 rounded-2xl border transition cursor-pointer space-y-1.5 backdrop-blur-xl ${
                    isSelected
                      ? 'bg-indigo-500/30 border-indigo-400 text-white shadow-xl scale-101'
                      : 'bg-slate-900/40 border-white/15 hover:border-white/30 hover:bg-slate-900/60 text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white font-serif">{pat.name}</h4>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-indigo-200 border border-white/10">
                      MMSE: {pat.mmseScore}/30
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{pat.district}, {pat.state} • Age {pat.age}</p>
                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className={`font-semibold ${
                      pat.riskTrend.includes('Stable') || pat.riskTrend.includes('Robust') ? 'text-emerald-300' : 'text-amber-300'
                    }`}>
                      {pat.riskTrend}
                    </span>
                    <span className="text-slate-400">{pat.lastActive}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Patient Clinical File (Frosted Glass) */}
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Patient Neuro-Cognitive Telemetry
              </span>
              <h3 className="text-2xl font-bold text-white font-serif mt-0.5">
                {currentPatient.name}
              </h3>
              <p className="text-xs text-slate-300">
                {currentPatient.stage} • Residence: {currentPatient.district}, {currentPatient.state}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white flex items-center gap-1.5 transition backdrop-blur-md shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Report</span>
              </button>
            </div>
          </div>

          {/* Clinical Scores Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-center backdrop-blur-md">
              <span className="text-xs font-bold text-indigo-200 block">MMSE Score</span>
              <span className="text-2xl font-black text-indigo-300">{currentPatient.mmseScore}</span>
              <span className="text-[10px] text-indigo-300/80 block">/ 30 (Mild MCI Range)</span>
            </div>
            <div className="p-4 rounded-2xl bg-teal-500/20 border border-teal-400/30 text-center backdrop-blur-md">
              <span className="text-xs font-bold text-teal-200 block">MoCA Score</span>
              <span className="text-2xl font-black text-teal-300">{currentPatient.mocaScore}</span>
              <span className="text-[10px] text-teal-300/80 block">/ 30 Normal-to-Mild</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-center backdrop-blur-md">
              <span className="text-xs font-bold text-emerald-200 block">Game Accuracy</span>
              <span className="text-2xl font-black text-emerald-300">{currentPatient.recentGameAccuracy}%</span>
              <span className="text-[10px] text-emerald-300/80 block">Visual & Cultural Pairs</span>
            </div>
            <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-center backdrop-blur-md">
              <span className="text-xs font-bold text-amber-200 block">Med Adherence</span>
              <span className="text-2xl font-black text-amber-300">{currentPatient.adherence}%</span>
              <span className="text-[10px] text-amber-300/80 block">Confirmed by App</span>
            </div>
          </div>

          {/* Neurologist Case Notes */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Clinical Assessment & Rehabilitation Notes
            </h4>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs text-slate-100 leading-relaxed backdrop-blur-md">
              {currentPatient.notes}
            </div>
          </div>

          {/* Prescription for Cognitive Gaming */}
          <div className="p-4.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 space-y-2 text-xs backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Active Digital Prescription for {currentPatient.name}</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-200">
              <li>15 mins Daily "NER Cultural Motif Match" at 10:00 AM after morning tea</li>
              <li>Evening "Family Audio Reminiscence" session using Majuli & Jorhat albums</li>
              <li>Voice-assisted water hydration prompt every 2 hours</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
