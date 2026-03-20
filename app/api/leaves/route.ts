import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { leaveSchema } from "@/lib/schemas"
import { logAudit } from "@/lib/audit"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    try {
        const session = await auth()
        if (!session || !session.user || session.user.role !== "STUDENT") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // Business Rule: Curfew logic (10:00 PM)
        // "Cannot apply if time > 10:00 PM."
        const now = new Date()
        const hours = now.getHours()
        if (hours >= 22) { // 22 is 10 PM
            return NextResponse.json({ error: "Applications closed for the day (Curfew: 10 PM)" }, { status: 400 })
        }

        const body = await req.json()
        const validation = leaveSchema.safeParse(body)

        if (!validation.success) {
            return NextResponse.json({ error: "Invalid data", details: validation.error.format() }, { status: 400 })
        }

        const { fromDateTime, toDateTime, reason, parentContact, documentUrl } = validation.data

        // Check for overlapping leaves? (Optional but good)

        const leave = await prisma.leaveRequest.create({
            data: {
                studentId: session.user.id,
                fromDateTime: new Date(fromDateTime),
                toDateTime: new Date(toDateTime),
                reason,
                parentContact, // Snapshot
                documentUrl,
                caretakerStatus: "PENDING",
                wardenStatus: "PENDING",
                finalStatus: "PENDING"
            }
        })

        // Audit Log
        await logAudit({
            action: "CREATE",
            performedBy: session.user.id,
            role: session.user.role,
            targetLeaveId: leave.id,
            newValue: leave
        })

        return NextResponse.json({ success: true, leave }, { status: 201 })

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}

export async function GET(req: Request) {
    const session = await auth()
    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { role, id, block } = session.user

    let leaves: any[] = []

    if (role === "STUDENT") {
        leaves = await prisma.leaveRequest.findMany({
            where: { studentId: id },
            orderBy: { createdAt: 'desc' }
        })
    } else if (role === "CARETAKER") {
        // Only show leaves for students in their block?
        // Need to join with User table to check block.
        leaves = await prisma.leaveRequest.findMany({
            where: {
                student: {
                    block: block || undefined // If caretaker has no block assigned, might see none or all? Assuming block is mandatory for caretaker.
                }
            },
            include: { student: true },
            orderBy: { createdAt: 'desc' }
        })
    } else if (role === "WARDEN" || role === "ADMIN") {
        leaves = await prisma.leaveRequest.findMany({
            include: { student: true },
            orderBy: { createdAt: 'desc' }
        })
    } else {
        leaves = []
    }

    return NextResponse.json({ leaves })
}
