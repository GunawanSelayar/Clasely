import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

async function getServices() {
    try {
        const services = await prisma.service.findMany()
        return services
    } catch (error) {
        console.error('Failed to fetch services:', error)
        return []
    }
}

export default async function Services() {
    const services = await getServices()

    // Fallback data if DB is empty or fails
    const displayServices = services.length > 0 ? services : [
        { id: '1', title: 'Konsultasi Bisnis', description: 'Analisis mendalam untuk pengembangan strategi bisnis Anda.', icon: 'chart' },
        { id: '2', title: 'Pengembangan Web', description: 'Website modern dan responsif untuk identitas digital Anda.', icon: 'code' },
        { id: '3', title: 'Digital Marketing', description: 'Strategi pemasaran digital yang tepat sasaran.', icon: 'megaphone' },
    ]

    return (
        <div className="min-h-screen bg-black text-white py-24 sm:py-32 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`,
                    backgroundSize: '4rem 4rem'
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-indigo-400">Layanan Kami</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Solusi Komprehensif untuk Anda
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
                        {displayServices.map((service) => (
                            <div key={service.id} className="group relative flex flex-col rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-[0_20px_40px_-15px_rgba(255,255,255,0.05)]">
                                <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-white">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 ring-1 ring-indigo-500/50 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                        ✨
                                    </div>
                                    {service.title}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400 group-hover:text-gray-200 transition-colors">
                                    <p className="flex-auto">{service.description}</p>
                                </dd>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
