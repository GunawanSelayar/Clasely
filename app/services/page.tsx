import { supabase } from "@/lib/supabase"

export const dynamic = 'force-dynamic'

async function getServices() {
    try {
        const { data: services } = await supabase.from('Service').select('*')
        return services || []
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
        <div className="min-h-screen bg-transparent text-white pt-24 pb-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`,
                    backgroundSize: '4rem 4rem'
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium mb-4 text-white/80 backdrop-blur-sm bg-white/5 animate-fade-in-up">
                        ✨ Layanan Kami
                    </div>
                    <p className="mt-3 text-3xl font-bold text-white sm:text-5xl animate-fade-in-up [animation-delay:100ms] opacity-0 fill-mode-forwards">
                        Solusi Digital Premium
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-300 animate-fade-in-up [animation-delay:200ms] opacity-0 fill-mode-forwards">
                        Tingkatkan bisnis Anda dengan layanan profesional berstandar internasional.
                    </p>
                </div>
                <div className="mx-auto mt-12 max-w-2xl sm:mt-16 lg:mt-20 lg:max-w-none animate-fade-in-up [animation-delay:400ms] opacity-0 fill-mode-forwards">
                    <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-8 lg:max-w-none lg:grid-cols-3">
                        {displayServices.map((service, index) => (
                            <div key={service.id}
                                className="group relative flex flex-col rounded-3xl bg-white/5 p-8 border border-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 hover:border-indigo-500/30 hover:shadow-[0_0_50px_-10px_rgba(99,102,241,0.2)]"
                                style={{ animationDelay: `${500 + index * 100}ms` }}
                            >
                                <dt className="flex flex-col gap-y-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 ring-1 ring-white/10 group-hover:from-indigo-500 group-hover:to-purple-500 transition-all duration-300 shadow-lg group-hover:shadow-indigo-500/50">
                                        <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                                            {service.icon === 'chart' ? '📊' : service.icon === 'code' ? '💻' : '📢'}
                                        </span>
                                    </div>
                                    <div className="text-xl font-bold leading-7 text-white group-hover:text-indigo-300 transition-colors">
                                        {service.title}
                                    </div>
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400 group-hover:text-gray-300 transition-colors">
                                    <p className="flex-auto font-light tracking-wide">{service.description}</p>
                                </dd>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
