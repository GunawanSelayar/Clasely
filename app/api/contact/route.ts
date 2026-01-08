import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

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

        const newMessage = await prisma.message.create({
            data: {
                firstName,
                lastName,
                email,
                phone: phone || '',
                message,
            },
        })

        return NextResponse.json(newMessage)
    } catch (error) {
        console.error('Contact error:', error)
        return NextResponse.json(
            { error: 'Gagal mengirim pesan. Silakan coba lagi.' },
            { status: 500 }
        )
    }
}
