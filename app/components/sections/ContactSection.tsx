"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, AlertCircle } from 'lucide-react'

export default function ContactSection() {
    const [isLoading, setIsLoading] = useState(false)
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsLoading(true)
        setStatus('idle')

        const form = event.currentTarget
        const formData = new FormData(form)
        const data = {
            firstName: formData.get('first-name'),
            lastName: formData.get('last-name'),
            email: formData.get('email'),
            phone: formData.get('phone-number'),
            message: formData.get('message'),
        }

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) throw new Error('Failed to send message')

            setStatus('success')
            // Reset form
            form.reset()
        } catch (error) {
            console.error(error)
            setStatus('error')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <section id="contact" className="relative py-24 overflow-hidden border-t border-white/10">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent opacity-20 pointer-events-none" />

            <div className="relative z-10 px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
                    >
                        Hubungi Kami
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-lg leading-8 text-gray-400"
                    >
                        Kami siap membantu mengembangkan bisnis Anda. Ceritakan kebutuhan Anda.
                    </motion.p>
                </div>

                <motion.form
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    onSubmit={handleSubmit}
                    className="mx-auto mt-8 max-w-xl sm:mt-12 p-8 rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur-sm shadow-2xl"
                >
                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                        <div>
                            <label htmlFor="first-name" className="block text-sm font-semibold leading-6 text-gray-200">
                                Nama Depan *
                            </label>
                            <div className="mt-2.5">
                                <input
                                    required
                                    type="text"
                                    name="first-name"
                                    id="first-name"
                                    autoComplete="given-name"
                                    className="block w-full rounded-xl border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-colors"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="last-name" className="block text-sm font-semibold leading-6 text-gray-200">
                                Nama Belakang *
                            </label>
                            <div className="mt-2.5">
                                <input
                                    required
                                    type="text"
                                    name="last-name"
                                    id="last-name"
                                    autoComplete="family-name"
                                    className="block w-full rounded-xl border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-colors"
                                />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div className="sm:col-span-2">
                            <label htmlFor="email" className="block text-sm font-semibold leading-6 text-gray-200">
                                Email *
                            </label>
                            <div className="mt-2.5">
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    id="email"
                                    autoComplete="email"
                                    className="block w-full rounded-xl border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-colors"
                                />
                            </div>
                        </div>

                        {/* PHONE */}
                        <div className="sm:col-span-2">
                            <label htmlFor="phone-number" className="block text-sm font-semibold leading-6 text-gray-200">
                                Nomor Telepon
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="tel"
                                    name="phone-number"
                                    id="phone-number"
                                    autoComplete="tel"
                                    className="block w-full rounded-xl border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="message" className="block text-sm font-semibold leading-6 text-gray-200">
                                Pesan *
                            </label>
                            <div className="mt-2.5">
                                <textarea
                                    required
                                    name="message"
                                    id="message"
                                    rows={4}
                                    className="block w-full rounded-xl border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-colors"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 flex justify-center">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 px-10 py-3 text-center text-sm font-bold text-white shadow-lg hover:shadow-indigo-500/30 hover:scale-105 hover:from-indigo-400 hover:to-purple-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Mengirim...' : 'Kirim Pesan'}
                            {!isLoading && <Send className="w-4 h-4" />}
                        </button>
                    </div>

                    {status === 'success' && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-6 p-4 rounded-xl bg-green-500/10 text-green-400 border border-green-500/20 text-sm text-center flex items-center justify-center gap-2"
                        >
                            <CheckCircle2 className="w-5 h-5" />
                            Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda.
                        </motion.div>
                    )}

                    {status === 'error' && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-6 p-4 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 text-sm text-center flex items-center justify-center gap-2"
                        >
                            <AlertCircle className="w-5 h-5" />
                            Maaf, terjadi kesalahan saat mengirim pesan. Silakan coba lagi.
                        </motion.div>
                    )}
                </motion.form>
            </div>
        </section>
    )
}
