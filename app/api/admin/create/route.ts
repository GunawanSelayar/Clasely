import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { supabase } from "@/lib/supabase"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions)

        // 1. Cek Autentikasi & Otorisasi
        if (!session || session.user.role !== 'SUPER_ADMIN') {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
        }

        const body = await req.json()
        const { email, password, name, role } = body

        // 2. Validasi input sederhana
        if (!email || !password || !role) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
        }

        // 3. Cek Email Unik
        const { data: existingAdmin } = await supabase
            .from('Admin')
            .select('*')
            .eq('email', email)
            .single()

        if (existingAdmin) {
            return NextResponse.json({ error: "Email already registered" }, { status: 400 })
        }

        // 4. Hash Password
        const hashedPassword = await bcrypt.hash(password, 10)

        // 5. Buat Admin Baru
        // Note: supabase .insert() returns data if .select() is chained
        const { data: newAdmin, error } = await supabase
            .from('Admin')
            .insert({
                email,
                password: hashedPassword,
                name: name || '',
                role: role // 'ADMIN' | 'EDITOR'
            })
            .select('*')
            .single()

        if (error || !newAdmin) {
            console.error("Supabase Create Error:", error)
            throw new Error("Failed to create admin")
        }

        // Hapus password dari response
        const { password: _, ...adminWithoutPassword } = newAdmin

        return NextResponse.json(adminWithoutPassword, { status: 201 })

    } catch (error) {
        console.error("Create Admin Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
