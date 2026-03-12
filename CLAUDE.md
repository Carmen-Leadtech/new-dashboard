# CLAUDE.md — CV Career Accompaniment Platform

This file provides comprehensive context about the CV product for use with Claude Code and any AI assistant working on this project.

---

## 1. Product Overview

**Product name:** CV / ResumeCoach (brand varies by market — see Section 2)

**Vision:** Transform ResumeCoach from a transactional document editor into an intelligent **"Career Copilot"** — a global reference ecosystem that centralizes, manages, and enhances the entire professional lifecycle of users, from job search to hiring.

**Mission:** Not just create documents, but provide intelligence so candidates sell themselves better at every stage. Reduce effort and stress, increase confidence and results — from CV optimization to interview performance.

**Core strategic shift:** From aesthetic approach (templates) → results validation (automatic adaptation to job offers). From one-time transactional use → long-term retention (LTV) by managing user success.

**Current state (March 2026):**
- Originally launched as an AI-powered CV/resume builder and cover letter editor.
- Now pivoting to a **full job search suite**, adding LinkedIn Profile Analyzer (launched late February 2026) and Interview Practice tool (launching late March 2026).
- Part of a multi-project organization (Leadtech / GPEC) operating multiple SaaS products across different domains (QR codes, B1/B2 visas, PDF tools, Vital Records, etc.).

**Key features (active, in development, or planned):**
1. AI-powered CV builder (4 creation paths — see Section 6)
2. CV Review (AI analysis of existing CV with improvement suggestions)
3. LinkedIn Profile Analyzer (launched Feb 2026)
4. Interview Practice / Simulation tool (launching Q3–Q4 2026)
5. Cover Letter Generator (AI-assisted, tailored per job posting)
6. Online CV with shareable link + view tracking
7. Job Match / ATS Compatibility checker (CV vs job description)
8. Remote Jobs unlock (gamified feature tied to user progression)
9. Job Tracking Dashboard (planned Q3 2026)
10. AI Contextual Writer powered by Job Description (planned Q2 2026)

**Differentiation vs competitors (Enhancv, Resume Now, aiApply, Zety, Resume.io, Canva):**
- Positioned as a **"Coach/Trainer"**, not a text generator or mass automator.
- AI as an "Invisible Assistant" — suggests, explains each decision, guides the user to build confidence rather than replacing them.
- Premium = assuming responsibility ("Let me do it for you") and delegating critical work.
- The Job Description (JD) as the source of truth to contextualize AI output — solves the "robot smell" problem.
- Gamified progression system: users level up as they complete preparation tasks, unlocking the Remote Jobs search feature at the "Top Candidate" tier.

---

## 2. Business Context and Company

**Company:** Leadtech Innovation SL (also referred to as GPEC internally). Barcelona-based tech company. Legal entity for the CV product: **Lead Career SL**. The "Leadtech" brand is deliberately kept invisible to end users.

**Platform context:** CV is one product within a multi-domain Leadtech ecosystem. Other active projects include: QR codes, B1/B2 visa tools, PDF tools, Vital Records. Teams are organized by product area (SEO Frontend, Product, Growth, Design, etc.).

**Multi-domain strategy:** Instead of subdirectories, Leadtech uses separate domains per market to dominate local SEO and branding:

| Domain | Market |
|---|---|
| `resumecoach.com` | US / UK |
| `onlinecv.es` | Spain / LatAm |
| `onlinecv.fr` | France |
| `onlinecv.it` | Italy |
| `onlinecurriculo.com` | Brazil |
| `onlinelebenslauf.com` | DACH (Germany, Austria, Switzerland) |

**Tech stack:**
- **Marketing/content:** WordPress Multisite shared across all domains
- **Editor:** Single Page Application (SPA, React) hosted on `app.[domain]` subdomains — identical across all markets
- **No native iOS/Android apps** — everything is web-responsive
- **AI:** ChatGPT / OpenAI powering AI CV Builder, cover letter generator, skills generator, and profile tools
- **LinkedIn Analyzer:** Uses Apify as data provider; fallback options in development

**Business model:**
- **Freemium:** Free plan limited to TXT download. Premium unlocks PDF download, advanced AI, unlimited CVs.
- **Subscription:** Cyclic billing every **4 weeks** (not monthly) after a low-cost trial (14 days).
- **Pricing:** ~€29.95 / $29.95 standard; €34.95 in Germany. Monthly + yearly plan options tested.
- Payment methods: Credit Card (Stripe), Apple Pay, Google Pay, Amazon Pay.
- Subscription states: `active`, `cancelled`, `none`.

**Key UX friction / business risk:**
- Biggest drop-off: **paywall at download** — users invest time creating CV before discovering PDF requires payment.
- **Critical reputational risk:** Lack of transparency around auto-renewal is the #1 complaint across all markets. Has triggered regulatory actions (AGCM in Italy, OCU complaints in Spain).

**Distribution/acquisition:** SEM (paid search), SEO (organic), multiple landing page variants per market/language.

**Markets:** Primarily Spain and English-speaking markets (US, UK, Canada, Australia). Localization for France, Italy, Brazil, Germany, and Latin America.

**Competitive position:** Leadtech sits in **"Tier 3"** of the global market (competing vs Zety, Resume.io, Canva). Competitive advantage is **local accessibility and geo-segmented SEO traffic** via independent domains — not more features or lower price.

**Localization strategy (hyper-local, not just translation):**
- **Tone:** Motivational ("Coach") in English, formal ("vous") in French, colloquial in German.
- **Trust signals:** Local employer logos adapted per market (Mercadona in ES, SNCF in FR, Atacadão in BR).
- **Hyper-local content:** Country-specific articles (Parcoursup/Alternance in FR, Jovem Aprendiz in BR, Bewerbungsfoto/Minijob in DE, Europass standard in IT/ES).

**Outsourcing context:** The product has an outsourced development component. Confluence and Jira are used for project management (Atlassian suite).

---

## 3. Target Users / Personas

Based on 10 user research interviews conducted by the CV team (interviewer: "Beba" / Bedalinda / Claudia), the following user profiles emerge:

### 3.1 The Active Job Seeker (Unemployed, Urgent)
- **Examples:** Alyssa (Northern California, resigned Jan), Sable (single mom, looking for full-time remote), Rasheeda (fraud detection agent wanting to leave call center work), Tylaine (caregiver of autistic child, needs strict remote/flexible work)
- **Characteristics:** Spending 1–8 hours/day on job search. Using Indeed, LinkedIn, Facebook Groups, YouTube channels, remote job boards. Highly frustrated by ghosting and lack of feedback.
- **Tools used:** Microsoft Word or Canva for CV; ChatGPT occasionally (some skeptical); email or spreadsheet to track applications.
- **Pain points:** Ghosting, no feedback after rejection, ATS filters they don't understand, inability to narrow job searches to what they actually want, cover letter effort for no return, imposter syndrome.
- **Ideal product:** Something that helps them tailor the CV quickly, practice interviews, and reduces the manual labor of applying.

### 3.2 The Strategic Career Builder (Employed, Selective)
- **Examples:** Matthew (ex-Chase fintech PM, on hiatus, traveling), Noam (Berlin, senior product professional, applies globally), Carlos (Spain, tech sector, not urgent)
- **Characteristics:** Apply selectively to roles they care about. Research companies deeply before applying. Use ChatGPT and LinkedIn heavily. Prioritize company culture and mission.
- **Tools used:** Enhancv (Noam), LinkedIn, ChatGPT for company research and CV tailoring. Excel/Google Sheets for tracking.
- **Pain points:** Job postings that aren't real, lack of transparency about hiring process, ATS compatibility uncertainty, slow European hiring processes.
- **Ideal product:** An end-to-end platform from career reflection → document creation → job matching → interview prep → negotiation coaching. One-click "match resume to job and apply."

### 3.3 The Design-Conscious Professional (Mid-level, Tech/Creative)
- **Examples:** Erika (SEO Frontend dev, Argentina → Spain), Fany (Product Specialist, Spain, highly experienced job seeker), Danial (illustrator, early career)
- **Characteristics:** Create their own CVs in Illustrator/Canva. Use ChatGPT for content refinement (not design). Value aesthetics and standing out. Aware of ATS but prefer distinctive CVs.
- **Tools used:** Adobe Illustrator or Canva for design; ChatGPT (60/40 split with design tool) for content; LinkedIn, InfoJobs, Indeed, remote job boards.
- **Pain points:** Generic AI suggestions that homogenize CVs; not wanting to look like everyone else; difficulty balancing ATS compliance with visual distinctiveness; LinkedIn profile not performing well.
- **Ideal product:** CV tool with design freedom, ATS validation, LinkedIn analysis, job match checker, and application tracking with status updates (like InfoJobs's CV-read/CV-accepted/CV-rejected tracker).

### 3.4 The Transition Seeker (Career Change, Gap in Employment)
- **Examples:** Tylaine (sales → customer success, imposter syndrome), Rasheeda (data entry preference, no college degree), Sable (freelance AI trainer → full-time)
- **Characteristics:** Dealing with employment gaps, skill mismatches, or lack of formal credentials. Need help positioning their transferable skills. High anxiety about interviews.
- **Pain points:** ATS systems filtering them out before a human sees them, jobs requiring more formal credentials than they have, not knowing which roles their skills qualify them for, imposter syndrome in interviews.
- **Ideal product:** A tool that maps their skills to job categories (not just titles), gives ATS-specific keyword help, and provides interview simulation to build confidence.

### 3.5 Internal Leadtech Employee (used for internal UX research)
- **Examples:** Erika (SEO Frontend), Carlos (works in same org group as CV project), Fany (transitioning to Product Specialist on QR project)
- **Note:** Several interviewees are Leadtech employees participating in internal research. Their feedback is colored by tech literacy and product awareness.

---

## 4. Main Problems Being Solved

### For job seekers:
1. **Ghosting and lack of feedback** — Candidates invest significant effort and hear nothing back. Universally the #1 frustration across all 10 interviews.
2. **ATS filtering** — Many candidates don't understand applicant tracking systems; resumes are rejected before human review. Users want keyword optimization and compatibility scoring.
3. **CV tailoring overhead** — Adapting a resume for each job application is time-consuming. Users want AI-assisted tailoring that preserves their voice.
4. **Cover letter burden** — Writing a personalized cover letter per application is tedious; many skip it or use templates. AI generation would dramatically reduce friction.
5. **Interview anxiety and unpreparedness** — Nervousness, imposter syndrome, and blanking on questions is common. Users want simulation/practice with realistic questions.
6. **LinkedIn profile underperformance** — Many have outdated or mediocre LinkedIn profiles. AI analysis and suggestions are highly valued.
7. **Job search noise** — Too many irrelevant job postings; difficulty filtering to relevant roles. Users want better search with skills-based matching, not just keyword matching.
8. **Lack of progress visibility** — Job seekers feel they're in an abyss; they want to see that their CV is being viewed, applications are progressing, and they are improving.

### For the business:
1. **Conversion from visitor to paying subscriber** — Drop-off between upload step and product view; checkout friction.
2. **Retention and engagement** — Users come for a one-time CV creation; turning this into recurring usage is the core product challenge.
3. **Feature discovery** — Users don't know what the platform can do beyond CV creation ("feature blindness").
4. **Trust in AI-generated content** — Some users are skeptical of AI, fear generic output, want to feel in control and that output is personalized to them.

---

## 5. Key Domains and Features

### CV Builder
- 4 creation paths:
  1. Import existing CV + AI Improvement
  2. Import existing CV (no AI)
  3. New CV via Quick AI Questions
  4. New CV from scratch (manual)
- Templates: Users want 6–10 options, ATS-compatible formats, design flexibility (column layouts, colors, dividers, photo optional)
- Export: PDF with clickable links
- Users expect: edit control, no lock-in to AI output, ability to see "last edited" timestamps

### CV Review (AI Analysis)
- AI reviews uploaded CV and gives personalized improvement suggestions
- Must feel like an expert human reviewer, not a generic bot
- Rated 5/5 by nearly all interviewees as a core feature
- Users want section-by-section guidance, keyword gap analysis, ATS score

### LinkedIn Profile Analyzer
- Launched late February 2026
- Analyzes LinkedIn profile and provides AI-powered improvement recommendations
- Rated 4–5/5 by most users (caveat: LinkedIn API limitations noted by one tech user)
- Addresses the gap between CV quality and LinkedIn profile quality
- Users who apply primarily via LinkedIn see this as highly valuable

### Cover Letter Generator
- AI-assisted creation and adaptation per job posting
- User inputs job description → AI generates tailored cover letter
- User must retain edit control and ability to humanize output
- Rated 4–5/5; seen as major time-saver
- Key concern: output should not sound "written by AI"

### Interview Practice / Simulation
- Launching late March 2026
- Simulates common interview questions (role-specific, industry-specific)
- Helps users with confidence building, not just question prep
- Users want: tips for handling nerves, guidance on body language/pacing, video recording option with feedback
- Rated 4–5/5 for anxiety-prone users; one experienced user rated lower (practices with real people instead)

### Job Match / ATS Checker
- Compares CV against a specific job description
- Shows compatibility percentage and suggests changes
- Rated 5/5 as a core differentiator: "it's a 10"
- Links naturally to the CV tailoring flow (match → suggest changes → apply)

### Online CV / Shareable Link
- Generates a public URL for the CV
- Tracks who viewed it
- Mixed reactions: some love the LinkedIn-style view tracking (5/5); others find view-only data frustrating without follow-up context; privacy-sensitive users dislike it
- Best use case: sharing with specific recruiters or collaborators for feedback

### Remote Jobs (Gamified Unlock)
- Accessing a curated remote job board is the reward for completing all progression tasks
- The "gamification" of the platform: users level up from "Emerging Talent" → "Active Candidate" → "Top Candidate"
- Controversial UX: some users feel forced/manipulated by the lock; prefer soft suggestions over hard gates
- Recommended UX improvement: be explicit about what each level unlocks and why

### Progress Dashboard
- Central hub showing: My Documents (CVs, cover letters), My Progress (task checklist), LinkedIn Analysis, Resume Reviews
- Key insight from user tests: users want to see both document completion AND application activity (jobs applied, interviews booked, views received)
- Suggested addition: application tracker integrated with job boards (auto-sync status updates like InfoJobs's "CV read/accepted/rejected" tracking)

---

## 6. Business Rules

- **Conversion** is defined as completion of `initial_purchase_event`.
- **Net revenue** = `revenue` where `revenue_type = income` minus `revenue` where `revenue_type = refund`.
- **Active User** = any user with a session on any project URL.
- **User types:** `visitor` (anonymous) or `registered` (post-signup, matched to internal DB via `userID`).
- **Subscription status values:** `active`, `cancelled`, `none`.
- Payment methods all fire the same `initial_purchase_event` regardless of payment method (CC, Stripe, Apple, Google, Amazon).
- **ATS compatibility:** Templates and AI output should be ATS-passable by default. No image-heavy or graphic-only formats that break ATS parsing.
- **CV creation logic:** Users may import an existing CV OR build from scratch. The AI improvement path requires an uploaded document as input.
- **Localization:** CV content generation and UI must support at minimum Spanish and English. Some users operate in multilingual contexts (Spain + Argentina + US).

---

## 7. Analytics / Amplitude Context

**Platform:** Amplitude (product analytics)

### Key Events

| Event | Description |
|---|---|
| `initial_purchase_event` | Primary conversion — new sale (CC, Stripe, Apple Pay, Google Pay, Amazon) |
| `renewal_event` | Subscription recurring billing |
| `cancellation_event` | Churn indicator |
| `signup` | User registration (visitor → registered) |
| `view_landing` | Landing page viewed |
| `view_upload` | Upload CV step viewed |
| `view_product` | Product/features page viewed |
| `view_payment` | Payment page viewed |
| `view_thankyou` | Post-purchase confirmation page |

### Primary Sales Funnel
```
view_landing → view_upload → signup → view_product → view_payment → view_thankyou
```

### Critical Drop-off Points
1. Between `view_upload` and `view_product` — value perception gap (users don't yet understand what they get)
2. Between `view_payment` and `view_thankyou` — checkout friction

### Key Event Properties

| Property | Values / Description |
|---|---|
| `productId` | Identifies the specific service purchased |
| `revenue` | Monetary value for income/refund analysis |
| `revenue_type` | `income` or `refund` |
| `Score` | Numerical quality rating for CV or LinkedIn profile |

### User Properties

| Property | Values |
|---|---|
| `user_type` | `visitor` or `registered` |
| `subscription_status` | `active`, `cancelled`, or `none` |
| `utm_source` | Attribution source (current session) |
| `utm_medium` | Attribution medium |
| `utm_campaign` | Attribution campaign |

### Segmentation
- Engagement is segmented by `subscription_status` and `user_type`.
- `initial_purchase_event` is the source of truth for all payment methods.

---

## 7.1. Amplitude Live Configuration

> Auto-enriched from Amplitude on 2026-03-11. Production project: **CV** (`appId: 100000683`), Org: **Leadtech EU** (`orgId: 100000170`).

### Project Settings

| Setting | Value |
|---|---|
| **Production App ID** | `100000683` |
| **Stage App ID** | `100000684` |
| **Org ID** | `100000170` (Leadtech EU) |
| **Timezone** | `Europe/Madrid` |
| **Currency** | EUR (`es-es` locale) |
| **Session timeout** | 30 minutes |
| **Amplitude URL** | https://app.eu.amplitude.com/analytics/leadtech/home/project/100000683 |

### Key Dashboards (Production)

| Dashboard | ID | Description | Notes |
|---|---|---|---|
| **Funnel CV - CL** | `e-iuolmyge` | Purchase funnel by device — 14 charts | ✅ Official. Last modified 2026-03-04 |
| **Asistente Contenido AI** | `e-bxezb5op` | AI content usage, conversion & sales — 15 charts | ✅ Official. 181 views |
| **Semanal - Funnels** | `e-rslhx442` | Weekly funnel report — 10 charts | Last modified 2026-02-27 |
| **Funnels - Mobile** | `e-5j3nnxe` | Mobile-specific funnel breakdown — 7 charts | 66 views |
| **Dashboard Funnels** | `e-ut58p03` | General funnel dashboard — 2 charts | 51 views |
| **Funnel total editor** | `e-ztvd5l9` | Full editor funnel | Active |

### Key Charts (Production)

| Chart | ID | Type | Description |
|---|---|---|---|
| **Funnel Desktop** | `e-mr6ui7pf` | Funnel | Main desktop purchase funnel (43 views, last seen 2026-03-09) |
| **Funnel mobile** | `e-kdhp8wpu` | Funnel | Main mobile purchase funnel (22 views) |
| **CR Landing-Initial Purchase** | `e-5d1d9qxg` | Funnel | CR from `view_landing` → `initial_purchase_event` in 24h |
| **CR Landing-Initial Purchase SEO** | `e-l3w0w0pa` | Funnel | Same as above, SEO traffic segment only |
| **CR Landing to Purchase** | `e-s75qmdkf` | Funnel | Overall landing-to-subscription conversion rate |
| **Initial Purchase by Domain** | `e-b2fnxcyn` | Event Segmentation | Daily sales grouped by domain (viewed 2026-03-11) |
| **Initial Purchase Meta by Country** | `e-xsh7wg8d` | Data Table | Sales by country, Meta channel |
| **Purchase from Linkedin Tab** | `e-qnu1e95p` | Funnel | Purchases from LinkedIn Analyzer tab (active Mar 2026) |
| **Revenue by CV-IA Flow** | `e-u69lrn6a` | Revenue LTV | Revenue by CV+AI creation path |
| **Unsuscribe Funnel** | `e-lbufs3dk` | Funnel | Cancellation/unsubscribe funnel (21 views) |
| **Time to purchase by device** | `e-pocssohp` | Funnel | Time from landing to purchase, by device |
| **Funnel Import+IA** | `e-a3tb9b0y` | Funnel | Funnel for Import CV + AI Improvement path |
| **Funnel CL - AI - Desktop** | `e-npxwx7z2` | Funnel | Cover Letter AI creation funnel, desktop (19 views) |
| **Evolución signup por métodos** | `e-m7bqerew` | Event Segmentation | Signup evolution by method (Google, email, Apple, etc.) |
| **Full Funnel (CV)** | `e-s6zy7ywx` | Funnel | End-to-end funnel view |

### Key Cohorts (Production)

| Cohort | ID | Description | Last Updated |
|---|---|---|---|
| **initial_purchase_none_domain** | `e-kv1fc7nf` | Purchasers with no domain attribution | 2026-02-09 |
| **Cancellations_last_7_all_domains** | `e-a28o77y5` | Cancellations in last 7 days, all domains | 2026-03-09 |
| **renewal_event_not_cycle_1_CV** | `e-y2ck2ll5` | Renewals beyond cycle 1 (retained subscribers) | 2026-02-17 |
| **Compras desde Dashboard** | `e-x97uheu1` | Users who purchased from the dashboard | 2024-11-07 |
| **Usuarios Importan y Compran** | `e-3c5iik10` | Users who imported a CV AND purchased | 2024-04-15 |
| **Usuarios Importarn CV** | `e-3b8n04li` | Users who imported a CV (any outcome) | 2024-04-16 |
| **Ven Dashboard sin Sub Activa** | `e-7zb1nsta` | Users who see dashboard without active subscription | 2024-11-07 |
| **Usuarios que ven Landing** | `e-f14kteu0` | Users who viewed any landing page | 2024-02-22 |
| **Ventas (TYpage) con CV** | `e-u11cyip` | Sales (TY page) attributed to CV creation | 2025-06-19 |
| **Ventas (TYpage) con Cover Letter** | `e-bvaz59l` | Sales (TY page) attributed to Cover Letter | 2025-06-19 |
| **Uso de CV** | `e-p80kd8g` | Users actively using CV editor | 2025-06-19 |
| **Uso de LETTER** | `e-rcblk4f` | Users actively using Cover Letter | 2025-06-19 |
| **Active_users_FR_last_90_days** | `e-y81ytufm` | Active French users, last 90 days | 2026-03-06 |
| **Tokens used in Objective** | `e-3lloz8ay` | AI token usage in Objective section | 2023-09-21 |
| **Tokens used in Skills** | `e-plwy226j` | AI token usage in Skills section | 2023-09-21 |
| **Tokens used in Experience** | `e-yv5yvuo8` | AI token usage in Experience section | 2023-09-21 |

---

## 8. Strategic Priorities 2026

### Vision: "CV Editor" → "Career Copilot"
The core strategic shift is from a transactional document tool to a full intelligent career ecosystem managing user success long-term (LTV focus).

### Key problems driving the strategy
- **85% of users don't return after the first week** — value ends at PDF download
- **36.1% of mobile users at the "Finish" screen don't download** — +7.2% relative friction vs desktop
- **73% of US users suffer interview anxiety** — uncovered monetization and retention opportunity
- **"AI paradox":** Users want AI speed but fear sounding robotic. Editing generic AI suggestions takes 1m19s vs 51s writing manually — the JD (Job Description) as context source is the solution
- **Market divergence:** US = volume + ATS validation + discovery; Europe = precision + perfect match + uncertainty reduction

### Quarterly Roadmap 2026

**Q1 — Stop the bleeding + Stack unlock**
- Critical UX fixes in the creation flow
- Smart Bridge: guide users into the ecosystem instead of expelling them after download
- LinkedIn Profile Analyzer v1 (premium retention)
- Monetization optimizations (Stripe, checkout)

**Q2 — Accelerate creation + Decoupling**
- AI Contextual Suite: JD as source of truth for all AI output
- Scalable navigation implementation
- LinkedIn v2 (lead magnet for conversion)
- New landing pages

**Q3 — Create the habit (Smart Dashboard)**
- Dashboard with Job Tracking to reduce anxiety
- AI Smart Coach inside the editor (technical confidence)
- AI Interviewer begins

**Q4 — Complete Ecosystem**
- AI Interviewer full launch (voice/text)
- Dashboard with Smart Job Matching (offers tailored to profile)
- Modular paid Add-ons
- Integrated Job Search discovery

### Technical execution strategy ("Inside-Out")
- Product innovation won't be blocked by technical migration
- **Satellite execution:** While 2 devs renovate the "core" (Editor refactoring, Q1–Q2), 3 devs build the new ecosystem (Dashboard, Tracker, Interviewer) with new code
- Goal: deliver value from month 1, build without new technical debt, project **+50% development speed increase** post-migration

### Growth & Conversion (active Jira experiments)
- A/B tests on hero section design and copies (mobile-first, ES market)
- "Copies aggressive hook" tests
- Template Europass variants
- Value prop: "Tailor your CV for every job opening with AI"
- Simplifying paywall and pricing perception
- Adding Google/Apple Pay to checkout; monthly + yearly plan options
- Removing `view_upload` step to reduce funnel friction
- Reducing sign-up friction on mobile (highlight social login, hide email field)
- Adding Apple social login on mobile

### Engagement & Retention
- Reduce "feature blindness" — guide users to discover the full product
- Gamified progression (task completion → level up → unlock Remote Jobs)
- Freemium content gates for free users
- Personalized widgets and interactive views

### Trust & AI Perception
- Key concern: AI output that sounds generic ("robot smell")
- AI should suggest and explain decisions, not replace the user
- Trust signals: transparency about how AI works, user control, data privacy guarantees
- JD-contextualized AI as the main solution to generic output

### UX Improvements from User Testing
- Dashboard: clearer progress levels (arrows, steps, ladder metaphor)
- Clarify what's unlocked at each level — no vague "unlock" buttons
- Add last-edited timestamps to documents
- Add application tracker (jobs applied, statuses, interviews scheduled)
- Separate "optimize profile" module from "find and apply to jobs" module

---

## 9. Key Terminology / Glossary

| Term | Definition |
|---|---|
| **CV** | Curriculum Vitae (used interchangeably with "resume" depending on market; CV is standard in Spain/Europe/Latin America, "resume" in US/Canada) |
| **ATS** | Applicant Tracking System — software used by recruiters to filter CVs by keywords and format. Very common in the US/Canada; growing in Spain/Europe. ATS-compatible CVs avoid images, complex layouts, and use standard fonts |
| **Cover letter** | A personalized letter accompanying a job application. Less commonly required in Spain; more common in the US/UK |
| **LinkedIn Analyzer** | The CV platform feature that reviews a user's LinkedIn profile and gives AI-powered improvement recommendations |
| **Interview Practice** | The CV platform feature (launching March 2026) for simulated job interview questions |
| **Top Candidate** | The highest tier in the platform's gamified progression system, unlocked by completing all recommended preparation tasks |
| **Remote Jobs unlock** | A curated remote job board feature unlocked when users reach "Top Candidate" status |
| **Resume Review** | AI analysis of an uploaded CV with personalized suggestions for improvement |
| **Job Match** | Feature comparing a user's CV against a specific job description to show compatibility score and keyword gaps |
| **Shareable Link / Online CV** | A public URL version of the user's CV that tracks who has viewed it |
| **initial_purchase_event** | Amplitude event: the primary conversion trigger for all payment methods |
| **view_upload** | Amplitude funnel event: the CV upload step (being tested for removal) |
| **GPEC / Leadtech** | The parent company/organization. Leadtech operates multiple SaaS products from Barcelona |
| **InfoJobs** | Major Spanish job board (competitor/partner reference point) known for application status tracking ("CV read / CV accepted / CV rejected") |
| **Indeed / LinkedIn** | Primary job search platforms used by target users. LinkedIn is the most-used by interviewees across markets |
| **Enhancv** | Competitor resume builder mentioned by one interviewee (Noam) as a benchmark — notable for inline AI suggestions, ATS scoring, and job description matching within the editor |
| **Canva** | Free design tool widely used by non-technical users to create CVs; frequent competitor/alternative mentioned by interviewees |
| **ChatGPT / Gemini / Copilot** | AI tools users already use for CV writing, content improvement, company research, and cover letter drafting |
| **ATS Score / CV Score** | The `Score` property in Amplitude representing a numerical quality rating for a user's CV or LinkedIn profile |
| **Imposter syndrome** | Psychological phenomenon mentioned frequently by users — feeling unqualified for roles despite having the skills. Relevant to interview prep and confidence-building features |
| **Ghosting** | When a company stops responding after an application or interview with no explanation. The #1 job search frustration across all user interviews |

---

## 10. User Research Summary

**Research conducted:** 10 user interviews (Jan–March 2026) by Bedalinda ("Beba") / Claudia from the CV team.

**Interview participants:**

| Name | Location | Background | Actively seeking? |
|---|---|---|---|
| Alyssa | Northern California, US | Property management / admin, nonprofit work | Yes (1 year unemployed) |
| Danial | US | Illustrator, early career | Yes |
| Erika Agrelo | Spain (from Argentina) | SEO Frontend developer (Leadtech) | No (stable) |
| Matthew | Traveling, ex-Chase fintech PM | Product Management | Casually (on hiatus) |
| Sable | US | Freelance AI training, customer service | Yes (seeking full-time) |
| Tylaine | US | Sales/customer success, caregiver | Yes (remote-only) |
| Carlos Nuñez | Spain | Tech professional (Leadtech org) | No (recently placed) |
| Fany Vázquez | Spain (Galicia) | Product Specialist (transitioning, Leadtech) | Not urgent (practices regularly) |
| Rasheeda M. | US | Fraud detection agent (call center, wants to leave) | Yes (actively) |
| Noam Auerbach | Berlin, Germany | Senior product professional | Recently searched (globally) |

**Concept test scores (1–5 scale, average across respondents):**

| Feature | Avg Score | Notes |
|---|---|---|
| CV auto-review with AI suggestions | 5/5 | Universal enthusiasm |
| Cover letter AI generation | 4–5/5 | High demand; concern about AI-sounding output |
| Interview simulation/practice | 4–5/5 | Critical for anxiety-prone users |
| Job match / ATS compatibility score | 4–5/5 | "A 10" from one user |
| LinkedIn profile AI analysis | 3–5/5 | Lower from non-LinkedIn users; high from LinkedIn-heavy users |
| Resume adapted to job description | 3–4/5 | Concern about losing personal voice; want human control |
| Online CV with shareable link + view tracking | 3–5/5 | Mixed: privacy-sensitive users rate low; tracking-positive users rate high |
| AI professional photo generator | 3–4/5 | Useful for LinkedIn; not for CV in some markets (Germany: no photo) |

**Prototype dashboard feedback (key themes):**
- Progress tracker is intuitive and motivating ("I'd check this every day")
- "Unlock Remote Jobs" gate feels manipulative when not clearly explained — needs better UX copy
- Users want application tracking integrated (not just document tracking)
- LinkedIn Analyzer and Remote Jobs rated as the two most valuable elements
- Separation of "optimize profile" module from "active job search" module suggested

---

## 11. Technical and Integration Notes

- **Jira project key:** CV (475 issues tracked as of 2026-03-11)
- **Jira issue fields of note:** Mercado (market), Emotional Core, Fuente del insight (insight source), Estado Oportunidad, Team, Área de producto, Landing URL de Amplitude, Country, Language, Dispositivo (device)
- **Linked projects in Jira:** RC (ResumeCoach), DC (other domain)
- **LinkedIn Analyzer uses Apify** as data provider; fallback options being developed (PDF upload or alternative provider) for cases where Apify fails
- **Confluence** used for documentation (source of the CV-AI Interview PDF: "AI Interview - MVP vs 3rd Parties")
- **Gema (AI prompt):** Internal AI prompt system referenced in Jira; a known bug is that Spanish/English mix in the gem's instructions affects output quality
- **Design system:** The project has a dedicated design system prompt document ("CV Design System Prompt" dated 05/03/26)

---

## 12. Known Information Gaps

When working with this context, be aware these internal metrics are **not documented** and should not be assumed:
- Real active user metrics (MAU/DAU), LTV, Churn rate and CAC per market
- Exact AI infrastructure used internally and AI component usage metrics
- Precise technical stack of the editor beyond the SPA assumption

---

# TECHNICAL ARCHITECTURE SECTIONS

---

## 13. TECHNICAL ARCHITECTURE AND STACK — PHASES 1 & 2

### 13.1. Strategic Context: From Monolith to Microfrontends

The CV product's technical transformation aligns directly with the product vision for Q2–Q4 2026 (Smart Dashboard, AI Coach, Interview Practice, Job Tracker).

**Current problem:** The legacy monolith is tightly coupled, making it difficult to add new features without impacting existing ones. Dependency migration (Webpack, Redux, Material-UI, Jest) is overdue, and developers need velocity to implement complex features like AI Contextual Writer and Interview Simulation.

**Solution:** Modernize the frontend stack and decouple apps using Module Federation, enabling small teams to work in parallel on new features (Dashboard, Interview Practice) while refactoring legacy components.

**General timeline:**
- **Phase 1** (RC-31191): Q1 2026 — Base stack + UI Kit + Login/User as microfrontends
- **Phase 2** (RC-31533): Q1 S5 — Q2 S4 (9 Mar — 29 May 2026) — Decoupling legacy apps (Shop, Payment, Share, ThankYou)
- **Phase 3** (planned start June 2026): Refactor cv-app-editor (the most complex app)

---

### 13.2. Phase 1 (RC-31191): Stack Target, UI Kit, Infrastructure Base

**Epic:** https://leadtech.atlassian.net/browse/RC-31191

**Objective:** Unlock the technical stack to migrate legacy apps to a modern microservices/microfrontends architecture.

**Status as of 2026-03-11:** In progress.

#### 13.2.1. Stack Target: Vite, React 19, Zustand, TanStack Query

**From:**
- Webpack + React 16/18 mixed + Material-UI + Redux

**To:**
- Vite 6 + React 18.3/19 + TypeScript 5+ + Zustand 5 + TanStack Query v5 + Module Federation

**Benefits:**
- **Vite:** Faster build + HMR (target: dev startup < 2s)
- **React 19:** Server Components readiness, better performance
- **Zustand:** Simpler state management than Redux, smaller bundle
- **TanStack Query:** Data fetching + caching + synchronization (replaces Redux for server state)
- **TypeScript 5+:** Better type safety, no `any`
- **Module Federation:** App decoupling, independent deployment

**Core dependencies updated:**
- Node.js 24 LTS (already in `.nvmrc`)
- No critical vulnerabilities
- Successful builds

#### 13.2.2. Design System: cv-ui-kit

**Objective:** Completely replace Material-UI with a proprietary UI Kit.

**Base components (Atomic Design):**
- **Atoms:** Button, TextField, Checkbox, Switch, Label
- **Molecules:** Card, Dialog, Tabs, Menu, Pagination
- **Organisms:** Form layouts, complex modals, navigation

**Specifications per component:**
- Storybook (3–8 stories per component, autodocs)
- Vitest (coverage >= 75–80%)
- Accessibility (roles, aria-labels, focus management)
- Dark mode support
- Responsive (mobile, tablet, desktop)

**Design tokens (CSS variables):**
- Exported from Figma via Style Dictionary
- Standardized token → component mapping
- Elimination of magic numbers in components
- Source of truth: `design-system-tokens.css` in packages/ui

**Status:**
- Key components (TextField, Select, Button, Card, Dialog, Tabs) — in development
- Architecture documentation — to be done

#### 13.2.3. Login and User as Microfrontends (Module Federation)

**Apps migrated to modern stack as proof of concept:**

**cv-app-login:**
- React 19 + TypeScript 100%
- TanStack Query for useLogin, useGoogleAuth, usePasswordReset, useSignUp
- Zustand for UI state (modal open, form errors, etc.)
- Complete elimination of Redux, Material-UI, Webpack
- Vitest tests > 60% coverage
- Integrated with cv-ui-kit

**cv-app-user:**
- Similar refactor to cv-app-login
- Protected routes with shared auth state (Zustand)
- E2E tests with Playwright (login → user → protected routes)

**Module Federation setup:**
- Shell app (container) loads Login and User as remotes
- Shared dependencies configured in Vite (React, ReactDOM, Zustand, TanStack Query)
- remoteEntry.js loaded without CORS errors

#### 13.2.4. Infrastructure: Docker Staging, CI/CD, Node 24

**Docker Staging (local):**
- `docker-compose.staging.yml` with Nginx reverse proxy
- All microfrontends served from static builds (/dist)
- CORS configured for Module Federation
- Health checks, logging, security (HSTS headers, X-Frame-Options)
- Local domain: https://local.resumecoach.com (with mkcert)

**Scripts and Makefile:**
- `scripts/docker-staging.sh` — setup, start, stop, rebuild, logs, health, clean
- `scripts/verify-docker-setup.sh` — pre-flight validations
- `Makefile` — shortcut commands (make docker-start, docker-stop, etc.)

**CI/CD (Bitbucket Pipelines):**
- PR validation: lint, test, build, TypeScript
- Deploy to S3 with correct cache headers
- Node.js 24 LTS in all builds
- pnpm as package manager (compatible with npm in Docker)

**Environment variables configuration:**
- `.env`, `.env.local`, `.env.staging`, `.env.production`
- `env.d.ts` for type safety
- Zod validation of variables (packages/config/src/env/schema.ts)
- Required: VITE_API_BASE_URL, VITE_APP_NAME
- Documentation in docs/environment-variables.md

#### 13.2.5. Testing and QA in Phase 1

**Unit + Integration:**
- Vitest as test runner
- Coverage >= 75–80%
- Tests per component: render, props, callbacks, edge cases
- Accessibility tests (roles, aria-*, focus)

**E2E:**
- Playwright for critical flows (Login → Shell → User)
- Tests run in dev + staging + production

**Manual QA:**
- Visual validation in Chrome, Firefox, Safari, iOS, Android
- Functional parity vs legacy (no regressions)

---

### 13.3. Phase 2 (RC-31533): Decoupling Legacy via Strangler Fig

**Epic:** https://leadtech.atlassian.net/browse/RC-31533  
**Confluence Plan:** https://leadtech.atlassian.net/wiki/spaces/CV/pages/4674027577

**Objective:** Decouple legacy apps from the current monolith and migrate them to the modern stack, allowing transparent coexistence (Strangler Fig pattern) between new and legacy versions in production.

**Scope: 69 Story Points**
- 42 SP Infrastructure/DevOps
- 27 SP App migration

**Timeline: Q1 S5 — Q2 S4 (9 Mar — 29 May 2026)**

**Out of scope (explicit):**
- cv-app-editor refactor → Phase 3 (starting June 2026)
- cv-app-user and cv-app-login → already migrated in Phase 1
- New features in migrated apps (scope is migration, not feature evolution)
- Advanced performance optimizations → post-migration

#### 13.3.1. Strangler Fig Pattern: New/Legacy Coexistence

**Concept:** During Phase 2, both versions (new in cv-app-micro, legacy in monolith) coexist in production with no visible impact to users.

**Routing decision mechanism:**
- CloudFront + Lambda@Edge act as routing layer
- Lambda@Edge reads configuration from AWS SSM Parameter Store
- Each request is routed to new OR legacy version based on:
  - Request path (e.g., /shop → points to cv-app-shop-new or monolith)
  - Feature flags (gradual rollout: 0% → 10% → 50% → 100%)
  - User targeting (consistent hash or cookie) to avoid fluctuation

**Benefits:**
- Zero downtime during migrations
- Instant rollback (~1 minute) without infrastructure redeploy
- Enables QA/testing in production with small user percentage

#### 13.3.2. Routing with Lambda@Edge + CloudFront

**RC-31536:** TS-INFRA-03: Lambda@Edge for Module Federation (8 SP)

**Responsibilities:**
- Implement routing logic (new vs legacy) based on SSM
- Support Module Federation for microfrontend loading
- Open points: access to current Lambda@Edge code, DevOps coordination

**Target sprint:** Q2 S1 (6–17 Apr 2026) — critical sprint with cv-app-shop migration

#### 13.3.3. Feature Flags in SSM (Gradual Rollout)

**RC-31537:** TS-INFRA-04: Feature Flags SSM (5 SP)

**Model:**
- Flags per app/path in AWS SSM Parameter Store
- Values: 0%, 10%, 50%, 100% (% of users routed to new version)
- Targeting: `cv_session_store` cookie (shared session) for user consistency

**Management script:**
- CLI or similar to toggle flags without AWS Console access
- Standardize rollout and rollback processes
- Documentation in docs/feature-flags.md

**Target sprint:** Q2 S3 (4–15 May 2026)

#### 13.3.4. Apps to Migrate in Phase 2

**RC-31540 — Deprecate cv-lib-app-components (8 SP)**
- Inventory legacy component library
- Migration/absorption into cv-ui-kit
- Sprint: Q1 S5–S6 (9–3 Apr 2026) — key to unblock subsequent migrations

**RC-31541 — Migrate cv-app-shop (8 SP)**
- Complete purchase flow (product selection, pricing, checkout)
- As a microfrontend in cv-app-micro
- Sprint: Q2 S1 (6–17 Apr) — critical sprint

**RC-31542 — Migrate cv-app-payment (5 SP)**
- Payment gateway layer (Stripe, Apple Pay, Google Pay, Amazon Pay)
- All gateways must continue functioning
- Open point: prioritization of gateways to validate
- Sprint: Q2 S2 (20 Apr–1 May)

**RC-31543 — Migrate cv-app-share (3 SP)**
- Social integrations (share CV, etc.)
- Sprint: Q2 S3 (4–15 May)

**RC-31544 — Migrate cv-app-thankyou (3 SP)**
- Post-purchase screen/flow
- Sprint: Q2 S3–S4 (May)

#### 13.3.5. Coexistence Infrastructure

**RC-31534 — TS-INFRA-01: Nginx Staging Coexistence (5 SP)**
- Nginx configuration for staging supporting new/legacy routing
- Replicate production routing logic in staging
- Sprint: Q1 S5–S6

**RC-31535 — TS-INFRA-02: Pipeline Deploy S3 (8 SP)**
- Bitbucket pipeline for S3 deployment
- Microfrontends support (Module Federation)
- Correct cache headers
- Sprint: Q1 S6 – Q2 S1

**RC-31538 — TS-INFRA-05: Remote Staging (stage.resumecoach.com) (13 SP)**
- Staging environment accessible at https://stage.resumecoach.com
- Active SSL
- New/legacy coexistence replicating production model
- Open point: overlap with RC-31366 (Phase 1 Staging)
- Sprint: Q2 S2–S3

#### 13.3.6. Acceptance Criteria for Phase 2

**AC1: Production Coexistence**
- Lambda@Edge correctly routes new vs legacy per SSM flags
- Rollback possible in ≈1 minute without redeploy
- Zero impact on `cv_session_store` session during rollout

**AC2: Apps Migrated to Modern Stack**
- cv-lib-app-components: deprecated, useful components in cv-ui-kit
- cv-app-shop: complete flow as microfrontend
- cv-app-payment: all gateways functioning
- cv-app-share: social integrations operative
- cv-app-thankyou: post-purchase flow functional

**AC3: Code Quality**
- No dependencies on Redux, MUI, Webpack, Jest
- TypeScript: 100% typed (no `any`)
- Vitest tests: >= 80% coverage
- Critical E2E passing in Playwright

**AC4: Operational Infrastructure**
- Bitbucket pipeline deploying to S3 with correct cache headers
- https://stage.resumecoach.com accessible with SSL and coexistence
- Feature flags operational in SSM with management script

#### 13.3.7. Sprint Timeline (High-Level Roadmap)

| Sprint | Dates | Focus |
|---|---|---|
| Q1 S5 | 9–20 Mar 2026 | Setup coexistence (Nginx staging, build config) + cv-lib inventory |
| Q1 S6 | 23 Mar–3 Apr 2026 | Deprecate cv-lib + start S3 pipeline |
| Q2 S1 | 6–17 Apr 2026 | **Migrate cv-app-shop + Lambda@Edge (critical)** |
| Q2 S2 | 20 Apr–1 May 2026 | Migrate cv-app-payment (critical for payments) |
| Q2 S3 | 4–15 May 2026 | Minor apps (share, thankyou) + remote staging + feature flags |
| Q2 S4 | 18–29 May 2026 | E2E testing, end-to-end validation, Phase 2 sign-off |

---

### 13.4. Shared Infrastructure and Technical Persistence

**cv-app-micro monorepo (in Bitbucket):**
- Full history from module-federation-hybrid
- Basic CI/CD in Bitbucket Pipelines
- Vite 6 + vite-plugin-federation (Module Federation)
- pnpm workspaces for dependency management

**Structure:**
```
cv-app-micro/
├── apps/
│   ├── shell/          # Container, main navigation
│   ├── login/          # Migrated in Phase 1
│   ├── user/           # Migrated in Phase 1
│   ├── shop/           # Phase 2
│   ├── payment/        # Phase 2
│   ├── share/          # Phase 2
│   ├── thankyou/       # Phase 2
│   └── migration-plan/ # Docs, references
├── packages/
│   ├── ui/             # cv-ui-kit
│   └── config/         # @packages/config (env vars, domain config)
├── docker-compose.staging.yml
├── Makefile
└── docs/
    └── jira/
        └── fase1/, fase2/, ...
```

**Shared dependencies via pnpm:**
- React 19, ReactDOM
- Zustand 5
- TanStack Query v5
- @tanstack/react-router v7
- cv-ui-kit (packages/ui)
- CSS variables (design-system-tokens.css)

**Import conventions:**
```javascript
// ✅ Correct
import { Button } from '@packages/ui'
import { useQuery } from '@tanstack/react-query'
import { useStore } from 'zustand'

// ❌ Incorrect
import Button from '@mui/material/Button'
import { useDispatch } from 'redux'
```

---

### 13.5. Open Decisions and Technical Risks

**Unresolved (no resolution in current documentation):**

1. **Existing Lambda@Edge:** Lack of access to current code. Coordination needed with DevOps to understand implementation and extension pattern.

2. **Staging overlap Phase 1 vs Phase 2:** RC-31366 vs RC-31538 — needs decision on what's reused, what's duplicated.

3. **Payment gateway prioritization:** Which are critical (by volume, regulatory). Affects QA plan and rollout.

4. **Branching strategy post-Feature Flags:** Separate staging branch with specific merges, or 100% feature flags on main/develop?

5. **Data consistency during coexistence:** How to handle writes from new app and legacy simultaneously? (e.g., user updating profile in new version while legacy has cached version)

6. **Observability:** Not specified in current epics. Recommendation: instrument key metrics (conversion rate, error rate, latency) by version (new vs legacy) to validate non-regression.

---

### 13.6. Alignment with Product Roadmap (Q2–Q4 2026)

**Phase 1 (Q1 2026) enables:**
- Modern stack: Vite, React 19, Zustand, TanStack Query
- Standardized UI Kit (cv-ui-kit)
- Base infrastructure (Docker, CI/CD, Module Federation)

**Phase 2 (Q1 S5 — Q2 S4) completes migration:**
- Decoupling legacy apps (Shop, Payment, Share, ThankYou)
- Transparent coexistence (Strangler Fig + feature flags)
- Preparation for parallel development

**Enablers for Q2–Q4 features (independent of Phase 1–2):**
- **Q2 — AI Contextual Suite:** Requires JD as context in editor. Modern frontend + TanStack Query enable reactive JD refetch.
- **Q3 — Dashboard + Job Tracker:** Requires real-time data. TanStack Query + WebSocket readiness (future) in modern stack.
- **Q3/Q4 — Interview Practice:** Requires custom components (video, recording). cv-ui-kit + React 19 Server Components (future exploration).

**Note:** Features can start in Q2 on legacy; modernized frontend facilitates but doesn't block basic delivery.

---

## 14. DATA ARCHITECTURE AND BACKEND

### 14.1. Current Context: Operational System, BI, CRM and Problems

**System components:**

#### 14.1.1. Operational System (Source of Truth)
- Backend code + databases powering CV applications (editor, login, payments, PDF, etc.)
- ~317 databases, predominantly DynamoDB (~93%, NoSQL)
- Only source of truth: everything else (BI, CRM) derives from here

#### 14.1.2. BI / cv_global_bi
- Relational database in PostgreSQL
- Unifies some operational databases
- Built as a decoupled system (RDS failure didn't affect the product)
- **Problem:** Now used for operational flows too → operational system **partially depends on BI** (architectural regression)

#### 14.1.3. CRM (ElasticSearch)
- Used by Customer Support (CS) for user support
- ElasticSearch unifies part of operational databases for searches

**Internal data consumers:**
- **BI** → cv_global_bi (QlikView reports)
- **CS** → CRM (ElasticSearch)
- **SEM** → cv_global_bi (LTV calculation for campaigns)
- **MacroPay** → cv_global_bi (chargeback management)
- **CV (product team)** → Grafana and monitoring tools

#### 14.1.4. How Data Is Currently Unified (3 Problematic Methods)

**Method 1: In operational flows**
- E.g., during payment flow, data is persisted directly to cv_global_bi
- Problem: mixes analytical logic into operational use cases

**Method 2: Database triggers**
- E.g., CRM: operational database fires trigger on changes, which emits event
- Microservice listens to event and updates ElasticSearch
- Problem: fragile, difficult to debug

**Method 3: Nightly ETLs ("cabritas")**
- After billing (~5:00 AM), batch process copies records from operational to BI
- Problem: slow (1x/day only), fragile, expensive to maintain

**Conclusion:** Ad-hoc, redundant, difficult to control replication → inconsistency and accumulated technical debt.

#### 14.1.5. Identified Problems

**Organization, quality, and responsibilities:**
- No clear ownership of cv_global_bi
- Multiple clients (BI, CS, SEM, MacroPay) with conflicting needs in same database
- No systematic development cycle and QA for data products
- Data treated as "second-class citizen" — outside QA and normal development flows since 2019

**Normalized bad practices:**
- Analytical metrics calculation embedded in operational system
- Use of analytical data for operational behavior (decoupling principle broken)
- Examples in Jira: BI normalization (RC-11353), recurring fields (RC-11997), subscription cycle (RC-3198)

**Fragmentation and complexity:**
- Multiple disconnected databases
- Crossing data is a "titanic effort" (time + skill)
- Each feature must know peculiarities of BI, Elastic, MacroPay, etc.
- Business changes manually replicated across multiple platforms

**Maintenance and consistency:**
- High cost of data reconstruction (manual, iterative, multi-day process)
- Inconsistencies difficult/impossible to correct (often requires brute-force rebuilding)
- Can't guarantee quality of delivered product (BI, CRM, etc.)
- Disaster recovery: "Cross your fingers"

**New customer requests:**
- Adding new data sources (e.g., CVs to BI) is possible but a "titanic effort"
- MacroPay (chargebacks): RC-17102, RC-18327
- SEM (LTV, campaigns): RC-11447, RC-11487, etc.
- Payments: anticipated intensive use "coming soon"

#### 14.1.6. Business Impact

**Key symptom:** Helping internal clients becomes increasingly complicated. Fixing errors is slow (requires many people for days). Impossible to guarantee data quality.

**Conclusion:** Maintaining current system considered unviable medium/long-term.

---

### 14.2. Proposed Paradigm: Data as Product

**Fundamental shift:** Data becomes a **PRODUCT** of the system, with all resulting implications.

**Principles:**

1. **Clear ownership:** CV assumes ownership of data and information
2. **Dedicated QA:** Data products have systematic QA (not second-class citizens)
3. **Robust development cycle:** Standard design, development, testing, deployment for data
4. **Delivery SLAs:** Guaranteed availability and latency

**Expected benefits:**
- Avoid conflicts between different clients' needs on same structure
- Decouple clients from internal infrastructure
- Each client receives tailored "data view"

---

### 14.3. Proposed Technology: Kafka (MKS on AWS)

#### 14.3.1. Kafka's Role

Kafka is the central piece of the new approach:

- **Centralized event hub:** Unified, manipulable information from multiple sources
- **Synchronization:** Data replicates to multiple destinations (BI, CRM, new clients)
- **Scalability:** Real-time event streaming

#### 14.3.2. Benefits vs Current Problems

| Current Problem | How Kafka Solves It |
|---|---|
| Multiple disconnected databases | Kafka isolates producers (operational) from consumers (BI, CRM, MacroPay). Centralized data, consumable by all |
| Complexity in every development | Kafka Connect allows direct ingestion without operational code changes |
| Bidirectional dependencies (operational depends on BI) | Complete decoupling: operational produces events, analytical systems consume them |
| Costly data reconstruction | Kafka event replay fills gaps from failures or errors |
| Lack of data QA | Kafka enables event validation before reaching destination systems |
| Batch slowness (1x/day) | Near real-time / real-time (CS and CV need near-current data) |

#### 14.3.3. Implementation on AWS

**Service:** AWS MKS (Managed Kafka Service)

**Advantages:**
- Managed by AWS (infrastructure, scaling, backups)
- AWS SDK integration
- Estimated cost (minimal config + small storage): ~70 €/month

**DevOps responsibilities:**
- Initial setup
- Provisioning/infrastructure changes
- Monitoring and alerting
- Disaster recovery / retention policies

---

### 14.4. Adoption Plan: PoC and Progressive Rollout

#### 14.4.1. PoC: MacroPay-Chargeback

**Objective:** Validate technology and development approach

**Specific case:**
- Replace data consumption from BI with:
  - Event ingestion from Kafka sourced from operational data
  - Cross with other operational data
  - Sync to MacroPay-Chargeback dedicated structure

**Status:** Timeline not specified in current documentation (Q1, Q2?), but this is the starting point.

**Key point:** PoC validates the model before rollout to more critical flows.

#### 14.4.2. Progressive Rollout Post-PoC

After MacroPay-Chargeback PoC, planned initial rollout covers (sequence not specified as sequential vs parallel):

1. **Subscription flow**
2. **Recurring payment flow**
3. **Initial payment flow**
4. **Refund flow**

**Expected benefit:** Improve consistency, traceability, and ability to regenerate information in these critical flows.

---

### 14.5. Testing, Quality Assurance, and Data Governance

**Points not specified in current documentation, but recommended:**

- Test suite validating data integrity between operational → Kafka → destination systems
- Great Expectations or similar for data quality validation
- SLAs for latency per client (BI, CRM, etc.)
- Kafka event retention policies (e.g., 30 days, indefinite, per-topic)
- Disaster recovery: Kafka failure scenario, rebuilding from backups

---

### 14.6. Alignment with Frontend Transformation (Phases 1–2) and Product Roadmap

**Dependency relationships (based on documentation):**

- **Phases 1–2 (modern frontend):** Independent of Kafka data migration. Can coexist in parallel.
- **Q2–Q4 features (Dashboard, Interview Practice, Job Tracker):** Could benefit from real-time data from Kafka, but not blocked. Initially can function with REST APIs from operational system.
- **Near real-time requirement:** CS and CV need near-current data. TanStack Query (Phase 1) + Kafka (backend) in future enables SSE/WebSocket for data pushes. Not currently planned in any roadmap.

**Conclusion:**
- Phases 1–2 and Kafka are **parallel, independent transformations**.
- Modern frontend (Phases 1–2) accelerates development velocity.
- Data modernization (Kafka) improves infrastructure robustness and scalability.
- Both converge in Q3–Q4 when new features require capabilities both enable (real-time data, modular deployments, etc.).

---

## 15. Summary of Technical Layers and Ownership

| Layer | Components | Status | Expected Owner |
|---|---|---|---|
| **Frontend** | React 19, Zustand, TanStack Query, cv-ui-kit | Phase 1 in progress, Phase 2 Q1 S5–Q2 S4 | Frontend team (Alex, leads) |
| **API Gateway** | Operational system REST endpoints | Legacy, no changes in Phase 1–2 scope | Backend / Platform team |
| **Operational System** | 317 databases (mostly DynamoDB) | Legacy, partial refactoring | Backend team |
| **BI / Data** | cv_global_bi (RDS) → Kafka (future) | Legacy in use, Kafka PoC in progress | CV team + Data team (future) |
| **CRM** | ElasticSearch for CS | Legacy in use | CS team |
| **Infrastructure** | CloudFront, Lambda@Edge, S3, Docker, CI/CD | Phase 1–2 implementing | DevOps team |
| **Configuration** | Env vars, Design tokens, Feature flags | Phase 1–2 implementing | Shared (Dev + DevOps) |

---

## 16. Development Processes: Guide for Claude Code

### 16.1. Recommended Workflow for New Features in Phases 1–2

**Discovery:**
1. Read the issue Jira AC (Acceptance Criteria)
2. Review documentation in `docs/jira/phase[1/2]/RC-xxxxx.md`
3. Check Figma design if applicable
4. Clarify with PM (Claudia) if ambiguities exist

**Development:**
1. Create branch from `develop` (convention: `feature/RC-xxxxx-description`)
2. Use modern stack: Vite, React 19, TypeScript, Zustand, TanStack Query, cv-ui-kit
3. **Reject:** Redux, Material-UI, Webpack, Jest
4. Tests: Vitest (unit + integration), Playwright (critical E2E)
5. CI/CD: Bitbucket Pipelines validates lint, test, build, TS

**Review:**
1. PR against `develop`
2. Code review + QA validation
3. Merge to `develop`

**Deployment:**
1. Release to staging (https://stage.resumecoach.com)
2. E2E testing in staging
3. Feature flags in SSM for gradual production rollout
4. Post-deploy monitoring (metrics, errors)
5. Rollback if regression (flip flag in SSM, ~1 min)

### 16.2. Available CLI / Tooling

**pnpm:**
```bash
pnpm install          # Install deps
pnpm dev              # Dev server (Vite HMR)
pnpm build            # Build production
pnpm test             # Run Vitest
pnpm test:e2e         # Run Playwright
pnpm lint             # ESLint + Prettier
```

**Docker (local staging):**
```bash
make docker-setup      # Setup Docker + SSL certs
make docker-start      # Start Nginx + all apps
make docker-logs       # View logs
make docker-health     # Health checks
make docker-clean      # Stop + remove
```

**Feature flags (SSM):**
```bash
# Via CLI (when implemented)
cv-flags set shop 50   # 50% of users to new shop
cv-flags rollback shop # Revert to 0%
```

### 16.3. Expected Documentation Structure

```
docs/
├── architecture.md                  # Overview Phases 1–2, stack, decisions
├── environment-variables.md         # Env vars, Zod validation, AWS Secrets
├── docker-staging-guide.md          # Docker setup, SSL, troubleshooting
├── testing-guidelines.md            # Vitest, Playwright, coverage targets
├── feature-flags.md                 # SSM flags, rollout strategy
├── migration-guide.md               # From legacy to modern stack
├── troubleshooting.md               # 10+ common problems (Module Fed, CORS, etc.)
└── jira/
    └── phase[1/2]/
        ├── RC-31191-phase1-overview.md
        ├── RC-31533-phase2-overview.md
        ├── RC-31539-build-config.md
        ├── RC-31540-deprecate-cv-lib.md
        ├── RC-31541-shop-migration.md
        └── ... (one doc per critical issue)
```

---

## 17. Next Steps and Open Considerations

**To further enrich this claude.md, you would need:**

1. **Current Phase 1 status** (% complete?)
2. **Access to Lambda@Edge code** (DevOps coordination)
3. **Kafka PoC timeline** (when starts, expected completion)
4. **Data ownership model** (who owns "Data as Product" in org structure)
5. **Observability + alerting** (what metrics to instrument post-migration)
6. **GDPR / compliance in Kafka** (geographic replication, right to be forgotten)

**This claude.md is sufficient for:**
- Contextualizing Claude Code projects in Phases 1–2
- Prototyping new features (cv-app-shop, payment, etc.)
- Designing components (cv-ui-kit)
- Testing and QA strategies
- Troubleshooting common issues

---

## 18. DESIGN SYSTEM AND VISUAL TOKENS

### 18.1. Overview and Purpose

The CV Design System is a comprehensive, token-based visual language that ensures consistency across all CV products (web, future mobile) while supporting the brand's core mission: reduce anxiety and build user confidence through clear, minimal, accessible design.

**Design System Version:** V2 (Optimized, Feb 2026)  
**Primary Tool:** Semantic tokens (not primitive values)  
**Philosophy:** Clean & Minimal, Accessibility by Default, Mobile-First

---

### 18.2. Color System (Semantic Tokens)

#### 18.2.1. Brand Colors

| Token | Hex | Usage | Purpose |
|---|---|---|---|
| **Brand Primary** | `#006dcc` | Main CTAs, links, primary actions | Calm, freedom (FEEL framework). Represents confidence and progress |
| **Brand Hover** | `#0057a3` | Hover states on interactive elements | Darker shade for hover feedback |
| **Brand Pressed** | `#00417a` | Active/pressed states | Deepest shade for active feedback |
| **Brand Disabled** | `#c2e2ff` | Disabled interactive elements | Light blue, signals unavailability |

#### 18.2.2. Background Colors

| Token | Hex | Usage | Purpose |
|---|---|---|---|
| **Background Default** | `#ffffff` | Main page background | Maximum clarity, primary surface |
| **Background Weakest** | `#f3f5f6` | Subtle containers, Smart Cards | Reduces visual load, combats anxiety |
| **Background Weaker** | `#dee1e3` | Light sections, dividers | Medium contrast areas |
| **Background Strong** | `#8a8f93` | Medium contrast areas | Supporting backgrounds |
| **Background Stronger** | `#62666a` | High contrast areas | Enhanced contrast sections |
| **Background Strongest** | `#27292a` | Dark headers, footers | Maximum contrast, authority |
| **Background Brand** | `#006dcc` | Brand highlight sections | Feature emphasis |

#### 18.2.3. Border Colors

| Token | Hex | Usage |
|---|---|---|
| **Border Default** | `#dee1e3` | Standard borders, cards |
| **Border Weak** | `#f3f5f6` | Subtle dividers |
| **Border Strong** | `#8a8f93` | Emphasized borders |
| **Border Brand** | `#006dcc` | Brand accent borders, focus states |

#### 18.2.4. Text Colors

| Token | Hex | Usage |
|---|---|---|
| **Text Default** | `#27292a` | Primary text, headings, "Mentor" authority |
| **Text Weaker** | `#62666a` | Secondary text, descriptions |
| **Text Weakest** | `#8a8f93` | Tertiary text, captions, metadata |
| **Text Brand** | `#006dcc` | Brand text, links |
| **Text Inverse** | `#ffffff` | Text on dark backgrounds |

#### 18.2.5. Semantic Status Colors

| Token | Hex | Usage | Context |
|---|---|---|---|
| **Success** | `#00b786` | Success messages, positive states | Green for confirmation |
| **Success Background** | `#daf8f1` | Success alert backgrounds | Light green tint |
| **Error** | `#f15e29` | Error messages, destructive actions | Orange-red (not aggressive) |
| **Error Background** | `#faeae8` | Error alert backgrounds | Light orange-red tint |
| **Warning** | `#ffbf06` | Warning messages, alerts | Yellow for caution |
| **Warning Background** | `#fff8e1` | Warning alert backgrounds | Light yellow tint |
| **Info** | `#006dcc` | Informational messages | Brand primary |
| **Info Background** | `#ebf6ff` | Info alert backgrounds | Light blue tint |

**Color Rule:** Always maintain WCAG AA contrast ratios (minimum 4.5:1 for text).

---

### 18.3. Typography System

#### 18.3.1. Font Family and Fallback

```
Primary Font: Inter, system-ui, -apple-system, sans-serif
Fallback: Arial, Helvetica, sans-serif
```

**Rationale:** Inter transmits professionalism, lightness, and modernity. Highly legible on screens, reduces cognitive effort for users under pressure (PMs).

#### 18.3.2. Heading Hierarchy

| Style | Size / Line-height | Weight | Usage |
|---|---|---|---|
| **Heading XXL** | 40px / 48px | Bold (700) | Hero sections (rarely used) |
| **Heading XL** | 32px / 40px | Bold (700) | Page titles, sprint dashboard |
| **Heading L** | 28px / 36px | SemiBold (600) | Section headers |
| **Heading M** | 24px / 32px | SemiBold (600) | Subsection headers, modal titles |
| **Heading S** | 20px / 28px | Medium (500) | Card titles, feature titles |

#### 18.3.3. Body Text Hierarchy

| Style | Size / Line-height | Weight | Usage |
|---|---|---|---|
| **Body L** | 18px / 28px | Regular (400) | Featured content |
| **Body M** | 16px / 24px | Regular (400) | Default body text, AI narratives |
| **Body S** | 14px / 20px | Regular (400) | Secondary content |
| **Caption** | 12px / 16px | Regular (400) | Metadata, timestamps, Jira IDs |
| **Overline** | 12px / 16px | SemiBold (600) | Labels, tags |

#### 18.3.4. Typography Rules

- **Minimum font size:** Never smaller than 12px
- **Body text minimum:** 16px for readability
- **Headings:** Always SemiBold (600) or Bold (700)
- **Body text:** Always Regular (400)
- **Line-height for headings:** 1.2–1.25
- **Line-height for body:** 1.5
- **Text colors:** Always use semantic tokens, never hardcode colors

---

### 18.4. Spacing System

#### 18.4.1. Base Unit

**8px base unit** — all spacing values are multiples of 8px to create rhythm and balance.

#### 18.4.2. Spacing Scale

| Token | Value | Usage |
|---|---|---|
| **xs** | 4px | Tight spacing, icon margins |
| **s** | 8px | Compact elements |
| **s-exception** | 12px | Specific UI needs (e.g., button vertical padding) |
| **m** | 16px | Default spacing, card padding, form fields |
| **l** | 24px | Comfortable spacing, page margins (mobile) |
| **xl** | 32px | Section spacing (vertical), page margins (tablet+) |
| **xxl** | 40px | Large sections |
| **xxxl** | 48px | Hero sections, maximum breathing room |

#### 18.4.3. Layout-Specific Spacing

| Element | Value | Rationale |
|---|---|---|
| **Vertical spacing between sections** | 32px (xl) or 48px (xxxl) | Prevents visual overcrowding |
| **Card/container padding** | 16px (m) or 24px (l) | Consistent internal breathing |
| **Button padding (vertical)** | 12px (s-exception) | Touch target size consistency |
| **Button padding (horizontal)** | 24px (l) | Comfortable button width |
| **Form field spacing** | 16px (m) | Consistent form layout |
| **Element gaps in grids** | 16px (m) or 24px (l) | Grid consistency |
| **Page margins (mobile)** | 24px (l) | Mobile-friendly margins |
| **Page margins (tablet+)** | 32px (xl) | Desktop-friendly margins |

#### 18.4.4. Grid System

- **Container max-width:** 1280px
- **Column gap:** 24px
- **Implementation:** CSS Grid or Flexbox with `gap` property
- **Approach:** Mobile-first responsive design

---

### 18.5. Corner Radius System

#### 18.5.1. Radius Tokens

| Token | Value | Usage |
|---|---|---|
| **xs** | 4px | Small elements, tags, badges |
| **s-default** | 8px | Buttons, inputs, small cards (default interactive) |
| **m** | 12px | Medium cards, dropdowns |
| **l** | 16px | Large cards, modals |
| **xl** | 24px | Hero cards, feature sections |
| **xxl** | 32px | Extra large containers |
| **Full** | 9999px | Circular elements, pills, avatars |

#### 18.5.2. Radius Rules

- **Interactive elements (buttons, inputs):** 8px (s-default)
- **Cards and containers:** 12px (m) or 16px (l)
- **Modals and dialogs:** 16px (l)
- **Circular/avatar elements:** 9999px (Full)

**Rationale:** Rounded style (vs sharp corners) softens the interface, making it feel friendlier and less technical.

---

### 18.6. Elevation and Shadows

#### 18.6.1. Shadow Levels

| Level | CSS | Usage |
|---|---|---|
| **Level 0** | None | Flat elements |
| **Level 1** | `0 1px 3px rgba(0, 0, 0, 0.06)` | Cards at rest, subtle elevation |
| **Level 2** | `0 4px 12px rgba(0, 0, 0, 0.08)` | Cards on hover, dropdowns, tooltips |
| **Level 3** | `0 8px 24px rgba(0, 0, 0, 0.12)` | Modals, dialogs, important overlays |
| **Level 4** | `0 16px 48px rgba(0, 0, 0, 0.16)` | Full-page overlays, large dialogs |

#### 18.6.2. Shadow Application Rules

- **Cards at rest:** Level 1 (subtle, doesn't distract)
- **Cards on hover:** Level 2 (reinforces control and interactivity)
- **Dropdown menus:** Level 2
- **Modals and dialogs:** Level 3 (clearly separated from content)
- **Full-page overlays:** Level 4

---

### 18.7. Icons

#### 18.7.1. Icon Sizing

| Token | Size | Usage |
|---|---|---|
| **xs** | 16px | Inline with small text |
| **s** | 20px | Inline with body text |
| **m-default** | 24px | Default icon size, buttons |
| **l** | 32px | Prominent actions |
| **xl** | 48px | Feature icons, empty states |

#### 18.7.2. Icon Rules

- **Icon library:** Lucide React or similar
- **Default size:** 24px (m-default)
- **Icons in buttons:** 20px (s) or 24px (m-default)
- **Icon color:** Match text color context
- **Accessibility:** Always provide `aria-label` for icon-only buttons

---

### 18.8. Component Specifications

#### 18.8.1. Buttons

**Common Specs:**
- **Font:** Inter, Body M (16px), SemiBold (600)
- **Border Radius:** 8px (s-default)
- **Padding:** 12px vertical (s-exception), 24px horizontal (l)
- **Min-height:** 40px (ensures 44px touch target with line-height)

**Primary Variant (Main Actions)**
```
Background: Brand Primary (#006dcc)
Text: Text Inverse (#ffffff)

States:
  - Hover: Brand Hover (#0057a3)
  - Active/Pressed: Brand Pressed (#00417a)
  - Disabled: Background #c2e2ff, Text #ffffff
```

**Secondary Variant (Support Actions)**
```
Background: Transparent
Border: Brand Primary (#006dcc)
Text: Brand Primary (#006dcc)

States:
  - Hover: Background Info Background (#ebf6ff), Border Brand Hover (#0057a3)
  - Active: Background #c2e2ff, Border Brand Pressed (#00417a)
  - Disabled: Border Brand Disabled (#c2e2ff), Text Brand Disabled (#c2e2ff)
```

**Ghost Variant (Subtle Actions)**
```
Background: Transparent
Border: None
Text: Brand Primary (#006dcc)

States:
  - Hover: Background Background Weakest (#f3f5f6)
  - Active: Background Background Weaker (#dee1e3)
  - Disabled: Text Brand Disabled (#c2e2ff)
```

#### 18.8.2. Input Fields

**Common Specs:**
- **Background:** #ffffff
- **Border Radius:** 8px (s-default)
- **Padding:** 12px 16px
- **Min-height:** 44px (touch target compliance)
- **Placeholder text:** Text Weakest (#8a8f93)

**States:**
```
Default:  Border #dee1e3, Text #27292a
Focus:    Border Brand Primary (#006dcc), optional Level 1 shadow
Error:    Border Error (#f15e29), help text in Error color
Disabled: Background #f3f5f6, Border #dee1e3, Text #8a8f93
```

#### 18.8.3. Cards

**Default Variant (At Rest)**
```
Background: #ffffff
Border Radius: 12px (m)
Padding: 16px (m) or 24px (l) depending on density
Shadow: Level 1
Border: 1px solid Border Default (#dee1e3)
```

**Elevated Variant (Hover/Focus)**
```
Background: #ffffff
Border Radius: 12px (m)
Padding: 16px (m) or 24px (l)
Shadow: Level 2
Border: Optional Brand Primary (#006dcc) highlight
```

**Outlined Variant (Secondary Sections)**
```
Background: Background Weakest (#f3f5f6)
Border Radius: 12px (m)
Padding: 16px (m) or 24px (l)
Border: 1px solid Border Default (#dee1e3)
Shadow: None (Level 0)
```

#### 18.8.4. Modals and Dialogs

```
Background: #ffffff
Padding: 24px or 32px
Border Radius: 16px (l)
Shadow: Level 3
Overlay: rgba(0, 0, 0, 0.5)
Max-width: 640px (typical modal)
```

---

### 18.9. Special States

#### 18.9.1. Empty State (Canvas of Possibilities)

**When:** No tickets synced, initial user experience.

**Visual Treatment:**
- Icon: Sparkles or PackageSearch (Lucide), 48px, Brand Primary (#006dcc) with 20% opacity in circular background
- Title (Heading M): "Your next big impact starts here"
- Body (Body M): "Connect your Jira sprint and let me turn the technicalities into a narrative your stakeholders will love"
- CTA: Primary button "Sync my first Sprint"
- Layout: Centered vertically and horizontally with xxxl (48px) spacing

**Tone:** Mentor voice, emphasizes opportunity not emptiness.

#### 18.9.2. Error State (Guidance Through Obstacles)

**Visual Treatment:**
- Card background: `#faeae8` (Error Background)
- Card border: Subtle Error (#f15e29)
- Icon: RefreshCw or AlertCircle, Error color (no aggressive red X)

**Message (Empathetic Tone):**
- Title: "Let's make a small adjustment"
- Explanation: "Looks like the Figma connection is taking a break. Don't worry, your drafts are safe"
- Recovery Options:
  - Primary button: "Retry connection"
  - Ghost button: "Continue without images for now"

#### 18.9.3. Loading State (Productivity in Progress)

**Visual Treatment:**
- Skeleton Screen: Background Weakest (#f3f5f6) blocks mimicking card structure
- Animation: Subtle pulse (1.5s cycle)

**Dynamic Copy (Mentor Tone):**
- "Analyzing the impact of your tasks..."
- "Translating technicalities to strategic language..."
- "Capturing the magic of your Figma designs..."

**Emotion:** Create sense that "someone" is working hard for you while you rest.

#### 18.9.4. Success State (Micro-Celebration)

**Visual Treatment:**
- Animation: CheckCircle filling with Success (#00b786)
- Optional: Minimalist confetti effect over submit button only

**Confirmation Message:**
- Title: "Mission accomplished!"
- Body: "Your Release Notes are on their way. You just saved approximately 2 hours of writing today. Enjoy your free time"
- Next Step: Outlined card suggesting "Schedule next Sprint report?" OR Ghost button "Back to Dashboard"

---

### 18.10. Global Design Principles

#### 18.10.1. Clean & Minimal
- Avoid clutter and unnecessary decorative elements
- Use whitespace generously to reduce visual load
- Focus on content and functionality

#### 18.10.2. Clear Hierarchy
- Strong visual hierarchy with typography and spacing
- Important content stands out clearly
- Logical reading order and flow

#### 18.10.3. Accessible by Default
- WCAG AA contrast minimum (4.5:1 for text)
- Touch targets minimum 44×44px
- Keyboard navigation support throughout
- Clear, visible focus states

#### 18.10.4. Mobile-First
- Design for mobile screens first
- Scale up to tablet and desktop
- Responsive breakpoints: 640px, 768px, 1024px, 1280px

#### 18.10.5. Consistent & Predictable
- Use semantic tokens consistently across all interfaces
- Maintain patterns across similar components
- Use familiar interaction patterns

#### 18.10.6. Performance-Focused
- Optimize images and assets
- Minimize layout shifts
- Fast loading times
- Skeleton screens for async operations

---

### 18.11. Implementation Guidelines

#### 18.11.1. Token Usage Rule (CRITICAL)

**Always use semantic tokens, never primitive values.**

```css
/* ✅ Correct */
color: var(--color-text-default);
background: var(--color-background-weakest);
border: 1px solid var(--color-border-default);

/* ❌ Incorrect */
color: #27292a;
background: #f3f5f6;
border: 1px solid #dee1e3;
```

#### 18.11.2. Creating New Components

When building new pages or components:
1. Use only semantic tokens (colors, typography, spacing, radius, shadows)
2. Never introduce new hardcoded values
3. If a token is missing, document it as a gap and propose a new token
4. Run color contrast check (WebAIM) for WCAG AA compliance
5. Test on mobile, tablet, and desktop

#### 18.11.3. Tools and Resources

- **Figma:** Design System Figma file (kept in sync via Style Dictionary)
- **Code:** CSS variables in `design-system-tokens.css` (packages/ui/src/tokens/)
- **Storybook:** Component documentation with token usage examples
- **Testing:** Chromatic for visual regression

---

### 18.12. Quick Reference (Most Common Values)

| Element | Token | Value |
|---|---|---|
| **Heading text** | Text Default | 24px / Bold / #27292a |
| **Body text** | Body M | 16px / Regular / #27292a |
| **Secondary text** | Text Weaker | 14px / Regular / #62666a |
| **Element gap** | m | 16px |
| **Section gap** | xl or xxxl | 32px or 48px |
| **Card padding** | m or l | 16px or 24px |
| **Button radius** | s-default | 8px |
| **Card radius** | m or l | 12px or 16px |
| **Primary CTA** | Brand Primary | #006dcc |
| **Primary text** | Text Default | #27292a |
| **Card border** | Border Default | #dee1e3 |
| **Card background** | Background Default or Weakest | #ffffff or #f3f5f6 |
| **Shadow (cards)** | Level 1 | 0 1px 3px rgba(0,0,0,0.06) |
| **Shadow (hover)** | Level 2 | 0 4px 12px rgba(0,0,0,0.08) |

---

### 18.13. Design System in Context

The Design System is integrated into the cv-ui-kit (Phase 1, Section 13.2.2):
- **cv-ui-kit** provides component implementations
- **design-system-tokens.css** provides the token values
- **Storybook** documents components with token usage
- **Figma** design file maintains visual specifications
- **Cursor rules** (`.cursor/rules/semantic-variables.mdc`) detect and flag hardcoded values

**Consistency is enforced at:** Code review → Linting → Chromatic visual testing → QA

---

*Document enriched: 2026-03-11*  
*Based on: Original CLAUDE.md, RC-31191 (Phase 1), RC-31533 (Phase 2), Kafka Plan (Section 14), Design System V2 (Section 18)*  
*Status: Markdown format, English, comprehensive, ready for production use*
