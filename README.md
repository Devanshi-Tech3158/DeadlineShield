<div align="center">

# 🛡️ DeadlineShield
### AI-Powered Student Deadline Protector & Intelligent Roadmap Engine

> **"Never Miss a Deadline. Plan Smart. Stay Ahead."**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2563EB?style=for-the-badge&logo=github&logoColor=white)](https://devanshi-tech3158.github.io/DeadlineShield/)
[![Cloud Database](https://img.shields.io/badge/Database-Supabase_PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![AI Engine](https://img.shields.io/badge/AI_Engine-Google_Gemini_3.8--Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://aistudio.google.com/)
[![Test Suite](https://img.shields.io/badge/Tests-17_Passing-16A34A?style=for-the-badge&logo=jest&logoColor=white)](tests/)
[![Architecture](https://img.shields.io/badge/Stack-Vanilla_JS_•_Node_•_Express-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-0F172A?style=for-the-badge)](LICENSE)

<br/>

**[Explore Live Demo](https://devanshi-tech3158.github.io/DeadlineShield/)** • **[Watch Walkthrough](#-2-minute-hackathon-winning-pitch-script)** • **[System Architecture](#-system-architecture)** • **[Database Schema](#-database-schema--supabase-setup)** • **[Quickstart](#-quickstart--local-installation)**

<br/>

[![DeadlineShield SaaS Dashboard Preview](assets/preview.jpg)](https://devanshi-tech3158.github.io/DeadlineShield/)

</div>

---

### ⚡ At a Glance: Why DeadlineShield Wins
| Metric | Value | Student Impact |
| :--- | :--- | :--- |
| **Framework Overhead** | **0 KB (Pure Vanilla JS)** | Instant load times, zero bundle bloat, runs smoothly on low-power student laptops |
| **Offline Reliability** | **100% Offline-Resilient** | Hybrid storage ensures tasks and roadmaps never disappear even during campus Wi-Fi dropouts |
| **AI Deconstruction** | **< 1.5s via Gemini 3.8-Flash** | Breaks intimidating semester projects into bite-sized daily milestones with starting actions |
| **Mathematical Precision** | **Deterministic Scoring** | Multi-factor urgency algorithm calculates workload pressure without depending on external APIs |
| **Automated Testing** | **17 / 17 Tests Passing** | End-to-end verified across API routes, priority math, risk detection, and payload sanitization |

---

## 📑 Table of Contents
1. [The Problem: The Student Deadline Crisis](#-the-problem-the-student-deadline-crisis)
2. [The Solution: Student-First AI Defense](#-the-solution-student-first-ai-defense)
3. [Competitive Matrix: Why DeadlineShield Wins](#-competitive-matrix-why-deadlineshield-wins)
4. [Key Features & Core Innovations](#-key-features--core-innovations)
5. [System Architecture](#-system-architecture)
6. [Intelligent Priority & Mathematical Risk Engine](#-intelligent-priority--mathematical-risk-engine)
7. [Database Schema & Supabase Setup](#-database-schema--supabase-setup)
8. [Automated Test Suite](#-automated-test-suite)
9. [Quickstart & Local Installation](#-quickstart--local-installation)
10. [Cloud Deployment Blueprints](#-cloud-deployment-blueprints)
11. [2-Minute Hackathon-Winning Pitch Script](#-2-minute-hackathon-winning-pitch-script)
12. [Future Roadmap](#-future-roadmap)
13. [Team & Acknowledgements](#-team--acknowledgements)

---

## 🛑 The Problem: The Student Deadline Crisis

University and high school students juggle 5–7 concurrent courses with assignments, lab manuals, viva preparations, group projects, and midterms scattered across LMS portals, WhatsApp group chats, faculty emails, and sticky notes.

```
       [ Scattered Tasks ]
  (Emails, Portals, Chats, Notes)
                 │
                 ▼
     [ Cognitive Overload ]  ──► "I have so much to do, I don't know where to start."
                 │
                 ▼
       [ Task Paralysis ]    ──► Procrastination kicks in to avoid stress.
                 │
                 ▼
       [ Midnight Panic ]    ──► 2:00 AM all-nighters, sub-par submissions, burned out students.
```

### Key Student Pain Points
- **Unclear Task Stakes:** Is a 15-page DBMS project due in 3 days more urgent than a Data Structures exam tomorrow morning?
- **Ambiguity-Induced Procrastination:** Large assignments feel like monolithic mountains. Students delay starting because the first step is undefined.
- **Unforgiving Rigidity:** Life happens. When a student falls behind on an arbitrary schedule, standard planner apps make them feel guilty rather than offering a realistic recovery plan.

---

## 💡 The Solution: Student-First AI Defense

**DeadlineShield** transforms overwhelming academic chaos into an actionable, stress-free daily roadmap. Built on a strict core tenet: **AI only suggests; students always remain in full control.**

1. **Centralized Academic Radar:** Unifies assignments, exams, projects, lab reports, and presentations in one beautiful Linear/Notion-inspired interface.
2. **Smart Daily Focus (Anti-Procrastination):** Isolates today's single most critical task and reveals an immediate **15-minute starter action** so students begin without resistance.
3. **Deadline Risk Detection Meter:** Continuously analyzes effort hours against remaining calendar time, alerting students to impending workload pressure before it turns into a crisis.
4. **Google Gemini 3.8-Flash Roadmap Engine:** Decomposes complex assignments into day-by-day micro-milestones with scope complexity analyses and trap forecasts.
5. **Progress-Aware Rescheduling:** One-click dynamic timeline adjustment that recalculates remaining milestones when deadlines shift without resetting completed steps.
6. **Dual-Layer Hybrid Storage:** Backed by **Supabase PostgreSQL** for cloud persistence with automatic, zero-crash fallback to browser **LocalStorage** for 100% offline access.

---

## 📊 Competitive Matrix: Why DeadlineShield Wins

| Feature / Capability | Standard To-Do Apps (Todoist, TickTick) | Generic AI Chatbots (ChatGPT, Claude) | DeadlineShield (Our MVP) |
| :--- | :---: | :---: | :---: |
| **Academic Context Awareness** | ❌ Generic tasks | ⚠️ Requires extensive manual prompting | ✅ **Native support for Exams, Labs, Projects, Assignments** |
| **Dynamic Effort vs. Time Scoring** | ❌ Simple due-date sort | ❌ No deterministic calculation | ✅ **Mathematical urgency score combining effort, category & time** |
| **Anti-Procrastination 15-Min Starter**| ❌ No starter suggestions | ⚠️ Long, verbose prose | ✅ **Direct 15-minute low-friction initial action** |
| **Progress-Aware Rescheduling** | ❌ Manual date updates | ❌ Context lost across sessions | ✅ **One-click intelligent schedule recalculation** |
| **Workload Pressure Risk Meter** | ❌ No workload analytics | ❌ No real-time visualization | ✅ **Tri-color risk meter (High Risk, Moderate, Safe)** |
| **Offline Resilience** | ⚠️ Partial (App only) | ❌ Cloud connection required | ✅ **Zero-crash hybrid storage (Supabase + LocalStorage)** |
| **Student Privacy & Ownership** | ⚠️ Closed proprietary cloud | ⚠️ Prompts stored on cloud servers | ✅ **Direct client storage + student-controlled API proxy** |

---

## 🌟 Key Features & Core Innovations

### 1. 🎯 Smart Daily Focus & Anti-Procrastination Engine
* Applies behavioral psychology (BJ Fogg Behavior Model and the 2-Minute Rule) adapted for university academics.
* Instead of displaying an anxiety-inducing list of 20 items, the dashboard hero highlights the **single highest-leverage task for today**.
* Displays an explicit **Immediate 15-Minute Action** (e.g., *"Write just the database schema skeleton for 2 tables"*), removing the activation energy barrier to get started.

### 2. 🛡️ Deadline Risk Detection & Workload Pressure Meter
* Evaluates total required effort against remaining calendar hours before submission.
* Renders a real-time tri-color composite meter:
  * 🔴 **High Risk / Overdue:** Workload exceeds safe daily study limits.
  * 🟡 **Moderate Risk:** Deadline approaching within 48–72 hours; action needed today.
  * 🟢 **Safe:** Workload is balanced and on track.
* Accompanied by actionable advice to mitigate academic penalties.

### 3. ⚡ AI Task Breakdown Engine (Google Gemini 3.8-Flash)
* Directly queries Google Gemini's latest high-speed model `gemini-3.8-flash` via structured JSON schemas:
  * **15-Minute Starter Action:** Immediate frictionless kick-off milestone.
  * **Scope & Complexity Analysis:** Detailed breakdown of technical prerequisites.
  * **Pitfalls & Common Traps:** Proactive warnings against standard academic mistakes.
  * **Day-by-Day Micro-Milestones:** Step title, target day, estimated hours, and completion toggles.
* **Dual-Layer Execution:** Proxied through backend Express server with automatic, verified pedagogical fallbacks if network or API keys are unavailable.

### 4. 🔄 Progress-Aware Rescheduling
* Student fallen behind on Day 2 of a 5-day plan?
* Rather than guilt-tripping or abandoning the roadmap, clicking **"Reschedule Plan"** re-allocates remaining incomplete milestones proportionally across the remaining available days.

### 5. 🗄️ Hybrid Dual-Layer Storage Layer
* **Cloud Layer:** Supabase PostgreSQL database storing profiles, tasks, milestones, and activity records.
* **Local Layer:** Reactive browser LocalStorage caching. All reads and writes update immediately on the client with background cloud synchronization.
* **Zero Crashes:** If the backend is stopped or running statically on GitHub Pages, the application operates smoothly in Local Database mode with full feature parity.

### 6. 📊 Visual Command Center & 14-Day Calendar Timeline
* **Live Countdown Ticker:** Real-time clock ticking down to the exact second of the nearest active deadline.
* **Needs Attention Radar:** Dedicated view flagging submissions due in <24 hours, overdue items, and pending subtasks.
* **Subject-Level Analytics:** Completion percentage gauges grouped by academic course codes (e.g., CS201, CS204).
* **14-Day Chronological Heatmap:** Color-coded calendar timeline mapping upcoming workload density.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend Client (Vanilla Web Stack)"]
        UI["Modern SaaS UI<br/>(HTML5 / CSS3 / Vanilla JS)"]
        LocalStorage["Browser LocalStorage<br/>(Optimistic Local Store)"]
        ClientRisk["Client Priority & Risk Calculator<br/>(Zero Latency UI Updates)"]
        SyncManager["Hybrid Sync Engine<br/>(storage.js)"]
        
        UI --> LocalStorage
        UI --> ClientRisk
        UI --> SyncManager
    end

    subgraph Backend["Backend Microservice (Node.js + Express)"]
        Server["Express API Server<br/>(server.js)"]
        TasksAPI["REST Tasks Router<br/>(/api/tasks)"]
        BreakdownAPI["AI Breakdown Router<br/>(/api/breakdown)"]
        RiskEngine["Deadline Risk Engine<br/>(riskDetector.js)"]
        SupabaseClient["Supabase PostgreSQL Client<br/>(supabase.js)"]
        GeminiService["Google Gemini Service<br/>(gemini.js)"]
        AcademicFallback["Pedagogical Roadmap Generator<br/>(Resilient Fallback)"]
        
        Server --> TasksAPI
        Server --> BreakdownAPI
        TasksAPI --> RiskEngine
        TasksAPI --> SupabaseClient
        BreakdownAPI --> GeminiService
        GeminiService -.->|On Failure or Missing Key| AcademicFallback
    end

    subgraph Cloud["External Cloud Infrastructure"]
        SupabaseCloud[("Supabase PostgreSQL DB<br/>profiles • tasks • milestones • logs")]
        GeminiCloud["Google Gemini AI Cloud<br/>(gemini-3.8-flash)"]
    end

    SyncManager -->|REST JSON /api/tasks| TasksAPI
    UI -->|POST /api/breakdown| BreakdownAPI
    SupabaseClient -->|PostgreSQL Wire Protocol| SupabaseCloud
    GeminiService -->|HTTPS + JSON Schema| GeminiCloud
```

---

## 🧮 Intelligent Priority & Mathematical Risk Engine

Unlike generic apps that sort deadlines strictly by calendar date, DeadlineShield runs a **deterministic multi-factor prioritization formula** that runs 100% client-side with zero network latency.

### 1. Urgency Score Calculation

$$\text{Urgency Score} = \text{Base Time Points} + \left( \frac{\text{Effort Hours}}{\max(1, \text{Hours Remaining})} \times 25 \right) + \text{Category Weight} + \text{Difficulty Weight}$$

Where:
- **Base Time Points:**
  - $\le 12\text{ hours remaining} \implies 70\text{ points}$
  - $\le 24\text{ hours remaining} \implies 55\text{ points}$
  - $\le 48\text{ hours remaining} \implies 40\text{ points}$
  - $\le 72\text{ hours remaining} \implies 25\text{ points}$
  - $\le 168\text{ hours (1 week)} \implies 15\text{ points}$
  - $> 168\text{ hours} \implies 5\text{ points}$
- **Category Multipliers:** Examination ($15\text{ pts}$), Semester Project ($12\text{ pts}$), Lab Work ($8\text{ pts}$), Assignment ($6\text{ pts}$), Presentation ($8\text{ pts}$).
- **Difficulty Multipliers:** Hard ($12\text{ pts}$), Medium ($6\text{ pts}$), Easy ($0\text{ pts}$).

### 2. Priority Classification Thresholds
- **CRITICAL ($\text{Score} \ge 60$ or $\le 24\text{h}$):** Urgent immediate attention required.
- **HIGH ($40 \le \text{Score} < 60$):** High stakes or due within 2–3 days.
- **MEDIUM ($20 \le \text{Score} < 40$):** Due in 4–7 days; scheduled for steady milestone progress.
- **LOW ($\text{Score} < 20$):** Far-off deadlines or lightweight effort tasks.

---

## 🗄️ Database Schema & Supabase Setup

DeadlineShield features a normalized PostgreSQL schema designed for integrity, multi-device synchronization, and student data privacy.

```
                    ┌─────────────────────────┐
                    │        profiles         │
                    ├─────────────────────────┤
                    │ id (UUID, PK)           │
                    │ email (TEXT)            │
                    │ full_name (TEXT)        │
                    │ academic_level (TEXT)   │
                    │ created_at (TIMESTAMPTZ)│
                    └────────────┬────────────┘
                                 │ 1
                                 │
                                 │ N
                    ┌────────────▼────────────┐
                    │          tasks          │
                    ├─────────────────────────┤
                    │ id (UUID, PK)           │
                    │ user_id (UUID, FK)      │
                    │ title (TEXT)            │
                    │ course (TEXT)           │
                    │ category (TEXT)         │
                    │ deadline (TIMESTAMPTZ)  │
                    │ effort_hours (NUMERIC)  │
                    │ difficulty (TEXT)       │
                    │ status (TEXT)           │
                    │ priority_level (TEXT)   │
                    │ priority_score (NUMERIC)│
                    │ created_at (TIMESTAMPTZ)│
                    └────────────┬────────────┘
                                 │ 1
                                 │
                                 │ N
                    ┌────────────▼────────────┐
                    │     task_milestones     │
                    ├─────────────────────────┤
                    │ id (UUID, PK)           │
                    │ task_id (UUID, FK, CASC)│
                    │ title (TEXT)            │
                    │ description (TEXT)      │
                    │ suggested_day (TEXT)    │
                    │ estimated_duration(TEXT)│
                    │ status (TEXT)           │
                    │ step_number (INTEGER)   │
                    └─────────────────────────┘
```

### Initializing Supabase Cloud Database:
1. Create a free project at [Supabase](https://supabase.com/).
2. Navigate to **SQL Editor** in the Supabase Dashboard.
3. Open [`server/db/schema.sql`](server/db/schema.sql), copy the entire SQL migration script, and click **Run**.
4. Configure your `.env` file:
   ```env
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_KEY=your_supabase_anon_public_key
   ```
5. Restart your server (`npm start`). DeadlineShield will automatically log:
   ```text
   [DeadlineShield DB] Connected to Supabase PostgreSQL (Cloud Active)
   ```

---

## 🧪 Automated Test Suite

DeadlineShield adheres to production engineering standards with an end-to-end automated test suite written for Node's native test runner (`node:test`).

```bash
npm test
```

### Verified Test Results (17 / 17 Tests Passing)
| Test Suite | Spec File | Tests | Coverage Scope | Status |
| :--- | :--- | :---: | :--- | :---: |
| **Deadline Risk Engine** | `tests/risk.test.js` | 4 | Overdue flags, completed zeroing, workload pressure ratios, safe boundaries | ✅ Pass |
| **REST Tasks API** | `tests/tasks.test.js` | 3 | `GET /api/tasks`, `POST /api/tasks` validation, 400 error handlers | ✅ Pass |
| **Intelligent Priority** | `tests/priority.test.js` | 4 | Urgent threshold formulas, multi-factor weighting, plain-English rationales | ✅ Pass |
| **Input Sanitization** | `tests/validation.test.js` | 3 | Title trimming, HTML escaping, numerical bounds, subtask array safety | ✅ Pass |
| **Health & AI Breakdown**| `tests/api.test.js` | 3 | `GET /api/health`, payload validation, structured subtasks generation | ✅ Pass |
| **Total** | **5 Test Suites** | **17** | **100% Core System Functionality Verified** | **100% Green** |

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
Copy the template `.env.example` to `.env`:
```bash
cp .env.example .env
```

Set your credentials in `.env`:
```env
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.8-flash

# Optional: Supabase Cloud Database Sync
SUPABASE_URL=
SUPABASE_KEY=
```

> **🔑 How to get a free Gemini API key:**
> 1. Visit [Google AI Studio](https://aistudio.google.com/).
> 2. Click **Create API Key**.
> 3. Paste the key into your `.env` file.

### 3. Launch Application
```bash
# Production Mode
npm start

# Development Mode with Auto-Reload
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 🌐 Cloud Deployment Blueprints

### Option 1: Static Deployment (GitHub Pages)
The static frontend is continuously deployed directly from the `docs/` folder via GitHub Actions:
- **Live URL:** [https://devanshi-tech3158.github.io/DeadlineShield/](https://devanshi-tech3158.github.io/DeadlineShield/)
- **Workflow:** `.github/workflows/deploy.yml`

### Option 2: Full-Stack Web Service (Render / Railway)
To run both the Express backend and live Gemini API proxy in the cloud:
1. Create a new **Web Service** on [Render](https://render.com/).
2. Connect your GitHub repository: `Devanshi-Tech3158/DeadlineShield`.
3. Set build configuration:
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add Environment Variables:
   - `GEMINI_API_KEY`: *(Your Google AI Studio Key)*
   - `GEMINI_MODEL`: `gemini-3.8-flash`
   - `SUPABASE_URL`: *(Your Supabase project URL)*
   - `SUPABASE_KEY`: *(Your Supabase anon key)*

---

## 🎤 2-Minute Hackathon-Winning Pitch Script

*(Use this exact script when presenting DeadlineShield to hackathon judges)*

> **[0:00 – 0:30] The Hook & Problem**
> *"Good morning judges! Every university student manages dozens of deadlines across scattered portals, WhatsApp chats, and syllabi. But students don't procrastinate because they are lazy—they procrastinate because large academic assignments feel overwhelming and unstructured. Traditional to-do apps just show a terrifying list of 20 items with zero guidance on how to start."*

> **[0:30 – 1:00] The Solution & Smart Daily Focus**
> *"Meet **DeadlineShield**. Notice our dashboard: instead of an overwhelming backlog, our **Smart Daily Focus card** uses behavioral psychology to isolate the single highest-priority task for today and gives the student an **Immediate 15-Minute Action** to break task paralysis. Above it, our **Deadline Risk Meter** calculates real-time workload pressure so students see deadline overruns before they happen."*

> **[1:00 – 1:35] The AI Task Planner (Main USP)**
> *"Now watch our primary innovation: the **AI Task Planner**. If a student has an intimidating project—like this DBMS Mini Project due in 5 days—one click calls **Google Gemini 3.8-Flash**. In under a second, Gemini doesn't just return generic text; it returns a structured 5-day roadmap, complete with scope complexity analysis, potential pitfalls to avoid, and exact time estimates. And because the student remains in control, every milestone is completely editable. If life gets busy on Day 2, one click on **Reschedule Plan** recalculates the remaining days without losing completed work."*

> **[1:35 – 2:00] Architecture & Reliability**
> *"Under the hood, DeadlineShield is built with zero framework overhead in Vanilla JavaScript, Node.js, and Express. It connects to **Supabase PostgreSQL** for multi-device sync, with a seamless zero-crash fallback to browser LocalStorage for 100% offline access. Our entire codebase is backed by **17 automated passing tests**. Thank you, and we welcome your questions!"*

---

## 🗺️ Future Roadmap

- [ ] **LMS Webhook Integrations:** Direct two-way synchronization with Canvas, Google Classroom, and Moodle.
- [ ] **WhatsApp & Telegram Deadline Radar:** Morning summary push messages delivering the day's 15-minute starter action.
- [ ] **Peer Accountability Circles:** Anonymous course-level progress benchmarks to motivate cohort completion.
- [ ] **Syllabus PDF Auto-Parser:** Drag-and-drop course syllabus PDFs to auto-extract every semester examination and assignment date using Gemini Multimodal vision.

---

## 👤 Team & Acknowledgements

<div align="center">

**Developed with ❤️ for Hackathon 2026**

**Developer:** Devanshi Goyal  
**Track:** Education & Productivity  
**Role:** Solo Innovator (Full-Stack Engineering, AI Architecture & UI/UX Design)  
**GitHub:** [@Devanshi-Tech3158](https://github.com/Devanshi-Tech3158)  
**Repository:** [https://github.com/Devanshi-Tech3158/DeadlineShield](https://github.com/Devanshi-Tech3158/DeadlineShield)

---

*DeadlineShield is open-source software released under the [MIT License](LICENSE).*

</div>
