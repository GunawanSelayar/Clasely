import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { randomUUID } from 'crypto'

export async function GET() {
    try {
        const { data: services, error } = await supabase
            .from('Service')
            .select('*')
            .order('createdAt', { ascending: false })

        if (error) throw error

        return NextResponse.json(services)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions)
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const body = await request.json()
        const { title, description, icon } = body

        const { data: service, error } = await supabase
            .from('Service')
            .insert({
                id: randomUUID(),
                title,
                description,
                icon,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            })
            .select('*')
            .single()

        if (error) throw error

        return NextResponse.json(service)
    } catch (error) {
        console.error('Service create error:', error)
        return NextResponse.json({ error: 'Failed to create service' }, { status: 500 })
    }
}
