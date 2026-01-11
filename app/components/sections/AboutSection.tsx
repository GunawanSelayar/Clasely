"use client"

import { motion } from "framer-motion"
import { Eye, Rocket, Gem } from "lucide-react"

export default function AboutSection({ profile }: { profile: any }) {

    // Default fallbacks
    const description = profile?.description || "Clasely adalah perusahaan penyedia jasa yang berdedikasi untuk memberikan solusi terbaik bagi klien kami. Berdiri sejak 2020, kami telah membantu ratusan bisnis berkembang melalui layanan profesional kami."
    const vision = profile?.vision || "Menjadi mitra strategis terpercaya yang memberikan dampak positif berkelanjutan bagi bisnis klien."
    const mission = profile?.mission || "Memberikan layanan berkualitas tinggi, inovatif, dan berorientasi pada hasil dengan menjunjung tinggi integritas."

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
        <section id="about" className="relative py-20 overflow-hidden">
            {/* Background Pattern Overlay (Optional Texture) */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, #fff 1px, transparent 1px)`,
                    backgroundSize: '32px 32px'
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto max-w-2xl lg:mx-0"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium mb-4 text-white/80 backdrop-blur-sm bg-white/5">
                        ✨ Tentang Kami
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Membangun Masa Depan Digital
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-gray-300 whitespace-pre-line border-l-2 border-white/20 pl-6 bg-black/20 p-4 rounded-r-lg backdrop-blur-sm">
                        {description}
                    </p>
                </motion.div>

                <div className="mx-auto mt-10 max-w-2xl lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
                        {/* Vision Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="group relative flex flex-col rounded-2xl bg-black/20 backdrop-blur-md p-6 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl"
                        >
                            <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-white">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/20 ring-1 ring-indigo-500/50 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                    <Eye className="w-5 h-5" />
                                </div>
                                Visi
                            </dt>
                            <dd className="mt-3 flex flex-auto flex-col text-sm leading-6 text-gray-300 group-hover:text-gray-100 transition-colors">
                                <p className="flex-auto whitespace-pre-line">{vision}</p>
                            </dd>
                        </motion.div>

                        {/* Mission Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="group relative flex flex-col rounded-2xl bg-black/20 backdrop-blur-md p-6 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl"
                        >
                            <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-white">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-600/20 ring-1 ring-pink-500/50 group-hover:bg-pink-600 group-hover:text-white transition-colors duration-300">
                                    <Rocket className="w-5 h-5" />
                                </div>
                                Misi
                            </dt>
                            <dd className="mt-3 flex flex-auto flex-col text-sm leading-6 text-gray-300 group-hover:text-gray-100 transition-colors">
                                <div className="space-y-3">
                                    {missionList.map((item, index) => (
                                        <div key={index} className="group/item flex items-start md:items-center gap-4 pb-3 border-b border-white/10 last:border-0 hover:border-white/30 transition-colors">
                                            <span className="text-xl font-mono font-bold text-gray-600 group-hover/item:text-pink-500 transition-colors">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <p className="flex-grow text-sm text-gray-300 group-hover/item:text-white transition-colors leading-relaxed">
                                                {item}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </dd>
                        </motion.div>

                        {/* Values Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="group relative flex flex-col rounded-2xl bg-black/20 backdrop-blur-md p-6 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl"
                        >
                            <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-white">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600/20 ring-1 ring-emerald-500/50 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                                    <Gem className="w-5 h-5" />
                                </div>
                                Nilai
                            </dt>
                            <dd className="mt-3 flex flex-auto flex-col text-sm leading-6 text-gray-300 group-hover:text-gray-100 transition-colors">
                                <div className="space-y-3">
                                    {valuesList.map((val, idx) => (
                                        <div key={idx} className="group/item flex items-start md:items-center gap-4 pb-3 border-b border-white/10 last:border-0 hover:border-white/30 transition-colors">
                                            <span className="text-xl font-mono font-bold text-gray-600 group-hover/item:text-emerald-500 transition-colors">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>
                                            <p className="flex-grow text-sm text-gray-300 group-hover/item:text-white transition-colors leading-relaxed">
                                                {val}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </dd>
                        </motion.div>
                    </dl>
                </div>
            </div>
        </section>
    )
}
