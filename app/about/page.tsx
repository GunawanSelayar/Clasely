import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

async function getCompanyProfile() {
    try {
        const profile = await prisma.companyProfile.findFirst()
        return profile
    } catch (error) {
        console.error('Failed to fetch company profile:', error)
        return null
    }
}

export default async function About() {
    const profile = await getCompanyProfile()

    // Default fallbacks
    const description = profile?.description || "Clasely adalah perusahaan penyedia jasa yang berdedikasi untuk memberikan solusi terbaik bagi klien kami. Berdiri sejak 2020, kami telah membantu ratusan bisnis berkembang melalui layanan profesional kami."
    const vision = profile?.vision || "Menjadi mitra strategis terpercaya yang memberikan dampak positif berkelanjutan bagi bisnis klien."
    const mission = profile?.mission || "Memberikan layanan berkualitas tinggi, inovatif, dan berorientasi pada hasil dengan menjunjung tinggi integritas."

    // Parse values from DB
    let valuesList: string[] = []
    if (profile?.values) {
        try {
            const rawValues = profile.values
            // Handle if it's already an array or a stringified array
            if (Array.isArray(rawValues)) {
                valuesList = rawValues.map(v => String(v))
            } else if (typeof rawValues === 'string') {
                valuesList = JSON.parse(rawValues)
            }
        } catch (e) {
            valuesList = ["Integritas", "Profesionalisme", "Inovasi", "Kepuasan Pelanggan"]
        }
    } else {
        valuesList = ["Integritas", "Profesionalisme", "Inovasi", "Kepuasan Pelanggan"]
    }

    return (
        <div className="min-h-screen bg-black text-white py-24 sm:py-32 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, #333 1px, transparent 1px)`,
                    backgroundSize: '24px 24px'
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm mb-6 text-white/80">
                        ✨ Tentang Kami
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                        Membangun Masa Depan Digital
                    </h2>
                    <p className="mt-6 text-lg leading-relaxed text-gray-400 whitespace-pre-line border-l-2 border-white/20 pl-6">
                        {description}
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-8 lg:max-w-none lg:grid-cols-3">
                        {/* Vision Card */}
                        <div className="group relative flex flex-col rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl hover:shadow-white/5">
                            <dt className="flex items-center gap-x-3 text-xl font-bold leading-7 text-white">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600/20 ring-1 ring-indigo-500/50 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                    👁️
                                </div>
                                Visi
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400 group-hover:text-gray-200 transition-colors">
                                <p className="flex-auto whitespace-pre-line">{vision}</p>
                            </dd>
                        </div>

                        {/* Mission Card */}
                        <div className="group relative flex flex-col rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl hover:shadow-white/5">
                            <dt className="flex items-center gap-x-3 text-xl font-bold leading-7 text-white">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-pink-600/20 ring-1 ring-pink-500/50 group-hover:bg-pink-600 group-hover:text-white transition-colors duration-300">
                                    🚀
                                </div>
                                Misi
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400 group-hover:text-gray-200 transition-colors">
                                <p className="flex-auto whitespace-pre-line">{mission}</p>
                            </dd>
                        </div>

                        {/* Values Card */}
                        <div className="group relative flex flex-col rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl hover:shadow-white/5">
                            <dt className="flex items-center gap-x-3 text-xl font-bold leading-7 text-white">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-600/20 ring-1 ring-emerald-500/50 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                                    💎
                                </div>
                                Nilai
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400 group-hover:text-gray-200 transition-colors">
                                <ul className="list-disc list-inside space-y-2">
                                    {valuesList.map((val, idx) => (
                                        <li key={idx}>{val}</li>
                                    ))}
                                </ul>
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    )
}
