import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { PendingLeaveList } from "@/components/PendingLeaveList"
import { redirect } from "next/navigation"

export default async function CaretakerDashboard() {
    const session = await auth()
    if (!session || session.user.role !== "CARETAKER") redirect("/dashboard")

    const block = session.user.block

    if (!block) {
        return <div>Error: No block assigned to Caretaker.</div>
    }

    // Fetch pending leaves for this block
    const leaves = await prisma.leaveRequest.findMany({
        where: {
            student: { block: block },
            caretakerStatus: "PENDING",
            finalStatus: "PENDING"
        },
        include: { student: true },
        orderBy: { createdAt: "asc" }
    })

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Caretaker Dashboard (Block {block})</h2>
            <PendingLeaveList leaves={leaves} role="CARETAKER" />
        </div>
    )
}
