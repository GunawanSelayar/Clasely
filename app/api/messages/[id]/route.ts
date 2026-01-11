import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

interface Props {
    params: Promise<{ id: string }>
}

export async function DELETE(
    request: Request,
    { params }: Props
) {
    try {
        const { id } = await params
        const { error } = await supabase.from('Message').delete().eq('id', id)

        if (error) throw error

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

        const { data: message, error } = await supabase
            .from('Message')
            .update({ isRead })
            .eq('id', id)
            .select('*')
            .single()

        if (error) throw error

        return NextResponse.json(message)
    } catch (error) {
        console.error('Update message error:', error)
        return NextResponse.json(
            { error: 'Failed to update message' },
            { status: 500 }
        )
    }
}
