const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 relative z-10">
            <div className="max-w-7xl mx-auto py-10 px-6 sm:px-8 lg:px-10">
                <div className="md:flex md:items-center md:justify-between">
                    <div className="flex justify-center md:order-2">
                        <p className="text-center text-sm text-gray-500">
                            &copy; {new Date().getFullYear()} Clasely Services. All rights reserved.
                        </p>
                    </div>
                    <div className="mt-4 md:mt-0 md:order-1 flex items-center justify-center md:justify-start gap-2">
                        <div className="w-5 h-5 rounded bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-[10px] text-white font-bold">C</div>
                        <p className="text-center text-sm font-medium text-gray-400">
                            Profesionalisme & Integritas.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer

