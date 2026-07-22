# Worklog — Bilingual Nonprofit Organization Website

Project: chatrobondhon socity (বাংলা + English) nonprofit platform.
Stack adaptation: Next.js 16 + Prisma/SQLite + shadcn/ui (adapted from Firebase spec).
Single `/` route with section-based navigation + modal forms + admin panel.

---
Task ID: 1
Agent: main
Task: Set up Prisma schema, theme, fonts, foundation.

Work Log:
- Wrote prisma/schema.prisma with models: Program, Event, EventRegistration, BlogPost, Comment, GalleryItem, Member, Volunteer, Donation, ContactMessage, Adviser, TeamMember, Stat, Setting, Policy, AdminUser.
- Ran db:generate + db:push (SQLite in sync).
- Rewrote globals.css with Deep Blue + White + Gold palette, Hind Siliguri + Inter fonts, hero overlay, section pattern, custom scrollbar, marquee + nav-link animations.
- Updated layout.tsx to load Inter + Hind Siliguri via next/font and wrap in Providers.
- Started background image generation (scripts/gen-images.sh) for hero, programs, events, gallery, mission images.

Stage Summary:
- DB schema ready. Theme + fonts configured. Image gen running in background.

---
Task ID: 6
Agent: main
Task: Redesign site to match Endeavor reference (https://endeavor-nextjs-pro.vercel.app/)

Work Log:
- Read reference site via web-reader + rendered with agent-browser + analyzed design with VLM.
- Identified Endeavor signature elements: teal(#00b8a9)+pink(#ff4d6d) palette, top contact bar, featured campaign carousel with progress bars, "How can you help" 3-card section, causes grid with raised/goal progress bars.
- Rewrote globals.css: teal/pink palette (--primary teal, --gold pink), progress-fill shimmer animation, teal hero overlay.
- Added Cause model to Prisma schema (titleEn/Bn, descEn/Bn, raised, goal, daysLeft, featured, category) + db:push.
- Seeded 6 causes (1 featured) via scripts/seed-causes.ts.
- Added API routes: /api/causes (GET, with featured filter), /api/admin/causes (GET/POST), /api/admin/causes/[id] (PUT/DELETE).
- Redesigned navbar: added teal top contact bar (email/phone/hours + social) above sticky nav; pink Donate button.
- Redesigned hero: left text + right featured campaign card with image, progress bar (raised/goal/%), days-left badge, carousel dots; + "How can you help" 3-card section (donation/volunteer/member) below.
- Created Causes section (causes.tsx): grid of 6 cause cards each with image, category badge, days-left, raised/goal progress bar, Donate button.
- Updated page.tsx to use Causes (replaced Programs/MissionVision); updated Stats to teal gradient; updated section-heading + donate modal to pink.
- Added CausesSection + CauseForm to admin (CRUD with progress bar preview); wired into admin nav as "Programs".
- Fixed i18n nav label key (admin.programs -> nav.programs) so causes nav shows translated label.
- Fixed modal payload type-guard bug (event modals crashed when blog modal set payload to string) by validating payload shape before casting.
- Verified with Agent Browser: hero campaign card renders (raised ৳65,360), 6 causes display, Bengali toggle works (h1 -> আশা তৈরি করছি...), admin causes CRUD loads (6 rows), donate flow + receipt works, mobile hamburger works, no console/runtime errors.
- Lint passes clean.

Stage Summary:
- Site fully redesigned to Endeavor style: teal+pink, top contact bar, hero campaign card w/ progress bar, "How can you help" cards, causes grid w/ progress bars.
- All Endeavor signature elements verified present via VLM + DOM checks.
- Bilingual (BN/EN), admin panel (incl. causes CRUD), donation, blog, gallery, contact map all functional.
- 17 AI-generated images completed. Demo admin: admin@prottasha.org / admin123.
