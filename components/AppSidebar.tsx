"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    LayoutDashboard,
    PlusCircle,
    History,
    CheckSquare,
    ShieldCheck,
    ScanLine,
    LogOut,
    User
} from "lucide-react"
import { logout } from "@/actions/auth"

interface SidebarProps {
    user: {
        name?: string | null
        email?: string | null
        role: string
    }
}

export function AppSidebar({ user }: SidebarProps) {
    const pathname = usePathname()

    const links = [
        {
            title: "Overview",
            href: `/dashboard/${user.role.toLowerCase()}`,
            icon: LayoutDashboard,
            roles: ["STUDENT", "CARETAKER", "WARDEN", "ADMIN"]
        },
        {
            title: "Apply for Leave",
            href: "/dashboard/student/apply",
            icon: PlusCircle,
            roles: ["STUDENT"]
        },
        {
            title: "My History",
            href: "/dashboard/student/history",
            icon: History,
            roles: ["STUDENT"]
        },
        {
            title: "Pending Approvals",
            href: `/dashboard/${user.role.toLowerCase()}/approvals`,
            icon: CheckSquare,
            roles: ["CARETAKER", "WARDEN"]
        },
        {
            title: "Gate Scanner",
            href: "/dashboard/gate",
            icon: ScanLine,
            roles: ["GATE_SECURITY"]
        },
        {
            title: "Live Status",
            href: "/dashboard/warden/live",
            icon: ShieldCheck,
            roles: ["WARDEN"]
        }
    ]

    const filteredLinks = links.filter(link => link.roles.includes(user.role))

    return (
        <div className="flex flex-col h-full bg-slate-900 text-white w-64">
            <div className="p-6 border-b border-slate-700">
                <h1 className="text-xl font-bold">NIT Goa LMS</h1>
                <p className="text-xs text-slate-400 mt-1">{user.role}</p>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {filteredLinks.map((link) => {
                    const Icon = link.icon
                    const isActive = pathname === link.href

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                        >
                            <span className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                                isActive ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
                            )}>
                                <Icon className="h-5 w-5" />
                                {link.title}
                            </span>
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-slate-700">
                <div className="flex items-center gap-3 px-4 py-3 mb-2">
                    <User className="h-8 w-8 text-slate-400" />
                    <div className="overflow-hidden">
                        <p className="text-sm font-medium truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                </div>
                <button
                    onClick={() => logout()}
                    className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-500 rounded-lg hover:bg-red-50 transition-colors duration-200 gap-3"
                >
                    <LogOut className="h-4 w-4" />
                    Logout
                </button>
            </div>
        </div>
    )
}
