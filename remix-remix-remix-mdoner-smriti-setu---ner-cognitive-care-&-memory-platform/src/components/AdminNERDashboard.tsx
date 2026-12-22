import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  MapPin, 
  Users, 
  Activity, 
  BrainCircuit, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  HeartHandshake,
  Search,
  Filter,
  Download,
  ExternalLink,
  ChevronRight,
  Plus,
  PhoneCall,
  FileText,
  Sparkles,
  Stethoscope,
  X,
  RefreshCw,
  SlidersHorizontal
} from 'lucide-react';
import { UserProfile, NERState } from '../types';
import { NER_STATES_INFO } from '../data/nerData';

interface StateRecord {
  state: NERState;
  region: 'North East' | 'North' | 'South' | 'West' | 'East & Central' | 'Union Territory';
  capital: string;
  activeElders: number;
  clinics: number;
  ashaTrained: number;
  tabletKits: number;
  progress: number;
  budgetCr: number;
  budgetUtilizedCr: number;
  nodalOfficer: string;
  nodalInstitute: string;
  helpline: string;
  status: 'Full Rollout' | 'Advanced Scaling' | 'Active Deployment' | 'Phase 2 Pilot';
  monthlyScreenings: number;
  districtsCovered: number;
}

// Complete 36 States & Union Territories of India Records
const INITIAL_ALL_STATES_RECORDS: StateRecord[] = [
  // --- North Eastern Region (8 Priority MDoNER States) ---
  {
    state: 'Assam',
    region: 'North East',
    capital: 'Dispur (Guwahati)',
    activeElders: 4280,
    clinics: 42,
    ashaTrained: 1150,
    tabletKits: 3800,
    progress: 94,
    budgetCr: 28.5,
    budgetUtilizedCr: 26.2,
    nodalOfficer: 'Dr. B. Saikia',
    nodalInstitute: 'Gauhati Medical College & Hospital (GMCH)',
    helpline: '1800-345-3644',
    status: 'Full Rollout',
    monthlyScreenings: 1240,
    districtsCovered: 35
  },
  {
    state: 'Meghalaya',
    region: 'North East',
    capital: 'Shillong',
    activeElders: 1420,
    clinics: 18,
    ashaTrained: 480,
    tabletKits: 1200,
    progress: 88,
    budgetCr: 16.2,
    budgetUtilizedCr: 14.1,
    nodalOfficer: 'Dr. M. Sangma',
    nodalInstitute: 'NEIGRIHMS Shillong',
    helpline: '1800-345-3645',
    status: 'Advanced Scaling',
    monthlyScreenings: 430,
    districtsCovered: 12
  },
  {
    state: 'Manipur',
    region: 'North East',
    capital: 'Imphal',
    activeElders: 1190,
    clinics: 14,
    ashaTrained: 390,
    tabletKits: 1050,
    progress: 86,
    budgetCr: 14.8,
    budgetUtilizedCr: 12.5,
    nodalOfficer: 'Dr. N. Tombi',
    nodalInstitute: 'Regional Institute of Medical Sciences (RIMS) Imphal',
    helpline: '1800-345-3646',
    status: 'Active Deployment',
    monthlyScreenings: 380,
    districtsCovered: 16
  },
  {
    state: 'Nagaland',
    region: 'North East',
    capital: 'Kohima',
    activeElders: 940,
    clinics: 12,
    ashaTrained: 320,
    tabletKits: 850,
    progress: 82,
    budgetCr: 13.1,
    budgetUtilizedCr: 10.8,
    nodalOfficer: 'Dr. K. Angami',
    nodalInstitute: 'NIMSR Kohima & Naga Hospital',
    helpline: '1800-345-3647',
    status: 'Active Deployment',
    monthlyScreenings: 290,
    districtsCovered: 16
  },
  {
    state: 'Mizoram',
    region: 'North East',
    capital: 'Aizawl',
    activeElders: 860,
    clinics: 11,
    ashaTrained: 290,
    tabletKits: 790,
    progress: 91,
    budgetCr: 11.9,
    budgetUtilizedCr: 10.7,
    nodalOfficer: 'Dr. L. Ralte',
    nodalInstitute: 'Zoram Medical College (ZMC) Aizawl',
    helpline: '1800-345-3648',
    status: 'Advanced Scaling',
    monthlyScreenings: 270,
    districtsCovered: 11
  },
  {
    state: 'Tripura',
    region: 'North East',
    capital: 'Agartala',
    activeElders: 1350,
    clinics: 16,
    ashaTrained: 440,
    tabletKits: 1180,
    progress: 89,
    budgetCr: 15.3,
    budgetUtilizedCr: 13.4,
    nodalOfficer: 'Dr. S. Debbarma',
    nodalInstitute: 'Agartala Government Medical College (AGMC)',
    helpline: '1800-345-3649',
    status: 'Advanced Scaling',
    monthlyScreenings: 410,
    districtsCovered: 8
  },
  {
    state: 'Arunachal Pradesh',
    region: 'North East',
    capital: 'Itanagar',
    activeElders: 720,
    clinics: 10,
    ashaTrained: 240,
    tabletKits: 650,
    progress: 79,
    budgetCr: 12.4,
    budgetUtilizedCr: 9.6,
    nodalOfficer: 'Dr. T. Lollen',
    nodalInstitute: 'Tomo Riba Institute of Health (TRIHMS)',
    helpline: '1800-345-3650',
    status: 'Phase 2 Pilot',
    monthlyScreenings: 210,
    districtsCovered: 26
  },
  {
    state: 'Sikkim',
    region: 'North East',
    capital: 'Gangtok',
    activeElders: 580,
    clinics: 8,
    ashaTrained: 180,
    tabletKits: 520,
    progress: 95,
    budgetCr: 9.5,
    budgetUtilizedCr: 8.9,
    nodalOfficer: 'Dr. P. Bhutia',
    nodalInstitute: 'Sir Thutob Namgyal Memorial (STNM) Hospital',
    helpline: '1800-345-3651',
    status: 'Full Rollout',
    monthlyScreenings: 180,
    districtsCovered: 6
  },

  // --- Northern India ---
  {
    state: 'Delhi (NCT)',
    region: 'North',
    capital: 'New Delhi',
    activeElders: 6450,
    clinics: 58,
    ashaTrained: 1820,
    tabletKits: 5600,
    progress: 96,
    budgetCr: 34.0,
    budgetUtilizedCr: 32.5,
    nodalOfficer: 'Dr. R. Sharma',
    nodalInstitute: 'All India Institute of Medical Sciences (AIIMS New Delhi)',
    helpline: '1800-11-2356',
    status: 'Full Rollout',
    monthlyScreenings: 2150,
    districtsCovered: 11
  },
  {
    state: 'Uttar Pradesh',
    region: 'North',
    capital: 'Lucknow',
    activeElders: 18400,
    clinics: 145,
    ashaTrained: 5600,
    tabletKits: 14800,
    progress: 87,
    budgetCr: 85.0,
    budgetUtilizedCr: 72.8,
    nodalOfficer: 'Dr. A. Mishra',
    nodalInstitute: 'King George’s Medical University (KGMU Lucknow)',
    helpline: '1800-180-5145',
    status: 'Advanced Scaling',
    monthlyScreenings: 4800,
    districtsCovered: 75
  },
  {
    state: 'Punjab',
    region: 'North',
    capital: 'Chandigarh',
    activeElders: 5120,
    clinics: 48,
    ashaTrained: 1450,
    tabletKits: 4300,
    progress: 90,
    budgetCr: 26.5,
    budgetUtilizedCr: 23.6,
    nodalOfficer: 'Dr. H. Singh',
    nodalInstitute: 'Postgraduate Institute of Medical Education & Research (PGIMER)',
    helpline: '1800-180-2445',
    status: 'Advanced Scaling',
    monthlyScreenings: 1420,
    districtsCovered: 23
  },
  {
    state: 'Haryana',
    region: 'North',
    capital: 'Chandigarh',
    activeElders: 4890,
    clinics: 44,
    ashaTrained: 1380,
    tabletKits: 4100,
    progress: 89,
    budgetCr: 24.8,
    budgetUtilizedCr: 21.8,
    nodalOfficer: 'Dr. V. Hooda',
    nodalInstitute: 'Pt. B.D. Sharma PGIMS Rohtak',
    helpline: '1800-180-1919',
    status: 'Advanced Scaling',
    monthlyScreenings: 1310,
    districtsCovered: 22
  },
  {
    state: 'Himachal Pradesh',
    region: 'North',
    capital: 'Shimla',
    activeElders: 2140,
    clinics: 24,
    ashaTrained: 680,
    tabletKits: 1900,
    progress: 92,
    budgetCr: 16.0,
    budgetUtilizedCr: 14.5,
    nodalOfficer: 'Dr. S. Thakur',
    nodalInstitute: 'Indira Gandhi Medical College (IGMC Shimla)',
    helpline: '1800-180-8024',
    status: 'Advanced Scaling',
    monthlyScreenings: 620,
    districtsCovered: 12
  },
  {
    state: 'Uttarakhand',
    region: 'North',
    capital: 'Dehradun',
    activeElders: 2850,
    clinics: 28,
    ashaTrained: 840,
    tabletKits: 2400,
    progress: 88,
    budgetCr: 18.5,
    budgetUtilizedCr: 16.1,
    nodalOfficer: 'Dr. N. Joshi',
    nodalInstitute: 'AIIMS Rishikesh & Doon Medical College',
    helpline: '1800-180-4100',
    status: 'Advanced Scaling',
    monthlyScreenings: 790,
    districtsCovered: 13
  },
  {
    state: 'Jammu and Kashmir',
    region: 'North',
    capital: 'Srinagar / Jammu',
    activeElders: 3200,
    clinics: 32,
    ashaTrained: 950,
    tabletKits: 2750,
    progress: 84,
    budgetCr: 21.0,
    budgetUtilizedCr: 17.5,
    nodalOfficer: 'Dr. F. Qadri',
    nodalInstitute: 'Sher-i-Kashmir Institute of Medical Sciences (SKIMS Srinagar)',
    helpline: '1800-180-7105',
    status: 'Active Deployment',
    monthlyScreenings: 860,
    districtsCovered: 20
  },
  {
    state: 'Ladakh',
    region: 'Union Territory',
    capital: 'Leh',
    activeElders: 410,
    clinics: 6,
    ashaTrained: 130,
    tabletKits: 380,
    progress: 85,
    budgetCr: 7.2,
    budgetUtilizedCr: 6.1,
    nodalOfficer: 'Dr. T. Norboo',
    nodalInstitute: 'Sonam Norboo Memorial (SNM) Hospital Leh',
    helpline: '1800-180-9901',
    status: 'Active Deployment',
    monthlyScreenings: 120,
    districtsCovered: 2
  },
  {
    state: 'Chandigarh',
    region: 'Union Territory',
    capital: 'Chandigarh',
    activeElders: 890,
    clinics: 10,
    ashaTrained: 260,
    tabletKits: 800,
    progress: 97,
    budgetCr: 6.8,
    budgetUtilizedCr: 6.5,
    nodalOfficer: 'Dr. P. Bhatia',
    nodalInstitute: 'Government Medical College and Hospital (GMCH-32)',
    helpline: '1800-180-2022',
    status: 'Full Rollout',
    monthlyScreenings: 310,
    districtsCovered: 1
  },

  // --- Southern India ---
  {
    state: 'Andhra Pradesh',
    region: 'South',
    capital: 'Amaravati / Visakhapatnam',
    activeElders: 9200,
    clinics: 82,
    ashaTrained: 2750,
    tabletKits: 7800,
    progress: 91,
    budgetCr: 45.0,
    budgetUtilizedCr: 40.8,
    nodalOfficer: 'Dr. K. V. Rao',
    nodalInstitute: 'Andhra Medical College & King George Hospital',
    helpline: '1800-425-4440',
    status: 'Advanced Scaling',
    monthlyScreenings: 2450,
    districtsCovered: 26
  },
  {
    state: 'Telangana',
    region: 'South',
    capital: 'Hyderabad',
    activeElders: 7950,
    clinics: 74,
    ashaTrained: 2400,
    tabletKits: 6900,
    progress: 93,
    budgetCr: 42.5,
    budgetUtilizedCr: 39.2,
    nodalOfficer: 'Dr. P. Srinivas Reddy',
    nodalInstitute: 'Nizam’s Institute of Medical Sciences (NIMS Hyderabad)',
    helpline: '1800-599-4455',
    status: 'Full Rollout',
    monthlyScreenings: 2180,
    districtsCovered: 33
  },
  {
    state: 'Tamil Nadu',
    region: 'South',
    capital: 'Chennai',
    activeElders: 12600,
    clinics: 110,
    ashaTrained: 3900,
    tabletKits: 11200,
    progress: 96,
    budgetCr: 62.0,
    budgetUtilizedCr: 59.4,
    nodalOfficer: 'Dr. S. Ramanathan',
    nodalInstitute: 'Madras Medical College & Rajiv Gandhi Hospital',
    helpline: '1800-425-3993',
    status: 'Full Rollout',
    monthlyScreenings: 3450,
    districtsCovered: 38
  },
  {
    state: 'Karnataka',
    region: 'South',
    capital: 'Bengaluru',
    activeElders: 11400,
    clinics: 98,
    ashaTrained: 3450,
    tabletKits: 9800,
    progress: 95,
    budgetCr: 58.0,
    budgetUtilizedCr: 54.9,
    nodalOfficer: 'Dr. G. Kumar',
    nodalInstitute: 'NIMHANS Bengaluru',
    helpline: '1800-425-8330',
    status: 'Full Rollout',
    monthlyScreenings: 3120,
    districtsCovered: 31
  },
  {
    state: 'Kerala',
    region: 'South',
    capital: 'Thiruvananthapuram',
    activeElders: 9800,
    clinics: 92,
    ashaTrained: 3200,
    tabletKits: 8900,
    progress: 98,
    budgetCr: 49.0,
    budgetUtilizedCr: 48.0,
    nodalOfficer: 'Dr. M. Pillai',
    nodalInstitute: 'Sree Chitra Tirunal Institute (SCTIMST)',
    helpline: '1800-425-1040',
    status: 'Full Rollout',
    monthlyScreenings: 2900,
    districtsCovered: 14
  },
  {
    state: 'Puducherry',
    region: 'Union Territory',
    capital: 'Puducherry',
    activeElders: 620,
    clinics: 8,
    ashaTrained: 190,
    tabletKits: 550,
    progress: 94,
    budgetCr: 5.5,
    budgetUtilizedCr: 5.1,
    nodalOfficer: 'Dr. J. Balasubramanian',
    nodalInstitute: 'JIPMER Puducherry',
    helpline: '1800-425-7272',
    status: 'Full Rollout',
    monthlyScreenings: 210,
    districtsCovered: 4
  },
  {
    state: 'Lakshadweep',
    region: 'Union Territory',
    capital: 'Kavaratti',
    activeElders: 180,
    clinics: 3,
    ashaTrained: 60,
    tabletKits: 160,
    progress: 88,
    budgetCr: 3.2,
    budgetUtilizedCr: 2.8,
    nodalOfficer: 'Dr. K. Koya',
    nodalInstitute: 'Indira Gandhi Hospital Kavaratti',
    helpline: '1800-425-9988',
    status: 'Active Deployment',
    monthlyScreenings: 55,
    districtsCovered: 1
  },
  {
    state: 'Andaman and Nicobar Islands',
    region: 'Union Territory',
    capital: 'Port Blair',
    activeElders: 480,
    clinics: 7,
    ashaTrained: 150,
    tabletKits: 420,
    progress: 86,
    budgetCr: 6.0,
    budgetUtilizedCr: 5.1,
    nodalOfficer: 'Dr. S. Chakraborty',
    nodalInstitute: 'Andaman & Nicobar Institute of Medical Sciences (ANIIMS)',
    helpline: '1800-345-3180',
    status: 'Active Deployment',
    monthlyScreenings: 140,
    districtsCovered: 3
  },

  // --- Western India ---
  {
    state: 'Maharashtra',
    region: 'West',
    capital: 'Mumbai',
    activeElders: 16800,
    clinics: 135,
    ashaTrained: 5100,
    tabletKits: 14200,
    progress: 93,
    budgetCr: 78.0,
    budgetUtilizedCr: 72.5,
    nodalOfficer: 'Dr. A. Joshi',
    nodalInstitute: 'Seth GS Medical College & KEM Hospital Mumbai',
    helpline: '1800-120-8040',
    status: 'Full Rollout',
    monthlyScreenings: 4300,
    districtsCovered: 36
  },
  {
    state: 'Gujarat',
    region: 'West',
    capital: 'Gandhinagar',
    activeElders: 10200,
    clinics: 88,
    ashaTrained: 3100,
    tabletKits: 8900,
    progress: 92,
    budgetCr: 52.0,
    budgetUtilizedCr: 47.6,
    nodalOfficer: 'Dr. M. Patel',
    nodalInstitute: 'B.J. Medical College & Civil Hospital Ahmedabad',
    helpline: '1800-233-1022',
    status: 'Full Rollout',
    monthlyScreenings: 2750,
    districtsCovered: 33
  },
  {
    state: 'Rajasthan',
    region: 'West',
    capital: 'Jaipur',
    activeElders: 8700,
    clinics: 76,
    ashaTrained: 2600,
    tabletKits: 7400,
    progress: 87,
    budgetCr: 44.0,
    budgetUtilizedCr: 38.2,
    nodalOfficer: 'Dr. S. Rathore',
    nodalInstitute: 'Sawai Man Singh (SMS) Medical College Jaipur',
    helpline: '1800-180-6127',
    status: 'Advanced Scaling',
    monthlyScreenings: 2280,
    districtsCovered: 50
  },
  {
    state: 'Goa',
    region: 'West',
    capital: 'Panaji',
    activeElders: 1120,
    clinics: 12,
    ashaTrained: 340,
    tabletKits: 980,
    progress: 95,
    budgetCr: 8.4,
    budgetUtilizedCr: 7.9,
    nodalOfficer: 'Dr. R. Fernandes',
    nodalInstitute: 'Goa Medical College & Hospital Bambolim',
    helpline: '1800-233-7744',
    status: 'Full Rollout',
    monthlyScreenings: 350,
    districtsCovered: 2
  },
  {
    state: 'Dadra and Nagar Haveli and Daman and Diu',
    region: 'Union Territory',
    capital: 'Daman',
    activeElders: 390,
    clinics: 5,
    ashaTrained: 120,
    tabletKits: 340,
    progress: 86,
    budgetCr: 4.5,
    budgetUtilizedCr: 3.8,
    nodalOfficer: 'Dr. D. Solanki',
    nodalInstitute: 'Government Hospital Daman',
    helpline: '1800-233-0260',
    status: 'Active Deployment',
    monthlyScreenings: 110,
    districtsCovered: 3
  },

  // --- Eastern & Central India ---
  {
    state: 'West Bengal',
    region: 'East & Central',
    capital: 'Kolkata',
    activeElders: 13400,
    clinics: 115,
    ashaTrained: 4200,
    tabletKits: 11600,
    progress: 90,
    budgetCr: 64.0,
    budgetUtilizedCr: 57.5,
    nodalOfficer: 'Dr. B. Mukherjee',
    nodalInstitute: 'IPGMER & SSKM Hospital Kolkata',
    helpline: '1800-345-3220',
    status: 'Advanced Scaling',
    monthlyScreenings: 3600,
    districtsCovered: 23
  },
  {
    state: 'Odisha',
    region: 'East & Central',
    capital: 'Bhubaneswar',
    activeElders: 7200,
    clinics: 64,
    ashaTrained: 2200,
    tabletKits: 6100,
    progress: 89,
    budgetCr: 38.0,
    budgetUtilizedCr: 33.7,
    nodalOfficer: 'Dr. R. Mohapatra',
    nodalInstitute: 'AIIMS Bhubaneswar & SCB Medical College Cuttack',
    helpline: '1800-345-6770',
    status: 'Advanced Scaling',
    monthlyScreenings: 1950,
    districtsCovered: 30
  },
  {
    state: 'Bihar',
    region: 'East & Central',
    capital: 'Patna',
    activeElders: 11800,
    clinics: 96,
    ashaTrained: 3600,
    tabletKits: 9800,
    progress: 83,
    budgetCr: 56.0,
    budgetUtilizedCr: 46.4,
    nodalOfficer: 'Dr. P. Sinha',
    nodalInstitute: 'AIIMS Patna & PMCH Patna',
    helpline: '1800-345-6140',
    status: 'Active Deployment',
    monthlyScreenings: 3100,
    districtsCovered: 38
  },
  {
    state: 'Jharkhand',
    region: 'East & Central',
    capital: 'Ranchi',
    activeElders: 4600,
    clinics: 42,
    ashaTrained: 1400,
    tabletKits: 3900,
    progress: 85,
    budgetCr: 25.0,
    budgetUtilizedCr: 21.2,
    nodalOfficer: 'Dr. S. Soren',
    nodalInstitute: 'Ranchi Institute of Neuro-Psychiatry & Allied Sciences (RINPAS)',
    helpline: '1800-345-7722',
    status: 'Active Deployment',
    monthlyScreenings: 1250,
    districtsCovered: 24
  },
  {
    state: 'Madhya Pradesh',
    region: 'East & Central',
    capital: 'Bhopal',
    activeElders: 9800,
    clinics: 84,
    ashaTrained: 2950,
    tabletKits: 8400,
    progress: 88,
    budgetCr: 48.0,
    budgetUtilizedCr: 42.1,
    nodalOfficer: 'Dr. S. Chouhan',
    nodalInstitute: 'AIIMS Bhopal & Gandhi Medical College',
    helpline: '1800-233-0194',
    status: 'Advanced Scaling',
    monthlyScreenings: 2600,
    districtsCovered: 55
  },
  {
    state: 'Chhattisgarh',
    region: 'East & Central',
    capital: 'Raipur',
    activeElders: 3950,
    clinics: 36,
    ashaTrained: 1220,
    tabletKits: 3350,
    progress: 86,
    budgetCr: 22.5,
    budgetUtilizedCr: 19.3,
    nodalOfficer: 'Dr. V. Baghel',
    nodalInstitute: 'AIIMS Raipur & Pt. J.N.M. Medical College',
    helpline: '1800-233-4357',
    status: 'Active Deployment',
    monthlyScreenings: 1080,
    districtsCovered: 33
  }
];

interface AdminNERDashboardProps {
  user: UserProfile | null;
}

export const AdminNERDashboard: React.FC<AdminNERDashboardProps> = ({ user }) => {
  const [stateRecords, setStateRecords] = useState<StateRecord[]>(INITIAL_ALL_STATES_RECORDS);
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'progress' | 'elders' | 'clinics' | 'asha' | 'budget'>('progress');
  const [selectedStateDetail, setSelectedStateDetail] = useState<StateRecord | null>(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  // Form state for updating or logging state records
  const [updateStateName, setUpdateStateName] = useState<NERState>('Assam');
  const [newEldersCount, setNewEldersCount] = useState<number>(4500);
  const [newClinicsCount, setNewClinicsCount] = useState<number>(45);
  const [newProgress, setNewProgress] = useState<number>(96);

  // Filtered and Sorted Records
  const filteredRecords = useMemo(() => {
    return stateRecords
      .filter((rec) => {
        const matchesRegion = 
          selectedRegion === 'all' ||
          (selectedRegion === 'ner' && rec.region === 'North East') ||
          (selectedRegion === 'north' && rec.region === 'North') ||
          (selectedRegion === 'south' && rec.region === 'South') ||
          (selectedRegion === 'west' && rec.region === 'West') ||
          (selectedRegion === 'east_central' && rec.region === 'East & Central') ||
          (selectedRegion === 'ut' && rec.region === 'Union Territory');

        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = 
          !q ||
          rec.state.toLowerCase().includes(q) ||
          rec.capital.toLowerCase().includes(q) ||
          rec.nodalOfficer.toLowerCase().includes(q) ||
          rec.nodalInstitute.toLowerCase().includes(q);

        return matchesRegion && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'progress') return b.progress - a.progress;
        if (sortBy === 'elders') return b.activeElders - a.activeElders;
        if (sortBy === 'clinics') return b.clinics - a.clinics;
        if (sortBy === 'asha') return b.ashaTrained - a.ashaTrained;
        if (sortBy === 'budget') return b.budgetCr - a.budgetCr;
        return 0;
      });
  }, [stateRecords, selectedRegion, searchQuery, sortBy]);

  // Aggregate KPI Calculations for Current View
  const aggregates = useMemo(() => {
    const totalElders = filteredRecords.reduce((acc, s) => acc + s.activeElders, 0);
    const totalClinics = filteredRecords.reduce((acc, s) => acc + s.clinics, 0);
    const totalAsha = filteredRecords.reduce((acc, s) => acc + s.ashaTrained, 0);
    const totalTablets = filteredRecords.reduce((acc, s) => acc + s.tabletKits, 0);
    const totalBudget = filteredRecords.reduce((acc, s) => acc + s.budgetCr, 0);
    const totalBudgetSpent = filteredRecords.reduce((acc, s) => acc + s.budgetUtilizedCr, 0);
    const avgProgress = filteredRecords.length > 0 
      ? Math.round(filteredRecords.reduce((acc, s) => acc + s.progress, 0) / filteredRecords.length) 
      : 0;

    return { totalElders, totalClinics, totalAsha, totalTablets, totalBudget, totalBudgetSpent, avgProgress };
  }, [filteredRecords]);

  // Export records as CSV
  const handleExportCSV = () => {
    const headers = 'State,Region,Capital,Active Elders,Clinics,ASHA Trained,Assistive Tablets,Progress %,Budget (Cr),Budget Utilized (Cr),Nodal Officer,Nodal Institute,Helpline,Status,Monthly Screenings\n';
    const rows = filteredRecords.map(r => 
      `"${r.state}","${r.region}","${r.capital}",${r.activeElders},${r.clinics},${r.ashaTrained},${r.tabletKits},${r.progress}%,${r.budgetCr},${r.budgetUtilizedCr},"${r.nodalOfficer}","${r.nodalInstitute}","${r.helpline}","${r.status}",${r.monthlyScreenings}`
    ).join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `MDoNER_SmritiSetu_AllStatesRecords_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportNotice(`Exported complete records for ${filteredRecords.length} states as CSV.`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  // Quick State Record Update
  const handleSaveStateUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setStateRecords(prev => prev.map(rec => {
      if (rec.state === updateStateName) {
        return {
          ...rec,
          activeElders: newEldersCount,
          clinics: newClinicsCount,
          progress: newProgress,
          tabletKits: Math.round(newEldersCount * 0.9),
          ashaTrained: Math.round(newClinicsCount * 28)
        };
      }
      return rec;
    }));
    setIsUpdateModalOpen(false);
    setExportNotice(`Updated official telemetry for ${updateStateName} successfully.`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Ministry Banner */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 text-white shadow-2xl flex flex-wrap items-center justify-between gap-4 border border-white/20">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30 backdrop-blur-md">
            <Building2 className="w-4 h-4" />
            <span>Ministry of Development of North Eastern Region (MDoNER) & National Health Mission</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
            National Dementia & Cognitive Health Mission — All States Records
          </h2>
          <p className="text-xs sm:text-sm text-teal-100 max-w-3xl">
            Comprehensive administrative registry covering all 36 States and Union Territories with priority focus on the 8 North Eastern Region states, telemetry integration, subsidized assistive devices, and ASHA cognitive screening hubs.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-2">
          <div className="text-right">
            <span className="text-xs text-amber-300 font-mono block">Mission Director Console</span>
            <span className="text-xs text-slate-300 font-medium">{user?.name || 'Shri R. Debbarma, IAS'}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="admin-export-records-btn"
              onClick={handleExportCSV}
              className="px-3.5 py-2 rounded-xl bg-teal-600/80 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 border border-teal-400/40 shadow-lg transition backdrop-blur-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              id="admin-quick-update-btn"
              onClick={() => setIsUpdateModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-500/80 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 border border-amber-400/40 shadow-lg transition backdrop-blur-md"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Update State Data</span>
            </button>
          </div>
        </div>
      </div>

      {exportNotice && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs flex items-center justify-between shadow-lg backdrop-blur-md animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{exportNotice}</span>
          </div>
          <button onClick={() => setExportNotice(null)} className="text-emerald-300 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Aggregate Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
        <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-5 border border-white/15 shadow-xl text-center space-y-1 text-white">
          <div className="text-2xl sm:text-3xl font-black text-teal-300 font-serif">
            {aggregates.totalElders.toLocaleString()}
          </div>
          <div className="text-xs font-bold text-slate-200">Active Elders Monitored</div>
          <div className="text-[10px] text-teal-300 font-semibold">{filteredRecords.length} States & UTs filtered</div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-5 border border-white/15 shadow-xl text-center space-y-1 text-white">
          <div className="text-2xl sm:text-3xl font-black text-blue-300 font-serif">
            {aggregates.totalClinics.toLocaleString()}
          </div>
          <div className="text-xs font-bold text-slate-200">Memory Care Centers</div>
          <div className="text-[10px] text-blue-300 font-semibold">District hospital telemetry</div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-5 border border-white/15 shadow-xl text-center space-y-1 text-white">
          <div className="text-2xl sm:text-3xl font-black text-indigo-300 font-serif">
            {aggregates.totalAsha.toLocaleString()}
          </div>
          <div className="text-xs font-bold text-slate-200">ASHA Workers Certified</div>
          <div className="text-[10px] text-indigo-300 font-semibold">Community screening staff</div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-5 border border-white/15 shadow-xl text-center space-y-1 text-white">
          <div className="text-2xl sm:text-3xl font-black text-amber-300 font-serif">
            {aggregates.totalTablets.toLocaleString()}
          </div>
          <div className="text-xs font-bold text-slate-200">Assistive Tablets Deployed</div>
          <div className="text-[10px] text-amber-300 font-semibold">Preloaded Smriti Setu devices</div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-5 border border-white/15 shadow-xl text-center space-y-1 text-white col-span-2 lg:col-span-1">
          <div className="text-2xl sm:text-3xl font-black text-emerald-300 font-serif">
            {aggregates.avgProgress}%
          </div>
          <div className="text-xs font-bold text-slate-200">Average Mission Progress</div>
          <div className="text-[10px] text-emerald-300 font-semibold">₹{aggregates.totalBudgetSpent.toFixed(1)} / ₹{aggregates.totalBudget.toFixed(1)} Cr utilized</div>
        </div>
      </div>

      {/* Interactive Controls: Search, Region Filters, and Sort Options */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-5 border border-white/20 shadow-2xl space-y-4 text-white">
        {/* Search and Sort Toolbar */}
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="admin-search-state-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search state, capital, or nodal officer..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-400 text-xs font-medium focus:ring-2 focus:ring-teal-400 focus:bg-slate-900 outline-none backdrop-blur-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs text-slate-300 font-semibold flex items-center gap-1 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-teal-400" />
              Sort by:
            </span>
            <select
              id="admin-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-medium focus:ring-2 focus:ring-teal-400 focus:bg-slate-900 outline-none backdrop-blur-md"
            >
              <option value="progress" className="bg-slate-900 text-white">Progress % (Highest First)</option>
              <option value="elders" className="bg-slate-900 text-white">Active Elders (Highest First)</option>
              <option value="clinics" className="bg-slate-900 text-white">Dementia Clinics</option>
              <option value="asha" className="bg-slate-900 text-white">ASHA Staff Trained</option>
              <option value="budget" className="bg-slate-900 text-white">Fund Allocation (Cr)</option>
            </select>
          </div>
        </div>

        {/* Region Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <button
            type="button"
            onClick={() => setSelectedRegion('all')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition shrink-0 backdrop-blur-md ${
              selectedRegion === 'all'
                ? 'bg-teal-600 text-white border border-teal-400/50 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15'
            }`}
          >
            All States & UTs (36)
          </button>
          <button
            type="button"
            onClick={() => setSelectedRegion('ner')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition shrink-0 backdrop-blur-md ${
              selectedRegion === 'ner'
                ? 'bg-amber-600 text-white border border-amber-400/50 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15'
            }`}
          >
            🌿 North East Region (8 Priority)
          </button>
          <button
            type="button"
            onClick={() => setSelectedRegion('north')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition shrink-0 backdrop-blur-md ${
              selectedRegion === 'north'
                ? 'bg-teal-600 text-white border border-teal-400/50 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15'
            }`}
          >
            Northern India (7)
          </button>
          <button
            type="button"
            onClick={() => setSelectedRegion('south')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition shrink-0 backdrop-blur-md ${
              selectedRegion === 'south'
                ? 'bg-teal-600 text-white border border-teal-400/50 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15'
            }`}
          >
            Southern India (5)
          </button>
          <button
            type="button"
            onClick={() => setSelectedRegion('west')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition shrink-0 backdrop-blur-md ${
              selectedRegion === 'west'
                ? 'bg-teal-600 text-white border border-teal-400/50 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15'
            }`}
          >
            Western India (4)
          </button>
          <button
            type="button"
            onClick={() => setSelectedRegion('east_central')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition shrink-0 backdrop-blur-md ${
              selectedRegion === 'east_central'
                ? 'bg-teal-600 text-white border border-teal-400/50 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15'
            }`}
          >
            Eastern & Central India (6)
          </button>
          <button
            type="button"
            onClick={() => setSelectedRegion('ut')}
            className={`px-3.5 py-1.5 rounded-full font-bold transition shrink-0 backdrop-blur-md ${
              selectedRegion === 'ut'
                ? 'bg-teal-600 text-white border border-teal-400/50 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15'
            }`}
          >
            Union Territories (6)
          </button>
        </div>
      </div>

      {/* Grid of All State Records */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-serif flex items-center gap-2">
              <span>State-wise Implementation Records</span>
              <span className="text-xs font-mono font-normal px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30">
                {filteredRecords.length} of 36 Records Displayed
              </span>
            </h3>
            <p className="text-xs text-teal-200">Click on any state card to inspect granular telemetry and nodal officer contacts</p>
          </div>
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 backdrop-blur-md items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            Live ABHA & MDoNER Telemetry
          </span>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            No state records found matching your search query or filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRecords.map((st) => (
              <div
                key={st.state}
                onClick={() => setSelectedStateDetail(st)}
                className={`p-4.5 rounded-2xl border transition space-y-3 backdrop-blur-xl shadow-lg cursor-pointer group hover:scale-[1.01] ${
                  st.region === 'North East'
                    ? 'border-amber-500/30 bg-gradient-to-br from-amber-950/20 via-slate-900/40 to-slate-900/60 hover:border-amber-400'
                    : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-teal-400'
                }`}
              >
                {/* State Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-white font-serif text-base group-hover:text-teal-200 transition">
                        {st.state}
                      </span>
                      {st.region === 'North East' && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-200 border border-amber-400/40">
                          MDoNER
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-teal-400" />
                      {st.capital}
                    </span>
                  </div>

                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded border shrink-0 ${
                    st.progress >= 90 
                      ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/40'
                      : st.progress >= 85
                      ? 'bg-teal-500/25 text-teal-200 border-teal-400/40'
                      : 'bg-amber-500/25 text-amber-200 border-amber-400/40'
                  }`}>
                    {st.progress}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      st.region === 'North East' ? 'bg-gradient-to-r from-amber-400 to-emerald-400' : 'bg-teal-400'
                    }`} 
                    style={{ width: `${st.progress}%` }} 
                  />
                </div>

                {/* Granular Metrics Grid */}
                <div className="grid grid-cols-3 text-[11px] text-slate-300 pt-1 border-t border-white/10">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Elders</span>
                    <strong className="text-white text-xs">{st.activeElders.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Clinics</span>
                    <strong className="text-white text-xs">{st.clinics}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">ASHA Staff</span>
                    <strong className="text-white text-xs">{st.ashaTrained}</strong>
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-white/5">
                  <span className="truncate max-w-[170px] text-slate-300 font-mono">
                    {st.nodalOfficer}
                  </span>
                  <span className="text-teal-300 flex items-center gap-0.5 group-hover:translate-x-0.5 transition font-semibold">
                    Inspect <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* State Detail Inspection Modal */}
      {selectedStateDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-slate-900 border border-white/20 rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-white shadow-2xl space-y-6 relative overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setSelectedStateDetail(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {selectedStateDetail.region}
                </span>
                <span className="text-xs text-slate-400">Official State Registry</span>
              </div>
              <h3 className="text-2xl font-bold font-serif text-white">
                {selectedStateDetail.state}
              </h3>
              <p className="text-xs text-teal-200">
                Capital: {selectedStateDetail.capital} • {selectedStateDetail.districtsCovered} Administrative Districts Covered
              </p>
            </div>

            {/* 4 Stat Boxes in Modal */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <span className="text-[10px] text-slate-400 block">Monitored Elders</span>
                <strong className="text-lg font-bold text-teal-300">{selectedStateDetail.activeElders.toLocaleString()}</strong>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <span className="text-[10px] text-slate-400 block">Dementia Centers</span>
                <strong className="text-lg font-bold text-blue-300">{selectedStateDetail.clinics}</strong>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <span className="text-[10px] text-slate-400 block">ASHA Trained</span>
                <strong className="text-lg font-bold text-indigo-300">{selectedStateDetail.ashaTrained}</strong>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <span className="text-[10px] text-slate-400 block">Assistive Tablets</span>
                <strong className="text-lg font-bold text-amber-300">{selectedStateDetail.tabletKits.toLocaleString()}</strong>
              </div>
            </div>

            {/* Detailed Administrative Specs */}
            <div className="space-y-3 text-xs bg-white/5 p-4.5 rounded-2xl border border-white/10">
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-slate-400">Nodal Institute:</span>
                <span className="font-semibold text-white text-right max-w-xs">{selectedStateDetail.nodalInstitute}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-slate-400">Mission Nodal Officer:</span>
                <span className="font-semibold text-white">{selectedStateDetail.nodalOfficer}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-slate-400">Special Development Fund:</span>
                <span className="font-semibold text-emerald-300">₹{selectedStateDetail.budgetUtilizedCr} Cr utilized of ₹{selectedStateDetail.budgetCr} Cr</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-slate-400">Monthly Cognitive Screenings:</span>
                <span className="font-semibold text-teal-300">{selectedStateDetail.monthlyScreenings} elders/month</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Dedicated Elderline Helpline:</span>
                <span className="font-mono font-bold text-amber-300 flex items-center gap-1">
                  <PhoneCall className="w-3 h-3 text-amber-400" />
                  {selectedStateDetail.helpline}
                </span>
              </div>
            </div>

            {/* Close / Action Button */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedStateDetail(null)}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg transition"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update State Records Modal */}
      {isUpdateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-slate-900 border border-white/20 rounded-3xl max-w-lg w-full p-6 sm:p-8 text-white shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-teal-400" />
                Update State Telemetry Record
              </h3>
              <button onClick={() => setIsUpdateModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStateUpdate} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Select State / UT</label>
                <select
                  value={updateStateName}
                  onChange={(e) => setUpdateStateName(e.target.value as NERState)}
                  className="w-full px-3 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-medium focus:ring-2 focus:ring-teal-400 focus:bg-slate-900 outline-none backdrop-blur-md"
                >
                  {stateRecords.map(s => (
                    <option key={s.state} value={s.state} className="bg-slate-900 text-white">
                      {s.state} ({s.region})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Active Monitored Elders</label>
                <input
                  type="number"
                  value={newEldersCount}
                  onChange={(e) => setNewEldersCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs focus:ring-2 focus:ring-teal-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Memory Care Centers / Clinics</label>
                <input
                  type="number"
                  value={newClinicsCount}
                  onChange={(e) => setNewClinicsCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs focus:ring-2 focus:ring-teal-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Implementation Progress Target (%)</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={newProgress}
                  onChange={(e) => setNewProgress(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs focus:ring-2 focus:ring-teal-400 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsUpdateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 font-bold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold transition shadow-lg"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
