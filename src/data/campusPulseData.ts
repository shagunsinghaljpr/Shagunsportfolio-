export const CAMPUS_PULSE_LIVE_URL = 'https://campus-pulse-ai-smart-college-manag.vercel.app/';
export const CAMPUS_PULSE_GITHUB_URL =
  'https://github.com/shagunsinghaljpr/CampusPulse-AI-Smart-College-Management-System';
export const CAMPUS_PULSE_LOGO_FILE = 'campus_pulse_ai_logo_ef4af003.jpeg';

export function getCampusPulseLogoUrl(): string {
  const base =
    typeof import.meta !== 'undefined' && import.meta.env && typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}assets/aistudio/${CAMPUS_PULSE_LOGO_FILE}`;
}

export interface CampusPulseTechItem {
  id: string;
  name: string;
  layer: 'Frontend' | 'Backend' | 'Database & Realtime' | 'AI & Auth' | 'Deployment & Ops';
  role: string;
}

export const CAMPUS_PULSE_TECH_STACK: readonly CampusPulseTechItem[] = [
  {
    id: 'react',
    name: 'React.js',
    layer: 'Frontend',
    role: 'React 18 role-based SPA views, lazy-loaded routes, dashboards, and reusable workspace components.',
  },
  {
    id: 'node',
    name: 'Node.js',
    layer: 'Backend',
    role: 'Node.js 20+ ES-module runtime powering the API server, Electron static server checks, and crypto secret tooling.',
  },
  {
    id: 'express',
    name: 'Express.js',
    layer: 'Backend',
    role: 'Express 4 REST layer exposing 75+ route handlers plus dedicated Food Hub, demo payments, complaints, and map routers.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    layer: 'Database & Realtime',
    role: 'Primary Mongoose 8 persistent document store organizing 42 campus collections under the campuspulse database.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    layer: 'Frontend',
    role: 'Unified full-stack JSX client modules, Node ESM server business rules, and shared helper validation logic.',
  },
  {
    id: 'html5',
    name: 'HTML5',
    layer: 'Frontend',
    role: 'Semantic PWA shell markup, skip-navigation landmarks, accessible modals, and offline fallback page.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    layer: 'Frontend',
    role: 'Responsive dark navy-and-violet styling, safe-area mobile layout, motion choreography, and high-contrast tokens.',
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    layer: 'Backend',
    role: 'Role-protected JSON endpoints for attendance sessions, assignments, notices, complaints, library bookmarks, and reports.',
  },
  {
    id: 'gemini-ai',
    name: 'Gemini AI integration (optional)',
    layer: 'AI & Auth',
    role: 'Server-side gemini-2.5-flash integration with transient retry and explicit campus-knowledge fallback when unconfigured.',
  },
  {
    id: 'socketio',
    name: 'Socket.IO',
    layer: 'Database & Realtime',
    role: 'Low-latency WebSocket rooms driving authenticated live multiplayer campus quizzes with shared timers and scoreboards.',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    layer: 'Frontend',
    role: 'Interactive WebGL campus hero surface built with React Three Fiber / Drei and explicit context-loss fallback.',
  },
  {
    id: 'framer-motion',
    name: 'Framer Motion',
    layer: 'Frontend',
    role: 'Smooth workspace transitions paired with GSAP choreography and reduced-motion accessibility respect.',
  },
  {
    id: 'jwt-auth',
    name: 'JWT Authentication',
    layer: 'AI & Auth',
    role: 'Signed bearer tokens paired with bcrypt password hashing, active-account enforcement, and 3-role RBAC middleware.',
  },
  {
    id: 'docker',
    name: 'Docker',
    layer: 'Deployment & Ops',
    role: 'Multi-container Docker Compose stack isolating MongoDB 7, the private Express API, and the Nginx/Vite proxy.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    layer: 'Deployment & Ops',
    role: 'Production SPA frontend hosting on HTTPS with deep-link SPA rewrites configured via vercel.json.',
  },
  {
    id: 'render',
    name: 'Render',
    layer: 'Deployment & Ops',
    role: 'Cloud Node Web Service hosting for the Express API with /api/health verification and origin-locked CORS.',
  },
] as const;

export interface CampusPulseFeatureGroup {
  status: 'implemented' | 'boundary';
  heading: string;
  summary: string;
  items: string[];
}

export const CAMPUS_PULSE_FEATURE_GROUPS: readonly CampusPulseFeatureGroup[] = [
  {
    status: 'implemented',
    heading: 'Implemented & Verified Core Modules',
    summary:
      'Backed by 75+ Express routes, 42 Mongoose collections, 44/44 passing server unit/integration tests, and verified VITE production compilation.',
    items: [
      'Three Role-Based Dashboards (Student, Faculty & 11-Module Admin Command) with RBAC & faculty admin-approval gate',
      'Weekly Timetable, Course Catalog, Semester Management & Conflict-Checked Scheduling',
      'Expiring Faculty Check-In Sessions with QRCode Generation & Bulk Enrolled-Student Attendance Roster',
      'Assignment Creation, Student Submission/Resubmission, Manual Faculty Grading & Early-Warning Support Observations',
      'Role-Targeted Notices, Campus Events Registration, Service Desk Ticketing (with Faculty Assignment) & Support Appointments',
      'Student Library Reservations, Private Owner-Scoped Bookmarks & Academic Resource Links',
      'Lost-and-Found Claims with Validated Multer Uploads + Interactive Campus Map Metadata (7 Locations, 6 Routes)',
      'Role-Aware Campus FAQ Assistant (Optional Gemini + Campus-Knowledge Fallback), AI Trainer & Local Prompt Assistant',
      'Real-Time Socket.IO Multiplayer Quiz Rooms, 20 Campus/Learning Games & The Hindu RSS Live Newsroom',
      'Campus Food Hub (39 Categories, Server-Priced Carts) & Student/Faculty Fee Simulation History + 9 Admin CSV/PDF Exports',
      'Installable Progressive Web App (PWA) & Windows Desktop Electron Packaging (3/3 Electron Static-Server Tests)',
    ],
  },
  {
    status: 'boundary',
    heading: 'Honest Scope & Configuration Boundaries',
    summary:
      'Documented transparently from source audits without claiming unconfigured runtime services or simulated flows as live production infrastructure.',
    items: [
      'Recorded Lecture Archives are currently preview-only (3 sample metadata entries; requires approved video storage URLs for real playback)',
      'Gemini AI requires a server-side GEMINI_API_KEY in production; unconfigured hosts default transparently to deterministic campus-knowledge lookup',
      'Demo Fee & Food Hub Checkouts use strictly simulated Demo UPI, Card, and Net Banking outcomes (no bank gateways or real money moved)',
      'Backend API/DB persistence and Vite build passed locally; full multi-role browser walkthrough across live Render/Vercel runtime remains environment-dependent',
    ],
  },
] as const;

export const CAMPUS_PULSE_LOGO_SYMBOLISM = [
  {
    title: 'Four Butterfly Wings — Transformation & Holistic Growth',
    detail:
      'Four outward-facing, symmetrical butterfly wings symbolize academic evolution across knowledge acquisition, mentorship, structured organization, and student collaboration.',
  },
  {
    title: 'Central Eight-Pointed Star — Intelligence & Guiding Innovation',
    detail:
      'Positioned at the geometric core of the emblem, the luminous multi-pointed star represents Artificial Intelligence—acting as a calm compass that turns scattered notices and schedules into clarity.',
  },
  {
    title: 'Circular Connectivity — Unified Campus Ecosystem',
    detail:
      'Arranging the four wing forms into a balanced orbital ring signifies continuous feedback connecting Students, Faculty, Administrators, and AI Workflows inside one closed loop.',
  },
  {
    title: 'Deep Navy, Cobalt Blue & Violet Glow — Trust Meets Future Tech',
    detail:
      'Set on midnight navy (#040B24) with luminous cobalt (#2563EB) and electric violet (#7C3AED) accents to balance institutional dependability, academic focus, and modern ambient technology.',
  },
] as const;

export const CAMPUS_PULSE_COLOR_PALETTE = [
  { name: 'Midnight Campus Navy', hex: '#040B24', usage: 'Primary logo stage & immersive portal backdrop' },
  { name: 'Electric Pulse Blue', hex: '#2563EB', usage: 'Interactive primary CTAs, wings luminance & active states' },
  { name: 'AI Core Violet', hex: '#7C3AED', usage: 'Gemini & intelligent assistant gradients & ambient glow' },
  { name: 'Portal Slate Surface', hex: '#0B1538', usage: 'Elevated analytics cards, nav rail & device frames' },
  { name: 'Crisp Starlight Ink', hex: '#F1F5F9', usage: 'High-contrast dashboard typography & winged emblem strokes' },
] as const;

export const CAMPUS_PULSE_VALIDATION_METRICS = [
  { value: '44 / 44', label: 'Backend Unit & Integration Tests Passing' },
  { value: '3 / 3', label: 'Electron Static Server Tests Passing' },
  { value: '42', label: 'Mongoose Collections Defined in Schema' },
  { value: '75+', label: 'Express Role-Protected REST Endpoints' },
  { value: '18 / 18', label: 'Admin CSV & PDF Report Exports Verified' },
  { value: '0', label: 'Known Vulnerabilities (Offline npm audit)' },
] as const;

export interface CampusPulseDbGroup {
  domain: string;
  collections: string[];
  notes: string;
}

export const CAMPUS_PULSE_DATABASE_GROUPS: readonly CampusPulseDbGroup[] = [
  {
    domain: '01 · Identity, Academic Structure & Governance',
    collections: ['users', 'departments', 'semesters', 'courses', 'courseProposals', 'adminAuditLogs'],
    notes: 'Enforces 3-role RBAC (student, faculty, admin), faculty approval gates, active-account deactivation checks, and sanitized mutation audit logs.',
  },
  {
    domain: '02 · Scheduling, Attendance & Academic Evaluation',
    collections: [
      'timetable',
      'timetableRequests',
      'attendanceSessions',
      'attendanceRecords',
      'attendanceCorrections',
      'assignments',
      'assignmentSubmissions',
      'academicRecords',
      'academicObservations',
    ],
    notes: 'Connects conflict-checked class meetings, expiring QR/code attendance check-ins, enrolled-student rosters, manual faculty grading, and early-warning support notes.',
  },
  {
    domain: '03 · Notices, Events, Productivity & Support',
    collections: ['announcements', 'events', 'notifications', 'productivityTasks', 'complaints', 'supportAppointments'],
    notes: 'Delivers audience-targeted announcements, event registrations, owner-scoped private tasks, faculty-assigned Service Desk complaints, and advising appointments.',
  },
  {
    domain: '04 · Library, Campus Discovery & Career Workflows',
    collections: ['libraryItems', 'libraryBookmarks', 'libraryReservations', 'resources', 'admissions', 'placements', 'placementApplications', 'certificates'],
    notes: 'Tracks book reservations, student-owned bookmarks, placement application state, and academic credentials.',
  },
  {
    domain: '05 · Campus Map & Community Lost-and-Found',
    collections: ['campusLocations', 'locationRequests', 'lostFound', 'lostFoundClaims'],
    notes: 'Stores campus coordinates, waypoint routes, correction approvals, and Multer-validated item claim attachments.',
  },
  {
    domain: '06 · Campus Food Hub & Demo Payment Simulations',
    collections: [
      'foodCategories',
      'foodRestaurants',
      'foodItems',
      'foodCarts',
      'foodAddresses',
      'foodCoupons',
      'foodOrders',
      'foodPayments',
      'demoPayments',
    ],
    notes: 'Computes order pricing strictly on the server and records clearly labeled simulated transaction IDs (DEMO-* / DEMO-FOOD-*) with zero financial gateway storage.',
  },
] as const;

export interface CampusPulsePreviewRoleScreen {
  roleId: 'student' | 'faculty' | 'admin';
  roleLabel: string;
  routeLabel: string;
  headline: string;
  summary: string;
  kpiCards: Array<{ label: string; value: string; accent: 'blue' | 'violet' | 'emerald' }>;
  scheduleOrQueueTitle: string;
  rows: Array<{ title: string; meta: string; status: string }>;
  aiWidgetPrompt: string;
  aiWidgetAnswer: string;
}

export const CAMPUS_PULSE_PREVIEW_SCREENS: readonly CampusPulsePreviewRoleScreen[] = [
  {
    roleId: 'student',
    roleLabel: 'Student Portal',
    routeLabel: 'campus-pulse-ai-smart-college-manag.vercel.app/home',
    headline: 'Good Morning — Daily Academic & Attendance Pulse',
    summary: 'Enrolled courses, live lecture timetable, expiring check-in code entry, library bookmarks, and campus knowledge assistant.',
    kpiCards: [
      { label: 'Active Courses', value: '5 Enrolled', accent: 'blue' },
      { label: 'Attendance Logged', value: 'Session Sync', accent: 'emerald' },
      { label: 'AI Mode Status', value: 'Gemini / Local', accent: 'violet' },
    ],
    scheduleOrQueueTitle: 'Upcoming Academic Workflow',
    rows: [
      { title: 'Weekly Timetable & Room Locators', meta: 'Conflict-checked course schedule · Campus Map link', status: 'Active' },
      { title: 'Assignment & Resubmission Queue', meta: 'PDF/text submission · Faculty rubric review', status: 'Open' },
      { title: 'QR / Code Attendance Check-In', meta: 'Expiring session token · Duplicate prevention', status: 'Verified' },
    ],
    aiWidgetPrompt: 'When is my next lab session and what notices apply to MCA?',
    aiWidgetAnswer: 'Grounded from enrolled courses, active timetable slots, and role-filtered notices (explicit campus-knowledge mode if live Gemini key is absent).',
  },
  {
    roleId: 'faculty',
    roleLabel: 'Faculty Workspace',
    routeLabel: 'campus-pulse-ai-smart-college-manag.vercel.app/faculty',
    headline: 'Faculty Teaching Desk & Roster Attendance',
    summary: 'Course-scoped student views, expiring attendance QR generation, bulk roster status updates, assignment grading, and advising notes.',
    kpiCards: [
      { label: 'Access Control', value: 'Approved Gate', accent: 'emerald' },
      { label: 'Attendance Mode', value: 'QR + Roster', accent: 'blue' },
      { label: 'Teaching AI', value: 'AI Trainer', accent: 'violet' },
    ],
    scheduleOrQueueTitle: 'Course-Scoped Operations',
    rows: [
      { title: 'Create Time-Limited QR Session', meta: 'Server-generated QRCode + enrollment validation', status: 'Live Flow' },
      { title: 'Bulk Enrolled Student Roster Save', meta: 'Persists directly to attendanceRecords', status: '44/44 Tested' },
      { title: 'Manual Assessment Marks & Feedback', meta: 'Faculty-owned grading; zero AI auto-publish', status: 'Controlled' },
    ],
    aiWidgetPrompt: 'Summarize unread student observations for my assigned courses.',
    aiWidgetAnswer: 'Scoped strictly to students enrolled in courses assigned to the authenticated faculty account.',
  },
  {
    roleId: 'admin',
    roleLabel: 'Admin Command',
    routeLabel: 'campus-pulse-ai-smart-college-manag.vercel.app/admin',
    headline: '11-Module Institutional Operations & CSV/PDF Exports',
    summary: 'MongoDB department aggregates, ER data model visualizer, faculty approval queue, Service Desk assignee dispatch, and audit logs.',
    kpiCards: [
      { label: 'Mongo Collections', value: '42 Models', accent: 'blue' },
      { label: 'Report Exports', value: '9 CSV + PDF', accent: 'emerald' },
      { label: 'RBAC Guard', value: 'Audit Logged', accent: 'violet' },
    ],
    scheduleOrQueueTitle: 'Institutional Modules',
    rows: [
      { title: 'Department & Semester Aggregation', meta: 'Active date-overlap & duplicate code prevention', status: 'MongoDB' },
      { title: 'Faculty Approval & Account Activation', meta: 'Revokes existing JWTs cleanly on deactivation', status: 'Enforced' },
      { title: 'Service Desk Ticket Assignment', meta: 'Assigns open complaints to approved faculty only', status: 'Verified' },
    ],
    aiWidgetPrompt: 'Check system monitoring & audit persistence health.',
    aiWidgetAnswer: 'Reports uptime, database mode (mongodb vs demo), Gemini key status boolean, and sanitized admin mutation timestamps.',
  },
] as const;

export interface CampusPulseCaseStudySectionItem {
  number: string;
  id: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const CAMPUS_PULSE_SECTIONS_INDEX: readonly CampusPulseCaseStudySectionItem[] = [
  {
    number: '01',
    id: 'sec-01-overview',
    title: 'Project Overview',
    summary:
      'CampusPulse AI is an end-to-end MCA Academic Project delivering a responsive MERN + AI campus operating system uniting Student, Faculty, and Administrator workflows under a dark navy-and-violet visual language.',
    highlights: [
      'Deployed publicly as an installable Vite PWA on Vercel paired with a Render Express API and optional Docker Compose stack',
      'Built around 75+ Express API endpoints, 42 Mongoose document collections, Socket.IO real-time quiz rooms, and Three.js ambient surfaces',
      'Authored with transparent verification logs covering 44/44 passing server tests and 3/3 Electron packaging checks',
    ],
  },
  {
    number: '02',
    id: 'sec-02-problem',
    title: 'Problem Statement',
    summary:
      'Higher-education daily operations routinely fracture across messaging groups, static PDF noticeboards, isolated spreadsheets, and disconnected attendance sheets—causing students to miss deadlines and leaving faculty/admins without unified visibility.',
    highlights: [
      'No shared role-aware source of truth linking departments, semesters, enrollments, and daily schedules',
      'Manual attendance sheets lack expiring validation tokens or student correction trails',
      'Students struggle to extract key dates, course applicability, and actions from long institutional circulars',
    ],
  },
  {
    number: '03',
    id: 'sec-03-solution',
    title: 'Proposed Solution',
    summary:
      'A unified MERN architecture featuring three strictly separated workspaces, server-side JWT/RBAC enforcement, expiring QR attendance sessions, CSV/PDF institutional exports, and a role-grounded AI Assistant backed by deterministic campus-knowledge fallback.',
    highlights: [
      'One entry portal routing signed-in users cleanly to /home (Student), /faculty (Faculty), or /admin (Administrator)',
      'Server-side MongoDB aggregates paired with graceful in-memory demo fallback for friction-free local testing',
      'Truthful engineering scope: demo fee and Food Hub checkouts are explicitly labeled simulations while all academic state persists securely',
    ],
  },
  {
    number: '04',
    id: 'sec-04-objectives',
    title: 'Project Objectives',
    summary:
      'Deliver an institutional-grade academic web software architecture while practicing production security hygiene, multi-role state modeling, accessible UI engineering, and disciplined verification.',
    highlights: [
      'Design clear role isolation where students, pending/approved faculty, and admins only reach permitted routes and records',
      'Ensure responsive usability across mobile phones, tablets, laptops, installable PWA shells, and an optional Windows Electron build',
      'Keep optional AI resilient via server-only API keys, transient retry logic, and zero hallucinated institution data',
    ],
  },
  {
    number: '05',
    id: 'sec-05-users',
    title: 'Target Users',
    summary:
      'Designed explicitly around three institutional personas whose data boundaries and daily decisions intersect across the semester lifecycle.',
    highlights: [
      'Students: check daily timetables, submit expiring attendance codes/QRs, submit assignments, bookmark library books, track complaints, and browse campus events',
      'Faculty Coordinators: pass admin approval gates, launch attendance check-in sessions, grade enrolled-student coursework, and submit schedule/location requests',
      'Administrators: oversee departments, semesters, enrollments, faculty approvals, complaint assignments, ER health, audit logs, and 9 CSV/PDF export reports',
    ],
  },
  {
    number: '06',
    id: 'sec-06-logo-concept',
    title: 'Logo Concept and Meaning',
    summary:
      'Every geometric element of the CampusPulse AI emblem encodes the platform’s philosophy—balancing human academic growth with intelligent digital orchestration.',
    highlights: [
      '4 symmetrical butterfly wings represent growth, learning, guidance, and collaboration',
      'Central 8-pointed star symbolizes AI, innovation, and intelligent decision-making at the hub',
      'Circular radial symmetry depicts connected students, faculty, administration, and technology',
      'Deep navy with luminous blue & purple glow balances institutional trust, knowledge, and technical modernity',
    ],
  },
  {
    number: '07',
    id: 'sec-07-research',
    title: 'Research and Planning',
    summary:
      'Mapped real semester workflows—admissions through course enrollment, daily lectures, attendance disputes, service tickets, library reservations, campus dining, and placements—before locking the 42-collection data schema.',
    highlights: [
      'Audited friction between single-role dashboards vs unified institutional data models',
      'Prioritized strict backward compatibility when adding Semester links and admin aggregate metrics to existing API payloads',
      'Established clear truthfulness boundaries separating live CRUD from simulated demo checkouts and preview-only lecture records',
    ],
  },
  {
    number: '08',
    id: 'sec-08-uiux-process',
    title: 'UI/UX Design Process',
    summary:
      'Translated complex administrative tables and student schedules into calm dark navy-and-violet surfaces with persistent sidebar navigation, safe-area mobile touch targets, skip links, and high-contrast metrics.',
    highlights: [
      'Lazy-loaded role portals paired with 30-second overview refresh cycles and reduced-motion safeguards',
      'Clear hierarchy keeping high-frequency student actions (timetable, attendance check-in, AI help) above the fold',
      'Controllable muted campus video & WebGL hero backdrop with explicit Three.js context-loss fallback',
    ],
  },
  {
    number: '09',
    id: 'sec-09-user-journey',
    title: 'User Journey',
    summary:
      'Structured end-to-end authentication and workflow routing so every persona experiences focused onboarding without dead ends or cross-role leakage.',
    highlights: [
      '01. Authentication & /api/auth/me revalidation -> role redirect (/home, /faculty, /admin)',
      '02. Morning Academic Scan -> Timetable, active notices, attendance window & coursework deadlines',
      '03. Interactive Collaboration -> Real-time quiz rooms, library bookmarks, Service Desk tickets & campus navigation',
      '04. Governance & Export -> Faculty roster grading, admin approval queues & instant CSV/PDF institutional summaries',
    ],
  },
  {
    number: '10',
    id: 'sec-10-architecture',
    title: 'System Architecture',
    summary:
      'Follows a clean decoupled client-server-database pipeline: Browser (React 18 / Vite 6 SPA & PWA) -> Express 4 API (JWT, RBAC, Rate Limits, Security Headers, Socket.IO) -> MongoDB (42 Mongoose Collections) + Optional Gemini AI.',
    highlights: [
      'Same-origin /api proxying in local Vite dev & Docker Compose nginx alongside HTTPS CORS allowlist on Render',
      'Process-isolated in-memory fallback store allows instant local evaluation when MONGO_URI is absent, while production enforces strict DB & secret checks',
      'Socket.IO attaches cleanly for low-latency multiplayer academic quiz state synchronization',
    ],
  },
  {
    number: '11',
    id: 'sec-11-frontend',
    title: 'Frontend Development',
    summary:
      'Built in React 18, React Router 7, and Vite 6 with Framer Motion, GSAP, Three.js / React Three Fiber / Drei, Recharts analytics, Lucide icons, PWA service worker, and Windows Electron shell support.',
    highlights: [
      'Production bundle verified across 3,274 Vite-transformed modules cleanly',
      'Service worker caches shell and hashed build artifacts exclusively—never caching private API responses or JWTs',
      'Electron loopback server tested across SPA deep links, byte-range media requests, and missing-asset handling (3/3 passing)',
    ],
  },
  {
    number: '12',
    id: 'sec-12-backend',
    title: 'Backend Development',
    summary:
      'Node.js ES Modules and Express 4 organizing 75+ core route handlers plus modular routers for Food Hub, Demo Payments, Complaints, and Campus Locations.',
    highlights: [
      'Server-side QRCode generation for attendance check-ins with duplicate and enrollment verification',
      'Multer upload validation restricting image attachments safely plus Nodemailer notification queue logging',
      '9 Administrator CSV/PDF downloads enforcing formula-injection escaping and strict admin authorization (18/18 endpoints tested)',
    ],
  },
  {
    number: '13',
    id: 'sec-13-database',
    title: 'Database Structure',
    summary:
      'A single unified MongoDB database (`campuspulse`) composed of 42 Mongoose collections connecting academic, operational, community, dining, and governance models with zero duplicated entity silos.',
    highlights: [
      'Courses serve as canonical subject entities across timetables, attendance sessions, assignments, and grades',
      'Optional semesterId references extend existing courses cleanly without breaking legacy documents',
      'Separate demoPayments and foodPayments collections keep simulated transaction history isolated from core academics',
    ],
  },
  {
    number: '14',
    id: 'sec-14-ai',
    title: 'AI Integration',
    summary:
      'Implements role-grounded campus Q&A via server-side Gemini 2.5 Flash alongside a transparent `campus-knowledge` lookup fallback, a role-scoped AI Trainer view, and a browser-local deterministic Prompt Assistant.',
    highlights: [
      'API key stays strictly on the Express backend—never exposed in VITE_* browser bundles',
      'Grounding injects only the authenticated user’s permitted timetable, courses, attendance, assignments, notices, and public events',
      'Transient 5xx/network retry (1x) + explicit fallback reporting (`aiConfigured` / `provider`) so users never mistake lookup for live Gemini',
    ],
  },
  {
    number: '15',
    id: 'sec-15-security',
    title: 'Authentication and Security',
    summary:
      'Layered access defense pairing bcrypt credential hashing, signed JWT verification, 3-role RBAC + faculty approval gating, immediate deactivation invalidation, API security headers, and rate limits.',
    highlights: [
      'Public registration permits student and approved-pending faculty roles only—admin self-assignment is rejected',
      'API security headers enforce nosniff, frame denial, restrictive API CSP, referrer policy, and production HSTS',
      'In-memory rate limiting protects login (120/IP & 10/IP+account per 15m), signup (10/IP/hr), and AI chat (30/IP/min), with .gitignore excluding real .env files',
    ],
  },
  {
    number: '16',
    id: 'sec-16-preview',
    title: 'Website Preview & Interactive Mockup',
    summary:
      'Interactive multi-viewport portal preview showcasing CampusPulse AI’s Student, Faculty, and Admin views in Desktop, Mobile-Responsive, and Fullscreen inspection frames with direct live Vercel launch.',
    highlights: [
      'Toggle seamlessly between Student Portal, Faculty Workspace, and 11-Module Admin Command',
      'Switch between Desktop (laptop widescreen) and Mobile-responsive viewports or open Fullscreen preview mode',
      'Direct external launch to https://campus-pulse-ai-smart-college-manag.vercel.app/ preserved across preview controls',
    ],
  },
  {
    number: '17',
    id: 'sec-17-testing',
    title: 'Testing and Validation',
    summary:
      'Verified rigorously across backend unit tests, isolated loopback MongoDB persistence checks across restarts, CSV/PDF binary inspection, Electron tests, and Vite production builds—pairing every pass with honest runtime boundaries.',
    highlights: [
      '44/44 backend unit and integration tests passing + 3/3 Electron static-server checks passing',
      'Verified 24 auth/role APIs, 26 admin APIs, 27 faculty APIs, and 34 student API flows against isolated test MongoDB across server restarts',
      'Honest boundary disclosure: interactive browser walkthrough, live Gemini quota call, and production Render/Vercel telemetry were outside the headless CLI audit scope',
    ],
  },
  {
    number: '18',
    id: 'sec-18-challenges',
    title: 'Challenges and Solutions',
    summary:
      'Resolved real engineering edge cases discovered during API audits—converting unhandled errors, missing fallback states, and scope creep into hardened guarantees.',
    highlights: [
      'Notice Expiry Validation: fixed HTTP 500 RangeError on malformed PATCH `expiresAt` inputs to return strict HTTP 400 validation errors',
      'Food Hub & Checkout Integrity: moved tax, coupon, delivery, and item subtotal calculation strictly server-side while rejecting duplicate in-flight orders',
      'AI Resilience & Recorded Lectures Honesty: separated deterministic fallback explicitly from Gemini responses and labeled sample lectures preview-only',
    ],
  },
  {
    number: '19',
    id: 'sec-19-deployment',
    title: 'Deployment',
    summary:
      'Architected for split cloud hosting—Vercel serving the Vite SPA with deep-link rewrites and Render running the Express + Mongoose API—alongside a turnkey Docker Compose production topology.',
    highlights: [
      'Vercel production frontend live at campus-pulse-ai-smart-college-manag.vercel.app with SPA route rewrites',
      'Render API service configured cleanly around root directory `server`, health check `/api/health`, and strict origin CORS',
      'Docker Compose bundle connects private MongoDB 7, API container, and reverse-proxy web gateway with persistent named volumes',
    ],
  },
  {
    number: '20',
    id: 'sec-20-future',
    title: 'Future Improvements',
    summary:
      'Clear engineering roadmap prioritizing production-scale hardening, media storage, and visual browser automation without overclaiming unbuilt scope.',
    highlights: [
      'Connect approved course video/notes object storage so Recorded Lecture Archives support real adaptive streaming',
      'Upgrade process-local rate limiters to a shared Redis store prior to horizontal API autoscaling',
      'Code-split the Three.js campus hero chunk and complete full interactive cross-device browser regression passes',
    ],
  },
  {
    number: '21',
    id: 'sec-21-role',
    title: 'My Role and Contribution',
    summary:
      'Conceived and engineered by Shagun Singhal as a flagship MCA Academic Project spanning brand identity design, UI/UX systems, frontend engineering, backend API modeling, and systematic audit documentation.',
    highlights: [
      'Designed the original butterfly-and-star emblem, midnight-navy-to-violet color system, and responsive workspace layouts',
      'Implemented the React 18 frontend, Express 4 + Mongoose 8 backend modules, Socket.IO quizzes, PWA manifest, and Electron config',
      'Authored structured audit trails, testing evidence, and demo guides upholding transparent engineering documentation',
    ],
  },
  {
    number: '22',
    id: 'sec-22-tools',
    title: 'Tools and Technologies Used',
    summary:
      'Full 16-technology engineering matrix spanning React frontend ecosystems, Express/Node APIs, MongoDB storage, real-time sockets, WebGL graphics, optional Gemini AI, security auth, and cloud deployment.',
    highlights: [
      'Frontend: React.js (18), Vite (6), React Router (7), HTML5, CSS3, JavaScript, Three.js, Framer Motion',
      'Backend & Data: Node.js, Express.js (4), MongoDB (Mongoose 8), REST APIs, Socket.IO, JWT Authentication',
      'Intelligence & Hosting: Gemini AI integration (optional), Docker Compose, Vercel, Render',
    ],
  },
] as const;
