import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { PendingLeaveList } from "@/components/PendingLeaveList"
import { redirect } from "next/navigation"

export default async function WardenDashboard() {
    const session = await auth()
    if (!session || session.user.role !== "WARDEN") redirect("/dashboard")

    // Fetch leaves approved by Caretaker but pending Warden
    const leaves = await prisma.leaveRequest.findMany({
        where: {
            caretakerStatus: "APPROVED",
            wardenStatus: "PENDING",
            finalStatus: "PENDING"
        },
        include: { student: true },
        orderBy: { createdAt: "asc" }
    })

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Warden Dashboard</h2>
            <PendingLeaveList leaves={leaves} role="WARDEN" />
        </div>
    )
}
