"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, ChevronRight } from "lucide-react"
import PortfolioSlider from "@/app/components/PortfolioSlider"

export default function HeroSection({ portfolioItems }: { portfolioItems: any[] }) {
    return (
        <section id="home" className="relative overflow-hidden pt-20 lg:pt-28 pb-16">
            {/* grid background overlay */}
            <div
                className="absolute inset-0 -z-10 opacity-[0.03]"
                style={{
                    backgroundImage: `
              linear-gradient(to right, #fff 1px, transparent 1px),
              linear-gradient(to bottom, #fff 1px, transparent 1px)
            `,
                    backgroundSize: "6rem 6rem",
                }}
            />

            <div className="mx-auto max-w-7xl px-6 py-12 lg:grid lg:grid-cols-2 lg:gap-20">

                {/* LEFT */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm mb-6 hover:bg-white hover:text-black transition cursor-default">
                        <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
                        Digital Solution Partner
                    </span>

                    <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                        Solusi Digital
                        <span className="block mt-1 text-gray-400">
                            untuk Bisnis Modern
                        </span>
                    </h1>

                    <p className="mt-4 max-w-lg text-gray-400">
                        Kami membantu UMKM & perusahaan membangun website dan sistem digital
                        yang profesional, cepat, dan efisien.
                    </p>

                    <div className="mt-8 flex gap-5">
                        <Link
                            href="#contact"
                            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black hover:bg-gray-200 transition flex items-center gap-2"
                        >
                            Konsultasi Gratis
                            <ArrowRight className="w-4 h-4" />
                        </Link>

                        <Link
                            href="#services"
                            className="text-sm font-semibold text-gray-300 flex items-center gap-2 hover:gap-3 transition-all px-4 py-3"
                        >
                            Lihat Layanan
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* STATS */}
                    <div className="mt-10 flex gap-10 text-sm">
                        {[
                            { value: "4+", label: "Tahun Pengalaman" },
                            { value: "50+", label: "Proyek Selesai" },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-3 hover:translate-x-1 transition"
                            >
                                <div className="h-11 w-11 rounded-full bg-white text-black flex items-center justify-center font-bold">
                                    {item.value}
                                </div>
                                <span className="text-gray-400">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* RIGHT – SLIDER */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hidden lg:flex items-center justify-center h-[420px]"
                >
                    <div
                        className="
                relative w-full max-w-lg
                rounded-3xl
                bg-black
                p-3
                ring-1 ring-white/10
                shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)]
              "
                    >
                        <div className="overflow-hidden rounded-2xl bg-white">
                            <PortfolioSlider items={portfolioItems} />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    )
}
