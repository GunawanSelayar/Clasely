import PortfolioGrid from './PortfolioGrid'
import { supabase } from "@/lib/supabase"

async function getPortfolio() {
    try {
        const { data: portfolio } = await supabase
            .from('Portfolio')
            .select('*')
            .order('createdAt', { ascending: false })

        return portfolio || []
    } catch (error) {
        console.error('Failed to fetch portfolio:', error)
        return []
    }
}

export default async function Portfolio() {
    const projects = await getPortfolio()

    // Fallback data
    const displayProjects = projects.length > 0 ? projects : [
        { id: '1', title: 'E-Commerce App', client: 'Toko Maju Jaya', description: 'Platform jual beli online yang terintegrasi dengan payment gateway dan tracking pengiriman realtime.', imageUrl: null },
        { id: '2', title: 'Company Profile', client: 'PT Sinergi Abadi', description: 'Website profil perusahaan konstruksi dengan showcase proyek interaktif dan modern.', imageUrl: null },
        { id: '3', title: 'Sistem Informasi Akademik', client: 'SMA Negeri 1', description: 'Portal akademik terpadu untuk siswa, guru, dan orang tua memantau perkembangan belajar.', imageUrl: null },
    ]

    return (
        <div className="min-h-screen bg-transparent text-white py-20 relative overflow-hidden">
            {/* Background Effect */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400">
                            Karya & Proyek
                        </span> Kami
                    </h2>
                    <p className="mt-4 text-lg text-gray-400 leading-relaxed max-w-xl mx-auto">
                        Kumpulan hasil kolaborasi terbaik yang menggabungkan estetika desain dan performa teknologi.
                    </p>
                </div>

                <PortfolioGrid projects={displayProjects} />
            </div>
        </div>
    )
}
