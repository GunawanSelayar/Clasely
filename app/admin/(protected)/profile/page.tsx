'use client'

import { useState, useEffect } from 'react'

export default function ProfileManager() {
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        vision: '',
        mission: '',
        values: [''],
    })

    useEffect(() => {
        fetchProfile()
    }, [])

    const fetchProfile = async () => {
        try {
            const res = await fetch('/api/profile')
            if (res.ok) {
                const data = await res.json()
                if (data.id) {
                    let values = ['']
                    try {
                        values = typeof data.values === 'string' ? JSON.parse(data.values) : data.values || ['']
                        if (typeof values === 'string') values = JSON.parse(values)
                    } catch (e) { }

                    setFormData({
                        name: data.name || '',
                        description: data.description || '',
                        vision: data.vision || '',
                        mission: data.mission || '',
                        values: Array.isArray(values) ? values : [''],
                    })
                }
            }
        } catch (error) {
            console.error('Error:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch('/api/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (res.ok) {
                alert('Profil berhasil disimpan')
            } else {
                alert('Gagal menyimpan')
            }
        } catch (error) {
            alert('Terjadi kesalahan')
        }
    }

    const handleValueChange = (index: number, value: string) => {
        const newValues = [...formData.values]
        newValues[index] = value
        setFormData({ ...formData, values: newValues })
    }

    const addValue = () => {
        setFormData({ ...formData, values: [...formData.values, ''] })
    }

    const removeValue = (index: number) => {
        const newValues = formData.values.filter((_, i) => i !== index)
        setFormData({ ...formData, values: newValues })
    }

    if (loading) return <p>Loading...</p>

    return (
        <div className="bg-gray-900 shadow-xl overflow-hidden sm:rounded-2xl border border-white/5 p-8">
            <div className="md:grid md:grid-cols-3 md:gap-8">
                <div className="md:col-span-1">
                    <h3 className="text-xl font-bold leading-6 text-white">Profil Perusahaan</h3>
                    <p className="mt-2 text-sm text-gray-400">
                        Informasi ini akan ditampilkan di halaman About dan Footer website. Pastikan data selalu up-to-date.
                    </p>
                </div>
                <div className="mt-8 md:col-span-2 md:mt-0">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-6 gap-6">
                            <div className="col-span-6 sm:col-span-4">
                                <label className="block text-sm font-semibold text-gray-300">Nama Perusahaan</label>
                                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" />
                            </div>

                            <div className="col-span-6">
                                <label className="block text-sm font-semibold text-gray-300">Deskripsi Singkat</label>
                                <textarea rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" />
                            </div>

                            <div className="col-span-6">
                                <label className="block text-sm font-semibold text-gray-300">Visi</label>
                                <textarea rows={2} value={formData.vision} onChange={e => setFormData({ ...formData, vision: e.target.value })} className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" />
                            </div>

                            <div className="col-span-6">
                                <label className="block text-sm font-semibold text-gray-300">Misi</label>
                                <textarea rows={2} value={formData.mission} onChange={e => setFormData({ ...formData, mission: e.target.value })} className="mt-2 block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" />
                            </div>

                            <div className="col-span-6">
                                <label className="block text-sm font-semibold text-gray-300">Nilai</label>
                                {formData.values.map((val, index) => (
                                    <div key={index} className="flex mt-2 gap-2">
                                        <input type="text" value={val} onChange={e => handleValueChange(index, e.target.value)} className="block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6" />
                                        <button type="button" onClick={() => removeValue(index)} className="text-red-400 hover:text-red-300 font-bold px-2">✕</button>
                                    </div>
                                ))}
                                <button type="button" onClick={addValue} className="mt-3 text-sm font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                                    + Tambah Nilai Baru
                                </button>
                            </div>
                        </div>
                        <div className="mt-10 flex justify-end border-t border-white/5 pt-6">
                            <button type="submit" className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-indigo-500 transition-all border border-indigo-500/50">Simpan Perubahan</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
