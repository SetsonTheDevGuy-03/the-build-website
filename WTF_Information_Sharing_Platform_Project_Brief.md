# WTF Information Sharing Platform — Developer Project Brief

**Project Name:** Wind Task Force (WTF) Information Sharing Platform  
**Client Chain:** GIZ → Mzuzu Energy Ltd → Development Team  
**Brief Version:** 1.0  
**Last Updated:** February 2026  
**Status:** Active Development

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Background & Context](#2-background--context)
3. [Stakeholders](#3-stakeholders)
4. [Functional Requirements](#4-functional-requirements)
5. [Technical Requirements](#5-technical-requirements)
6. [Content Architecture](#6-content-architecture)
7. [Access Control & Authentication](#7-access-control--authentication)
8. [Push Notification System](#8-push-notification-system)
9. [UI/UX Requirements](#9-uiux-requirements)
10. [Governance & Content Management](#10-governance--content-management)
11. [Data & Security](#11-data--security)
12. [Branding & Visual Identity](#12-branding--visual-identity)
13. [Deployment & Portability](#13-deployment--portability)
14. [Payment Milestones](#14-payment-milestones)
15. [Constraints & Risks](#15-constraints--risks)
16. [Suggested Tech Stack](#16-suggested-tech-stack)
17. [Deliverables Checklist](#17-deliverables-checklist)

---

## 1. Project Overview

We are building a **web-based information sharing and collaboration platform** for the **Wind Task Force (WTF) of Namibia** — a multi-stakeholder coordination body under the Ministry of Industries, Mines and Energy, Directorate of Energy.

The platform serves as the central knowledge hub for wind energy stakeholders in Namibia. It must facilitate document sharing, news updates, project tracking, member collaboration, and wind measurement data access. It will be demonstrated to the client (GIZ) in **mid-February 2026**.

**Core mandate in one sentence:** A mobile-friendly, login-gated knowledge portal for WTF members, with a public-facing layer, email push notifications on new content, and the ability to be handed off and self-hosted by any organization.

---

## 2. Background & Context

### The Wind Task Force (WTF)

The Wind Task Force is Namibia's institutional coordination mechanism for wind energy development. It brings together:

- Government: Ministry of Industries, Mines & Energy (MIME); Ministry of Environment, Forestry and Tourism (MEFT)
- State entities: NamPower
- Development partners: GIZ, Danish Energy Agency, African Development Bank
- Technical institutions: Namibia Energy Institute (NEI), Namibia University of Science and Technology (NUST)
- Sector programmes: Namibia Green Hydrogen Programme (NGH2P)
- Industry associations: Danish Wind Association
- Private sector: InnoVent, Cerim Lüderitz Energy, Anirep, GreenGo Energy, Energy China-Riminii JV, Windwise Turbines Namibia, Namdeb, Hyphen Hydrogen Energy, Zhero, Daures Green Hydrogen Village

### Why This Platform Exists

Namibia's wind energy sector is rapidly scaling — from a handful of measurement masts in the 1990s to over 21 green hydrogen and wind projects by 2025, with projects like Hyphen's 3 GW green hydrogen facility at Tsau //Khaeb. The WTF needs a centralised, always-current knowledge hub for members to stay coordinated across policy, data, and project developments.

### Wind Atlas Link (Special Requirement)

A **prominent, dedicated section and link** must be included for **Wind Measurement Activities in Namibia**, as this data will be used to develop a **Wind Atlas for Namibia**. This is a high-priority visibility requirement from the client.

---

## 3. Stakeholders

| Role | Organization | Platform Role |
|---|---|---|
| End Client / Funder | GIZ | Content consumer, milestone approver |
| Platform Owner | WTF / Ministry of Energy | Will self-host after handoff |
| Project Manager | Mzuzu Energy Ltd | Content manager, admin |
| Developer | [Your team] | Build & deploy |
| Members | WTF member organizations (see §2) | Authenticated users |
| Public | General web visitors | Read-only public section |

---

## 4. Functional Requirements

### 4.1 Public-Facing Features

- **Home/Landing Page** with WTF overview, mission, and sector context
- **News & Updates** section — publicly visible headlines
- **About WTF** — members, governance, mandate
- **Wind Measurement Activities in Namibia** — prominent dedicated section/page. Must include:
  - Current Wind Measurement Data in Namibia
  - Development of Wind Atlas for Namibia
  - Wind Generation in Namibia (in MW)
  - Wind Business Activities in SADC
  - Useful contacts for Wind Business in Namibia
- **Contact Directory** — public listing of member organizations and focal points

### 4.2 Member-Only Features (Post-Login)

- **Document Library** — organised repository supporting:
  - Policies & regulations
  - Studies & reports
  - Meeting minutes
  - Filterable by category, date, uploader
  - File upload/download (PDF, DOCX, XLSX, etc.)

- **Wind Resource Data** — restricted data access:
  - Wind atlas layers
  - Measurement data
  - Site assessments

- **Project Database** — live tracker of wind projects:
  - Pipeline listing with status (planning, construction, operational)
  - Key milestones
  - Linked documents per project

- **Technical Resources**
  - Standards and guidelines
  - Best practices
  - Case studies
  - Webinar recordings and training materials

- **News & Announcements** (extended member view with more detail than public)

- **Discussion Forums** — topic-based threads among members

- **Events Calendar** — upcoming meetings, workshops, deadlines

- **Training Materials** — capacity building resources

### 4.3 Admin Features

- Full content management (create, edit, delete, archive all content types)
- User account management (approve/suspend members, assign roles)
- Role-based permissions configuration
- Content review/approval workflow before publishing
- Upload guidelines enforcement
- Audit logging of content changes

---

## 5. Technical Requirements

### 5.1 Mobile Friendliness — **CRITICAL**

> This is a hard requirement from the client. The platform **must be fully responsive** and work excellently on mobile devices. This is non-negotiable.

- Responsive layout for all screen sizes (320px → 1440px+)
- Mobile-optimised navigation (hamburger menu or bottom nav)
- Touch-friendly UI controls
- Readable typography without zooming
- File downloads work on mobile browsers
- Forms fully functional on mobile

### 5.2 Portability / Self-Hosting — **CRITICAL**

> The platform must be handed over to WTF who will decide where to host it.

- The entire application must be packaged and deployable by a non-technical organisation
- Provide clear deployment documentation
- No hard-coded dependencies on a specific cloud provider
- Docker or equivalent containerization is strongly recommended
- Database must be exportable/importable (e.g., PostgreSQL dump, SQLite file)
- Environment configuration via `.env` files — no secrets baked into code
- Support deployment on shared hosting, VPS, or cloud (the client will choose)

### 5.3 Authentication

- Secure user login (email + password at minimum)
- Password reset via email
- Optional: OAuth/SSO via Google or Microsoft (nice to have)
- Session management with timeout
- Role-based access (see §7)

### 5.4 Email / Push Notification System — **Required Feature**

> Client specifically asked: "Is it possible for the interface to have a push functionality — whenever there is a new information update an email should be sent automatically to WTF members?"

- Automated email notifications triggered when new content is published
- Member opt-in/opt-out preferences for notification types
- Notification types:
  - New document uploaded to library
  - New news/announcement posted
  - New forum post or reply
  - New project added/updated
  - Calendar event reminder
- Use a transactional email service (SMTP, SendGrid, Mailgun, or similar)
- Digest option (immediate vs. daily digest)

### 5.5 Search

- Full-text search across all content types (documents, news, forum posts, projects)
- Filter by content type, date, tags/categories

### 5.6 File Management

- Support common file types: PDF, DOCX, XLSX, PPTX, images
- File size limits (recommend 50MB per file, configurable by admin)
- Preview for PDFs and images in-browser where possible
- Versioning or at minimum a "replace file" capability for documents

---

## 6. Content Architecture

### Portal Sections Summary

```
├── PUBLIC
│   ├── Home
│   ├── About WTF
│   ├── News & Updates (preview)
│   ├── Wind Measurement Activities in Namibia  ← PROMINENT LINK
│   │   ├── Current Wind Measurement Data
│   │   ├── Wind Atlas Development
│   │   ├── Wind Generation (MW tracker)
│   │   ├── SADC Wind Business Activities
│   │   └── Useful Contacts
│   └── Contact Directory
│
└── MEMBERS (login required)
    ├── Dashboard
    ├── Document Library
    ├── Wind Resource Data
    ├── Project Database
    ├── Technical Resources
    ├── News & Announcements (full)
    ├── Discussion Forums
    ├── Events Calendar
    ├── Training Materials
    └── Member Directory
        
ADMIN PANEL (separate)
    ├── User Management
    ├── Content Management
    ├── Notification Settings
    └── Site Settings
```

---

## 7. Access Control & Authentication

### Tiers

| Tier | Access | Who |
|---|---|---|
| **Public** | Home, About, public News, Wind Measurement section, Contact Directory | Anyone |
| **Member** | All public + Document Library, Wind Data, Projects, Forums, Calendar, Training | Approved WTF members |
| **Content Manager** | All member access + upload/edit/delete content, manage their section | Mzuzu Energy Ltd, WTF Secretariat |
| **Admin** | Full access including user management, system settings | Mzuzu Energy Ltd designated admin |

### Registration Flow

1. User submits registration request (name, organisation, role, email)
2. Admin reviews and approves or rejects
3. Approved user receives email with login credentials or set-password link
4. On first login, user must accept terms of use

---

## 8. Push Notification System

### Architecture Recommendation

Use a **server-side email queue** triggered on content publish events:

```
Content published (admin action)
  → Event fires in application
  → Query all users with notifications enabled for this content type
  → Queue emails via SMTP/transactional email service
  → Emails sent to WTF members
  → Log delivery status
```

### User Preferences

Each member should be able to configure:
- Which content types trigger email notifications
- Notification frequency: Immediate | Daily Digest | Weekly Digest | Off

### Admin Controls

- Broadcast announcements manually to all members
- View notification delivery logs
- Configure sender email, reply-to, email templates

---

## 9. UI/UX Requirements

### General

- **Mobile-first design** — design for mobile, scale up to desktop
- Clean, professional, government/development-sector appropriate aesthetic
- High readability — good contrast, legible fonts
- Accessible (WCAG 2.1 AA minimum)

### Navigation

- Persistent top navigation bar with WTF branding and logos
- Clear visual distinction between public and member areas
- Breadcrumb navigation for deep pages
- Quick links/shortcuts on the member dashboard

### Key UX Flows to Design Carefully

1. **Login and first-time setup** — clear and friction-free
2. **Document upload** — drag-and-drop, category selection, mandatory metadata fields
3. **Wind Measurement section** — this is a flagship page; must be well-designed and information-rich
4. **Discussion forums** — threaded, easy to start a new topic, email-linked
5. **Mobile document viewing/download** — must work seamlessly

---

## 10. Governance & Content Management

### Content Managers

- Mzuzu Energy Ltd and WTF Secretariat staff will manage content day-to-day
- Assigned per-section or global

### Content Workflow

1. Uploader submits content (document, news, project update)
2. Content Manager reviews for quality/relevance
3. If approved → Published (and notifications sent)
4. If rejected → Uploader notified with reason

### Archiving Policy

- Admin can archive (not delete) outdated content
- Archived content remains searchable but not shown in main listings
- Permanent deletion requires confirmation and is logged

### Upload Standards

Admin should be able to set and display:
- Accepted file types
- Naming conventions
- Required metadata fields (title, date, category, author/organisation, tags)

---

## 11. Data & Security

### Security Requirements

- HTTPS enforced (SSL/TLS certificate — Let's Encrypt acceptable)
- Passwords hashed with bcrypt or Argon2
- Encrypted storage for sensitive documents (at rest)
- Protection against common web vulnerabilities: SQL injection, XSS, CSRF, insecure direct object references
- Rate limiting on login endpoint
- Regular automated backups (daily recommended)
- Backup export capability for admin

### Compliance

- Namibian data protection regulations apply
- Personal data (user accounts) stored and processed in accordance with applicable law
- Privacy policy and terms of use pages required on the platform

### Audit Logging

- Log all admin actions (content publish/delete, user approval/suspension)
- Log failed login attempts
- Accessible to admin via dashboard

---

## 12. Branding & Visual Identity

### Logos Required

The platform must prominently display the following logos (to be extracted from the provided GIZ Inception Report — pages 1 & 2):

- **WTF / Ministry of Industries, Mines and Energy (MIME)** logo
- **GIZ** logo
- **EU flag** (from the GET.transform template — EU co-funded project)
- Other partner logos as present in the inception report

> **Action for developer:** Extract logos from the provided `GET_transform_w_EU_flag_WORD_Template_Nov25.dotx` template and the inception report. Request high-resolution versions from client if needed.

### Placement

- All logos in the site header or footer (client to confirm preference)
- EU flag must follow EU visibility guidelines (if EU-funded project): must be displayed with the text "Co-funded by the European Union" or equivalent if required
- WTF and MIME logos should be most prominent

### Colour Palette

- Derive from WTF/MIME branding (request brand guide from client)
- If unavailable, use a professional blue/green palette appropriate to energy/government sector
- Ensure sufficient contrast for accessibility

---

## 13. Deployment & Portability

### Handoff Requirements

At project completion, the following must be delivered:

1. **Full source code** in a version-controlled repository (Git)
2. **Docker Compose file** (or equivalent) for one-command deployment
3. **Deployment documentation** — step-by-step guide for a non-developer system administrator
4. **Admin user guide** — how to manage content, users, and notifications
5. **Database export** with initial seed data and schema
6. **Environment configuration guide** — all `.env` variables documented

### Hosting Flexibility

The platform must be deployable on:
- Ubuntu/Debian VPS (minimum 2GB RAM, 20GB storage recommended)
- Shared cPanel hosting (if a non-containerised path is pursued)
- Any major cloud provider (AWS, Azure, GCP) without modification

### Domain & DNS

- Client (WTF) will choose their own domain
- Application must not depend on a specific domain name
- HTTPS must work with any domain (Let's Encrypt or client-provided certificate)

---

## 14. Payment Milestones

| Milestone | Trigger | Amount |
|---|---|---|
| **Milestone 1** | Client (GIZ) approves Milestone 1 and pays Mzuzu Energy | N$10,000 |
| **Milestone 2** | Client (GIZ) approves Milestone 2 and pays Mzuzu Energy | N$10,000 |

> Note: Payment to the development team is contingent on GIZ's approval and payment to Mzuzu Energy Ltd. Align development milestones with GIZ's milestone structure — clarify the GIZ milestone criteria with the client ASAP.

### Suggested Development Milestone Alignment

**Milestone 1 deliverable (Mid-February 2026 demo):**
- Working platform deployed on a demo/staging environment
- All core features functional: login, document library, Wind Measurement section, news, member area
- All logos integrated
- Mobile-responsive
- Email notification system functional

**Milestone 2 deliverable (TBD — post-client review):**
- All feedback from Milestone 1 demo incorporated
- Platform tested across devices and browsers
- Admin trained
- Full handoff package delivered (source code, docs, deployment guide)
- Platform ready for WTF self-hosting

---

## 15. Constraints & Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Client logo/brand assets not provided in time | Medium | Medium | Use placeholder logos; begin with GIZ/EU logos from provided templates |
| GIZ milestone criteria not yet defined | High | High | Request milestone definition document urgently |
| Payment delays (dev paid after GIZ pays client) | Medium | High | Clarify payment timeline in contract; consider partial upfront payment |
| Hosting environment unknown at build time | High | Medium | Build with Docker for maximum portability |
| Internet connectivity for Namibian users | Medium | Medium | Optimise for low-bandwidth: compress assets, lazy-load, minimise JS bundle |
| Demo deadline tight (mid-February 2026) | High | High | Prioritise core features; defer nice-to-haves to Milestone 2 |
| Wind Atlas data not yet available | Medium | Low | Build the section/page structure; use placeholder content pending real data |

---

## 16. Suggested Tech Stack

> These are recommendations. The team may deviate with justification — portability and maintainability are the priority constraints.

### Option A — Full-Stack JavaScript (Recommended for speed)

| Layer | Technology |
|---|---|
| Frontend | **Next.js** (React) — SSR for SEO, mobile-optimised |
| Backend/API | Next.js API routes or **Express.js** |
| Database | **PostgreSQL** (robust, exportable, self-hostable) |
| Auth | **NextAuth.js** or custom JWT |
| File Storage | Local filesystem (mapped Docker volume) or **MinIO** (S3-compatible, self-hostable) |
| Email | **Nodemailer** + SMTP or SendGrid |
| Search | **Meilisearch** (self-hostable, fast) or PostgreSQL full-text search |
| Forums | Custom-built threaded posts (lightweight) |
| Deployment | **Docker Compose** |
| CSS | Tailwind CSS |

### Option B — CMS-Based (Recommended if content management ease is prioritised)

| Layer | Technology |
|---|---|
| CMS | **Directus** or **Payload CMS** (open source, self-hostable) |
| Frontend | Next.js consuming CMS API |
| Database | PostgreSQL |
| File Storage | Local or MinIO |
| Email | Same as Option A |

### Option C — WordPress (Only if simplicity of handoff is paramount)

- Use WordPress + member plugin (e.g., MemberPress, ProfilePress)
- Pro: Very easy for non-technical admins
- Con: Less flexible, security overhead, harder to containerise cleanly
- Not recommended unless client insists

---

## 17. Deliverables Checklist

### Development

- [ ] Project repository set up with branching strategy (main, dev, feature/*)
- [ ] Database schema designed and documented
- [ ] Authentication system (login, registration, password reset, roles)
- [ ] Public landing page with all logos
- [ ] Wind Measurement Activities section (prominent, with all sub-links)
- [ ] Member dashboard
- [ ] Document library (upload, categorise, download, search)
- [ ] Wind resource data section
- [ ] Project database / tracker
- [ ] Technical resources section
- [ ] News & announcements
- [ ] Discussion forums
- [ ] Events calendar
- [ ] Training materials section
- [ ] Contact directory
- [ ] Email push notification system
- [ ] Admin panel (user management, content management, notification settings)
- [ ] Full-text search
- [ ] Mobile responsiveness (tested on iOS and Android)
- [ ] Cross-browser compatibility (Chrome, Firefox, Safari, Edge)

### Documentation & Handoff

- [ ] Deployment guide (Docker Compose or equivalent)
- [ ] Admin user manual
- [ ] `.env` configuration documentation
- [ ] Database backup/restore procedure
- [ ] Source code delivered via Git repository
- [ ] All credentials/secrets documented securely and transferred to client

### Client-Facing

- [ ] Staging/demo environment live for mid-February 2026 demo
- [ ] Demo walkthrough prepared for GIZ meeting
- [ ] Feedback captured and backlogged post-demo
- [ ] Final platform handed off and deployed by WTF

---

## Key Open Questions (Resolve with Client ASAP)

1. **What exactly are GIZ's Milestone 1 and Milestone 2 criteria?** — Needed to align dev scope to payment triggers.
2. **Which logos exactly need to be included?** — Need high-res files extracted from inception report pages 1-2. Can these be shared digitally?
3. **Will WTF provide a domain name?** — Needed for SSL and DNS setup.
4. **What hosting infrastructure does WTF have or plan to acquire?** — Determines containerisation requirements.
5. **How many members will the platform serve?** — Affects performance/infrastructure sizing.
6. **Is there existing Wind Atlas data to populate the platform?** — Or is it a placeholder section for now?
7. **What is the approved colour palette / brand guide for WTF?**
8. **Who is the designated admin at Mzuzu Energy / WTF Secretariat** for training purposes?
9. **Should forum discussions be public or member-only?**
10. **Is OAuth (Google/Microsoft login) required or desired?**

---

*This document should be treated as a living brief. Updates will be made as clarifications are received from the client. All team members should flag discrepancies or technical blockers against this brief as soon as they are identified.*
