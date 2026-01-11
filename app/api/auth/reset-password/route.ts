import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
    try {
        const { token, newPassword } = await req.json()

        if (!token || !newPassword) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 })
        }

        // 1. Cari Token
        const { data: resetToken, error } = await supabase
            .from('ResetPasswordToken')
            .select('*')
            .eq('token', token)
            .single()

        if (!resetToken || error) {
            return NextResponse.json({ error: "Invalid token" }, { status: 400 })
        }

        // 2. Cek Expired
        if (new Date() > new Date(resetToken.expires)) {
            // Hapus token expired
            await supabase.from('ResetPasswordToken').delete().eq('token', token)
            return NextResponse.json({ error: "Token expired" }, { status: 400 })
        }

        // 3. Hash Password Baru
        const hashedPassword = await bcrypt.hash(newPassword, 10)

        // 4. Update Password Admin
        await supabase
            .from('Admin')
            .update({ password: hashedPassword })
            .eq('email', resetToken.identifier)

        // 5. Hapus Token (Single use)
        await supabase
            .from('ResetPasswordToken')
            .delete()
            .eq('token', token)

        return NextResponse.json({ message: "Password berhasil direset" })

    } catch (error) {
        console.error("Reset PW Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
