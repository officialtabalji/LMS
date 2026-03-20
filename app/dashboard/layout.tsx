import { auth } from "@/auth"
import { AppSidebar } from "@/components/AppSidebar"
import { redirect } from "next/navigation"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session || !session.user) {
        redirect("/login")
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Desktop Sidebar - Hidden on Mobile? For now fixed */}
            <div className="hidden md:block h-full">
                <AppSidebar user={session.user as any} />
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                {children}
            </main>
        </div>
    )
}
