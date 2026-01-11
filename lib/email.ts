import nodemailer from 'nodemailer'

export const sendResetEmail = async (email: string, token: string): Promise<{ success: boolean; error?: string }> => {
    // 1. Check Credentials
    console.log("Debug Env Keys:", Object.keys(process.env).filter(k => k.startsWith('SMTP')))

    if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
        console.error("❌ SMTP Credentials Missing! Please add SMTP_USER and SMTP_PASSWORD to your .env file.")
        return { success: false, error: "SMTP Credentials Missing in Server .env" }
    }

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
        },
    })

    const resetUrl = `${process.env.NEXTAUTH_URL}/admin/reset-password?token=${token}`

    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; border-radius: 10px; }
            .header { text-align: center; padding-bottom: 20px; border-bottom: 1px solid #e5e7eb; margin-bottom: 20px; }
            .button { display: inline-block; padding: 12px 24px; background-color: #4f46e5; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 20px 0; }
            .footer { text-align: center; font-size: 12px; color: #6b7280; margin-top: 30px; border-top: 1px solid #e5e7eb; padding-top: 20px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h2>Reset Password Admin</h2>
            </div>
            <p>Halo,</p>
            <p>Kami menerima permintaan untuk mereset password akun admin Anda. Klik tombol di bawah ini untuk membuat password baru:</p>
            
            <div style="text-align: center;">
                <a href="${resetUrl}" class="button">Reset Password</a>
            </div>
            
            <p>Atau copy-paste link berikut ke browser Anda:</p>
            <p style="word-break: break-all; color: #6b7280; font-size: 14px;">${resetUrl}</p>
            
            <p>Link ini akan kadaluarsa dalam 15 menit.</p>
            <p>Jika Anda tidak meminta reset password, abaikan email ini.</p>
            
            <div class="footer">
                &copy; ${new Date().getFullYear()} Clasely Admin Panel
            </div>
        </div>
    </body>
    </html>
    `

    try {
        await transporter.sendMail({
            from: `"Clasely Admin" <${process.env.SMTP_USER}>`,
            to: email,
            subject: 'Reset Password Admin - Clasely',
            html: html,
        })
        return { success: true }
    } catch (error: any) {
        console.error('Email error:', error)
        return { success: false, error: error.message || "Unknown Email Error" }
    }
}
