import NextAuth from "next-auth"
import { authConfig } from "./auth.config"
import { prisma } from "@/lib/prisma"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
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
                if (process.env.NODE_ENV === "production") return null

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email as string },
                })
                return user
            },
        }),
    ],
    callbacks: {
        ...authConfig.callbacks,
        async signIn({ user, account, profile }) {
            if (account?.provider === "google") {
                if (!user.email?.endsWith("@nitgoa.ac.in")) {
                    return false
                }
                try {
                    const existingUser = await prisma.user.findUnique({ where: { email: user.email! } })
                    if (!existingUser) {
                        await prisma.user.create({
                            data: {
                                email: user.email!,
                                name: user.name || "Unknown",
                                role: "STUDENT",
                            }
                        })
                    }
                } catch (e) {
                    console.error("Error syncing user", e)
                    return false
                }
            }
            return true
        },
        async jwt({ token, user, trigger, session }) {
            if (user) {
                token.id = user.id
                // Fetch basic role from DB if needed, or if passed from authorize
                const dbUser = await prisma.user.findUnique({ where: { email: user.email! } })
                if (dbUser) {
                    token.role = dbUser.role
                    token.id = dbUser.id
                }
            }
            return token
        },
        async session({ session, token }) {
            if (session.user && token.sub) {
                const dbUser = await prisma.user.findUnique({
                    where: { email: session.user.email! }
                })
                if (dbUser) {
                    session.user.id = dbUser.id
                    session.user.role = dbUser.role
                    session.user.block = dbUser.block
                    session.user.room = dbUser.room
                }
            }
            return session
        }
    }
})
