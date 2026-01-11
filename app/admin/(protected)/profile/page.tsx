'use client'

import { useState, useEffect } from 'react'
import { Building2, Save, Loader2 } from 'lucide-react'

export default function ProfileManager() {
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        vision: '',
        mission: [''],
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
                    let values: any = ['']
                    let mission: any = ['']

                    try {
                        values = typeof data.values === 'string' ? JSON.parse(data.values) : data.values || ['']
                        if (typeof values === 'string') values = JSON.parse(values)
                    } catch (e) { }

                    try {
                        mission = typeof data.mission === 'string' ? JSON.parse(data.mission) : data.mission || ['']
                        // Handle legacy plain text mission by splitting by newline/period if parsing fails or if it's just a long string
                        if (typeof mission === 'string') {
                            if (mission.startsWith('[')) {
                                mission = JSON.parse(mission)
                            } else {
                                mission = [mission]
                            }
                        }
                    } catch (e) {
                        // If json parse fails, treat as single string item
                        if (data.mission) mission = [data.mission]
                    }

                    setFormData({
                        name: data.name || '',
                        description: data.description || '',
                        vision: data.vision || '',
                        mission: Array.isArray(mission) ? mission : [''],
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

    const handleMissionChange = (index: number, value: string) => {
        const newMission = [...formData.mission]
        newMission[index] = value
        setFormData({ ...formData, mission: newMission })
    }

    const addMission = () => {
        setFormData({ ...formData, mission: [...formData.mission, ''] })
    }

    const removeMission = (index: number) => {
        const newMission = formData.mission.filter((_, i) => i !== index)
        setFormData({ ...formData, mission: newMission })
    }

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-white/20" />
        </div>
    )

    return (
        <div className="space-y-8 max-w-4xl">
            <div>
                <h1 className="text-2xl font-bold text-white mb-2">Profil Perusahaan</h1>
                <p className="text-gray-400 text-sm">Informasi ini akan ditampilkan di halaman About dan Footer website utama.</p>
            </div>

            <div className="bg-gray-900 shadow-xl overflow-hidden sm:rounded-2xl border border-white/5 p-8">
                <form onSubmit={handleSubmit}>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-6">
                            <div className="p-3 bg-indigo-500/10 rounded-xl">
                                <Building2 className="w-6 h-6 text-indigo-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Identitas Perusahaan</h3>
                                <p className="text-sm text-gray-500">Detail dasar mengenai perusahaan Anda.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-2">
                                <label className="block text-sm font-semibold text-gray-300 mb-2">Deskripsi Singkat</label>
                                <textarea
                                    rows={3}
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="block w-full rounded-xl border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm"
                                    placeholder="Deskripsi singkat perusahaan..."
                                />
                            </div>

                            <div className="col-span-1">
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5 h-full">
                                    <label className="block text-sm font-bold text-indigo-400 mb-3 flex items-center gap-2">
                                        Visi
                                    </label>
                                    <textarea
                                        rows={6}
                                        value={formData.vision}
                                        onChange={e => setFormData({ ...formData, vision: e.target.value })}
                                        className="block w-full rounded-lg border-0 bg-black/50 px-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm resize-none"
                                        placeholder="Visi perusahaan..."
                                    />
                                </div>
                            </div>

                            <div className="col-span-1">
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5 h-full">
                                    <label className="block text-sm font-bold text-indigo-400 mb-3 flex items-center gap-2">
                                        Misi
                                    </label>
                                    <div className="space-y-3">
                                        {formData.mission.map((item, index) => (
                                            <div key={index} className="flex gap-2 group">
                                                <div className="flex-grow relative">
                                                    <span className="absolute left-3 top-3 text-xs text-gray-500 font-mono">{index + 1}.</span>
                                                    <textarea
                                                        rows={2}
                                                        value={item}
                                                        onChange={e => handleMissionChange(index, e.target.value)}
                                                        className="block w-full rounded-lg border-0 bg-black/50 pl-8 pr-3 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm resize-none"
                                                        placeholder={`Misi poin ke-${index + 1}`}
                                                    />
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => removeMission(index)}
                                                    className="self-start mt-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg p-2 transition-colors opacity-100 sm:opacity-50 sm:group-hover:opacity-100"
                                                >
                                                    <span className="text-sm">✕</span>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addMission}
                                        className="mt-3 w-full py-2 rounded-lg border border-dashed border-white/20 text-xs font-semibold text-gray-400 hover:text-white hover:border-indigo-500 hover:bg-indigo-500/5 transition-all"
                                    >
                                        + Tambah Misi
                                    </button>
                                </div>
                            </div>

                            <div className="col-span-2 mt-2">
                                <label className="block text-sm font-bold text-white mb-4">Nilai-Nilai Perusahaan</label>
                                <div className="grid grid-cols-1 gap-3">
                                    {formData.values.map((val, index) => (
                                        <div key={index} className="flex gap-3 group">
                                            <div className="flex-grow relative">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-mono">
                                                    {String(index + 1).padStart(2, '0')}
                                                </div>
                                                <input
                                                    type="text"
                                                    value={val}
                                                    onChange={e => handleValueChange(index, e.target.value)}
                                                    className="block w-full rounded-xl border-0 bg-black/50 pl-12 pr-4 py-3 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm transition-all"
                                                    placeholder={`Nilai ke-${index + 1}`}
                                                />
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeValue(index)}
                                                className="bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl px-4 transition-all opacity-100 sm:opacity-50 sm:group-hover:opacity-100 flex items-center justify-center"
                                                title="Hapus Nilai"
                                            >
                                                <span className="text-xl">×</span>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={addValue}
                                    className="mt-4 w-full py-3 rounded-xl border border-dashed border-white/20 text-sm font-semibold text-gray-400 hover:text-white hover:border-indigo-500 hover:bg-indigo-500/5 transition-all flex items-center justify-center gap-2"
                                >
                                    + Tambah Nilai Baru
                                </button>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end border-t border-white/5 pt-6">
                            <button
                                type="submit"
                                className="rounded-xl bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-lg hover:bg-indigo-500 transition-all border border-indigo-500/50 flex items-center gap-2"
                            >
                                <Save className="w-4 h-4" />
                                Simpan Perubahan
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}
