import React, { useState } from 'react';
import { 
  X, 
  Save, 
  User, 
  Heart, 
  Phone, 
  MapPin, 
  Stethoscope, 
  ShieldCheck, 
  Sparkles,
  Activity
} from 'lucide-react';
import { UserProfile, NERState, SupportedLanguage } from '../types';
import { ALL_INDIAN_LANGUAGES } from '../utils/i18n';
import { NER_STATES_INFO } from '../data/nerData';

interface EditProfileModalProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedUser: UserProfile) => void;
}

const ALL_STATES = Object.keys(NER_STATES_INFO) as NERState[];

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  user,
  isOpen,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<UserProfile>({
    ...user,
    age: user.age || 74,
    gender: user.gender || 'Male',
    bloodGroup: user.bloodGroup || 'B+',
    district: user.district || 'Jorhat',
    homeTown: user.homeTown || 'Jorhat Tea Estate Area',
    fullAddress: user.fullAddress || 'House #14, Green Tea Estate Enclave, Tarajan, Jorhat, Assam - 785001',
    caregiverName: user.caregiverName || 'Priyanka Barua',
    caregiverPhone: user.caregiverPhone || '+91 98765 43211',
    caregiverRelation: user.caregiverRelation || 'Daughter (Primary Caregiver)',
    primaryDoctor: user.primaryDoctor || 'Dr. Debajit Sharma, MD',
    doctorPhone: user.doctorPhone || '+91 94350 88776',
    doctorAge: user.doctorAge ? Math.min(50, Math.max(25, user.doctorAge)) : 34,
    hospital: user.hospital || 'Jorhat Medical College & Hospital (JMCH)',
    diagnosisStage: user.diagnosisStage || 'Mild Cognitive Impairment (MCI) - Early Stage',
    dailyRoutineSummary: user.dailyRoutineSummary || 'Wakes at 6:00 AM • Morning Assam Tea with Daughter • 8:00 AM Morning Pill • Evening courtyard walk & Bihu music',
    specialNotes: user.specialNotes || 'Prefers soothing voice reminders. Safe zone established around home courtyard.',
    interests: user.interests && user.interests.length > 0 
      ? user.interests 
      : ['Bihu folk songs', 'Assam Tea Gardening', 'Classical Ankia Naat', 'Chess'],
    allergies: user.allergies && user.allergies.length > 0 
      ? user.allergies 
      : ['Seasonal Pollen', 'Penicillin'],
  });

  const [interestInput, setInterestInput] = useState('');
  const [allergyInput, setAllergyInput] = useState('');

  if (!isOpen) return null;

  const handleAddInterest = () => {
    if (!interestInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      interests: [...(prev.interests || []), interestInput.trim()]
    }));
    setInterestInput('');
  };

  const handleRemoveInterest = (idx: number) => {
    setFormData(prev => ({
      ...prev,
      interests: (prev.interests || []).filter((_, i) => i !== idx)
    }));
  };

  const handleAddAllergy = () => {
    if (!allergyInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      allergies: [...(prev.allergies || []), allergyInput.trim()]
    }));
    setAllergyInput('');
  };

  const handleRemoveAllergy = (idx: number) => {
    setFormData(prev => ({
      ...prev,
      allergies: (prev.allergies || []).filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-white/20 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-white animate-scale-in">
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-slate-950 via-teal-950 to-slate-950 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center border border-teal-400/30">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif text-white">
                Edit Personal & Health Details
              </h3>
              <p className="text-xs text-slate-300">
                Update your identity, caregiver, medical contacts, and daily care notes.
              </p>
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

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 max-h-[70vh]">
          {/* Section 1: Basic Identity */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-300 flex items-center gap-1.5 border-b border-white/10 pb-1.5">
              <User className="w-4 h-4" /> Personal Identity & Demographics
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Age (Years)</label>
                <input
                  type="number"
                  value={formData.age || ''}
                  onChange={e => setFormData({ ...formData, age: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Gender</label>
                <select
                  value={formData.gender || 'Male'}
                  onChange={e => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Blood Group</label>
                <input
                  type="text"
                  value={formData.bloodGroup || ''}
                  onChange={e => setFormData({ ...formData, bloodGroup: e.target.value })}
                  placeholder="e.g. B+, O+, A+"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Residence & Location */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5 border-b border-white/10 pb-1.5">
              <MapPin className="w-4 h-4" /> Home Residence & Location
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">State / UT</label>
                <select
                  value={formData.state}
                  onChange={e => setFormData({ ...formData, state: e.target.value as NERState })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  {ALL_STATES.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">District / City</label>
                <input
                  type="text"
                  value={formData.district || ''}
                  onChange={e => setFormData({ ...formData, district: e.target.value })}
                  placeholder="e.g. Jorhat, Kamrup, etc."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 mb-1">Full Home Address</label>
                <input
                  type="text"
                  value={formData.fullAddress || ''}
                  onChange={e => setFormData({ ...formData, fullAddress: e.target.value })}
                  placeholder="House number, street, area, PIN code..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Family Caregiver */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5 border-b border-white/10 pb-1.5">
              <Heart className="w-4 h-4" /> Family Caregiver & Emergency
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Caregiver Name</label>
                <input
                  type="text"
                  value={formData.caregiverName || ''}
                  onChange={e => setFormData({ ...formData, caregiverName: e.target.value })}
                  placeholder="e.g. Priyanka Barua"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Caregiver Phone</label>
                <input
                  type="text"
                  value={formData.caregiverPhone || ''}
                  onChange={e => setFormData({ ...formData, caregiverPhone: e.target.value })}
                  placeholder="+91 98765 43211"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Relationship</label>
                <input
                  type="text"
                  value={formData.caregiverRelation || ''}
                  onChange={e => setFormData({ ...formData, caregiverRelation: e.target.value })}
                  placeholder="e.g. Daughter / Son / Spouse"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Clinical & Neurological Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5 border-b border-white/10 pb-1.5">
              <Stethoscope className="w-4 h-4" /> Doctor & Clinical Diagnosis
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Primary Doctor / Neurologist</label>
                <input
                  type="text"
                  value={formData.primaryDoctor || ''}
                  onChange={e => setFormData({ ...formData, primaryDoctor: e.target.value })}
                  placeholder="e.g. Dr. Debajit Sharma, MD"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs text-slate-300">Doctor Age (Youth: 25–50)</label>
                  <span className="text-[10px] font-bold text-indigo-300 bg-indigo-500/20 px-1.5 py-0.5 rounded border border-indigo-400/30">
                    Youth Clinician
                  </span>
                </div>
                <input
                  type="number"
                  min={25}
                  max={50}
                  value={formData.doctorAge || 34}
                  onChange={e => {
                    const val = Number(e.target.value);
                    setFormData({ ...formData, doctorAge: isNaN(val) ? 34 : Math.min(50, Math.max(25, val)) });
                  }}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <p className="text-[10px] text-slate-400 mt-1">Must be in youth age range (25 to 50 years)</p>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 mb-1">Doctor / Hospital Phone</label>
                <input
                  type="text"
                  value={formData.doctorPhone || ''}
                  onChange={e => setFormData({ ...formData, doctorPhone: e.target.value })}
                  placeholder="+91 94350 88776"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 mb-1">Hospital / Clinic</label>
                <input
                  type="text"
                  value={formData.hospital || ''}
                  onChange={e => setFormData({ ...formData, hospital: e.target.value })}
                  placeholder="e.g. Jorhat Medical College & Regional Neuro Clinic"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 mb-1">Cognitive Health / Diagnosis Stage</label>
                <input
                  type="text"
                  value={formData.diagnosisStage || ''}
                  onChange={e => setFormData({ ...formData, diagnosisStage: e.target.value })}
                  placeholder="e.g. Mild Cognitive Impairment (MCI) - Early Stage"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Routine, Interests & Special Notes */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5 border-b border-white/10 pb-1.5">
              <Sparkles className="w-4 h-4" /> Daily Routine & Interests
            </h4>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Daily Routine Summary</label>
              <textarea
                rows={2}
                value={formData.dailyRoutineSummary || ''}
                onChange={e => setFormData({ ...formData, dailyRoutineSummary: e.target.value })}
                placeholder="Key daily milestones (wake up time, morning tea, walking time, dinner)..."
                className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            {/* Interests Tagging */}
            <div>
              <label className="block text-xs text-slate-300 mb-1">Interests & Familiar Topics</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={interestInput}
                  onChange={e => setInterestInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddInterest(); }}}
                  placeholder="Add hobby or topic (e.g. Gardening, Folk Music)..."
                  className="flex-1 px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <button
                  type="button"
                  onClick={handleAddInterest}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(formData.interests || []).map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-medium"
                  >
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveInterest(idx)}
                      className="hover:text-red-300"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Allergies */}
            <div>
              <label className="block text-xs text-slate-300 mb-1">Known Medical Allergies</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={allergyInput}
                  onChange={e => setAllergyInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddAllergy(); }}}
                  placeholder="Add allergy (e.g. Penicillin, Peanuts)..."
                  className="flex-1 px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
                <button
                  type="button"
                  onClick={handleAddAllergy}
                  className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(formData.allergies || []).map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/30 text-xs font-medium"
                  >
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveAllergy(idx)}
                      className="hover:text-red-300"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Buttons */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-teal-900/50 transition hover:scale-102"
            >
              <Save className="w-4 h-4" />
              <span>Save Details</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
