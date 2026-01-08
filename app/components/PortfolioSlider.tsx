"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

interface PortfolioItem {
    id: string
    title: string
    client: string | null
    imageUrl: string | null
    description: string
}

export default function PortfolioSlider({ items }: { items: PortfolioItem[] }) {
    const [currentIndex, setCurrentIndex] = useState(0)

    // Auto-play
    useEffect(() => {
        if (items.length <= 1) return

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % items.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [items.length])

    if (!items || items.length === 0) {
        // Fallback if no items
        return (
            <div className="w-full h-full min-h-[400px] rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 backdrop-blur flex items-center justify-center text-center">
                <div>
                    <div className="mb-4 text-4xl">🚀</div>
                    <p className="text-gray-400">Belum ada portfolio yang ditampilkan.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden ring-1 ring-white/10 group bg-black">
            {items.map((item, index) => (
                <div
                    key={item.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                >
                    {/* Background Image (Blurred Fill) */}
                    {item.imageUrl && (
                        <div
                            className="absolute inset-0 opacity-40 blur-xl scale-110 transition-transform duration-[4000ms]"
                            style={{ backgroundImage: `url(${item.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                        />
                    )}

                    {/* Dark Overlay for contrast */}
                    <div className="absolute inset-0 bg-black/40" />

                    {/* Main Image (Contain) */}
                    {item.imageUrl ? (
                        <div className="relative w-full h-full p-4">
                            <Image
                                src={item.imageUrl}
                                alt={item.title}
                                fill
                                className="object-contain transition-transform duration-[2000ms] ease-out group-hover:scale-[1.02] drop-shadow-2xl"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <span className="text-gray-600">No Image</span>
                        </div>
                    )}

                    {/* Content Glass Card - Compact & Modern */}
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                        <div className="backdrop-blur-xl bg-black/60 border border-white/10 rounded-xl p-5 shadow-2xl transform transition-all duration-500 hover:bg-black/70">
                            <div className="flex justify-between items-start gap-4">
                                <div>
                                    {item.client && (
                                        <div className="inline-flex items-center gap-2 mb-1">
                                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                                                {item.client}
                                            </p>
                                        </div>
                                    )}
                                    <h3 className="text-xl font-bold text-white mb-1 leading-tight">{item.title}</h3>
                                    <p className="text-gray-400 text-xs line-clamp-1 font-medium">
                                        {item.description}
                                    </p>
                                </div>
                                <Link
                                    href={`/portfolio/${item.id}`}
                                    className="shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-white text-black hover:bg-indigo-500 hover:text-white transition-all duration-300"
                                    aria-label="View Details"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Indicators - Minimalist */}
            <div className="absolute top-4 right-4 z-30 flex gap-1.5 bg-black/20 backdrop-blur-sm p-1.5 rounded-full border border-white/5">
                {items.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentIndex ? "w-6 bg-white" : "w-1.5 bg-white/30 hover:bg-white/50"
                            }`}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}
