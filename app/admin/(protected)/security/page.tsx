'use client'

import { useState } from 'react'
import { Lock, Loader2 } from 'lucide-react'

export default function SecurityPage() {
    const [passwordData, setPasswordData] = useState({ oldPassword: '', newPassword: '' })
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')
        setError('')

        try {
            const res = await fetch('/api/admin/change-password', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(passwordData)
            })
            const data = await res.json()
            if (res.ok) {
                setMessage('Password berhasil diubah!')
                setPasswordData({ oldPassword: '', newPassword: '' })
            } else {
                setError(data.error || 'Gagal mengubah password')
            }
        } catch (error) {
            setError('Terjadi kesalahan')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h1 className="text-2xl font-bold text-white mb-2">Keamanan Akun</h1>
                <p className="text-gray-400 text-sm">Kelola password dan keamanan akun administrator Anda.</p>
            </div>

            <div className="bg-gray-900 shadow-xl sm:rounded-2xl border border-white/5 p-8">
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-indigo-500/10 rounded-xl">
                        <Lock className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Ganti Password</h3>
                        <p className="text-sm text-gray-500">Pastikan menggunakan password yang kuat.</p>
                    </div>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-6">
                    {message && (
                        <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-sm p-3 rounded-lg">
                            {message}
                        </div>
                    )}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">Password Saat Ini</label>
                        <input
                            type="password"
                            required
                            value={passwordData.oldPassword}
                            onChange={e => setPasswordData({ ...passwordData, oldPassword: e.target.value })}
                            className="block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                            placeholder="••••••••"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">Password Baru</label>
                        <input
                            type="password"
                            required
                            value={passwordData.newPassword}
                            onChange={e => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                            className="block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                            placeholder="Min. 6 karakter"
                        />
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full sm:w-auto rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-indigo-500 transition-all border border-indigo-500/50 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin w-4 h-4" /> : 'Update Password'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
