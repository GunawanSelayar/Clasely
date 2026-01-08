import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
    try {
        const profile = await prisma.companyProfile.findFirst()
        return NextResponse.json(profile || {})
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const session = await getSession()
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const body = await request.json()
        const { name, description, vision, mission, contactEmail, contactPhone, address, values } = body

        // Check existing
        const existing = await prisma.companyProfile.findFirst()

        let profile
        if (existing) {
            profile = await prisma.companyProfile.update({
                where: { id: existing.id },
                data: {
                    name,
                    description,
                    vision,
                    mission,
                    // Use existing if not provided (though frontend won't provide them, so we might need defaults if they were never there, but mostly they exist. 
                    // However, if we don't include them in data, Prisma ignores them. 
                    // But we extracted them from body, so if they are undefined, we should omit them from the data object.
                    // Cleaner way: only include them if they match what we want.
                    // But simpler: just pass what we have. If they are undefined, Prisma exclude? No, we need to construct object carefully.
                    // Actually, if we just want to NOT update them, we shouldn't pass keys with undefined.
                    // Let's rely on ...rest or manual construction.
                    // Since we removed them from frontend, they are undefined.
                    // We'll just NOT update them.
                    values: JSON.stringify(values)
                },
            })
        } else {
            // Create requires them. We must provide dummy if missing.
            profile = await prisma.companyProfile.create({
                data: {
                    name,
                    description,
                    vision,
                    mission,
                    contactEmail: contactEmail || 'info@contact.com',
                    contactPhone: contactPhone || '-',
                    address: address || '-',
                    values: JSON.stringify(values)
                },
            })
        }

        return NextResponse.json(profile)
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Failed to save profile' }, { status: 500 })
    }
}
