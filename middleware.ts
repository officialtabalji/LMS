import NextAuth from "next-auth"
import { authConfig } from "./auth.config"
import { NextResponse } from "next/server"

const { auth } = NextAuth(authConfig)

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const userRole = req.auth?.user?.role as string | undefined
    const { nextUrl } = req

    const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth")
    const isPublicRoute = nextUrl.pathname === "/login" || nextUrl.pathname === "/"

    // Only redirect if explicitly accessing dashboard or if logged in user is on public route

    if (isApiAuthRoute) return NextResponse.next()

    if (isPublicRoute) {
        if (isLoggedIn) {
            // Redirect based on role
            if (userRole === "STUDENT") return NextResponse.redirect(new URL("/dashboard/student", nextUrl))
            if (userRole === "CARETAKER") return NextResponse.redirect(new URL("/dashboard/caretaker", nextUrl))
            if (userRole === "WARDEN") return NextResponse.redirect(new URL("/dashboard/warden", nextUrl))
            if (userRole === "GATE_SECURITY") return NextResponse.redirect(new URL("/dashboard/gate", nextUrl))
            if (userRole === "ADMIN") return NextResponse.redirect(new URL("/dashboard/admin", nextUrl))
            return NextResponse.redirect(new URL("/dashboard", nextUrl)) // Fallback
        }
        return NextResponse.next()
    }

    if (!isLoggedIn) {
        return NextResponse.redirect(new URL("/login", nextUrl))
    }

    // Protection logic for logged in users
    if (nextUrl.pathname === "/dashboard") {
        if (userRole === "STUDENT") return NextResponse.redirect(new URL("/dashboard/student", nextUrl))
        if (userRole === "CARETAKER") return NextResponse.redirect(new URL("/dashboard/caretaker", nextUrl))
        if (userRole === "WARDEN") return NextResponse.redirect(new URL("/dashboard/warden", nextUrl))
        if (userRole === "GATE_SECURITY") return NextResponse.redirect(new URL("/dashboard/gate", nextUrl))
    }

    return NextResponse.next()
})

export const config = {
    matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
}
