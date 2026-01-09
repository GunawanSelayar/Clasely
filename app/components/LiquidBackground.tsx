"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { useRef } from "react"

export default function LiquidBackground() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"]
    })

    // Use spring physics for smoother parallax feel
    const springConfig = { stiffness: 50, damping: 20, mass: 1 }

    // Parallax transforms with spring smoothing
    const y1 = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "50%"]), springConfig)
    const y2 = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]), springConfig)
    const y3 = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "20%"]), springConfig)
    const scale1 = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 1]), springConfig)

    return (
        <div ref={ref} className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-black">

            {/* Subtle Gradient Base */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-indigo-950/20" />

            {/* Dark noise overlay for texture - reduced opacity for elegance */}
            <div className="absolute inset-0 opacity-[0.15] z-10 mix-blend-overlay"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.5\'/%3E%3C/svg%3E")' }}
            />

            {/* Blob 1 - Main Indigo/Violet - Top Left */}
            <motion.div
                style={{ y: y1, scale: scale1 }}
                animate={{
                    x: [0, 30, 0],
                    opacity: [0.3, 0.5, 0.3],
                    scale: [1, 1.1, 1]
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-violet-600 rounded-full mix-blend-screen filter blur-[120px] opacity-30"
            />

            {/* Blob 2 - Cyan/Teal - Center Right */}
            <motion.div
                style={{ y: y2 }}
                animate={{
                    x: [0, -30, 0],
                    opacity: [0.2, 0.4, 0.2],
                    scale: [1, 1.2, 1]
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute top-[10%] right-[-10%] w-[60vw] h-[60vw] bg-cyan-900 rounded-full mix-blend-screen filter blur-[130px] opacity-20"
            />

            {/* Blob 3 - Deep Purple - Bottom Left */}
            <motion.div
                style={{ y: y3 }}
                animate={{
                    x: [0, 40, 0],
                    opacity: [0.2, 0.5, 0.2],
                    scale: [1, 1.15, 1]
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 5
                }}
                className="absolute bottom-[-10%] left-[10%] w-[60vw] h-[60vw] bg-indigo-800 rounded-full mix-blend-screen filter blur-[140px] opacity-30"
            />

            {/* Blob 4 - Accent Pink/Rose - Floating center rarely */}
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.2, 0.1],
                    x: [0, -20, 0]
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-[30%] left-[30%] w-[50vw] h-[50vw] bg-fuchsia-900 rounded-full mix-blend-screen filter blur-[150px] opacity-20"
            />

        </div>
    )
}
