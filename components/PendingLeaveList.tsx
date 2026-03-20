"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

interface PendingLeaveListProps {
    leaves: any[]
    role: "CARETAKER" | "WARDEN"
}

export function PendingLeaveList({ leaves, role }: PendingLeaveListProps) {
    const router = useRouter()

    const handleAction = async (id: string, status: "APPROVED" | "REJECTED") => {
        try {
            const response = await fetch(`/api/leaves/${id}/approve`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            })

            if (!response.ok) {
                const data = await response.json()
                toast.error(data.error || "Action failed")
                return
            }

            toast.success(`Leaved ${status.toLowerCase()} successfully`)
            router.refresh()
        } catch (error) {
            toast.error("Network error")
        }
    }

    if (leaves.length === 0) {
        return <div className="p-4 text-center text-muted-foreground">No pending leaves found.</div>
    }

    return (
        <div className="space-y-4">
            {leaves.map((leave) => (
                <Card key={leave.id}>
                    <CardHeader>
                        <CardTitle>{leave.student.name} ({leave.student.rollNumber})</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <span className="font-semibold block">Date:</span>
                                {new Date(leave.fromDateTime).toLocaleString()} - {new Date(leave.toDateTime).toLocaleString()}
                            </div>
                            <div>
                                <span className="font-semibold block">Reason:</span>
                                {leave.reason}
                            </div>
                            <div>
                                <span className="font-semibold block">Parent Contact:</span>
                                {leave.parentContact}
                            </div>
                            <div>
                                <span className="font-semibold block">Block/Room:</span>
                                {leave.student.block} / {leave.student.room}
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <Button
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleAction(leave.id, "APPROVED")}
                            >
                                Approve
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={() => handleAction(leave.id, "REJECTED")}
                            >
                                Reject
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
