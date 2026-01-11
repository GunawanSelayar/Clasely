import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { supabase } from "@/lib/supabase"
import bcrypt from "bcryptjs"

export async function PUT(req: Request) {
    try {
        const session = await getServerSession(authOptions)

        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const { oldPassword, newPassword } = await req.json()

        if (!oldPassword || !newPassword) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 })
        }

        // Ambil data user dari DB untuk dapat password hash asli
        const { data: admin } = await supabase
            .from('Admin')
            .select('*')
            .eq('id', session.user.id)
            .single()

        if (!admin) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }

        // Verifikasi password lama
        const isValid = await bcrypt.compare(oldPassword, admin.password)
        if (!isValid) {
            return NextResponse.json({ error: "Password lama salah" }, { status: 400 })
        }

        // Hash password baru
        const hashedPassword = await bcrypt.hash(newPassword, 10)

        // Update DB
        await supabase
            .from('Admin')
            .update({ password: hashedPassword })
            .eq('id', session.user.id)

        return NextResponse.json({ message: "Password berhasil diubah" })

    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
