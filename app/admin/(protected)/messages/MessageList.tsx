"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Message {
    id: string
    firstName: string
    lastName: string
    email: string
    phone: string
    message: string
    isRead: boolean
    createdAt: Date
}

export default function MessageList({ initialMessages }: { initialMessages: Message[] }) {
    const [messages, setMessages] = useState<Message[]>(initialMessages)
    const router = useRouter()
    const [deletingId, setDeletingId] = useState<string | null>(null)
    const [loadingId, setLoadingId] = useState<string | null>(null)

    async function handleDelete(id: string) {
        if (!confirm('Apakah Anda yakin ingin menghapus pesan ini?')) return

        setDeletingId(id)
        try {
            const res = await fetch(`/api/messages/${id}`, {
                method: 'DELETE',
            })

            if (!res.ok) throw new Error('Failed to delete')

            // Remove from local state
            setMessages((prev) => prev.filter((msg) => msg.id !== id))
            router.refresh()
        } catch (error) {
            console.error(error)
            alert('Gagal menghapus pesan.')
        } finally {
            setDeletingId(null)
        }
    }

    async function handleMarkRead(id: string, currentStatus: boolean) {
        setLoadingId(id)
        try {
            const res = await fetch(`/api/messages/${id}`, {
                method: 'PATCH',
                body: JSON.stringify({ isRead: !currentStatus }),
                headers: { 'Content-Type': 'application/json' }
            })

            if (!res.ok) throw new Error('Failed to update')

            // Update local state
            setMessages((prev) => prev.map((msg) =>
                msg.id === id ? { ...msg, isRead: !currentStatus } : msg
            ))
            router.refresh()
        } catch (error) {
            console.error(error)
            alert('Gagal memperbarui status.')
        } finally {
            setLoadingId(null)
        }
    }

    function getWhatsAppLink(phone: string, firstName: string) {
        // Remove non-digits
        let cleanPhone = phone.replace(/\D/g, '')

        // Replace leading 0 with 62, or just add 62 if missing (assuming Indonesia context)
        if (cleanPhone.startsWith('0')) {
            cleanPhone = '62' + cleanPhone.slice(1)
        } else if (!cleanPhone.startsWith('62')) {
            // Fallback: if user typed 812..., prepend 62
            cleanPhone = '62' + cleanPhone
        }

        const text = `Halo ${firstName}, kami telah menerima pesan Anda.`
        return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
    }

    if (messages.length === 0) {
        return (
            <div className="p-12 text-center text-gray-500 bg-gray-900">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-lg">Belum ada pesan masuk.</p>
            </div>
        )
    }

    return (
        <ul role="list" className="divide-y divide-white/5">
            {messages.map((message) => (
                <li
                    key={message.id}
                    className={`p-6 transition group border-l-4 ${message.isRead ? 'border-transparent bg-transparent hover:bg-white/5' : 'border-indigo-500 bg-indigo-500/5 hover:bg-indigo-500/10'}`}
                >
                    <div className="flex flex-col sm:flex-row justify-between mb-4">
                        <div>
                            <div className="flex items-center gap-3">
                                <h3 className={`text-lg font-bold ${message.isRead ? 'text-gray-300' : 'text-white'}`}>
                                    {message.firstName} {message.lastName}
                                </h3>
                                {!message.isRead && (
                                    <span className="inline-flex items-center rounded-md bg-indigo-400/10 px-2 py-1 text-xs font-medium text-indigo-400 ring-1 ring-inset ring-indigo-400/30">
                                        Baru
                                    </span>
                                )}
                            </div>
                            <div className="text-sm text-gray-400 mt-1 space-y-1">
                                <p>Email: <a href={`mailto:${message.email}`} className="text-indigo-400 hover:text-indigo-300 transition-colors">{message.email}</a></p>
                                {message.phone && (
                                    <p>Telp: <a href={`tel:${message.phone}`} className="text-indigo-400 hover:text-indigo-300 transition-colors">{message.phone}</a></p>
                                )}
                            </div>
                        </div>
                        <div className="text-sm text-gray-500 mt-2 sm:mt-0 flex flex-col items-end gap-2">
                            <span>
                                {new Date(message.createdAt).toLocaleDateString('id-ID', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </span>

                            <div className="flex gap-2">
                                {/* Mark Read Button */}
                                <button
                                    disabled={loadingId === message.id}
                                    onClick={() => handleMarkRead(message.id, message.isRead)}
                                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold border transition-all shadow-sm ${message.isRead
                                            ? 'bg-gray-500/10 text-gray-400 border-gray-500/20 hover:bg-gray-500 hover:text-white'
                                            : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hover:bg-indigo-500 hover:text-white'
                                        }`}
                                >
                                    {loadingId === message.id ? 'Loading...' : (message.isRead ? 'Mark Unread' : '✓ Mark Read')}
                                </button>

                                {/* Reply WA Button */}
                                {message.phone && (
                                    <a
                                        href={getWhatsAppLink(message.phone, message.firstName)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-lg bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-400 border border-green-500/20 hover:bg-green-500 hover:text-white transition-all shadow-sm"
                                    >
                                        <span>💬 Balas WA</span>
                                    </a>
                                )}

                                <button
                                    disabled={deletingId === message.id}
                                    onClick={() => handleDelete(message.id)}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm disabled:opacity-50"
                                >
                                    {deletingId === message.id ? '...' : '🗑️'}
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className={`mt-4 p-5 rounded-xl text-sm leading-relaxed whitespace-pre-wrap border shadow-inner ${message.isRead
                            ? 'bg-black/30 text-gray-400 border-white/5'
                            : 'bg-indigo-900/10 text-gray-200 border-indigo-500/20'
                        }`}>
                        {message.message}
                    </div>
                </li>
            ))}
        </ul>
    )
}
