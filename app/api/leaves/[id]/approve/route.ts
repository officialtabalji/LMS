import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { logAudit } from "@/lib/audit"
import { NextResponse } from "next/server"
import { randomUUID } from "crypto"

export async function POST(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth()
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const { id } = params
        const { status } = await req.json() // APPROVED, REJECTED
        const { role, id: userId, block } = session.user

        if (!["CARETAKER", "WARDEN"].includes(role)) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 })
        }

        const leave = await prisma.leaveRequest.findUnique({
            where: { id },
            include: { student: true }
        })

        if (!leave) {
            return NextResponse.json({ error: "Leave not found" }, { status: 404 })
        }

        if (role === "CARETAKER") {
            if (leave.student.block !== block) {
                return NextResponse.json({ error: "Cannot approve for different block" }, { status: 403 })
            }
        }

        // Update Logic
        let updateData: any = {}
        let qrToken = undefined

        const approvalEntry = {
            approverId: userId,
            role: role,
            status: status,
            timestamp: new Date().toISOString(),
            ip: req.headers.get("x-forwarded-for") || "unknown"
        }

        // Append to approval_logs (stored as JSON string in SQLite)
        const currentLogs = leave.approvalLogs ? JSON.parse(leave.approvalLogs) : []
        currentLogs.push(approvalEntry)
        updateData.approvalLogs = JSON.stringify(currentLogs)

        if (role === "CARETAKER") {
            updateData.caretakerStatus = status
            if (status === "REJECTED") {
                updateData.finalStatus = "REJECTED"
            }
            // If APPROVED, finalStatus remains PENDING until Warden approves.
        } else if (role === "WARDEN") {
            updateData.wardenStatus = status
            if (status === "APPROVED") {
                // Check if caretaker already approved? Or can Warden override?
                // Usually Warden Override is allowed.
                updateData.finalStatus = "APPROVED"
                // Generate QR Token
                qrToken = randomUUID()
                updateData.qrToken = qrToken
            } else {
                updateData.finalStatus = "REJECTED"
            }
        }

        const updatedLeave = await prisma.leaveRequest.update({
            where: { id },
            data: updateData
        })

        // Audit Log
        await logAudit({
            action: `APPROVE_${role}`,
            performedBy: userId,
            role: role,
            targetLeaveId: id,
            oldValue: leave,
            newValue: updatedLeave
        })

        return NextResponse.json({ success: true, leave: updatedLeave })

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Internal Error" }, { status: 500 })
    }
}
