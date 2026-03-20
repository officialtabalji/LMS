import { prisma } from "@/lib/prisma"

export async function logAudit({
    action,
    performedBy,
    role,
    targetLeaveId,
    oldValue,
    newValue,
}: {
    action: string
    performedBy: string
    role?: string
    targetLeaveId?: string
    oldValue?: any
    newValue?: any
}) {
    try {
        await prisma.auditLog.create({
            data: {
                action,
                performedByUserId: performedBy,
                role: role || undefined,
                targetLeaveId,
                oldValue: oldValue ? JSON.stringify(oldValue) : undefined,
                newValue: newValue ? JSON.stringify(newValue) : undefined,
            },
        })
    } catch (error) {
        console.error("Failed to create audit log:", error)
        // Audit logging failure should probably not crash the request, but it's critical. 
        // For now, we log to console.
    }
}
