import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
    const session = await getServerSession(authOptions)

    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const { data: users, error } = await supabase
            .from('Admin')
            .select('id, email, name, role, createdAt, updatedAt')
            .order('createdAt', { ascending: false })

        if (error) throw error

        return NextResponse.json(users)
        return NextResponse.json(users)
    } catch {
        return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
    }
}
