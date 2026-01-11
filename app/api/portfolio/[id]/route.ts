import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession(authOptions)
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    try {
        const body = await request.json()
        const { title, client, description, solution, technologies, imageUrl } = body

        const { data: portfolio, error } = await supabase
            .from('Portfolio')
            .update({ title, client, description, solution, technologies, imageUrl })
            .eq('id', id)
            .select('*')
            .single()

        if (error) throw error
        return NextResponse.json(portfolio)
    } catch (error) {
        // console.error("Update Error", error)
        return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession(authOptions)
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    try {
        const { error } = await supabase
            .from('Portfolio')
            .delete()
            .eq('id', id)

        if (error) throw error

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
    }
}
