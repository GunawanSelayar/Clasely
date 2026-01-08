'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

type Portfolio = {
    id: string
    title: string
    client: string | null
    description: string
    imageUrl: string | null
}

export default function PortfolioManager() {
    const [projects, setProjects] = useState<Portfolio[]>([])
    const [loading, setLoading] = useState(true)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData] = useState({ title: '', client: '', description: '', imageUrl: '' })
    const [editId, setEditId] = useState<string | null>(null)
    const [uploading, setUploading] = useState(false)

    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        try {
            const res = await fetch('/api/portfolio')
            if (res.ok) {
                const data = await res.json()
                setProjects(data)
            }
        } catch (error) {
            console.error('Error:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.[0]) return

        setUploading(true)
        const file = e.target.files[0]
        const data = new FormData()
        data.set('file', file)

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: data,
            })
            if (res.ok) {
                const json = await res.json()
                setFormData(prev => ({ ...prev, imageUrl: json.url }))
            } else {
                alert('Gagal upload gambar')
            }
        } catch (err) {
            alert('Error upload')
        } finally {
            setUploading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const url = editId ? `/api/portfolio/${editId}` : '/api/portfolio'
            const method = editId ? 'PUT' : 'POST'

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (res.ok) {
                setIsModalOpen(false)
                setFormData({ title: '', client: '', description: '', imageUrl: '' })
                setEditId(null)
                fetchProjects()
            } else {
                alert('Gagal menyimpan')
            }
        } catch (error) {
            alert('Terjadi kesalahan')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Hapus project ini?')) return
        try {
            const res = await fetch(`/api/portfolio/${id}`, { method: 'DELETE' })
            if (res.ok) fetchProjects()
        } catch (err) { alert('Error') }
    }

    const openEdit = (p: Portfolio) => {
        setFormData({ title: p.title, client: p.client || '', description: p.description, imageUrl: p.imageUrl || '' })
        setEditId(p.id)
        setIsModalOpen(true)
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-white">Portfolio Management</h2>
                <button
                    onClick={() => {
                        setFormData({ title: '', client: '', description: '', imageUrl: '' })
                        setEditId(null)
                        setIsModalOpen(true)
                    }}
                    className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:bg-indigo-500 transition-all border border-indigo-500/50"
                >
                    + Tambah Project
                </button>
            </div>

            {loading ? (
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white mb-4"></div>
                    <p className="text-gray-400">Loading portfolio...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((p) => (
                        <div key={p.id} className="bg-gray-900 overflow-hidden shadow-xl rounded-2xl border border-white/5 hover:border-white/10 transition-all group">
                            <div className="h-48 w-full bg-black/50 relative">
                                {p.imageUrl ? (
                                    <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-600">
                                        <span className="text-4xl opacity-20">🖼️</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60" />
                            </div>
                            <div className="px-6 py-6">
                                <h3 className="text-lg font-bold text-white truncate">{p.title}</h3>
                                <p className="text-xs font-semibold text-indigo-400 mb-2 uppercase tracking-wide">{p.client || 'Client Name'}</p>
                                <p className="mt-2 text-sm text-gray-400 line-clamp-2">{p.description}</p>
                                <div className="mt-6 flex space-x-3 pt-4 border-t border-white/5">
                                    <button onClick={() => openEdit(p)} className="flex-1 text-center text-indigo-400 hover:text-indigo-300 text-sm font-semibold py-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors">Edit</button>
                                    <button onClick={() => handleDelete(p.id)} className="flex-1 text-center text-red-400 hover:text-red-300 text-sm font-semibold py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors">Hapus</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
                        <div className="relative transform overflow-hidden rounded-2xl bg-gray-900 border border-white/10 p-8 text-left shadow-2xl transition-all sm:w-full sm:max-w-lg">
                            <h3 className="text-xl font-bold text-white mb-6">{editId ? 'Edit Project' : 'Tambah Project Baru'}</h3>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300">Judul Project</label>
                                    <input type="text" required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300">Klien</label>
                                    <input type="text" value={formData.client} onChange={e => setFormData({ ...formData, client: e.target.value })} className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300">Deskripsi</label>
                                    <textarea required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} rows={3} className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300">Gambar</label>
                                    <div className="mt-2 flex items-center justify-center rounded-xl border2 border-dashed border-white/10 px-6 py-10 bg-black/30">
                                        <div className="text-center">
                                            <div className="mt-4 flex text-sm leading-6 text-gray-400">
                                                <label className="relative cursor-pointer rounded-md bg-transparent font-semibold text-indigo-400 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-300">
                                                    <span>Upload a file</span>
                                                    <input type="file" onChange={handleFileUpload} className="sr-only" />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs leading-5 text-gray-500">PNG, JPG to 10MB</p>
                                            {uploading && <p className="text-xs text-indigo-400 mt-2">Uploading...</p>}
                                            {formData.imageUrl && <p className="text-xs text-green-400 mt-2">✓ Gambar siap</p>}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-8 sm:grid sm:grid-cols-2 sm:gap-3">
                                    <button type="submit" className="w-full justify-center rounded-xl bg-indigo-600 px-3 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500 transition-colors">Simpan</button>
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="mt-3 w-full justify-center rounded-xl bg-white/5 px-3 py-3 text-sm font-bold text-gray-300 shadow-sm ring-1 ring-white/10 hover:bg-white/10 transition-colors sm:mt-0">Batal</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
