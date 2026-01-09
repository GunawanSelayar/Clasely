"use client"

import { motion } from "framer-motion"
import PortfolioGrid from "@/app/portfolio/PortfolioGrid"

export default function PortfolioSection({ projects }: { projects: any[] }) {

    // Fallback data
    const displayProjects = projects.length > 0 ? projects : [
        { id: '1', title: 'E-Commerce App', client: 'Toko Maju Jaya', description: 'Platform jual beli online yang terintegrasi dengan payment gateway dan tracking pengiriman realtime.', imageUrl: null },
        { id: '2', title: 'Company Profile', client: 'PT Sinergi Abadi', description: 'Website profil perusahaan konstruksi dengan showcase proyek interaktif dan modern.', imageUrl: null },
        { id: '3', title: 'Sistem Informasi Akademik', client: 'SMA Negeri 1', description: 'Portal akademik terpadu untuk siswa, guru, dan orang tua memantau perkembangan belajar.', imageUrl: null },
    ]

    return (
        <section id="portfolio" className="relative py-24 overflow-hidden">
            {/* Background Effect */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl mb-4"
                    >
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400">
                            Karya & Proyek
                        </span> Kami
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-lg text-gray-400 leading-relaxed max-w-xl mx-auto"
                    >
                        Kumpulan hasil kolaborasi terbaik yang menggabungkan estetika desain dan performa teknologi.
                    </motion.p>
                </div>

                <PortfolioGrid projects={displayProjects} />
            </div>
        </section>
    )
}
