import Link from 'next/link'
import { supabase } from "@/lib/supabase"
import { LayoutDashboard, Briefcase, Settings, User, MessageSquare, Layers, Users, Lock } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    // Fetch unread messages count
    const { count: unreadCount } = await supabase
        .from('Message')
        .select('*', { count: 'exact', head: true })
        .eq('isRead', false)

    const navigation = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Services', href: '/admin/services', icon: Layers },
        { name: 'Portfolio', href: '/admin/portfolio', icon: Briefcase },
        { name: 'Users', href: '/admin/users', icon: Users },
        { name: 'Security', href: '/admin/security', icon: Lock },
        { name: 'Profile', href: '/admin/profile', icon: Settings }, // Profile is settings/company info
        { name: 'Messages', href: '/admin/messages', icon: MessageSquare, count: unreadCount },
    ]

    return (
        <div className="flex min-h-screen bg-transparent">
            {/* Sidebar */}
            <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-black/40 backdrop-blur-xl border-r border-white/10 z-20 shadow-2xl">
                <div className="flex-1 flex flex-col min-h-0 pt-8 pb-4">
                    <div className="flex items-center flex-shrink-0 px-6 mb-8 group">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mr-3 shadow-lg group-hover:shadow-indigo-500/30 transition-shadow duration-300">
                            <span className="text-white font-bold text-lg">C</span>
                        </div>
                        <h1 className="text-xl font-bold text-white tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Clasely <span className="text-xs font-normal text-gray-500 block">Admin Panel</span>
                        </h1>
                    </div>
                    <nav className="flex-1 px-4 space-y-2">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="group flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-400 rounded-xl hover:bg-white/10 hover:text-white transition-all duration-300 border border-transparent hover:border-white/5 active:scale-95"
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon className="w-5 h-5 text-gray-500 group-hover:text-indigo-400 transition-colors" />
                                    <span>{item.name}</span>
                                </div>
                                {item.count !== undefined && item.count !== null && item.count > 0 && (
                                    <span className="bg-gradient-to-r from-red-500 to-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg animate-pulse">
                                        {item.count > 99 ? '99+' : item.count}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex-shrink-0 flex border-t border-white/5 p-4 bg-black/20">
                    <div className="flex items-center w-full px-2">
                        <div className="flex-shrink-0">
                            <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center">
                                <User className="w-4 h-4 text-gray-400" />
                            </div>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-white">Admin User</p>
                            <Link href="/api/auth/signout" className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                                Sign out
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="md:pl-64 flex flex-col flex-1">
                <main className="flex-1">
                    <div className="py-8 animate-fade-in">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
