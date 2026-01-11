import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { randomUUID } from 'crypto'

export async function GET() {
    try {
        const { data: portfolio, error } = await supabase
            .from('Portfolio')
            .select('*')
            .order('createdAt', { ascending: false })

        if (error) throw error
        return NextResponse.json(portfolio)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch portfolio' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions)
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const body = await request.json()
        const { title, client, description, solution, technologies, imageUrl } = body

        const { data: portfolio, error } = await supabase
            .from('Portfolio')
            .insert({
                id: randomUUID(),
                title,
                client,
                description,
                solution,
                technologies,
                imageUrl,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            })
            .select('*')
            .single()

        if (error) throw error

        return NextResponse.json(portfolio)
    } catch (error) {
        console.error('Portfolio create error:', error)
        return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
    }
}
