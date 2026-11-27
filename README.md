# 🛡️ DeadlineShield — AI-Powered Student Deadline Protector

> **"Never Miss a Deadline. Plan Smart. Stay Ahead."**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2563EB?style=for-the-badge&logo=github&logoColor=white)](https://devanshi-tech3158.github.io/DeadlineShield/)
[![Database](https://img.shields.io/badge/Database-Supabase_PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![AI Engine](https://img.shields.io/badge/Google_Gemini-3.8_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://aistudio.google.com/)
[![Test Suite](https://img.shields.io/badge/Tests-17_Passing-16A34A?style=for-the-badge)](tests/)
[![License: MIT](https://img.shields.io/badge/License-MIT-0F172A?style=for-the-badge)](LICENSE)

---

### 🌐 Live Deployment & Links
- **🔗 Live Web Application:** **[https://devanshi-tech3158.github.io/DeadlineShield/](https://devanshi-tech3158.github.io/DeadlineShield/)**
- **💻 GitHub Source Repository:** **[https://github.com/Devanshi-Tech3158/DeadlineShield](https://github.com/Devanshi-Tech3158/DeadlineShield)**
- **🏆 Hackathon 2026 Track:** Education & Productivity
- **👤 Developer:** Devanshi Goyal (Solo Innovator)

---

## 📸 Product Preview

![DeadlineShield SaaS Dashboard Preview](assets/preview.jpg)

---

## 📖 Executive Summary

University and high school students manage dozens of assignments, semester projects, laboratory records, and examinations across disparate platforms, emails, and WhatsApp groups.

### The Problem
- **Scattered Deadlines:** No single unified radar for upcoming examinations, assignments, and submissions.
- **Unclear Task Priorities:** Difficulty determining whether a 10-page project due in 3 days takes precedence over an exam tomorrow.
- **Overwhelming Assignments:** Large semester projects induce procrastination because students don't know where to start.
- **Last-Minute Panic:** Late submissions, high stress, and degraded academic performance.

### The Solution
DeadlineShield is an AI-assisted academic productivity platform built around a student-first philosophy: **AI only suggests; students always remain in full control**.

1. **Unified Deadline Manager:** Consolidates assignments, examinations, projects, lab work, and presentations with status tracking, filtering, sorting, and LocalStorage persistence.
2. **Cloud Database with Hybrid Storage:** Backed by **Supabase PostgreSQL** for multi-device sync, with seamless automatic fallback to browser LocalStorage for 100% offline reliability.
3. **Smart Daily Focus (Anti-Procrastination):** Dynamically isolates the single most critical task and reveals an immediate **15-minute starter action** so students can begin without friction.
4. **Deadline Risk Detection Meter:** Computes workload pressure vs. remaining time to classify deadlines into `HIGH_RISK`, `MODERATE_RISK`, and `SAFE`.
5. **Intelligent Priority Engine:** Deterministic multi-factor mathematical scoring (due date, effort-to-time ratio, difficulty, and academic category) that works 100% offline without external API dependencies.
6. **AI Task Breakdown (Main USP):** Directly integrated with **Google Gemini AI (gemini-3.8-flash)** to divide daunting assignments into manageable daily milestones, risk analyses, and actionable schedules.
7. **Progress-Aware Rescheduling:** If life gets busy and a milestone is delayed, one click intelligently recalculates and adjusts the remaining schedule without losing completed work.
8. **Needs Attention Command Center:** Auto-highlights overdue tasks, deadlines within 24 hours, and unfinished subtasks.
9. **Comprehensive Progress Tracker & Calendar:** Visualizes subject-level velocity, overall completion rates, and a 14-day chronological timeline.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph Frontend["Frontend Client (Vanilla Web Stack)"]
        UI["Linear/Notion SaaS UI<br/>(HTML5 / CSS3 / Vanilla JS)"]
        LocalStorage["Browser LocalStorage<br/>(Optimistic Local Store)"]
        ClientRisk["Client Priority & Risk Engine<br/>(Zero Latency UI Updates)"]
        CloudSync["Hybrid Sync Engine<br/>(storage.js)"]
        
        UI --> LocalStorage
        UI --> ClientRisk
        UI --> CloudSync
    end

    subgraph Backend["Backend Service (Node.js + Express)"]
        Server["Express API Server<br/>(Port: process.env.PORT)"]
        TasksRouter["Tasks REST API<br/>(/api/tasks)"]
        BreakdownRouter["Breakdown API<br/>(/api/breakdown)"]
        RiskDetector["Deadline Risk Engine<br/>(riskDetector.js)"]
        SupabaseClient["Supabase DB Client<br/>(supabase.js)"]
        GeminiService["Gemini AI Service<br/>(gemini.js)"]
        FallbackService["Academic Template Generator<br/>(Pedagogical Fallback)"]
        
        Server --> TasksRouter
        Server --> BreakdownRouter
        TasksRouter --> SupabaseClient
        BreakdownRouter --> GeminiService
        GeminiService -.->|On Failure or Missing Key| FallbackService
    end

    subgraph Cloud["Cloud Infrastructure"]
        SupabaseCloud["Supabase PostgreSQL<br/>(profiles, tasks, milestones, activity)"]
        GeminiCloud["Google Gemini AI<br/>(gemini-3.8-flash)"]
    end

    CloudSync -->|REST API /api/tasks| TasksRouter
    UI -->|POST /api/breakdown| BreakdownRouter
    SupabaseClient -->|PostgreSQL Wire| SupabaseCloud
    GeminiService -->|HTTPS + JSON Schema| GeminiCloud
```

---

## 🌟 Key Modules & Features

### 1. Professional Dashboard & Anti-Procrastination Engine
- **Smart Daily Focus:** Automatically identifies today's #1 highest-leverage task and highlights its **immediate 15-minute next step** to break task paralysis.
- **Deadline Risk Detection Meter:** Visual tri-color progress bar showing real-time distribution of deadlines: High Risk (red), Moderate Risk (amber), and Safe (green).
- **Live Countdown Ticker:** Dynamically displays days, hours, minutes, and seconds until the closest active deadline.
- Real-time stat cards: Total Tasks, Pending Tasks, Completed Tasks, Overdue Tasks, Upcoming (<72h), and Completion Rate %.
- Personalized greeting and daily rotating motivational quotes.

### 2. Cloud Database & Dual-Layer Storage (Supabase PostgreSQL)
- **Production-Ready Relational Schema:** Pre-configured migration script in `server/db/schema.sql` supporting `profiles`, `tasks`, `task_milestones`, and `task_activity`.
- **Hybrid Local & Cloud Synchronization:** If Supabase credentials are configured in `.env`, the app automatically persists tasks to cloud PostgreSQL. If offline or running statically, it seamlessly falls back to LocalStorage with zero crashes.
- Full REST CRUD APIs:
  - `GET /api/tasks` — List all academic tasks
  - `POST /api/tasks` — Create new task with priority & risk analysis
  - `PUT /api/tasks/:id` — Update task details
  - `DELETE /api/tasks/:id` — Safely remove task
  - `PATCH /api/tasks/:id/status` — Toggle status (`pending` / `completed`)

### 3. Intelligent Priority Engine & Mathematical Risk Calculation
- Calculates priority (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`) mathematically based on:
  $$\text{Urgency Score} = \text{Base Time Points} + \left(\frac{\text{Effort Hours}}{\text{Available Hours}} \times 25\right) + \text{Category Bonus} + \text{Difficulty Bonus}$$
- Produces plain-English explanations for every decision (e.g., *"Your CS201 Examination is CRITICAL priority because it is due in 18 hours and requires approximately 8 hours of hard effort."*).
- Operates independently of external networks.

### 4. AI Task Breakdown Engine (Google Gemini 3.8-Flash)
- Powered by Google Gemini's latest fast model `gemini-3.8-flash`.
- Returns structured JSON containing:
  - **15-Minute Anti-Procrastination Starter Action:** A tiny, effortless initial step to overcome friction.
  - **Task Scope & Complexity Analysis:** Pedagogical breakdown of prerequisites and core challenges.
  - **Common Pitfalls & Trap Avoidance:** Guidance on common academic errors before they occur.
  - **Day-by-Day Micro-Milestones:** Step title, suggested timeline, and estimated hours.
- **Progress-Aware Rescheduling:** Click **"Reschedule Plan"** to recalculate timeline intervals for remaining incomplete steps if deadlines shift.
- **Interactive & Editable:** Edit milestone titles inline, delete steps, or add custom steps.

### 5. Needs Attention Center
- Categorizes high-risk items: Overdue (Red alert), Due within 24 Hours (Urgent), Due within 3 Days (Warning), and Active Plans with pending steps.

### 6. Progress Tracker & 14-Day Calendar
- Overall progress gauge and micro-step velocity.
- Course-level breakdown (e.g. CS204: 60% done, CS201: 33% done).
- 14-day interactive chronological timeline view with urgency color-coded dots.

---

## 🗄️ Database Schema & Supabase Setup

DeadlineShield uses a clean, normalized relational PostgreSQL schema:

```
profiles
  ├── id (UUID, PK)
  ├── email (TEXT)
  ├── full_name (TEXT)
  └── academic_level (TEXT)

tasks
  ├── id (UUID, PK)
  ├── user_id (FK -> profiles.id)
  ├── title (TEXT)
  ├── course (TEXT)
  ├── category (TEXT: Assignment, Examination, Project, Lab Work, Presentation, Other)
  ├── deadline (TIMESTAMPTZ)
  ├── effort_hours (NUMERIC)
  ├── difficulty (TEXT: Easy, Medium, Hard)
  ├── status (TEXT: pending, in_progress, completed)
  ├── priority_level (TEXT: CRITICAL, HIGH, MEDIUM, LOW)
  └── priority_score (NUMERIC)

task_milestones
  ├── id (UUID, PK)
  ├── task_id (FK -> tasks.id ON DELETE CASCADE)
  ├── title (TEXT)
  ├── description (TEXT)
  ├── suggested_day (TEXT)
  ├── estimated_duration (TEXT)
  ├── status (TEXT: pending, completed)
  └── step_order (INTEGER)
```

### Setting Up Supabase (Optional for Cloud Mode):
1. Create a free account at [Supabase](https://supabase.com/).
2. Create a new project and open the **SQL Editor**.
3. Copy the contents of `server/db/schema.sql` and click **Run**.
4. Copy your project URL and `anon` public key into your `.env` file:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_KEY=your_supabase_anon_key_here
   ```
5. Restart the server: `npm start`. The app will automatically connect to Supabase!

---

## 🚀 Quickstart & Local Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher; v24 recommended)
- npm (v9.0.0 or higher)

### 1. Clone Repository
```bash
git clone https://github.com/Devanshi-Tech3158/DeadlineShield.git
cd DeadlineShield
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Add your Google Gemini API key:
```env
PORT=3000
GEMINI_API_KEY=your_actual_gemini_api_key_here
GEMINI_MODEL=gemini-3.8-flash

# Optional: Supabase PostgreSQL Cloud Sync
SUPABASE_URL=
SUPABASE_KEY=
```

> **How to get a free Gemini API key:**
> 1. Visit [Google AI Studio](https://aistudio.google.com/).
> 2. Click **Create API Key**.
> 3. Paste the key into your `.env` file.

### 3. Start Local Server
```bash
# Start production server
npm start

# Or run with auto-reload during development
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

---

## 🧪 Automated Testing

DeadlineShield includes an end-to-end automated test suite using Node's native test runner (`node:test`):

```bash
npm test
```

### Verified Test Suite (17/17 Tests Passing):
- **`tests/risk.test.js`** (4 tests): Verifies completed task zeroing, overdue flags, high effort threshold detection, and safe distant task categorization.
- **`tests/tasks.test.js`** (3 tests): Verifies REST endpoints `GET /api/tasks`, `POST /api/tasks` validation, and title constraints.
- **`tests/priority.test.js`** (4 tests): Validates completed tasks, overdue calculations, CRITICAL threshold detection, and student explanation text.
- **`tests/validation.test.js`** (3 tests): Validates input sanitization, title constraints, and subtask schemas.
- **`tests/api.test.js`** (3 tests): Validates `GET /api/health`, `POST /api/breakdown` payload validation, and subtask generation.

---

## 🎬 2–3 Minute Hackathon Demo Walkthrough

1. **Dashboard & Smart Daily Focus (0:00 - 0:40):**
   - Open [https://devanshi-tech3158.github.io/DeadlineShield/](https://devanshi-tech3158.github.io/DeadlineShield/).
   - Point out the **Smart Daily Focus card** surfacing the immediate 15-minute action to stop procrastination.
   - Highlight the **Deadline Risk Detection Meter** showing total tasks at risk.
2. **Unified Deadline Manager & Priority Engine (0:40 - 1:15):**
   - Click **My Deadlines**. Filter by "Examination" or search "DBMS".
   - Show how the Priority Engine automatically tagged the Data Structures Midterm as `CRITICAL` because it's due in 18 hours with 8 hours of hard effort.
3. **AI Task Breakdown & 15-Minute Starter (1:15 - 2:00):**
   - Switch to **AI Task Planner**.
   - Click **"⚡ Load Hackathon Demo Example (DBMS Mini Project)"**.
   - Click **"Generate AI Plan"**.
   - Show the generated 15-minute starter action, complexity analysis, potential traps, and 5-day milestone roadmap.
   - Demonstrate the **"Reschedule Plan"** button which dynamically recalculates incomplete steps.
4. **Needs Attention & Progress Tracker (2:00 - 2:30):**
   - Click **Needs Attention** to showcase overdue detection and 24h warnings.
   - Open **Progress Tracker** to view subject-wise progress bars.
   - Toggle Dark/Light mode using the top-right button to demonstrate UI polish.

---

## 🌐 Deployment Instructions

### Option A: GitHub Pages (Live)
The frontend is deployed to GitHub Pages at:
**[https://devanshi-tech3158.github.io/DeadlineShield/](https://devanshi-tech3158.github.io/DeadlineShield/)**

Automated via `.github/workflows/deploy.yml`.

### Option B: Render (Full-Stack Node.js Service)
1. In [Render Dashboard](https://dashboard.render.com/), click **New Web Service**.
2. Connect your repository: `https://github.com/Devanshi-Tech3158/DeadlineShield`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add Environment Variables:
   - `GEMINI_API_KEY`: *(Your Google AI Studio Key)*
   - `GEMINI_MODEL`: `gemini-3.8-flash`
   - `SUPABASE_URL`: *(Your Supabase URL, optional)*
   - `SUPABASE_KEY`: *(Your Supabase Anon Key, optional)*

---

## 👤 Developer Profile

- **Developer:** Devanshi Goyal
- **Role:** Solo Innovator (Full-Stack Engineer, AI Architect & UI Designer)
- **Competition:** Hackathon 2026
- **Repository:** [https://github.com/Devanshi-Tech3158/DeadlineShield](https://github.com/Devanshi-Tech3158/DeadlineShield)
- **License:** MIT License
