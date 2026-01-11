import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { randomUUID } from "crypto"

export async function GET() {
    try {
        const { data: profile } = await supabase
            .from('CompanyProfile')
            .select('*')
            .single() // Expect only one profile

        // If no rows, single() returns null data and an error code (PGRST116), but sdk might differ
        // We'll return {} if null
        return NextResponse.json(profile || {})
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions)
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const body = await request.json()
        const { name, description, vision, mission, contactEmail, contactPhone, address, values } = body

        // Check existing
        const { data: existing } = await supabase.from('CompanyProfile').select('id').single()

        let profileData
        let error

        if (existing) {
            const { data, error: updateError } = await supabase
                .from('CompanyProfile')
                .update({
                    name,
                    description,
                    vision,
                    mission: JSON.stringify(mission),
                    values: JSON.stringify(values),
                    updatedAt: new Date().toISOString()
                })
                .eq('id', existing.id)
                .select('*')
                .single()
            profileData = data
            error = updateError
        } else {
            const { data, error: createError } = await supabase
                .from('CompanyProfile')
                .insert({
                    id: randomUUID(),
                    name,
                    description,
                    vision,
                    mission: JSON.stringify(mission),
                    contactEmail: contactEmail || 'info@contact.com',
                    contactPhone: contactPhone || '-',
                    address: address || '-',
                    values: JSON.stringify(values),
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                })
                .select('*')
                .single()
            profileData = data
            error = createError
        }

        if (error) throw error

        return NextResponse.json(profileData)
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Failed to save profile' }, { status: 500 })
    }
}
