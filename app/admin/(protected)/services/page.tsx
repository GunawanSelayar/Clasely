'use client'

import { useState, useEffect } from 'react'

type Service = {
    id: string
    title: string
    description: string
    icon: string | null
}

export default function ServicesManager() {
    const [services, setServices] = useState<Service[]>([])
    const [loading, setLoading] = useState(true)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData] = useState({ title: '', description: '', icon: '' })
    const [editId, setEditId] = useState<string | null>(null)

    useEffect(() => {
        fetchServices()
    }, [])

    const fetchServices = async () => {
        try {
            const res = await fetch('/api/services')
            if (res.ok) {
                const data = await res.json()
                setServices(data)
            }
        } catch (error) {
            console.error('Error fetching services:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const url = editId ? `/api/services/${editId}` : '/api/services'
            const method = editId ? 'PUT' : 'POST'

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (res.ok) {
                setIsModalOpen(false)
                setFormData({ title: '', description: '', icon: '' })
                setEditId(null)
                fetchServices()
            } else {
                alert('Gagal menyimpan service')
            }
        } catch (error) {
            alert('Terjadi kesalahan')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Apakah Anda yakin ingin menghapus layanan ini?')) return

        try {
            const res = await fetch(`/api/services/${id}`, { method: 'DELETE' })
            if (res.ok) {
                fetchServices()
            } else {
                alert('Gagal menghapus')
            }
        } catch (error) {
            alert('Terjadi kesalahan')
        }
    }

    const openEdit = (service: Service) => {
        setFormData({ title: service.title, description: service.description, icon: service.icon || '' })
        setEditId(service.id)
        setIsModalOpen(true)
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-white">Manajemen Layanan</h2>
                <button
                    onClick={() => {
                        setFormData({ title: '', description: '', icon: '' })
                        setEditId(null)
                        setIsModalOpen(true)
                    }}
                    className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:bg-indigo-500 transition-all border border-indigo-500/50"
                >
                    + Tambah Layanan
                </button>
            </div>

            {loading ? (
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white mb-4"></div>
                    <p className="text-gray-400">Loading services...</p>
                </div>
            ) : (
                <div className="bg-gray-900 shadow-xl overflow-hidden sm:rounded-2xl border border-white/5">
                    <ul role="list" className="divide-y divide-white/5">
                        {services.map((service) => (
                            <li key={service.id} className="px-6 py-6 hover:bg-white/5 transition group">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{service.title}</h3>
                                        <p className="mt-1 text-sm text-gray-400 line-clamp-2 max-w-2xl">{service.description}</p>
                                    </div>
                                    <div className="flex space-x-3 ml-4">
                                        <button
                                            onClick={() => openEdit(service)}
                                            className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition-colors bg-indigo-500/10 px-3 py-1.5 rounded-lg border border-indigo-500/20"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(service.id)}
                                            className="text-red-400 hover:text-red-300 text-sm font-semibold transition-colors bg-red-500/10 px-3 py-1.5 rounded-lg border border-red-500/20"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                        {services.length === 0 && (
                            <li className="px-6 py-12 text-center text-gray-500">
                                <div className="text-4xl mb-4">🛠️</div>
                                Belum ada layanan yang ditambahkan.
                            </li>
                        )}
                    </ul>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={() => setIsModalOpen(false)} />

                        <div className="relative transform overflow-hidden rounded-2xl bg-gray-900 border border-white/10 px-4 pb-4 pt-5 text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-8">
                            <h3 className="text-xl font-bold leading-6 text-white mb-6">
                                {editId ? 'Edit Layanan' : 'Tambah Layanan Baru'}
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-semibold text-gray-300">Judul Layanan</label>
                                    <input
                                        type="text"
                                        id="title"
                                        required
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                                        placeholder="Contoh: Web Development"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="description" className="block text-sm font-semibold text-gray-300">Deskripsi</label>
                                    <textarea
                                        id="description"
                                        required
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        rows={3}
                                        className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                                        placeholder="Jelaskan layanan ini..."
                                    />
                                </div>
                                <div>
                                    <label htmlFor="icon" className="block text-sm font-semibold text-gray-300">Icon (Emoji/Kode)</label>
                                    <input
                                        type="text"
                                        id="icon"
                                        value={formData.icon}
                                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                                        className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                                        placeholder="Contoh: 💻, chart, code"
                                    />
                                </div>
                                <div className="mt-8 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                                    <button
                                        type="submit"
                                        className="inline-flex w-full justify-center rounded-xl bg-indigo-600 px-3 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:col-start-2 transition-colors"
                                    >
                                        Simpan
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="mt-3 inline-flex w-full justify-center rounded-xl bg-white/5 px-3 py-3 text-sm font-bold text-gray-300 shadow-sm ring-1 ring-inset ring-white/10 hover:bg-white/10 sm:col-start-1 sm:mt-0 transition-colors"
                                    >
                                        Batal
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
