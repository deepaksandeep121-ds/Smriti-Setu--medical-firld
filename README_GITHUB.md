<div align="center">

# MDoNER Smriti Setu
### AI Cognitive Care & Memory Assistance Platform

**A culturally grounded digital companion for older adults, caregivers and healthcare professionals across Northeast India.**

[Overview](#overview) · [Features](#key-features) · [Tech Stack](#technology-stack) · [Getting Started](#getting-started) · [Security](#security-and-clinical-safety) · [Roadmap](#roadmap)

</div>

---

## Overview

MDoNER Smriti Setu is a prototype AI-assisted cognitive engagement and memory-support platform designed around the cultural context of the eight states of Northeast India: Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura.

The project brings together gentle reminiscence conversations, culturally relevant stories, cognitive activities and caregiver-oriented summaries in one application. Its goal is to support meaningful engagement and make memory-care workflows easier to explore.

> **Project status:** Prototype / demonstration. The repository files currently describe demo authentication and in-memory data handling. Do not use this prototype as a production healthcare service or with real patient data.

## Key Features

### 1. AI reminiscence companion
- Provides warm, short and respectful conversations.
- Uses prompts inspired by familiar places, festivals, food, music and everyday experiences in Northeast India.
- Offers suggested conversation starters.

### 2. Cognitive engagement and games
- Supports activities such as pattern matching, sequence recall, spatial orientation and attention exercises.
- Can help users practise everyday recall in a low-pressure setting.
- Game performance should be treated as engagement information, not a diagnosis.

### 3. Cognitive session summaries
- Accepts session metrics and an elder profile.
- Produces a structured summary with domain-level observations, caregiver suggestions and recommended activities.
- AI-generated summaries require review by a qualified healthcare professional.

### 4. AI story generation
- Generates gentle stories inspired by Northeast Indian landscapes and cultural themes.
- Supports a requested state, theme and language input in the server route.

### 5. Role-based demo experience
The server code defines demo roles for:
- Older adults / elderly users
- Caregivers
- Doctors
- Administrators

### 6. Authentication prototype
- Includes username-and-password demo login.
- Includes OTP send and verification endpoints.
- Current authentication is for demonstration only; see the security section before deployment.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 |
| Language | TypeScript |
| Build and development | Vite |
| Backend | Node.js, Express |
| Generative AI | Google Gemini via `@google/genai` |
| Styling/build integration | Tailwind CSS Vite plugin |
| Motion | Motion |
| Icons | lucide-react |

## Application Architecture

```text
User
  |
  v
React + TypeScript frontend
  |
  | HTTP requests to /api/*
  v
Express server (server.ts)
  |
  +--> Authentication endpoints
  |      +--> Password login
  |      +--> Send OTP
  |      +--> Verify OTP
  |
  +--> Gemini endpoints
         +--> Reminiscence chat
         +--> Cognitive analysis
         +--> Story generation
                 |
                 v
          Google Gemini API
```

The server also serves the Vite frontend. In development it uses Vite middleware; in production it serves the built `dist` directory.

## Getting Started

### Prerequisites
- Node.js (use a current supported LTS release)
- npm
- A Google Gemini API key for live Gemini-powered responses

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
```

Replace the placeholder URL with your actual GitHub repository URL.

### 2. Install dependencies

```bash
npm install
```

The uploaded `package.json` also defines Bun-related project files, so Bun may be used if you intentionally maintain the project with Bun. Use one package manager consistently.

### 3. Configure environment variables

Create `.env.local` in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
APP_URL=http://localhost:3000
```

Do not commit `.env.local`. The repository's `.gitignore` excludes `.env*` while allowing `.env.example`.

### 4. Start the development server

```bash
npm run dev
```

The current server code listens on port `3000`. Open:

```text
http://localhost:3000
```

### 5. Build for production

```bash
npm run build
npm start
```

Run the type check with:

```bash
npm run lint
```

## Environment Variables

| Variable | Purpose | Required |
|---|---|---|
| `GEMINI_API_KEY` | Authenticates requests to Gemini | Required for live Gemini responses |
| `APP_URL` | Public/base application URL used by the deployment environment | Deployment-dependent |

Keep secret values in local environment files or your hosting provider's secret manager.

## API Routes

The uploaded `server.ts` defines these endpoints:

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/login-password` | Demo username/password login |
| POST | `/api/auth/send-otp` | Creates a demo OTP |
| POST | `/api/auth/verify-otp` | Verifies an OTP and returns a demo profile |
| POST | `/api/gemini/reminiscence-chat` | AI memory-support conversation |
| POST | `/api/gemini/analyze-cognition` | Creates a cognitive session summary |
| POST | `/api/gemini/generate-story` | Generates a calming story |

These route descriptions reflect the supplied server source. Check the frontend for the exact request payloads and UI flows.

## Security and Clinical Safety

This code is a demonstration and must be hardened before public or clinical use.

- **Demo credentials:** The server contains predefined usernames and passwords. Remove them from production code and use secure account provisioning.
- **OTP:** The current implementation exposes a demo OTP in its response and accepts a fixed test code. Replace this with a verified SMS/OTP provider, rate limits, attempt limits and secure expiry handling.
- **In-memory storage:** OTPs and newly registered demo credentials are held in process memory. Use a secure persistent database for real accounts and sessions.
- **Session tokens:** The current tokens are timestamp-based strings, not production-grade authentication. Use secure, signed sessions or tokens, expiry, revocation and appropriate cookie settings.
- **API protection:** Add input validation, authorization checks, request limits, logging controls and secure error handling.
- **Secrets:** Never commit API keys, credentials, tokens or `.env.local`.
- **Privacy:** Do not upload identifiable patient records or sensitive health information to a public repository or unapproved AI service. Define consent, access control, retention and deletion procedures.
- **Clinical boundaries:** Cognitive game scores and AI-generated summaries are not validated clinical assessments and must not diagnose dementia or replace a clinician.

Before handling real health information, obtain appropriate clinical, legal, privacy and security review for the intended deployment and jurisdiction.

## Roadmap

Potential next steps for the project:

- Add a secure database and account lifecycle.
- Integrate a real SMS OTP provider.
- Implement role-based authorization on every protected API.
- Add multilingual interface and conversation support for regional languages.
- Add accessible controls: larger text, clear navigation, audio guidance and high contrast.
- Add caregiver-approved memory albums and consent-based reminders.
- Store session history with privacy controls and exportable reports.
- Add clinician review workflows and validation of any assessment methodology.
- Add automated tests, CI checks and deployment documentation.

## Contributing

Contributions are welcome. A suggested workflow:

1. Fork the repository.
2. Create a feature branch.
3. Make a focused change.
4. Run `npm run lint` and `npm run build`.
5. Open a pull request with a clear description and test notes.

Do not include real patient data, secrets or private credentials in issues, commits or pull requests.

## License

No license was identified in the supplied files. Add a `LICENSE` file before inviting reuse or redistribution. Choose a license that matches the project's ownership and intended use.

## Acknowledgements

Built as an AI-assisted concept for culturally aware cognitive engagement and memory support in Northeast India, using React, TypeScript, Express and Google Gemini.
