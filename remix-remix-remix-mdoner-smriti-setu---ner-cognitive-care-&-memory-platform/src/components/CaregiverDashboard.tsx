import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Heart, 
  MapPin, 
  Sparkles, 
  Pill, 
  TrendingUp, 
  BrainCircuit, 
  AlertTriangle, 
  PhoneCall, 
  Calendar, 
  CheckCircle2, 
  RefreshCw, 
  Download,
  Share2,
  FileText
} from 'lucide-react';
import { ClinicalCognitiveReport, CognitiveGameSession, UserProfile } from '../types';

interface CaregiverDashboardProps {
  user: UserProfile | null;
  gameSessions: CognitiveGameSession[];
}

export const CaregiverDashboard: React.FC<CaregiverDashboardProps> = ({ user, gameSessions }) => {
  const [report, setReport] = useState<ClinicalCognitiveReport | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  const handleGenerateAIReport = async () => {
    setIsGeneratingReport(true);
    try {
      const response = await fetch('/api/gemini/analyze-cognition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          elderProfile: {
            name: user?.patientName || 'Bhaben Barua',
            age: user?.patientAge || 74,
            state: user?.state || 'Assam',
            diagnosisStage: 'Mild Cognitive Impairment (MCI) - Stable',
          },
          sessionData: {
            patternScore: 92,
            patternTime: 40,
            sequenceScore: 95,
            spatialScore: 85,
            attentionScore: 88,
            reminiscenceCount: 6,
          }
        })
      });

      const data = await response.json();
      setReport({
        ...data,
        generatedAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Banner (Frosted Glass) */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 text-white shadow-2xl flex flex-wrap items-center justify-between gap-4 border border-white/20">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-cyan-200 text-xs font-semibold backdrop-blur-md border border-white/15">
            <ShieldCheck className="w-4 h-4 text-cyan-300" />
            <span>Caregiver & Family Support Hub</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
            Patient Care Console
          </h2>
          <p className="text-xs sm:text-sm text-teal-100">
            Real-time telemetry, memory progress tracking, safe geo-perimeter, and AI clinical summaries for loved ones in the North East.
          </p>
        </div>

        <button
          type="button"
          id="generate-clinical-report-btn"
          onClick={handleGenerateAIReport}
          disabled={isGeneratingReport}
          className="px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-xl backdrop-blur-md border border-teal-400/40 transition flex items-center gap-2"
        >
          {isGeneratingReport ? (
            <RefreshCw className="w-4 h-4 animate-spin text-teal-200" />
          ) : (
            <Sparkles className="w-4 h-4 text-amber-300" />
          )}
          <span>Generate AI Cognitive Report</span>
        </button>
      </div>

      {/* Patient Profile & Status Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Patient Status Card */}
        <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 border border-white/15 shadow-xl space-y-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center font-bold text-lg backdrop-blur-md">
                👴
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{user?.patientName || 'Bhaben Barua (Father)'}</h3>
                <p className="text-xs text-slate-300">Age: 74 • Jorhat, Assam</p>
              </div>
            </div>
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-sm" title="Active Device Online" />
          </div>

          <div className="pt-2 border-t border-white/10 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Diagnosis Stage:</span>
              <span className="font-semibold text-teal-300">MCI - Early Stage</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Assigned Neurologist:</span>
              <span className="font-semibold text-slate-200">Dr. L. Jamatia (NEIGRIHMS)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">ABHA Health ID:</span>
              <span className="font-mono text-cyan-200">91-8421-9942-01</span>
            </div>
          </div>
        </div>

        {/* Geo-Safe Anchor Status */}
        <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 border border-white/15 shadow-xl space-y-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
              <MapPin className="w-5 h-5 text-emerald-400" />
              <span>Geo-Safe Perimeter</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[11px] font-bold backdrop-blur-md">
              SAFE ZONE
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-300 font-medium">Inside Home Boundary (Jorhat Tea Estate Area)</p>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full w-[95%]" />
            </div>
            <p className="text-[11px] text-slate-400">GPS Signal Strong • Updated 4 mins ago</p>
          </div>

          <button
            type="button"
            className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition flex items-center justify-center gap-1.5 backdrop-blur-md"
          >
            <PhoneCall className="w-3.5 h-3.5 text-teal-300" />
            <span>Call Elder Device</span>
          </button>
        </div>

        {/* Weekly Adherence & Cognitive Score */}
        <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 border border-white/15 shadow-xl space-y-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-teal-300 font-bold text-sm">
              <BrainCircuit className="w-5 h-5 text-teal-400" />
              <span>Cognitive Stability Index</span>
            </div>
            <span className="text-xl font-black text-teal-300">88/100</span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Pattern Recall:</span>
              <span className="font-bold text-emerald-300">92% (High)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Sequence Adherence:</span>
              <span className="font-bold text-emerald-300">95% (Stable)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Medicines Taken on Time:</span>
              <span className="font-bold text-teal-300">100% (All doses)</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Clinical Cognitive Analysis Report View */}
      {report && (
        <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 animate-in fade-in text-white">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-teal-300 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>MDoNER Clinical Neuro-AI Assessment Report</span>
              </div>
              <h3 className="text-xl font-bold text-white font-serif mt-1">
                Cognitive Health & Caregiver Guidance ({report.generatedAt})
              </h3>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-bold backdrop-blur-md">
              Status: {report.statusCategory}
            </div>
          </div>

          {/* Clinical Observation */}
          <div className="p-4.5 rounded-2xl bg-white/10 border border-white/15 space-y-1 backdrop-blur-md">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Doctor's AI Synthesis Observation
            </div>
            <p className="text-sm text-slate-100 leading-relaxed">{report.clinicalObservation}</p>
          </div>

          {/* Domain Breakdown Grid */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-3">
              Cognitive Sub-Domain Scores
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-center backdrop-blur-md">
                <div className="text-2xl font-black text-emerald-300">{report.domainBreakdown.visualMemory}%</div>
                <div className="text-xs font-semibold text-emerald-200 mt-1">Visual Memory</div>
              </div>
              <div className="p-4 rounded-2xl bg-blue-500/20 border border-blue-400/30 text-center backdrop-blur-md">
                <div className="text-2xl font-black text-blue-300">{report.domainBreakdown.executiveFunction}%</div>
                <div className="text-xs font-semibold text-blue-200 mt-1">Executive Function</div>
              </div>
              <div className="p-4 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-center backdrop-blur-md">
                <div className="text-2xl font-black text-indigo-300">{report.domainBreakdown.spatialOrientation}%</div>
                <div className="text-xs font-semibold text-indigo-200 mt-1">Spatial Wayfinding</div>
              </div>
              <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-400/30 text-center backdrop-blur-md">
                <div className="text-2xl font-black text-amber-300">{report.domainBreakdown.auditoryAttention}%</div>
                <div className="text-xs font-semibold text-amber-200 mt-1">Auditory Attention</div>
              </div>
            </div>
          </div>

          {/* Caregiver Daily Guidance Points */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-2">
              Actionable Guidance for Home Caregiver
            </div>
            <div className="space-y-2">
              {report.caregiverGuidance.map((guide, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/10 border border-white/15 text-xs text-slate-100 flex items-start gap-2.5 backdrop-blur-md">
                  <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                  <span>{guide}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
