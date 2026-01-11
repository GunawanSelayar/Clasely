import { supabase } from "@/lib/supabase"

export const dynamic = 'force-dynamic'

async function getCompanyProfile() {
    try {
        const { data: profile } = await supabase.from('CompanyProfile').select('*').single()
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
    // Parse mission from DB
    let missionList: string[] = []
    if (profile?.mission) {
        try {
            const rawMission = profile.mission
            if (Array.isArray(rawMission)) {
                missionList = rawMission.map(v => String(v))
            } else if (typeof rawMission === 'string') {
                if (rawMission.trim().startsWith('[')) {
                    missionList = JSON.parse(rawMission)
                } else {
                    missionList = rawMission.split('\n').filter(line => line.trim() !== '')
                }
            }
        } catch (e) {
            missionList = [profile.mission]
        }
    } else {
        missionList = [
            "Memberikan layanan berkualitas tinggi, inovatif, dan berorientasi pada hasil dengan menjunjung tinggi integritas.",
            "Membangun hubungan jangka panjang yang strategis dengan klien."
        ]
    }

    // Parse values from DB
    let valuesList: string[] = []
    if (profile?.values) {
        try {
            const rawValues = profile.values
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
        <div className="min-h-screen bg-transparent text-white py-12 sm:py-20 relative overflow-hidden flex flex-col justify-center">
            {/* Background Pattern Overlay (Optional Texture) */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, #fff 1px, transparent 1px)`,
                    backgroundSize: '32px 32px'
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium mb-4 text-white/80 backdrop-blur-sm bg-white/5">
                        ✨ Tentang Kami
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Membangun Masa Depan Digital
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-gray-300 whitespace-pre-line border-l-2 border-white/20 pl-6 bg-black/20 p-4 rounded-r-lg backdrop-blur-sm">
                        {description}
                    </p>
                </div>

                <div className="mx-auto mt-10 max-w-2xl lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
                        {/* Vision Card */}
                        <div className="group relative flex flex-col rounded-2xl bg-black/20 backdrop-blur-md p-6 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl">
                            <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-white">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/20 ring-1 ring-indigo-500/50 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                    👁️
                                </div>
                                Visi
                            </dt>
                            <dd className="mt-3 flex flex-auto flex-col text-sm leading-6 text-gray-300 group-hover:text-gray-100 transition-colors">
                                <p className="flex-auto whitespace-pre-line">{vision}</p>
                            </dd>
                        </div>

/* Mission Card */
                        <div className="group relative flex flex-col rounded-2xl bg-black/20 backdrop-blur-md p-6 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl">
                            <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-white mb-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-600/20 ring-1 ring-pink-500/50 group-hover:bg-pink-600 group-hover:text-white transition-colors duration-300">
                                    🚀
                                </div>
                                Misi
                            </dt>
                            <dd className="flex flex-auto flex-col text-sm leading-6 text-gray-300 group-hover:text-gray-100 transition-colors">
                                <div className="space-y-3">
                                    {missionList.map((item, index) => (
                                        <div key={index} className="group/item flex items-start md:items-center gap-4 pb-3 border-b border-white/10 last:border-0 hover:border-white/30 transition-colors">
                                            <span className="text-xl font-mono font-bold text-gray-600 group-hover/item:text-pink-500 transition-colors">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <p className="flex-grow text-sm text-gray-300 group-hover/item:text-white transition-colors leading-relaxed">
                                                {item}
                                            </p>
                                            <div className="flex-none hidden sm:flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-gray-500 group-hover/item:border-pink-500 group-hover/item:text-pink-500 transition-all opacity-0 group-hover/item:opacity-100 transform translate-x-[-10px] group-hover/item:translate-x-0">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                                                    <line x1="7" y1="17" x2="17" y2="7"></line>
                                                    <polyline points="7 7 17 7 17 17"></polyline>
                                                </svg>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </dd>
                        </div>

                        {/* Values Card */}
                        <div className="group relative flex flex-col rounded-2xl bg-black/20 backdrop-blur-md p-6 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl">
                            <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-white mb-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600/20 ring-1 ring-emerald-500/50 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                                    💎
                                </div>
                                Nilai
                            </dt>
                            <dd className="flex flex-auto flex-col text-sm leading-6 text-gray-300 group-hover:text-gray-100 transition-colors">
                                <div className="space-y-3">
                                    {valuesList.map((val, idx) => (
                                        <div key={idx} className="group/item flex items-start md:items-center gap-4 pb-3 border-b border-white/10 last:border-0 hover:border-white/30 transition-colors">
                                            <span className="text-xl font-mono font-bold text-gray-600 group-hover/item:text-emerald-500 transition-colors">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>
                                            <p className="flex-grow text-sm text-gray-300 group-hover/item:text-white transition-colors leading-relaxed">
                                                {val}
                                            </p>
                                            <div className="flex-none hidden sm:flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-gray-500 group-hover/item:border-emerald-500 group-hover/item:text-emerald-500 transition-all opacity-0 group-hover/item:opacity-100 transform translate-x-[-10px] group-hover/item:translate-x-0">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                                                    <line x1="7" y1="17" x2="17" y2="7"></line>
                                                    <polyline points="7 7 17 7 17 17"></polyline>
                                                </svg>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    )
}
