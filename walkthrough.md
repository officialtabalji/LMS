# Hostel Leave Management System - Walkthrough

## Getting Started

1. **Install Dependencies**: `npm install` (Already done)
2. **Setup Database**: `npx prisma db push` & `npx tsx scripts/seed.ts` (Already done)
3. **Run Server**: `npm run dev`
4. **Access App**: Open [http://localhost:3000](http://localhost:3000)

## Testing Roles & Credentials (Dev Mode)

The login page includes a "Developer Login" section to instantly sign in as test users.

| Role | Email | Dashboard Features |
|------|-------|-------------------|
| **Student** | `student@nitgoa.ac.in` | Apply for Leave, View History, View QR Code |
| **Caretaker** | `caretaker@nitgoa.ac.in` | Approve/Reject leaves for Block A |
| **Warden** | `warden@nitgoa.ac.in` | Final Approval, View All Leaves |
| **Gate** | `gate@nitgoa.ac.in` | Scan QR Codes (Webcam required) |
| **Admin** | `admin@nitgoa.ac.in` | Global Overview (Not fully implemented in this MVP) |

## Verification Workflow

### 1. Student: Apply for Leave
1. Login as **Student**.
2. Click **Apply for Leave**.
3. Fill the form (e.g., Reason: "Home Visit").
4. Submit. You should be redirected to the Dashboard.
5. Status should be **PENDING**.

### 2. Caretaker: Approve Request
1. Login as **Caretaker** (in Incognito or logout student).
2. Go to **Pending Approvals**.
3. You should see the student's request.
4. Click **Approve**.
5. Status updates to **APPROVED** (by Caretaker).

### 3. Warden: Final Approval
1. Login as **Warden**.
2. Go to **Pending Approvals**.
3. You should see the request (now approved by Caretaker).
4. Click **Approve**.
5. Status updates to **APPROVED** (Final).

### 4. Student: View QR Code
1. Login as **Student** again.
2. The Dashboard should now show **APPROVED** status.
3. A **QR Code** should be visible.

### 5. Gate Security: Scan QR
1. Login as **Gate**.
2. Allow Camera access.
3. **Scan the Student's QR Code** (or since you are on the same device, you can use the API manually or show the QR properly to the camera).
   - *Tip*: For testing without a second device, you can copy the `qrToken` from the Student Dashboard (displayed below the QR) and use a tool like Postman to POST to `/api/gate/scan` with body `{"qrToken": "..."}`.
4. **First Scan**: Should show **ALLOWED OUT** (Green).
5. **Second Scan**: Should show **WELCOME BACK** (Blue).

## Database & Audit Logs
- All actions are logged in `AuditLogs` table.
## Recent UI Improvements (Modern SaaS Look)
- **Header**: Fixed invisible "Student Dashboard" text by changing it to dark slate (`text-gray-800`).
- **Cards**: Transitioned from dark/heavy styles to white cards with subtle shadows and borders.
- **Layout**: Implemented a responsive grid for better spacing.
- **Status Indicators**: Added pill-style badges for leaf statuses (Pending, Approved, Rejected).
- **Live Campus Status**: Added a dynamic "On Campus" indicator with a pulsing green dot.
- **Logout**: Softened the logout button to a ghost red style that highlights on hover.
