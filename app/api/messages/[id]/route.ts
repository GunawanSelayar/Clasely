import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

interface Props {
    params: Promise<{ id: string }>
}

export async function DELETE(
    request: Request,
    { params }: Props
) {
    try {
        const { id } = await params
        await prisma.message.delete({
            where: { id },
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Delete message error:', error)
        return NextResponse.json(
            { error: 'Failed to delete message' },
            { status: 500 }
        )
    }
}

export async function PATCH(
    request: Request,
    { params }: Props
) {
    try {
        const { id } = await params
        const body = await request.json()
        const { isRead } = body

        const message = await prisma.message.update({
            where: { id },
            data: { isRead },
        })

        return NextResponse.json(message)
    } catch (error) {
        console.error('Update message error:', error)
        return NextResponse.json(
            { error: 'Failed to update message' },
            { status: 500 }
        )
    }
}
