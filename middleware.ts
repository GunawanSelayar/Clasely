import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
    function middleware(req) {
        // Logic tambahan jika perlu (misal validasi role spesifik per path)
        return NextResponse.next()
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token // Hanya izinkan jika ada token (sudah login)
        },
        pages: {
            signIn: "/admin/login",
        },
    }
)

export const config = {
    matcher: ["/admin/dashboard/:path*", "/admin/profile/:path*", "/admin/services/:path*", "/admin/portfolio/:path*", "/admin/messages/:path*"]
}
