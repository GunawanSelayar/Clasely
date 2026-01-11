import { NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function POST(request: Request) {
    const session = await getServerSession(authOptions)
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await request.formData()
    const file: File | null = data.get('file') as unknown as File

    if (!file) {
        return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Ensure upload dir exists
    const uploadDir = path.join(process.cwd(), 'public/uploads')
    try {
        await mkdir(uploadDir, { recursive: true })
    } catch (e) {
        // ignore
    }

    const filename = `${Date.now()}-${file.name.replace(/\s/g, '-')}`
    const filepath = path.join(uploadDir, filename)

    try {
        await writeFile(filepath, buffer)
        return NextResponse.json({ success: true, url: `/uploads/${filename}` })
    } catch (error) {
        console.error('Upload error:', error)
        return NextResponse.json({ success: false, error: 'Upload failed' }, { status: 500 })
    }
}
