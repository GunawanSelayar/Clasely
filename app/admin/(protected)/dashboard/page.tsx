export default function Dashboard() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-white mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-1 gap-6 mb-8">
                <div className="bg-gray-900 overflow-hidden shadow-xl rounded-2xl border border-white/5">
                    <div className="px-6 py-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg leading-6 font-bold text-white">Selamat Datang di Admin Panel</h3>
                            <span className="text-2xl">👋</span>
                        </div>
                        <div className="mt-2 text-sm text-gray-400 max-w-2xl">
                            <p>Halo, Admin! Gunakan menu navigasi di sebelah kiri untuk mengelola konten website Anda. Anda dapat memperbarui portofolio, layanan, pesan, dan profil perusahaan.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats Placeholder */}
            {/* Note: In a real app, these numbers should be dynamic */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="bg-gray-900 hover:bg-gray-800 transition-colors overflow-hidden shadow-lg rounded-2xl border border-white/5 group">
                    <div className="px-6 py-6">
                        <div className="flex items-center">
                            <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                📊
                            </div>
                            <dt className="ml-4 text-sm font-medium text-gray-400 truncate">Total Services</dt>
                        </div>
                        <dd className="mt-4 text-3xl font-bold text-white tracking-tight">3</dd>
                    </div>
                </div>

                <div className="bg-gray-900 hover:bg-gray-800 transition-colors overflow-hidden shadow-lg rounded-2xl border border-white/5 group">
                    <div className="px-6 py-6">
                        <div className="flex items-center">
                            <div className="p-3 rounded-lg bg-green-500/10 text-green-400 group-hover:bg-green-500 group-hover:text-white transition-colors">
                                💼
                            </div>
                            <dt className="ml-4 text-sm font-medium text-gray-400 truncate">Total Projects</dt>
                        </div>
                        <dd className="mt-4 text-3xl font-bold text-white tracking-tight">2</dd>
                    </div>
                </div>

                <div className="bg-gray-900 hover:bg-gray-800 transition-colors overflow-hidden shadow-lg rounded-2xl border border-white/5 group">
                    <div className="px-6 py-6">
                        <div className="flex items-center">
                            <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                ✉️
                            </div>
                            <dt className="ml-4 text-sm font-medium text-gray-400 truncate">Pesan Masuk</dt>
                        </div>
                        <dd className="mt-4 text-3xl font-bold text-white tracking-tight">0</dd>
                    </div>
                </div>
            </div>
        </div>
    )
}
