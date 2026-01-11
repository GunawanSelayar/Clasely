import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { randomUUID } from 'crypto'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { firstName, lastName, email, phone, message } = body

        if (!firstName || !lastName || !email || !message) {
            return NextResponse.json(
                { error: 'Mohon lengkapi semua field yang wajib.' },
                { status: 400 }
            )
        }

        const { data: newMessage, error } = await supabase
            .from('Message')
            .insert({
                id: randomUUID(),
                firstName,
                lastName,
                email,
                phone: phone || '',
                message,
            })
            .select('*')
            .single()

        if (error) throw error

        return NextResponse.json(newMessage)
    } catch (error) {
        console.error('Contact error:', error)
        return NextResponse.json(
            { error: 'Gagal mengirim pesan. Silakan coba lagi.' },
            { status: 500 }
        )
    }
}
