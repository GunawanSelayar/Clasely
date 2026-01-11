import { supabase } from "@/lib/supabase"
import MessageList from './MessageList'

export const dynamic = 'force-dynamic'

async function getMessages() {
    try {
        const { data: messages } = await supabase
            .from('Message')
            .select('*')
            .order('createdAt', { ascending: false })

        return messages || []
    } catch (error) {
        console.error('Failed to fetch messages:', error)
        return []
    }
}

export default async function Messages() {
    const messages = await getMessages()

    return (
        <div>
            <div className="md:flex md:items-center md:justify-between mb-8">
                <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-bold leading-7 text-white sm:truncate sm:text-3xl sm:tracking-tight">
                        Pesan Masuk
                    </h2>
                </div>
            </div>

            <div className="bg-gray-900 shadow-xl sm:rounded-2xl border border-white/5 overflow-hidden">
                <MessageList initialMessages={messages} />
            </div>
        </div>
    )
}
