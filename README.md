<div align="center">

# MyUniPal

### AI-Powered University Assistant | University of Vavuniya (UoV)

*Simplifying student life and administrative decisions.*

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Groq](https://img.shields.io/badge/Groq-AI-F55036?style=flat-square)
![Pinecone](https://img.shields.io/badge/Pinecone-Vector_Search-142D4E?style=flat-square)

[Overview](#overview) · [Features](#key-features) · [Screenshots](#screenshots) · [Tech Stack](#tech-stack) · [Setup](#setup--installation) · [Team](#team)

</div>

---

## Overview

**MyUniPal** is an AI-powered mobile application designed to centralize essential university services for the University of Vavuniya. It combines handbook-based question answering, academic performance tracking, student feedback, and administrative analytics in one platform.

The application addresses two key challenges: students having to navigate scattered sources of university information, and administrators having to manually interpret feedback. MyUniPal brings these workflows together through retrieval-augmented generation (RAG), GPA calculation and personalized AI insights, and AI-assisted feedback reporting.

## Application Preview

<table>
  <tr>
    <td align="center"><strong>Handbook AI Assistant</strong></td>
    <td align="center"><strong>GPA & AI Insights</strong></td>
    <td align="center"><strong>AI Feedback Report</strong></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/screenshots/11-handbook-chat.webp"><img src="docs/screenshots/11-handbook-chat.webp" alt="MyUniPal — Handbook AI Assistant" width="220"></a></td>
    <td align="center"><a href="docs/screenshots/13-semester-gpa-ai-insights.webp"><img src="docs/screenshots/13-semester-gpa-ai-insights.webp" alt="MyUniPal — GPA & AI Insights" width="220"></a></td>
    <td align="center"><a href="docs/screenshots/20-category-ai-report.webp"><img src="docs/screenshots/20-category-ai-report.webp" alt="MyUniPal — AI Feedback Report" width="220"></a></td>
  </tr>
</table>

<div align="center"><sub>Handbook-based answers · Academic performance guidance · Administrative decision support</sub></div>

## Key Features

### Student / Community

- **Authentication and role-based access:** Sign up or log in, including Google sign-in, and access the appropriate role.
- **User profiles:** Manage personal details, profile photos, and internal or external user type.
- **Community dashboard:** Organize conversations into projects and individual chat sessions, with up to five projects and five sessions per project.
- **Faculty handbook chatbot:** Ask academic and university-related questions using RAG, with handbook references in responses.
- **Voice-to-text:** Transcribe audio into text for chatbot interactions.
- **GPA calculator:** Calculate semester and cumulative GPA using grades and course credits.
- **AI GPA advisor:** Receive AI-generated insights and suggestions based on academic performance.
- **Feedback submission:** Submit categorized feedback with an experience rating and written comments.
- **Faculty contacts:** Access faculty contact information within the application.

### Administration

- **Admin dashboard:** View recent feedback and category-based analytics.
- **Admin access verification:** Verify the admin code during role selection.
- **Feedback management:** Review feedback from internal and external users.
- **AI-generated reports:** Summarize feedback, identify sentiment, common issues and keywords, and generate suggested action plans.
- **PDF report export:** Download generated category reports in PDF format.

## Target Users

| User | Primary use cases |
| --- | --- |
| Internal users (students) | Academic information, handbook Q&A, GPA calculation, AI academic guidance, feedback |
| External users (prospective students) | Admissions and course information, handbook Q&A, GPA tools, feedback |
| Administrators | Feedback collection and review, category analytics, AI-generated reports, PDF exports |

## Screenshots

Explore the complete application interface below. Select any screenshot to view it at full size.

### 1. Onboarding & Authentication

<table>
  <tr>
    <td align="center"><strong>Welcome</strong></td>
    <td align="center"><strong>Login</strong></td>
    <td align="center"><strong>Sign Up</strong></td>
    <td align="center"><strong>Role Selection</strong></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/screenshots/01-welcome.webp"><img src="docs/screenshots/01-welcome.webp" alt="MyUniPal — Welcome" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/02-login.webp"><img src="docs/screenshots/02-login.webp" alt="MyUniPal — Login" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/03-sign-up.webp"><img src="docs/screenshots/03-sign-up.webp" alt="MyUniPal — Sign Up" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/04-role-selection.webp"><img src="docs/screenshots/04-role-selection.webp" alt="MyUniPal — Role Selection" width="170"></a></td>
  </tr>
</table>

### 2. Community Dashboard & Chat Organization

<table>
  <tr>
    <td align="center"><strong>Community Dashboard</strong></td>
    <td align="center"><strong>New Project</strong></td>
    <td align="center"><strong>Project Sessions</strong></td>
    <td align="center"><strong>New Chat Session</strong></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/screenshots/07-community-dashboard.webp"><img src="docs/screenshots/07-community-dashboard.webp" alt="MyUniPal — Community Dashboard" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/08-new-project.webp"><img src="docs/screenshots/08-new-project.webp" alt="MyUniPal — New Project" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/09-project-sessions.webp"><img src="docs/screenshots/09-project-sessions.webp" alt="MyUniPal — Project Sessions" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/10-new-chat-session.webp"><img src="docs/screenshots/10-new-chat-session.webp" alt="MyUniPal — New Chat Session" width="170"></a></td>
  </tr>
</table>

### 3. Academic Tools & Student Feedback

<table>
  <tr>
    <td align="center"><strong>GPA Calculator</strong></td>
    <td align="center"><strong>Grade Selection</strong></td>
    <td align="center"><strong>Feedback Form</strong></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/screenshots/12-gpa-calculator.webp"><img src="docs/screenshots/12-gpa-calculator.webp" alt="MyUniPal — GPA Calculator" width="200"></a></td>
    <td align="center"><a href="docs/screenshots/14-grade-selection.webp"><img src="docs/screenshots/14-grade-selection.webp" alt="MyUniPal — Grade Selection" width="200"></a></td>
    <td align="center"><a href="docs/screenshots/15-feedback-form.webp"><img src="docs/screenshots/15-feedback-form.webp" alt="MyUniPal — Feedback Form" width="200"></a></td>
  </tr>
</table>

### 4. Profile & University Contacts

<table>
  <tr>
    <td align="center"><strong>Community Menu</strong></td>
    <td align="center"><strong>Edit Profile</strong></td>
    <td align="center"><strong>Profile Photo Options</strong></td>
    <td align="center"><strong>Faculty Contacts</strong></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/screenshots/06-community-menu.webp"><img src="docs/screenshots/06-community-menu.webp" alt="MyUniPal — Community Menu" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/16-edit-profile.webp"><img src="docs/screenshots/16-edit-profile.webp" alt="MyUniPal — Edit Profile" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/17-profile-photo-options.webp"><img src="docs/screenshots/17-profile-photo-options.webp" alt="MyUniPal — Profile Photo Options" width="170"></a></td>
    <td align="center"><a href="docs/screenshots/18-contacts.webp"><img src="docs/screenshots/18-contacts.webp" alt="MyUniPal — Faculty Contacts" width="170"></a></td>
  </tr>
</table>

### 5. Administration & Feedback Analytics

<table>
  <tr>
    <td align="center"><strong>Admin Code Validation</strong></td>
    <td align="center"><strong>Admin Dashboard</strong></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/screenshots/05-admin-code-error.webp"><img src="docs/screenshots/05-admin-code-error.webp" alt="MyUniPal — Admin Code Validation" width="220"></a></td>
    <td align="center"><a href="docs/screenshots/19-admin-dashboard.webp"><img src="docs/screenshots/19-admin-dashboard.webp" alt="MyUniPal — Admin Dashboard" width="220"></a></td>
  </tr>
</table>

The [application preview](#application-preview) above also showcases the handbook chatbot, AI-powered GPA insights, and a generated academic feedback report.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Mobile frontend | React Native |
| Backend | Firebase Cloud Functions (Node.js / TypeScript) |
| Database | Cloud Firestore |
| File storage | Firebase Storage (PDF reports and profile photos) |
| Authentication | Firebase Authentication |
| LLM inference | Groq API — `llama-3.1-8b-instant` |
| Audio transcription | Groq API — `whisper-large-v3-turbo` |
| Vector search & indexing | Pinecone |
| Text embeddings | `llama-text-embed-v2` via Pinecone |
| Version control | Git & GitHub |

## AI Workflows

| Component | Workflow |
| --- | --- |
| Handbook chatbot | User question → vector search over handbook content → retrieved context → AI-generated answer with handbook references |
| GPA advisor | Course grades and credits → GPA calculation → AI-generated academic insights |
| Feedback reporting | Categorized feedback → AI-generated summary, sentiment, issues and action plan → downloadable PDF report |
| Voice input | Audio input → speech-to-text transcription → text-based chatbot interaction |

---

## Prerequisites

Install the following:

- Node.js (LTS recommended)
- Firebase CLI
- Git
- Android Studio (optional, for the Android emulator)
- Xcode (optional, for the iOS simulator on macOS)

Install the Firebase CLI and authenticate:

```bash
npm install -g firebase-tools
firebase login
```

## Setup & Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd MyUniPal
```

Replace `<your-repo-url>` with the actual repository URL. If the cloned directory has a different name, use that directory instead.

### 2. Select the Firebase project

From the repository root (where `firebase.json` is located):

```bash
firebase use <your-firebase-project-id>
```

### 3. Install frontend dependencies

If the React Native frontend is located in `app/`:

```bash
cd app
npm install
cd ..
```

### 4. Install Cloud Functions dependencies

From the repository root:

```bash
cd functions
npm install
cd ..
```

## Firebase & Secrets Configuration

The Cloud Functions use the following Firebase secrets:

| Secret | Purpose |
| --- | --- |
| `GROQ_API_KEY` | Access to Groq chat completions and audio transcription |
| `PINECONE_API_KEY` | Authentication for Pinecone |
| `PINECONE_INDEX` | Pinecone index used for handbook retrieval |

Set the secrets from the repository root:

```bash
firebase functions:secrets:set GROQ_API_KEY
firebase functions:secrets:set PINECONE_API_KEY
firebase functions:secrets:set PINECONE_INDEX
```

Deploy the Cloud Functions:

```bash
firebase deploy --only functions
```

> **Security:** Never commit API keys, service account credentials, or real admin access codes to GitHub. Keep privileged operations protected through appropriate backend authorization and Firebase Security Rules.

## Running Locally

### Option A — Run the mobile application

**Expo** (if the project uses Expo):

```bash
cd app
npx expo start
```

**React Native CLI** (if the project does not use Expo):

```bash
cd app
npm run android
# or, on macOS:
npm run ios
```

Adjust the frontend directory and commands if your local project structure differs.

### Option B — Run Firebase emulators

From the repository root:

```bash
firebase emulators:start
```

To run only Functions, Firestore, and Authentication:

```bash
firebase emulators:start --only functions,firestore,auth
```

Configure the frontend to use the corresponding emulator hosts during local development.

## Firestore Indexes

Some Firestore queries require composite indexes, for example when filtering by `category` and ordering by `createdAt`.

If Firestore reports that an index is required:

1. Open the index creation link provided in the error logs.
2. Create the required composite index in the Firebase Console.
3. Retry the query once the index status is **Enabled**.

## PDF Reports & Signed URLs

The reporting feature generates PDFs, uploads them to Firebase Storage, and creates signed URLs for downloading the reports.

If the following error occurs:

```text
iam.serviceAccounts.signBlob denied
```

Verify the identity of the Cloud Functions runtime service account and its permission to sign URLs. The `roles/iam.serviceAccountTokenCreator` role includes `iam.serviceAccounts.signBlob`.

In Google Cloud Console, navigate to **IAM & Admin → IAM** and configure the required permission for the runtime identity on the service account used for signing. A runtime identity may look like:

```text
PROJECT_NUMBER-compute@developer.gserviceaccount.com
```

Grant permissions at the narrowest appropriate scope rather than assigning unnecessary project-wide privileges.

## Production Deployment

Run the following commands from the repository root:

```bash
# Deploy all configured Firebase resources
firebase deploy

# Deploy Cloud Functions only
firebase deploy --only functions

# Deploy Firebase Hosting only (if configured)
firebase deploy --only hosting
```

## Troubleshooting

| Error | Cause / resolution |
| --- | --- |
| `Request has invalid method. GET` | Callable functions should be invoked using the Firebase SDK (`httpsCallable`), not opened directly in a browser. |
| `Missing or insufficient permissions` | Review Firestore Security Rules and verify that the authenticated user has the intended access. Keep admin-only operations restricted. |
| `The query requires an index` | Create the required composite index from the Firebase Console link and retry when it is enabled. |
| `iam.serviceAccounts.signBlob denied` | Verify the runtime identity and the signing service account's IAM permissions. |

---

## Team

| Team member | Contributions |
| --- | --- |
| **B.H. Dinithi Wijayasinghe** | Team Lead; ML engineering (handbook chatbot, GPA advisor, AI feedback report generation); frontend (home, sign-up, login, feedback report); Firebase, Firestore, Authentication and Pinecone; testing and integration |
| **R.Yeheni Wijesinghe** | Frontend (GPA calculator), ML research, documentation and reports |
| **V.Manimegalai** | Backend development |
| **K.Sathursika** | Database documentation (ER diagrams, use cases, etc.) |
| **S.B.Salman** | Frontend (admin dashboard) |
| **M.L.F.Ishqa** | Frontend (community dashboard) |

## License

Private project.

---

<div align="center">
  <strong>MyUniPal — From grades to guidance, shaping a brighter academic future.</strong>
</div>
