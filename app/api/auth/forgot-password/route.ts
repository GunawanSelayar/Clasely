import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import crypto from "crypto"
import { sendResetEmail } from "@/lib/email"

export async function POST(req: Request) {
    try {
        const { email } = await req.json()

        if (!email) {
            return NextResponse.json({ error: "Email required" }, { status: 400 })
        }

        const { data: admin } = await supabase
            .from('Admin')
            .select('*')
            .eq('email', email)
            .single()

        if (!admin) {
            return NextResponse.json({ message: "Jika email terdaftar, link reset akan dikirim." })
        }

        const token = crypto.randomBytes(32).toString("hex")
        const expires = new Date(Date.now() + 15 * 60 * 1000).toISOString() // 15 menit, ensure string for ISO

        const { error: tokenError } = await supabase
            .from('ResetPasswordToken')
            .insert({
                token,
                identifier: email,
                expires
            })

        if (tokenError) {
            console.error("Supabase Error:", tokenError)
            throw new Error("Failed to create token")
        }

        const result = await sendResetEmail(email, token)

        if (!result.success) {
            return NextResponse.json({ error: result.error || "Gagal mengirim email reset." }, { status: 500 })
        }

        return NextResponse.json({
            message: "Link reset password telah dikirim ke email Anda. Cek inbox/spam."
            // No token returned!
        })

    } catch (error) {
        console.error("Forgot PW Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
