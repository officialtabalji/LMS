# One-Page Implementation Plan: Hostel Leave Management System (NIT Goa)

## Goal
Build a secure, auditable leave management system for NIT Goa hostels replacing physical registers.

## User Review Required
> [!IMPORTANT]
> **Database**: Using SQLite for local development/testing as per standard practice, but Prisma schema will be PostgreSQL compatible. If a hosted PostgreSQL connection string is provided, I will switch to it.
> **Auth**: Will mock Google Auth for local testing if credentials are not provided, or provide a way to bypass for "dev" mode.
> **Deployment**: Plan assumes standalone Next.js deployment.

## Proposed Changes

### Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (via Prisma) - *SQLite for dev*
- **Auth**: NextAuth.js (Google OAuth)
- **UI**: Tailwind CSS, Shadcn/UI, Lucide Icons
- **Libs**: `zod`, `qrcode.react`, `html5-qrcode`, `date-fns`

### 1. Database Schema (Prisma)
- **User**: `id`, `name`, `email`, `role`, `block`, `room`, `parent_contact`
- **LeaveRequest**: `id`, `student_id`, `dates`, `status` (Caretaker/Warden/Final), `approval_logs` (JSON), `qr_token`
- **GateLog**: `id`, `leave_id`, `action` (IN/OUT), `timestamp`
- **AuditLog**: `id`, `action`, `target_id`, `old_val`, `new_val`, `actor_id`

### 2. Authentication & Roles
- **Roles**: `STUDENT`, `CARETAKER`, `WARDEN`, `GATE_SECURITY`, `ADMIN`
- **Middleware**: Protect routes `/dashboard` based on role.
- **Rules**:
    - Students: Create requests, View own history.
    - Caretakers: Approve/Reject for their block.
    - Wardens: Final approval, Global view.
    - Gate: Scan QR only.

### 3. Core Features - API & Server Actions
- **Leave Application**: Validate time < 10PM, future dates, medical docs.
- **Workflow**: Student -> Caretaker -> Warden -> Approved (QR Generated).
- **Gate Logic**: Scan QR -> Check Status -> Log OUT/IN.
- **Audit**: Middleware/Service wrapper to log every state change.

### 4. UI Implementation
- **Dashboards**: Role-specific layouts.
- **QR Scanner**: Mobile-first view for Gate Security.
- **Design**: Clean, institutional (Blue/White), responsive.

## Verification Plan

### Automated Tests
- logic testing for `LeaveRequest` state transitions.
- Validation testing for "Curfew" and "Date" rules.

### Manual Verification
1. **Student Flow**: Login -> Apply for active leave -> See "Pending".
2. **Approval Flow**: Caretaker Login -> Approve -> Warden Login -> Approve -> Student sees QR.
3. **Gate Flow**: Gate Login -> Scan QR -> System logs "CHECK_OUT" -> Scan again -> System logs "CHECK_IN".
4. **Security**: Try to access Admin routes as Student (expect 403).
