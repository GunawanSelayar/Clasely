'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Shield, Plus, Loader2, Trash2, Key, X } from 'lucide-react'

export default function UsersPage() {
    const { data: session } = useSession()
    const [users, setUsers] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [isAdding, setIsAdding] = useState(false)

    // Create User Form State
    const [newAdmin, setNewAdmin] = useState({
        email: '',
        password: '',
        name: '',
        role: 'ADMIN'
    })
    const [submitLoading, setSubmitLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Reset Password State
    const [resetData, setResetData] = useState({ id: '', name: '', password: '' })
    const [showResetModal, setShowResetModal] = useState(false)

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/admin/users')
            if (res.ok) {
                const data = await res.json()
                setUsers(data)
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const handleAddAdmin = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitLoading(true)
        setError('')
        setSuccess('')

        try {
            const res = await fetch('/api/admin/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newAdmin)
            })
            const data = await res.json()

            if (res.ok) {
                setSuccess('Admin berhasil ditambahkan!')
                setNewAdmin({ email: '', password: '', name: '', role: 'ADMIN' })
                setIsAdding(false)
                fetchUsers() // Refresh list
            } else {
                setError(data.error || 'Gagal menambah admin')
            }
        } catch (err) {
            setError('Terjadi kesalahan sistem')
        } finally {
            setSubmitLoading(false)
        }
    }

    const handleDelete = async (userId: string, userName: string) => {
        if (!confirm(`Apakah Anda yakin ingin menghapus admin "${userName}"?`)) return

        try {
            const res = await fetch(`/api/admin/users/${userId}`, {
                method: 'DELETE',
            })

            if (res.ok) {
                alert('Admin berhasil dihapus')
                fetchUsers()
            } else {
                const data = await res.json()
                alert(data.error || 'Gagal menghapus')
            }
        } catch (error) {
            alert('Terjadi kesalahan')
        }
    }

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitLoading(true)

        try {
            const res = await fetch(`/api/admin/users/${resetData.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: resetData.password })
            })

            if (res.ok) {
                alert(`Password untuk ${resetData.name} berhasil diubah!`)
                setShowResetModal(false)
                setResetData({ id: '', name: '', password: '' })
            } else {
                const data = await res.json()
                alert(data.error || 'Gagal mengubah password')
            }
        } catch (error) {
            alert('Terjadi kesalahan')
        } finally {
            setSubmitLoading(false)
        }
    }

    const openResetModal = (user: { id: string; name: string }) => {
        setResetData({ id: user.id, name: user.name, password: '' })
        setShowResetModal(true)
    }

    // Check if current user is super admin
    const isSuperAdmin = session?.user?.role === 'SUPER_ADMIN'
    const currentUserId = session?.user?.id

    const getRoleBadge = (role: string) => {
        switch (role) {
            case 'SUPER_ADMIN':
                return <span className="bg-purple-500/20 text-purple-400 text-xs px-2 py-1 rounded-full border border-purple-500/30">Super Admin</span>
            case 'ADMIN':
                return <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full border border-blue-500/30">Admin</span>
            case 'EDITOR':
                return <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/30">Editor</span>
            default:
                return role
        }
    }

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-white/20" />
        </div>
    )

    return (
        <div className="space-y-8 relative">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-2">Manajemen User</h1>
                    <p className="text-gray-400 text-sm">Kelola akses administrator untuk panel ini.</p>
                </div>
                {isSuperAdmin && (
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20"
                    >
                        {isAdding ? 'Batal' : (
                            <>
                                <Plus className="w-4 h-4" />
                                Tambah Admin
                            </>
                        )}
                    </button>
                )}
            </div>

            {/* Add Admin Form */}
            {isAdding && (
                <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 animate-fade-in shadow-xl">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-indigo-400" />
                        Detail Admin Baru
                    </h3>

                    <form onSubmit={handleAddAdmin} className="space-y-4">
                        {error && <div className="bg-red-500/10 text-red-400 text-sm p-3 rounded-lg border border-red-500/20">{error}</div>}
                        {success && <div className="bg-green-500/10 text-green-400 text-sm p-3 rounded-lg border border-green-500/20">{success}</div>}

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Nama</label>
                                <input
                                    type="text"
                                    required
                                    value={newAdmin.name}
                                    onChange={e => setNewAdmin({ ...newAdmin, name: e.target.value })}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={newAdmin.email}
                                    onChange={e => setNewAdmin({ ...newAdmin, email: e.target.value })}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Password</label>
                                <input
                                    type="password"
                                    required
                                    value={newAdmin.password}
                                    onChange={e => setNewAdmin({ ...newAdmin, password: e.target.value })}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Role</label>
                                <select
                                    value={newAdmin.role}
                                    onChange={e => setNewAdmin({ ...newAdmin, role: e.target.value })}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none"
                                >
                                    <option value="ADMIN">Admin</option>
                                    <option value="EDITOR">Editor</option>
                                    <option value="SUPER_ADMIN">Super Admin</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                disabled={submitLoading}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-2"
                            >
                                {submitLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Simpan User'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Users List */}
            <div className="bg-gray-900 shadow-xl overflow-hidden sm:rounded-2xl border border-white/5">
                <ul className="divide-y divide-white/5">
                    {users.map((user) => (
                        <li key={user.id} className="px-6 py-4 hover:bg-white/5 transition-colors group">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg ${user.id === currentUserId ? 'bg-indigo-600 ring-2 ring-indigo-400' : 'bg-gradient-to-br from-gray-700 to-gray-600'}`}>
                                        {user.name?.[0]?.toUpperCase() || 'U'}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white flex items-center gap-2">
                                            {user.name}
                                            {user.id === currentUserId && <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded ml-1 border border-indigo-500/30">You</span>}
                                        </p>
                                        <p className="text-xs text-gray-500">{user.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    {getRoleBadge(user.role)}

                                    {isSuperAdmin && user.id !== currentUserId && (
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openResetModal(user)}
                                                className="p-2 text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-lg transition-colors"
                                                title="Ganti Password"
                                            >
                                                <Key className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(user.id, user.name)}
                                                className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                                                title="Hapus User"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </li>
                    ))}
                    {users.length === 0 && (
                        <li className="px-6 py-8 text-center text-gray-500 text-sm">
                            Belum ada user lain.
                        </li>
                    )}
                </ul>
            </div>

            {/* Reset Password Modal */}
            {showResetModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fade-in relative">
                        <button
                            onClick={() => setShowResetModal(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-lg font-bold text-white mb-1">Ganti Password Admin</h3>
                        <p className="text-sm text-gray-400 mb-6">User: <span className="text-white font-semibold">{resetData.name}</span></p>

                        <form onSubmit={handleResetPassword}>
                            <div className="mb-6">
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Password Baru</label>
                                <input
                                    type="password"
                                    required
                                    value={resetData.password}
                                    onChange={e => setResetData({ ...resetData, password: e.target.value })}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none"
                                    placeholder="Masukkan password baru"
                                    autoFocus
                                />
                            </div>

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowResetModal(false)}
                                    className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitLoading}
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-2"
                                >
                                    {submitLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Simpan Password'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
