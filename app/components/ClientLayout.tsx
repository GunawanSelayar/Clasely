"use client"

import { usePathname } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    // Check if current path is admin
    const isAdmin = pathname?.startsWith("/admin")

    return (
        <>
            {!isAdmin && <Navbar />}

            {/* If admin, we don't add the top padding or Navbar */}
            <main className={`flex-1 ${!isAdmin ? "pt-20" : ""} relative z-10`}>
                {children}
            </main>

            {!isAdmin && <Footer />}
        </>
    )
}
