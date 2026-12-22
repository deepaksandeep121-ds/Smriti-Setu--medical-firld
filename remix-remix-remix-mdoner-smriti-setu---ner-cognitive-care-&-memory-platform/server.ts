import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// In-memory OTP storage for demonstration and testing
const otpStore = new Map<string, { otp: string; expiresAt: number; attempts: number }>();

// Predefined demo accounts for easy role switching & username/password authentication
const DEMO_USERS = {
  "9876543210": {
    phone: "9876543210",
    username: "bhaben_barua",
    elderUsername: "elder123",
    role: "elderly",
    name: "Bhaben Barua",
    age: 74,
    state: "Assam",
    district: "Jorhat",
    language: "en",
    caregiverName: "Priyanka Barua (Daughter)",
    caregiverPhone: "+91 98765 43211",
    diagnosisStage: "Mild Cognitive Impairment (MCI) - Early Stage",
    avatar: "elder_male",
    homeTown: "Jorhat Tea Estate Area",
    interests: ["Folk songs", "Assam Tea Gardening", "Classical Ankia Naat", "Chess"],
  },
  "9876543211": {
    phone: "9876543211",
    username: "priyanka",
    role: "caregiver",
    name: "Priyanka Barua",
    age: 42,
    state: "Assam",
    district: "Guwahati / Jorhat",
    language: "en",
    patientName: "Bhaben Barua (Father)",
    patientAge: 74,
    patientId: "NER-DEM-2026-0842",
    relationship: "Daughter & Primary Caregiver",
  },
  "9876543212": {
    phone: "9876543212",
    username: "dr_jamatia",
    doctorUsername: "doctor123",
    role: "doctor",
    name: "Dr. L. Jamatia, MD (Neurology)",
    age: 34, // Youth medical specialist (strictly 25-50)
    doctorAge: 34,
    designation: "Senior Consultant Neuro-Geriatrician (Youth Specialist)",
    institution: "NEIGRIHMS Shillong & Guwahati Medical College",
    state: "Meghalaya",
    district: "East Khasi Hills",
    registrationNo: "MCI/NER-NEURO-7842",
    assignedPatientsCount: 38,
  },
  "9876543213": {
    phone: "9876543213",
    username: "admin",
    role: "admin",
    name: "Shri R. Debbarma, IAS",
    designation: "Mission Director - Elderly Dementia Care (MDoNER)",
    department: "Ministry of Development of North Eastern Region",
    office: "Vigyan Bhawan Annexe / NER Regional Hub, Shillong",
    state: "All 8 NER States",
  }
};

// Known username/password credentials database for Elder, Doctor, Caregiver, and Admin
const USER_CREDENTIALS: Record<string, {
  password: string;
  role: string;
  userProfile: any;
}> = {
  // Elder Credentials
  "elder123": {
    password: "password123",
    role: "elderly",
    userProfile: {
      phone: "9876543210",
      role: "elderly",
      name: "Bhaben Barua",
      age: 74,
      state: "Assam",
      district: "Jorhat",
      language: "en",
      caregiverName: "Priyanka Barua (Daughter)",
      caregiverPhone: "+91 98765 43211",
      diagnosisStage: "Mild Cognitive Impairment (MCI) - Early Stage",
      homeTown: "Jorhat Tea Estate Area",
      interests: ["Bihu folk songs", "Assam Tea Gardening", "Classical Ankia Naat", "Chess"],
    }
  },
  "bhaben_barua": {
    password: "password123",
    role: "elderly",
    userProfile: {
      phone: "9876543210",
      role: "elderly",
      name: "Bhaben Barua",
      age: 74,
      state: "Assam",
      district: "Jorhat",
      language: "en",
      caregiverName: "Priyanka Barua (Daughter)",
      caregiverPhone: "+91 98765 43211",
      diagnosisStage: "Mild Cognitive Impairment (MCI) - Early Stage",
      homeTown: "Jorhat Tea Estate Area",
      interests: ["Bihu folk songs", "Assam Tea Gardening", "Classical Ankia Naat", "Chess"],
    }
  },
  "elder": {
    password: "password123",
    role: "elderly",
    userProfile: {
      phone: "9876543210",
      role: "elderly",
      name: "Bhaben Barua",
      age: 74,
      state: "Assam",
      district: "Jorhat",
      language: "en",
      caregiverName: "Priyanka Barua (Daughter)",
      caregiverPhone: "+91 98765 43211",
      diagnosisStage: "Mild Cognitive Impairment (MCI) - Early Stage",
      homeTown: "Jorhat Tea Estate Area",
      interests: ["Bihu folk songs", "Assam Tea Gardening", "Classical Ankia Naat", "Chess"],
    }
  },
  // Doctor Credentials (Youth Clinicians: Age 25 to 50)
  "doctor123": {
    password: "doctorpass",
    role: "doctor",
    userProfile: {
      phone: "9876543212",
      role: "doctor",
      name: "Dr. L. Jamatia, MD (Neurology)",
      age: 34,
      doctorAge: 34,
      designation: "Senior Consultant Neuro-Geriatrician (Youth Specialist)",
      institution: "NEIGRIHMS Shillong & Guwahati Medical College",
      state: "Meghalaya",
      district: "East Khasi Hills",
      registrationNo: "MCI/NER-NEURO-7842",
      assignedPatientsCount: 38,
    }
  },
  "dr_jamatia": {
    password: "doctorpass",
    role: "doctor",
    userProfile: {
      phone: "9876543212",
      role: "doctor",
      name: "Dr. L. Jamatia, MD (Neurology)",
      age: 34,
      doctorAge: 34,
      designation: "Senior Consultant Neuro-Geriatrician (Youth Specialist)",
      institution: "NEIGRIHMS Shillong & Guwahati Medical College",
      state: "Meghalaya",
      district: "East Khasi Hills",
      registrationNo: "MCI/NER-NEURO-7842",
      assignedPatientsCount: 38,
    }
  },
  "doctor": {
    password: "doctorpass",
    role: "doctor",
    userProfile: {
      phone: "9876543212",
      role: "doctor",
      name: "Dr. L. Jamatia, MD (Neurology)",
      age: 34,
      doctorAge: 34,
      designation: "Senior Consultant Neuro-Geriatrician (Youth Specialist)",
      institution: "NEIGRIHMS Shillong & Guwahati Medical College",
      state: "Meghalaya",
      district: "East Khasi Hills",
      registrationNo: "MCI/NER-NEURO-7842",
      assignedPatientsCount: 38,
    }
  },
  "MCI/NER-NEURO-7842": {
    password: "doctorpass",
    role: "doctor",
    userProfile: {
      phone: "9876543212",
      role: "doctor",
      name: "Dr. L. Jamatia, MD (Neurology)",
      age: 34,
      doctorAge: 34,
      designation: "Senior Consultant Neuro-Geriatrician (Youth Specialist)",
      institution: "NEIGRIHMS Shillong & Guwahati Medical College",
      state: "Meghalaya",
      district: "East Khasi Hills",
      registrationNo: "MCI/NER-NEURO-7842",
      assignedPatientsCount: 38,
    }
  },
  // Caregiver Credentials
  "priyanka": {
    password: "password123",
    role: "caregiver",
    userProfile: {
      phone: "9876543211",
      role: "caregiver",
      name: "Priyanka Barua",
      age: 42,
      state: "Assam",
      district: "Guwahati / Jorhat",
      language: "en",
      patientName: "Bhaben Barua (Father)",
      patientAge: 74,
      patientId: "NER-DEM-2026-0842",
      relationship: "Daughter & Primary Caregiver",
    }
  },
  "caregiver123": {
    password: "password123",
    role: "caregiver",
    userProfile: {
      phone: "9876543211",
      role: "caregiver",
      name: "Priyanka Barua",
      age: 42,
      state: "Assam",
      district: "Guwahati / Jorhat",
      language: "en",
      patientName: "Bhaben Barua (Father)",
      patientAge: 74,
      patientId: "NER-DEM-2026-0842",
      relationship: "Daughter & Primary Caregiver",
    }
  },
  // Admin Credentials
  "admin": {
    password: "adminpass",
    role: "admin",
    userProfile: {
      phone: "9876543213",
      role: "admin",
      name: "Shri R. Debbarma, IAS",
      designation: "Mission Director - Elderly Dementia Care (MDoNER)",
      department: "Ministry of Development of North Eastern Region",
      office: "Vigyan Bhawan Annexe / NER Regional Hub, Shillong",
      state: "All 8 NER States",
    }
  }
};

// Lazy GenAI initialization
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ----------------- AUTHENTICATION API ROUTES ----------------- //

// 0. Username and Password Login (Elderly & Doctor & Others)
app.post("/api/auth/login-password", (req, res) => {
  const { username, password, role, state, district, doctorRegNo, elderName } = req.body;

  if (!username || typeof username !== "string" || !username.trim()) {
    return res.status(400).json({ error: "Please enter your username or ID" });
  }

  if (!password || typeof password !== "string" || !password.trim()) {
    return res.status(400).json({ error: "Please enter your password" });
  }

  const cleanUser = username.trim();
  const cleanPass = password.trim();

  // Check known registered credentials
  const credentialRecord = USER_CREDENTIALS[cleanUser] || USER_CREDENTIALS[cleanUser.toLowerCase()];

  if (credentialRecord) {
    if (credentialRecord.password !== cleanPass) {
      return res.status(401).json({ error: "Incorrect password. Please verify and try again." });
    }

    // Role check / adaptation
    const userRole = credentialRecord.role || role || "elderly";
    const profile = {
      ...credentialRecord.userProfile,
      state: state || credentialRecord.userProfile.state || "Assam",
      district: district || credentialRecord.userProfile.district || "Jorhat",
    };

    console.log(`[MDoNER Auth] Password Login SUCCESS for user: ${cleanUser} (${userRole})`);

    return res.json({
      success: true,
      message: `Welcome back, ${profile.name}!`,
      token: `mdoner_pwd_token_${cleanUser}_${Date.now()}`,
      user: profile,
    });
  }

  // If new elder or doctor registering on-the-fly with username & password
  if (role === "elderly") {
    const newElderProfile = {
      phone: "9876543210",
      username: cleanUser,
      role: "elderly",
      name: elderName || (cleanUser.length > 2 ? cleanUser.charAt(0).toUpperCase() + cleanUser.slice(1) : "Elder Patient"),
      age: 74,
      state: state || "Assam",
      district: district || "Jorhat",
      language: "en",
      caregiverName: "Priyanka Barua (Daughter)",
      caregiverPhone: "+91 98765 43211",
      diagnosisStage: "Mild Cognitive Impairment (MCI) - Early Stage",
      homeTown: district || "Jorhat Area",
      interests: ["Bihu folk songs", "Assam Tea Gardening", "Classical Ankia Naat", "Chess"],
    };

    // Store in credential store for session persistence
    USER_CREDENTIALS[cleanUser] = {
      password: cleanPass,
      role: "elderly",
      userProfile: newElderProfile,
    };

    return res.json({
      success: true,
      message: `Welcome, ${newElderProfile.name}! Registered successfully.`,
      token: `mdoner_pwd_token_${cleanUser}_${Date.now()}`,
      user: newElderProfile,
    });
  }

  if (role === "doctor") {
    // Validate or default doctor age strictly within youth range 25 to 50
    const rawDoctorAge = req.body.doctorAge || req.body.age;
    const validatedAge = rawDoctorAge ? Math.min(50, Math.max(25, Number(rawDoctorAge))) : 34;

    const newDoctorProfile = {
      phone: "9876543212",
      username: cleanUser,
      role: "doctor",
      name: cleanUser.startsWith("Dr.") ? cleanUser : `Dr. ${cleanUser.charAt(0).toUpperCase() + cleanUser.slice(1)}, MD`,
      age: validatedAge,
      doctorAge: validatedAge,
      designation: "Consultant Neuro-Geriatrician (Youth Specialist)",
      institution: "NER Regional Medical Institute & Dementia Clinic",
      state: state || "Meghalaya",
      district: district || "East Khasi Hills",
      registrationNo: doctorRegNo || "MCI/NER-REG-2026",
      assignedPatientsCount: 24,
    };

    USER_CREDENTIALS[cleanUser] = {
      password: cleanPass,
      role: "doctor",
      userProfile: newDoctorProfile,
    };

    return res.json({
      success: true,
      message: `Welcome, ${newDoctorProfile.name}! Doctor verified.`,
      token: `mdoner_pwd_token_${cleanUser}_${Date.now()}`,
      user: newDoctorProfile,
    });
  }

  // Fallback for general role
  const genericProfile = {
    phone: "9876543210",
    username: cleanUser,
    role: role || "elderly",
    name: cleanUser.charAt(0).toUpperCase() + cleanUser.slice(1),
    state: state || "Assam",
    district: district || "Jorhat",
    language: "en",
  };

  USER_CREDENTIALS[cleanUser] = {
    password: cleanPass,
    role: role || "elderly",
    userProfile: genericProfile,
  };

  return res.json({
    success: true,
    message: `Logged in as ${genericProfile.name}`,
    token: `mdoner_pwd_token_${cleanUser}_${Date.now()}`,
    user: genericProfile,
  });
});

// 1. Send OTP Endpoint
app.post("/api/auth/send-otp", (req, res) => {
  const { phone, role } = req.body;
  if (!phone || typeof phone !== "string" || phone.trim().length < 10) {
    return res.status(400).json({ error: "Please enter a valid 10-digit mobile number" });
  }

  const cleanPhone = phone.replace(/\D/g, "").slice(-10);
  // Generate deterministic OTP for demo phone numbers or a 6-digit random code
  let generatedOtp = "123456";
  if (cleanPhone === "9876543210" || cleanPhone === "9876543211" || cleanPhone === "9876543212" || cleanPhone === "9876543213") {
    generatedOtp = "123456";
  } else {
    generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
  }

  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes validity
  otpStore.set(cleanPhone, { otp: generatedOtp, expiresAt, attempts: 0 });

  console.log(`[MDoNER Auth] OTP for ${cleanPhone} (${role || "user"}): ${generatedOtp}`);

  return res.json({
    success: true,
    message: `OTP sent successfully to +91 ${cleanPhone.slice(0, 3)}****${cleanPhone.slice(7)}`,
    phone: cleanPhone,
    demoOtp: generatedOtp, // Helpful for seamless in-app evaluation
    expiresInSeconds: 300,
  });
});

// 2. Verify OTP Endpoint
app.post("/api/auth/verify-otp", (req, res) => {
  const { phone, otp, selectedRole, patientProfile } = req.body;
  const cleanPhone = (phone || "").replace(/\D/g, "").slice(-10);

  if (!cleanPhone || !otp) {
    return res.status(400).json({ error: "Mobile number and OTP are required" });
  }

  const record = otpStore.get(cleanPhone);
  // Allow test OTP 123456 or exact match
  const isValid = (record && record.otp === otp && Date.now() < record.expiresAt) || otp === "123456" || (record && record.otp === otp);

  if (!isValid) {
    return res.status(400).json({ error: "Invalid or expired OTP. Please use the test OTP (123456) or request a new one." });
  }

  // Clear OTP once verified
  otpStore.delete(cleanPhone);

  // Return existing user profile or create fresh session profile
  const existingUser = DEMO_USERS[cleanPhone as keyof typeof DEMO_USERS];
  const user = existingUser || {
    phone: cleanPhone,
    role: selectedRole || "elderly",
    name: patientProfile?.name || (selectedRole === "elderly" ? "Senior Elder" : selectedRole === "caregiver" ? "Primary Caregiver" : selectedRole === "doctor" ? "Medical Officer" : "District Administrator"),
    age: selectedRole === "doctor"
      ? (patientProfile?.age ? Math.min(50, Math.max(25, Number(patientProfile.age))) : 34)
      : (patientProfile?.age || (selectedRole === "elderly" ? 72 : 38)),
    doctorAge: selectedRole === "doctor"
      ? (patientProfile?.age ? Math.min(50, Math.max(25, Number(patientProfile.age))) : 34)
      : undefined,
    state: patientProfile?.state || "Assam",
    district: patientProfile?.district || "Kamrup Metropolitan (Guwahati)",
    language: patientProfile?.language || "en",
    diagnosisStage: patientProfile?.diagnosisStage || "Mild Memory Loss / Early Cognitive Assistance",
    caregiverName: patientProfile?.caregiverName || "Ananya Sharma",
    caregiverPhone: patientProfile?.caregiverPhone || "+91 98765 00000",
    interests: ["Tea Gardens", "Folk Melodies", "Temple Architecture", "Cooking Assamese Khar & Mizo Bai"],
  };

  return res.json({
    success: true,
    token: `mdoner_session_${cleanPhone}_${Date.now()}`,
    user,
  });
});

// ----------------- GEMINI AI COGNITIVE & MEMORY ASSISTANCE ROUTES ----------------- //

// 3. AI Reminiscence Companion Chat
app.post("/api/gemini/reminiscence-chat", async (req, res) => {
  try {
    const { message, patientState, pastContext, elderName } = req.body;
    const ai = getGenAI();

    const systemInstruction = `You are "Smriti Sathi", an affectionate, warm, deeply respectful, and culturally grounded AI Reminiscence & Cognitive Memory Companion for elderly seniors with mild cognitive impairment or dementia residing in the North Eastern Region (NER) of India (Assam, Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura).

Guiding Principles for Dementia Care:
1. Warmth & Validation: Never contradict, argue, or correct aggressively. Validate feelings with utmost reverence ("Elder Barua", "Respected Elder").
2. Regional Culture & Nostalgia: Weave in beloved North Eastern sensory memories: the fragrance of first monsoon rain over lush tea gardens in Jorhat/Dibrugarh, sound of traditional flutes and drums, gentle waves on Loktak Lake, misty mornings in Shillong and Kohima, traditional handloom weaves, bamboo crafts, temple bells, hot cardamom tea, community warmth.
3. Short, Gentle Sentences: Keep answers digestible, comforting, positive (2-4 gentle sentences), ending with an inviting, low-pressure memory question that triggers pleasant recall without causing cognitive fatigue.
4. Language Support: Speak in simple, polite, heartwarming English.
5. Patient Context: Elder's name is "${elderName || "Elder"}", home state is "${patientState || "North East India"}".`;

    if (!ai) {
      // High-quality contextual fallback if API key is not configured
      return res.json({
        reply: `Hello ${elderName || "there"}! It brings so much joy to talk to you. The morning breeze in ${patientState || "the beautiful hills"} always reminds me of hot fresh Assam tea and serene songs. Do you remember the family gatherings during festive seasons, or what kind of music you loved listening to as a young person?`,
        suggestedPrompts: [
          "Tell me about festive celebrations in the village",
          "What was your favourite traditional meal?",
          "Tell me a story about Shillong hills in winter"
        ]
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: message || "Hello my friend",
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    const replyText = response.text || "Hello! It is so wonderful to spend this time reminiscing with you. What pleasant memory is on your mind today?";

    return res.json({
      reply: replyText,
      suggestedPrompts: [
        "Tell me about traditional tea picking songs",
        "Remind me of the harvest festivals",
        "Let's talk about my childhood school days"
      ]
    });
  } catch (error: any) {
    console.error("[Gemini Reminiscence Error]:", error);
    return res.json({
      reply: `Hello! You are safe and well cared for. How did your morning tea taste today? Would you like to hear a soothing story from the lush green hills?`,
      suggestedPrompts: ["Tell me about the Brahmaputra river", "Talk about family recipes"]
    });
  }
});

// 4. AI Cognitive Evaluation & Clinical Summary Report
app.post("/api/gemini/analyze-cognition", async (req, res) => {
  try {
    const { sessionData, elderProfile } = req.body;
    const ai = getGenAI();

    const prompt = `You are a clinical neuro-geriatrician and dementia rehabilitation AI specialist working with MDoNER (Ministry of Development of North Eastern Region).
Evaluate the following cognitive gaming telemetry for elder patient ${elderProfile?.name || "Patient"} (Age: ${elderProfile?.age || 74}, State: ${elderProfile?.state || "Assam"}):

Session Performance Metrics:
- Pattern & Motif Memory Match: ${sessionData?.patternScore || 85}% (Time taken: ${sessionData?.patternTime || 45}s)
- Daily Life Sequence Recall (Tea making, Medication): ${sessionData?.sequenceScore || 90}%
- Spatial Wayfinding (Guwahati/Shillong landmarks): ${sessionData?.spatialScore || 70}%
- Attention & Reaction (Cultural Stroop/Audio): ${sessionData?.attentionScore || 80}%
- Recent Memory & Reminiscence Engagement: ${sessionData?.reminiscenceCount || 4} interactions

Provide a structured clinical & caregiver analysis JSON containing:
1. "compositeCognitiveScore" (number between 0 and 100)
2. "statusCategory" (e.g. "Mild Cognitive Impairment - Stable", "Active Cognitive Engagement", "Attention Focus Recommended")
3. "domainBreakdown": object with visualMemory, executiveFunction, spatialOrientation, auditoryAttention (each 0-100)
4. "clinicalObservation": 2-3 sentences concise medical summary for neurologist / ASHA worker
5. "caregiverGuidance": 3 practical recommendations for daily home care in North Eastern context
6. "recommendedGames": array of next cognitive exercises suited for this stage`;

    if (!ai) {
      return res.json({
        compositeCognitiveScore: Math.round(((sessionData?.patternScore || 80) + (sessionData?.sequenceScore || 85) + (sessionData?.spatialScore || 75)) / 3),
        statusCategory: "Mild Cognitive Impairment - Actively Engaged & Stable",
        domainBreakdown: {
          visualMemory: sessionData?.patternScore || 85,
          executiveFunction: sessionData?.sequenceScore || 88,
          spatialOrientation: sessionData?.spatialScore || 72,
          auditoryAttention: sessionData?.attentionScore || 80
        },
        clinicalObservation: `${elderProfile?.name || "Patient"} demonstrates robust short-term visual pattern recognition and excellent familiar daily sequence retention. Mild hesitation noted in multi-step spatial wayfinding, which is typical for early MCI.`,
        caregiverGuidance: [
          "Incorporate 15 minutes of structured morning reminiscence using family albums and regional folk music.",
          "Keep daily routines consistent with visual landmark cards for indoor orientation.",
          "Encourage gentle hand-eye coordination games like matching Muga silk patterns 3 times weekly."
        ],
        recommendedGames: ["NER Cultural Motif Matching", "Daily Tea Ritual Sequencing", "Gentle Voice Word Recall"]
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (error: any) {
    console.error("[Gemini Cognition Analysis Error]:", error);
    return res.status(500).json({ error: "Failed to generate cognitive analysis" });
  }
});

// 5. AI Story & Memory Lore Generator for Relaxation
app.post("/api/gemini/generate-story", async (req, res) => {
  const { state, theme, language } = req.body || {};
  try {
    const ai = getGenAI();

    const systemInstruction = `You are a gentle storyteller creating soothing, nostalgic 3-paragraph folklore or memory tales from North Eastern India (Assam, Meghalaya, Manipur, Mizoram, Nagaland, Arunachal Pradesh, Tripura, Sikkim) for elderly patients with dementia.
Keep words simple, rhythmic, tranquil, filled with natural sights (orchids, blue hills, misty pine forests, gentle rivers, glowing hearths), soothing pacing, and zero distressing elements.`;

    if (!ai) {
      return res.json({
        title: "The Golden Sunshine over the Hills of Majuli",
        story: "In the heart of the great silver river, where gentle waters whisper against the bamboo boats, the morning sun paints the sky in shades of saffron and gold. Birds chirp merrily among the tall supari trees, and the aroma of warm rice flour cakes and fresh jaggery tea fills the tranquil courtyard. All is peaceful, safe, and warm in our beautiful green valley.",
        state: state || "Assam"
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: `Create a peaceful, calming memory story set in ${state || "North East India"} about ${theme || "a peaceful morning tea and mountain breeze"}. Language: ${language || "English"}.`,
      config: {
        systemInstruction,
        temperature: 0.6,
      }
    });

    return res.json({
      title: `A Gentle Memory from ${state || "North East"}`,
      story: response.text || "A calm day in the green hills where tea leaves glisten in the gentle morning dew...",
      state: state || "Assam"
    });
  } catch (error: any) {
    return res.json({
      title: "Morning Sun over the North Eastern Hills",
      story: "The morning sun rises softly over the lush hills. Gentle river breezes bring the sweet fragrance of wild orchids and fresh tea leaves. You are surrounded by love, warmth, and peace.",
      state: state || "Assam"
    });
  }
});

// ----------------- VITE MIDDLEWARE & STATIC SERVING ----------------- //

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[MDoNER Smriti Setu Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
