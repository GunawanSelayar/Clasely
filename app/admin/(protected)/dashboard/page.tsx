import { Layers, Briefcase, Mail, Activity } from 'lucide-react'
import { supabase } from "@/lib/supabase"

export default async function Dashboard() {
    // Fetch dynamic stats
    const [
        { count: serviceCount },
        { count: projectCount },
        { count: unreadMessages }
    ] = await Promise.all([
        supabase.from('Service').select('*', { count: 'exact', head: true }),
        supabase.from('Portfolio').select('*', { count: 'exact', head: true }),
        supabase.from('Message').select('*', { count: 'exact', head: true }).eq('isRead', false)
    ])

    return (
        <div>
            <h1 className="text-2xl font-bold text-white mb-8 animate-fade-in-up">Dashboard Overview</h1>

            <div className="grid grid-cols-1 gap-6 mb-8">
                <div className="bg-white/5 backdrop-blur-sm overflow-hidden shadow-xl rounded-2xl border border-white/10 animate-fade-in-up [animation-delay:100ms] opacity-0 fill-mode-forwards">
                    <div className="px-6 py-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg leading-6 font-bold text-white">Selamat Datang di Admin Panel</h3>
                            <span className="p-2 bg-indigo-500/20 rounded-lg">
                                <Activity className="w-6 h-6 text-indigo-400" />
                            </span>
                        </div>
                        <div className="mt-2 text-sm text-gray-400 max-w-2xl">
                            <p>Halo, Admin! Gunakan menu navigasi di sebelah kiri untuk mengelola konten website Anda. Anda dapat memperbarui portofolio, layanan, pesan, dan profil perusahaan.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 overflow-hidden shadow-lg rounded-2xl border border-white/10 group animate-fade-in-up [animation-delay:200ms] opacity-0 fill-mode-forwards">
                    <div className="px-6 py-6">
                        <div className="flex items-center">
                            <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300 shadow-inner">
                                <Layers className="w-6 h-6" />
                            </div>
                            <dt className="ml-4 text-sm font-medium text-gray-400 truncate">Total Services</dt>
                        </div>
                        <dd className="mt-4 text-3xl font-bold text-white tracking-tight">{serviceCount}</dd>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 overflow-hidden shadow-lg rounded-2xl border border-white/10 group animate-fade-in-up [animation-delay:300ms] opacity-0 fill-mode-forwards">
                    <div className="px-6 py-6">
                        <div className="flex items-center">
                            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300 shadow-inner">
                                <Briefcase className="w-6 h-6" />
                            </div>
                            <dt className="ml-4 text-sm font-medium text-gray-400 truncate">Total Projects</dt>
                        </div>
                        <dd className="mt-4 text-3xl font-bold text-white tracking-tight">{projectCount}</dd>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 overflow-hidden shadow-lg rounded-2xl border border-white/10 group animate-fade-in-up [animation-delay:400ms] opacity-0 fill-mode-forwards">
                    <div className="px-6 py-6">
                        <div className="flex items-center">
                            <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300 shadow-inner">
                                <Mail className="w-6 h-6" />
                            </div>
                            <dt className="ml-4 text-sm font-medium text-gray-400 truncate">Pesan Masuk (Unread)</dt>
                        </div>
                        <dd className="mt-4 text-3xl font-bold text-white tracking-tight">{unreadMessages}</dd>
                    </div>
                </div>
            </div>
        </div>
    )
}
