import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
    try {
        const services = await prisma.service.findMany({
            orderBy: { createdAt: 'desc' },
        })
        return NextResponse.json(services)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const session = await getSession()
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const body = await request.json()
        const { title, description, icon } = body

        const service = await prisma.service.create({
            data: {
                title,
                description,
                icon,
            },
        })
        return NextResponse.json(service)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create service' }, { status: 500 })
    }
}
