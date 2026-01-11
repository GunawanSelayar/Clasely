"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, Loader2, ArrowRight } from "lucide-react"

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")
    const [devToken, setDevToken] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        setMessage("")
        setDevToken("")

        try {
            const res = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            })
            const data = await res.json()

            if (res.ok) {
                setMessage(data.message)
                if (data.token) {
                    setDevToken(data.token)
                }
            } else {
                setError(data.error || "Gagal memproses permintaan")
            }
        } catch (err) {
            setError("Terjadi kesalahan sistem")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-black p-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black pointer-events-none" />

            <div className="w-full max-w-md relative z-10 transition-all">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 mb-4 ring-1 ring-white/10">
                            <Mail className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white">Lupa Password</h1>
                        <p className="text-gray-400 text-sm mt-2">Masukkan email untuk reset password</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg text-center">
                                {error}
                            </div>
                        )}
                        {message && (
                            <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-sm p-3 rounded-lg text-center">
                                {message}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 ml-1">Email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                placeholder="Email terdaftar"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || (!!message && !error)}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : "Kirim Link Reset"}
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <Link
                            href="/admin/login"
                            className="text-sm text-gray-400 hover:text-white transition-colors"
                        >
                            Kembali ke halaman login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
