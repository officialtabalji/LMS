import type { NextAuthConfig } from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"

export const authConfig = {
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                    hosted_domain: "nitgoa.ac.in",
                },
            },
        }),
        Credentials({
            name: "Dev Login",
            credentials: {
                email: { label: "Email", type: "text" },
            },
            async authorize(credentials) {
                // Return null here always for edge compat, 
                // but actually Credentials provider authorize runs on Node if strategy is jwt?
                // No, authorize can run in middleware if used for login?
                // Wait, middleware doesn't login.
                // But authorize needs DB.
                // We'll keep authorize logic in auth.ts (Node) and just put placeholder here?
                // OR just put providers here without authorize implementation?
                // NextAuth v5 guide says: "providers: []" in auth.config and real providers in auth.ts.

                // For this specific setup where we need middleware to verify session:
                // Middleware checks 'req.auth'. req.auth needs a config.
                // If config has empty providers, it can verify JWT? Yes.
                return null
            }
        })
    ],
    pages: {
        signIn: '/login',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user
            const isOnDashboard = nextUrl.pathname.startsWith('/dashboard')
            if (isOnDashboard) {
                if (isLoggedIn) return true
                return false // Redirect unauthenticated users to login page
            }
            return true
        },
        async jwt({ token, user, trigger, session }) {
            // Basic JWT callback
            if (user) {
                token.id = user.id
                token.role = user.role
            }
            return token
        },
        async session({ session, token }) {
            // Basic session callback (no DB)
            if (session.user && token.sub) {
                session.user.id = token.sub
                // We might not have role here if we don't fetch from DB.
                // But if we put role in token during signIn (in auth.ts), we can use it here.
                if (token.role) {
                    session.user.role = token.role as string
                }
            }
            return session
        }
    }
} satisfies NextAuthConfig
