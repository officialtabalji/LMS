import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { logAudit } from "@/lib/audit"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    try {
        const session = await auth()
        if (!session || !session.user || session.user.role !== "GATE_SECURITY") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const { qrToken } = await req.json()

        if (!qrToken) {
            return NextResponse.json({ error: "Missing QR Token" }, { status: 400 })
        }

        const leave = await prisma.leaveRequest.findUnique({
            where: { qrToken },
            include: { student: true, gateLogs: { orderBy: { timestamp: 'desc' }, take: 1 } }
        })

        if (!leave) {
            return NextResponse.json({ error: "Invalid QR Code" }, { status: 404 })
        }

        if (leave.finalStatus !== "APPROVED") {
            return NextResponse.json({ error: "Leave not approved" }, { status: 403 })
        }

        const now = new Date()
        // Check if leave is valid for current time?
        // "Student Apply: Validates inputs. Cannot apply if time > 10:00 PM." - Check-out constraints?
        // Usually Check-out allowed only after fromDateTime?
        if (now < new Date(leave.fromDateTime)) {
            return NextResponse.json({ error: "Too early to leave" }, { status: 403 })
        }
        // Check-in allowed after toDateTime? Maybe late?
        // We record timestamp anyway.

        const lastLog = leave.gateLogs[0]
        let action = "CHECK_OUT"
        let message = "ALLOWED OUT"

        if (lastLog && lastLog.action === "CHECK_OUT") {
            action = "CHECK_IN"
            message = "WELCOME BACK"
        } else if (lastLog && lastLog.action === "CHECK_IN") {
            // Already In. Trying to go out again?
            // Allowed if within leave period?
            // Usually single trip per leave request? 
            // "GateLog entry as CHECK_OUT/CHECK_IN" implies toggle.
            // Requirement doesn't strict single trip, but usually leave request is for a duration.
            // Logic: First Scan OUT, Second Scan IN.
            // If scanning again after IN, it's a new OUT? Only if leave is still valid.
            action = "CHECK_OUT"
            message = "ALLOWED OUT (Re-entry)"
        }

        const gateLog = await prisma.gateLog.create({
            data: {
                leaveId: leave.id,
                action,
                scannedByUserId: session.user.id,
            }
        })

        // Audit Log not strictly necessary for Gate Scan as GateLog exists, but requirement says "AuditLogs ... This table must never support DELETE operations."
        // GateLogs is separate. But AuditLog for "Gate Action"? Maybe overkill.
        // Requirement "AuditLogs: id, action (CREATE, UPDATE, APPROVE, REJECT, FORCE_EDIT)".
        // Scan is not in the list. So skipping AuditLog for scan.

        return NextResponse.json({
            success: true,
            message,
            student: leave.student,
            action
        })

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "System Error" }, { status: 500 })
    }
}
