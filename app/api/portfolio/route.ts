import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
    try {
        const portfolio = await prisma.portfolio.findMany({
            orderBy: { createdAt: 'desc' },
        })
        return NextResponse.json(portfolio)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch portfolio' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const session = await getSession()
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const body = await request.json()
        const { title, client, description, solution, technologies, imageUrl } = body

        const portfolio = await prisma.portfolio.create({
            data: {
                title,
                client,
                description,
                solution,
                technologies,
                imageUrl,
            },
        })
        return NextResponse.json(portfolio)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
    }
}
