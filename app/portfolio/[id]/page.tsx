import { supabase } from "@/lib/supabase"
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

interface Props {
    params: Promise<{ id: string }>
}

async function getPortfolioItem(id: string) {
    try {
        const { data: item } = await supabase
            .from('Portfolio')
            .select('*')
            .eq('id', id)
            .single()

        return item
    } catch (error) {
        console.error('Failed to fetch portfolio item:', error)
        return null
    }
}

export default async function PortfolioDetail({ params }: Props) {
    const { id } = await params
    const item = await getPortfolioItem(id)

    if (!item) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-black text-white relative isolate overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[100px] pointer-events-none -z-10" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none -z-10" />

            <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
                <div className="mb-12">
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors group"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> Kembali ke Portfolio
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Image Section */}
                    <div className="relative w-full rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10 shadow-2xl backdrop-blur-sm group">
                        {item.imageUrl ? (
                            <div className="relative aspect-video w-full">
                                {/* Blurred Background for Fill */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center opacity-30 blur-xl scale-110"
                                    style={{ backgroundImage: `url(${item.imageUrl})` }}
                                />

                                <Image
                                    src={item.imageUrl}
                                    alt={item.title}
                                    fill
                                    className="object-contain relative z-10 transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    priority
                                />
                            </div>
                        ) : (
                            <div className="aspect-video w-full flex items-center justify-center text-gray-600 bg-gray-900/50">
                                <div className="text-center">
                                    <div className="text-5xl mb-4 opacity-50">🖼️</div>
                                    <span className="text-sm">No Image Available</span>
                                </div>
                            </div>
                        )}

                        {/* Decorative Overlay */}
                        <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none z-20" />
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-col">
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            {item.title}
                        </h1>

                        <div className="prose prose-invert max-w-none text-lg leading-relaxed text-gray-300 mb-10">
                            <p>{item.description}</p>
                        </div>

                        <div className="rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur-md">
                            <dl className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                                <div>
                                    <dt className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">Klien</dt>
                                    <dd className="text-base font-medium text-white">{item.client || '-'}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">Tanggal</dt>
                                    <dd className="text-base font-medium text-white">
                                        {new Date(item.createdAt).toLocaleDateString('id-ID', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </dd>
                                </div>
                                {item.technologies && (
                                    <div className="sm:col-span-2 pt-6 border-t border-white/5">
                                        <dt className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">Teknologi</dt>
                                        <dd className="flex flex-wrap gap-2">
                                            {item.technologies.split(',').map((tech: string, i: number) => (
                                                <span key={i} className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white ring-1 ring-inset ring-white/20">
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </dd>
                                    </div>
                                )}
                                {item.solution && (
                                    <div className="sm:col-span-2 pt-6 border-t border-white/5">
                                        <dt className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">Solusi</dt>
                                        <dd className="text-base text-gray-300 leading-7 whitespace-pre-line">{item.solution}</dd>
                                    </div>
                                )}
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
