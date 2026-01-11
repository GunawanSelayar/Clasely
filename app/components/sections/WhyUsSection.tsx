"use client"

import { motion } from "framer-motion"
import { Wallet, Users, TrendingUp, Handshake } from "lucide-react"
import { cn } from "@/lib/utils"

export default function WhyUsSection() {
    return (
        <section className="relative py-16">
            {/* subtle glow */}
            <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-white/10 blur-3xl pointer-events-none" />

            <div className="relative mx-auto max-w-7xl px-6">

                {/* Heading */}
                <div className="max-w-xl mb-10">
                    <h2 className="text-sm uppercase tracking-widest text-gray-400">
                        Kenapa Clasely
                    </h2>
                    <p className="mt-2 text-3xl font-bold">
                        Partner Digital Terpercaya
                    </p>
                </div>

                {/* Cards */}
                <div className="grid gap-6 sm:grid-cols-2">
                    {[
                        {
                            title: "Harga Transparan",
                            desc: "Tanpa biaya tersembunyi. Semua jelas sejak awal kerja sama.",
                            icon: Wallet
                        },
                        {
                            title: "Tim Berpengalaman",
                            desc: "Ditangani oleh tim profesional dengan standar industri.",
                            icon: Users
                        },
                        {
                            title: "Proses Terukur",
                            desc: "Timeline jelas, progres bisa dipantau setiap tahap.",
                            icon: TrendingUp
                        },
                        {
                            title: "Support Responsif",
                            desc: "Kami siap membantu kapan pun Anda membutuhkan.",
                            icon: Handshake
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={cn(
                                "group rounded-2xl bg-white/5 p-6 text-white",
                                "ring-1 ring-white/10 transition-all duration-300",
                                "hover:-translate-y-1 hover:bg-white/10 hover:shadow-[0_20px_40px_-15px_rgba(255,255,255,0.05)]"
                            )}
                        >
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 ring-1 ring-indigo-500/50 group-hover:bg-indigo-500 group-hover:text-white transition-colors text-lg">
                                <item.icon className="w-5 h-5" />
                            </div>

                            <h3 className="text-lg font-bold">
                                {item.title}
                            </h3>

                            <p className="mt-2 text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
