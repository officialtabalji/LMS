import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { redirect } from "next/navigation"
import Link from "next/link"
import { PlusCircle, QrCode } from "lucide-react"
import { QRCodeDisplay } from "@/components/QRCodeDisplay"

export default async function StudentDashboard() {
    const session = await auth()
    if (!session?.user || (session.user as any).role !== "STUDENT") redirect("/dashboard")

    const leaves = await prisma.leaveRequest.findMany({
        where: { studentId: session.user.id as string },
        orderBy: { createdAt: "desc" },
        take: 5
    })

    // Find active approved leave
    const activeLeave = leaves.find((l: any) => l.finalStatus === "APPROVED" && new Date(l.toDateTime) > new Date())

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-gray-800 font-bold text-2xl tracking-tight">Student Dashboard</h2>
                <Link href="/dashboard/student/apply">
                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Apply for Leave</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
                        <CardTitle className="text-sm font-medium text-gray-500 uppercase tracking-wider">Current Status</CardTitle>
                        <QrCode className="h-4 w-4 text-gray-400" />
                    </CardHeader>
                    <CardContent className="p-0 mt-4">
                        <div className="text-2xl font-bold text-gray-900">
                            {activeLeave ? (
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    Approved
                                </span>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                    </span>
                                    <span className="text-gray-800 font-semibold">On Campus</span>
                                </div>
                            )}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                            {activeLeave ? `Valid until ${activeLeave.toDateTime.toLocaleString()}` : "No active leave"}
                        </p>
                        {activeLeave && activeLeave.qrToken && (
                            <div className="mt-4 p-4 bg-gray-50 rounded-lg flex justify-center border border-gray-100">
                                <QRCodeDisplay token={activeLeave.qrToken} />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-lg font-bold text-gray-900">Recent History</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="space-y-4">
                        {leaves.length === 0 ? <p className="text-gray-500">No leave history found.</p> : (
                            leaves.map((leave: any) => (
                                <div key={leave.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                                    <div>
                                        <p className="font-medium">{new Date(leave.fromDateTime).toLocaleDateString()} - {new Date(leave.toDateTime).toLocaleDateString()}</p>
                                        <p className="text-sm text-muted-foreground">{leave.reason}</p>
                                    </div>
                                    <div className="text-sm font-medium">
                                        {leave.finalStatus === "APPROVED" ? (
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                Approved
                                            </span>
                                        ) : leave.finalStatus === "REJECTED" ? (
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                Rejected
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                Pending
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
