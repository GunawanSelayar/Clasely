import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    // Fetch unread messages count
    const unreadCount = await prisma.message.count({
        where: {
            isRead: false
        }
    })

    const navigation = [
        { name: 'Dashboard', href: '/admin/dashboard' },
        { name: 'Services', href: '/admin/services' },
        { name: 'Portfolio', href: '/admin/portfolio' },
        { name: 'Profile', href: '/admin/profile' },
        { name: 'Messages', href: '/admin/messages', count: unreadCount },
    ]

    return (
        <div className="flex min-h-screen bg-transparent">
            {/* Sidebar */}
            <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-gray-900/80 backdrop-blur-md border-r border-white/10 z-20">
                <div className="flex-1 flex flex-col min-h-0 pt-5 pb-4">
                    <div className="flex items-center flex-shrink-0 px-4 mb-6">
                        <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center mr-3">
                            <span className="text-white font-bold">C</span>
                        </div>
                        <h1 className="text-xl font-bold text-white tracking-wide">Clasely Admin</h1>
                    </div>
                    <nav className="flex-1 px-4 space-y-2">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="group flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-400 rounded-xl hover:bg-white/5 hover:text-white transition-all duration-200"
                            >
                                <span>{item.name}</span>
                                {item.count !== undefined && item.count > 0 && (
                                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg">
                                        {item.count > 99 ? '99+' : item.count}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex-shrink-0 flex border-t border-white/5 p-4">
                    <div className="flex items-center">
                        <div className="ml-3">
                            <p className="text-sm font-medium text-white">Admin User</p>
                            <p className="text-xs font-medium text-gray-500">View Profile</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="md:pl-64 flex flex-col flex-1">
                <main className="flex-1">
                    <div className="py-8">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
