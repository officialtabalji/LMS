"use client"

import { Button } from "@/components/ui/button"
import { signIn } from "next-auth/react"
import { useSearchParams } from "next/navigation"
import { useState, Suspense } from "react"
import { ParticlesBackground } from "@/components/particles-background"
import { Lock, GraduationCap, KeyRound, DoorOpen, ShieldCheck, AlertCircle, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"

const LoginForm = () => {
    const searchParams = useSearchParams()
    const error = searchParams.get("error")
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const handleGoogleLogin = async () => {
        setIsLoading(true)
        await signIn("google", { callbackUrl: "/dashboard" })
    }

    const handleDevLogin = async (email: string) => {
        setIsLoading(true)
        await signIn("credentials", { email, callbackUrl: "/dashboard" })
    }

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#020617] font-sans text-slate-100 selection:bg-indigo-500/30">
            {/* Ambient Background Effects */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <ParticlesBackground />
                {/* Aurora / Orbs */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute -top-[20%] -left-[10%] h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                    }}
                    className="absolute -bottom-[20%] -right-[10%] h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[120px]"
                />
            </div>

            {/* Login Card Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative z-10 w-full max-w-[420px] px-4"
            >
                {/* Glass Card */}
                <div className="group relative overflow-hidden rounded-3xl bg-slate-950/40 p-8 shadow-2xl backdrop-blur-xl ring-1 ring-white/10 transition-shadow hover:ring-white/20">

                    {/* Subtle Spotlight Gradient inside card */}
                    <div className="absolute -top-1/2 -left-1/2 h-[200%] w-[200%] bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none blur-3xl" />

                    {/* Header */}
                    <div className="relative flex flex-col items-center space-y-6 text-center">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="relative flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-white/10 to-white/5 ring-1 ring-white/20 backdrop-blur-md shadow-inner p-4"
                        >
                            {/* NIT Goa Logo */}
                            <img
                                src="/logo.png"
                                alt="NIT Goa Logo"
                                className="h-full w-full object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                            />
                            {/* Inner glow effect */}
                            <div className="absolute inset-0 rounded-2xl bg-indigo-400/10 blur-xl" />
                        </motion.div>

                        <div className="space-y-2">
                            <motion.h2
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-3xl font-bold tracking-tight text-white drop-shadow-sm"
                            >
                                Welcome Back
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-sm font-medium text-slate-400 uppercase tracking-widest"
                            >
                                NIT Goa Hostel Management System
                            </motion.p>
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            className="mt-6 flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200"
                        >
                            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                            <p>{error === "AccessDenied" ? "Access restricted to institute members only." : "Authentication failed. Please try again."}</p>
                        </motion.div>
                    )}

                    {/* Main Action */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-8 space-y-4"
                    >
                        <Button
                            variant="ghost"
                            size="lg"
                            className="group relative h-14 w-full overflow-hidden rounded-xl bg-white text-slate-950 shadow-lg transition-transform active:scale-[0.98] hover:bg-slate-50"
                            onClick={handleGoogleLogin}
                            disabled={isLoading}
                        >
                            <div className="relative z-10 flex items-center justify-center gap-3 font-semibold text-base">
                                {isLoading ? (
                                    <div className="h-5 w-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                                        <path
                                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                            fill="#4285F4"
                                        />
                                        <path
                                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                            fill="#34A853"
                                        />
                                        <path
                                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                            fill="#FBBC05"
                                        />
                                        <path
                                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                            fill="#EA4335"
                                        />
                                    </svg>
                                )}
                                <span>Sign in with Google</span>
                            </div>
                            {/* Button Hover Glow */}
                            <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-slate-100/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </Button>
                    </motion.div>

                    {/* Developer Quick Access */}
                    {process.env.NODE_ENV !== "production" && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-8 pt-6 border-t border-white/5"
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Quick Access</span>
                                <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[10px] font-bold text-indigo-400">DEV MODE</span>
                            </div>

                            <div className="grid grid-cols-4 gap-2">
                                {[
                                    { role: "Student", email: "student@nitgoa.ac.in", icon: GraduationCap, color: "text-blue-400 group-hover:text-blue-300" },
                                    { role: "Warden", email: "warden@nitgoa.ac.in", icon: ShieldCheck, color: "text-emerald-400 group-hover:text-emerald-300" },
                                    { role: "Ktaker", email: "caretaker@nitgoa.ac.in", icon: KeyRound, color: "text-amber-400 group-hover:text-amber-300" },
                                    { role: "Gate", email: "gate@nitgoa.ac.in", icon: DoorOpen, color: "text-rose-400 group-hover:text-rose-300" },
                                ].map((item) => (
                                    <button
                                        key={item.role}
                                        onClick={() => handleDevLogin(item.email)}
                                        className="group flex flex-col items-center justify-center gap-2 rounded-xl bg-white/5 p-3 hover:bg-white/10 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 active:scale-95 border border-transparent hover:border-white/10"
                                        title={item.role}
                                    >
                                        <item.icon className={`h-5 w-5 ${item.color} transition-colors`} />
                                        <span className="text-[10px] font-medium text-slate-400 group-hover:text-slate-200">{item.role}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Footer */}
                    <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-600">
                        <Lock className="h-3 w-3" />
                        <p>Restricted to <span className="font-semibold text-slate-500">@nitgoa.ac.in</span></p>
                    </div>
                </div>

                {/* Copyright/Version - Outside card */}
                <div className="mt-6 text-center">
                    <p className="text-[10px] text-slate-600 tracking-wider">SECURE PORTAL &copy; 2024</p>
                </div>
            </motion.div >
        </div >
    )
}

export default function LoginPage() {
    return (
        <Suspense fallback={
            <div className="flex h-screen w-full items-center justify-center bg-[#020617] text-white">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
            </div>
        }>
            <LoginForm />
        </Suspense>
    )
}
