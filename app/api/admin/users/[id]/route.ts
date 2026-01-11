import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import bcrypt from "bcryptjs"

interface SessionUser {
    id: string
    name?: string | null
    email?: string | null
    role?: string
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession(authOptions)
    const user = session?.user as SessionUser | undefined

    if (!user || user.role !== 'SUPER_ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    // Prevent deleting self
    if (id === user.id) {
        return NextResponse.json({ error: 'Tidak bisa menghapus akun sendiri' }, { status: 400 })
    }

    try {
        const { error } = await supabase.from('Admin').delete().eq('id', id)

        if (error) throw error
        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('DELETE Admin Error:', error)
        return NextResponse.json({ error: 'Gagal menghapus admin', details: error instanceof Error ? error.message : String(error) }, { status: 500 })
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession(authOptions)
    const user = session?.user as SessionUser | undefined

    if (!user || user.role !== 'SUPER_ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    try {
        const body = await request.json()
        const { password, name, role } = body

        const updateData: any = {}
        if (name) updateData.name = name
        if (role) updateData.role = role
        if (password) {
            updateData.password = await bcrypt.hash(password, 10)
        }

        const { data: admin, error } = await supabase
            .from('Admin')
            .update(updateData)
            .eq('id', id)
            .select('*')
            .single()

        if (error) throw error

        return NextResponse.json({ success: true, user: { id: admin.id, name: admin.name, email: admin.email, role: admin.role } })
    } catch (error) {
        return NextResponse.json({ error: 'Gagal mengupdate admin' }, { status: 500 })
    }
}
