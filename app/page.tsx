import Link from "next/link"
import { prisma } from "@/lib/prisma"
import PortfolioSlider from "@/app/components/PortfolioSlider"

export default async function Home() {
  const portfolioItems = await prisma.portfolio.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      client: true,
      imageUrl: true,
      description: true,
    },
  })

  return (
    <main className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        {/* grid background */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #fff 1px, transparent 1px),
              linear-gradient(to bottom, #fff 1px, transparent 1px)
            `,
            backgroundSize: "6rem 6rem",
          }}
        />

        <div className="mx-auto max-w-7xl px-6 py-12 lg:grid lg:grid-cols-2 lg:gap-20">

          {/* LEFT */}
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm mb-6 hover:bg-white hover:text-black transition">
              <span className="h-2 w-2 rounded-full bg-white" />
              Digital Solution Partner
            </span>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Solusi Digital
              <span className="block mt-1 text-gray-400">
                untuk Bisnis Modern
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-gray-400">
              Kami membantu UMKM & perusahaan membangun website dan sistem digital
              yang profesional, cepat, dan efisien.
            </p>

            <div className="mt-8 flex gap-5">
              <Link
                href="/contact"
                className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black hover:bg-gray-200 transition"
              >
                Konsultasi Gratis
              </Link>

              <Link
                href="/services"
                className="text-sm font-semibold text-gray-300 flex items-center gap-2 hover:gap-3 transition-all"
              >
                Lihat Layanan →
              </Link>
            </div>

            {/* STATS */}
            <div className="mt-10 flex gap-10 text-sm">
              {[
                { value: "4+", label: "Tahun Pengalaman" },
                { value: "50+", label: "Proyek Selesai" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 hover:translate-x-1 transition"
                >
                  <div className="h-11 w-11 rounded-full bg-white text-black flex items-center justify-center font-bold">
                    {item.value}
                  </div>
                  <span className="text-gray-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT – SLIDER */}
          <div className="hidden lg:flex items-center justify-center h-[420px] animate-fade-in">
            <div
              className="
                relative w-full max-w-lg
                rounded-3xl
                bg-black
                p-3
                ring-1 ring-white/10
                shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)]
              "
            >
              <div className="overflow-hidden rounded-2xl bg-white">
                <PortfolioSlider items={portfolioItems} />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="relative py-16">
        {/* subtle glow */}
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">

          {/* Heading */}
          <div className="max-w-xl mb-10">
            <h2 className="text-sm uppercase tracking-widest text-gray-400">
              Kenapa Clasely
            </h2>
            <p className="mt-2 text-3xl font-bold">
              Partner Digital Terpercaya
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "Harga Transparan",
                desc: "Tanpa biaya tersembunyi. Semua jelas sejak awal kerja sama.",
                icon: "💰"
              },
              {
                title: "Tim Berpengalaman",
                desc: "Ditangani oleh tim profesional dengan standar industri.",
                icon: "👨‍💻"
              },
              {
                title: "Proses Terukur",
                desc: "Timeline jelas, progres bisa dipantau setiap tahap.",
                icon: "📈"
              },
              {
                title: "Support Responsif",
                desc: "Kami siap membantu kapan pun Anda membutuhkan.",
                icon: "🤝"
              },
            ].map((item) => (
              <div
                key={item.title}
                className="
                  group rounded-2xl bg-white/5 p-6 text-white
                  ring-1 ring-white/10
                  transition-all duration-300
                  hover:-translate-y-1 hover:bg-white/10 hover:shadow-[0_20px_40px_-15px_rgba(255,255,255,0.05)]
                "
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 ring-1 ring-indigo-500/50 group-hover:bg-indigo-500 group-hover:text-white transition-colors text-lg">
                  {item.icon}
                </div>

                <h3 className="text-lg font-bold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold">
            Siap Mengembangkan Bisnis Anda?
          </h2>
          <p className="mt-4 text-gray-400">
            Konsultasikan kebutuhan digital Anda bersama tim kami.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-black hover:scale-105 transition"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>

    </main>
  )
}
