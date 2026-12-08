# Project memory

## Product intent & audience

- CareCircle — family healthcare management app (Vite + React + Tailwind + lucide-react), frontend-only with local demo data and frontend state; no backend/API, no auth backend, no AI assistant features.
- Audience: family members/caregivers managing a patient's care (demo patient: Robert).
- Key features: dashboard, patient & family management, health reports (BP, temperature, pulse, SpO2, blood sugar), appointments, medicine reminders, family messaging, condition timeline, hospital report uploads (PDF/image demo), SOS emergency screen (visual demo only), notifications with read/unread.
- Credit-saving constraints: preserve existing working pages, reuse components, no duplicate pages, no unnecessary packages, no rebuilding from scratch.

## Brand personality & voice

- Premium, caring, professional healthcare tone; warm and family-oriented.

## Visual design & UX direction

- Exact color theme: bg #FFF1E6 (light orange), primary/buttons #F97316 (orange), secondary #EA580C, cards #FFFFFF, selected sections #171717, text #171717, borders #FFD6B0.
- Custom original CareCircle logo (heart/family motif in orange/white/black); lucide-react for all icons.
- Signature interaction: login/register split screen with draggable glowing orange handle (mouse + touch) that expands panels; smooth glowing animations — not a simple static transition.
- Lamp/rope interaction on auth screen: cute hanging lamp with vertical rope; starts dark/black; pulling the rope (mouse or touch, past a pull threshold) turns the light on with an orange glow; orange lighting also visible on the login panel. Works on desktop and mobile.
- Auth flow (updated): app opens on a black lamp-only screen; login/register panels are hidden until the rope is pulled. After the lamp lights, a short transition reveals the login/register screen.
- Responsive: bottom tab bar on phones, sidebar on desktop; supports tablets/laptops.
- Style patterns: interactive expandable cards, trend graphs on health cards, tabs (upcoming/completed appointments; morning/afternoon/night medicine schedule), filterable timeline, drag-and-drop upload with preview, SOS with 10s countdown + cancel + guardian list.
- Smooth scrolling, subtle animations, consistent typography across all screens.

## Decisions, constraints & rationale

- All data local/demo (src data layer with types + demo data); forms, tabs, Taken/Not Taken toggles, message send, upload previews all work via local state.
- SOS is visual demo only — no real calls, accident detection, or location tracking (only a location-sharing toggle UI).
- No verification-code screen in auth; no admin dashboards.
- Lamp/rope is a decorative state toggle (dark ↔ orange glow) gating auth visibility; not tied to real lighting or auth logic.
- Auth flow deliberately requires rope pull before showing login/register — user explicitly requested this sequence (lamp screen first, then panels appear after lamp-on transition).
- Build passes type-check; use `@/` path alias for imports. A prior PatientPage import error was a stale Vite diagnostic and is resolved.

## Open questions & assumptions

- No persistence layer — data resets on reload; backend integration deferred.
- Upload/download are demo simulations; no real file storage.
- Single-patient focus currently (Robert); multi-patient support untested/unconfirmed.
- Lamp state is per-session; whether it persists across navigation/reload is unspecified.