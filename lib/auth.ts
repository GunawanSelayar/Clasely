import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { supabase } from "@/lib/supabase"
import bcrypt from "bcryptjs"

export const authOptions: NextAuthOptions = {
    session: {
        strategy: "jwt",
    },
    pages: {
        signIn: "/admin/login",
        error: "/admin/login", // Redirect error to login page too
    },
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null
                }

                // Cari admin berdasarkan email
                const { data: admin } = await supabase
                    .from('Admin')
                    .select('*')
                    .eq('email', credentials.email)
                    .single()

                if (!admin) {
                    return null
                }

                // Verifikasi password
                const isPasswordValid = await bcrypt.compare(
                    credentials.password,
                    admin.password
                )

                if (!isPasswordValid) {
                    return null
                }

                // Return user object (akan masuk ke token)
                return {
                    id: admin.id,
                    email: admin.email,
                    name: admin.name,
                    role: admin.role,
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role
                token.id = user.id
            }
            return token
        },
        async session({ session, token }) {
            if (session?.user) {
                session.user.role = token.role
                session.user.id = token.id
            }
            return session
        }
    }
}
