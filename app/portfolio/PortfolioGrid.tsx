'use client'

import Link from 'next/link'
import Image from 'next/image'

interface PortfolioItem {
    id: string
    title: string
    client: string | null
    imageUrl: string | null
    description: string
}

export default function PortfolioGrid({ projects }: { projects: PortfolioItem[] }) {
    return (
        <ul role="list" className="mx-auto grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {projects.map((project, index) => (
                <li
                    key={project.id}
                    className="opacity-0 animate-fade-in-up"
                    style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
                >
                    <Link href={`/portfolio/${project.id}`} className="block h-full group perspective-1000">
                        <div className="relative flex flex-col h-full overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl hover:shadow-indigo-500/20 group-hover:ring-indigo-500/50">
                            {/* Image Section */}
                            <div className="aspect-[16/9] w-full overflow-hidden bg-gray-900 relative">
                                {project.imageUrl ? (
                                    <>
                                        {/* Blurred Background for Fill */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-center opacity-50 blur-xl scale-110 transition-transform duration-700 group-hover:scale-125"
                                            style={{ backgroundImage: `url(${project.imageUrl})` }}
                                        />

                                        {/* Main Image (Contain) */}
                                        <Image
                                            src={project.imageUrl}
                                            alt={project.title}
                                            fill
                                            className="object-contain relative z-10 transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </>
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-600 bg-gray-900 transition-transform duration-700 group-hover:scale-110">
                                        <span className="text-4xl opacity-20 group-hover:opacity-40 transition-opacity">✨</span>
                                    </div>
                                )}

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300 z-20" />

                                {/* Client Badge */}
                                {project.client && (
                                    <div className="absolute top-3 left-3 z-30 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide text-white uppercase shadow-lg translate-y-[-20px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        {project.client}
                                    </div>
                                )}

                                {/* Action Icon overlay */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30">
                                    <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all duration-300">
                                    {project.title}
                                </h3>
                                <p className="flex-auto text-sm leading-relaxed text-gray-400 line-clamp-2 group-hover:text-gray-300 transition-colors">
                                    {project.description}
                                </p>

                                <div className="mt-4 pt-4 border-t border-white/5 flex items-center text-xs font-medium text-indigo-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                    Lihat Detail Project <span className="ml-1">&rarr;</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    )
}
