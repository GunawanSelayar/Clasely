"use client"

import { motion } from "framer-motion"
import { iconMap } from "@/lib/icons"
import { Zap } from "lucide-react"

export default function ServicesSection({ services }: { services: any[] }) {

    // Fallback data if DB is empty or fails
    const displayServices = services.length > 0 ? services : [
        { id: '1', title: 'Konsultasi Bisnis', description: 'Analisis mendalam untuk pengembangan strategi bisnis Anda.', icon: 'BarChart3' },
        { id: '2', title: 'Pengembangan Web', description: 'Website modern dan responsif untuk identitas digital Anda.', icon: 'Code2' },
        { id: '3', title: 'Digital Marketing', description: 'Strategi pemasaran digital yang tepat sasaran.', icon: 'Megaphone' },
    ]

    const getIcon = (iconName: string) => {
        // Handle old "chart", "code" mappings just in case or direct map lookup
        let mappedName = iconName
        if (iconName === 'chart') mappedName = 'BarChart3'
        if (iconName === 'code') mappedName = 'Code2'
        if (iconName === 'megaphone') mappedName = 'Megaphone'

        const Icon = iconMap[mappedName] || Zap
        return <Icon className="w-8 h-8" />
    }

    return (
        <section id="services" className="relative py-24 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`,
                    backgroundSize: '4rem 4rem'
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
                <div className="mx-auto max-w-2xl lg:text-center text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-bold tracking-[0.2em] text-indigo-400 uppercase bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400"
                    >
                        Layanan Kami
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-3 text-4xl font-bold text-white sm:text-6xl"
                    >
                        Solusi Digital Premium
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 text-lg leading-8 text-gray-300"
                    >
                        Tingkatkan bisnis Anda dengan layanan profesional berstandar internasional.
                    </motion.p>
                </div>
                <div className="mx-auto mt-12 max-w-2xl sm:mt-16 lg:mt-20 lg:max-w-none">
                    <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-8 lg:max-w-none lg:grid-cols-3">
                        {displayServices.map((service, index) => (
                            <motion.div key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + (index * 0.1) }}
                                className="group relative flex flex-col rounded-3xl bg-white/5 p-8 border border-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 hover:border-indigo-500/30 hover:shadow-[0_0_50px_-10px_rgba(99,102,241,0.2)]"
                            >
                                <div className="flex flex-col gap-y-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 ring-1 ring-white/10 group-hover:from-indigo-500 group-hover:to-purple-500 transition-all duration-300 shadow-lg group-hover:shadow-indigo-500/50">
                                        <span className="text-white group-hover:scale-110 transition-transform duration-300">
                                            {getIcon(service.icon)}
                                        </span>
                                    </div>
                                    <div className="text-xl font-bold leading-7 text-white group-hover:text-indigo-300 transition-colors">
                                        {service.title}
                                    </div>
                                </div>
                                <div className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400 group-hover:text-gray-300 transition-colors">
                                    <p className="flex-auto font-light tracking-wide">{service.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
