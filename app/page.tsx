import { prisma } from "@/lib/prisma"
import LiquidBackground from "@/app/components/LiquidBackground"
import HeroSection from "./components/sections/HeroSection"
import AboutSection from "./components/sections/AboutSection"
import ServicesSection from "./components/sections/ServicesSection"
import PortfolioSection from "./components/sections/PortfolioSection"
import ContactSection from "./components/sections/ContactSection"
import WhyUsSection from "./components/sections/WhyUsSection"

// Force dynamic to ensure data is fresh
export const dynamic = 'force-dynamic'

async function getData() {
  const [portfolioItems, profile, services, allProjects] = await Promise.all([
    // Hero slider items (top 5 recent)
    prisma.portfolio.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        client: true,
        imageUrl: true,
        description: true,
      },
    }),
    // Company Profile
    prisma.companyProfile.findFirst(),
    // Services
    prisma.service.findMany(),
    // All Portfolio projects for grid
    prisma.portfolio.findMany({
      orderBy: { createdAt: "desc" }
    })
  ])

  return { portfolioItems, profile, services, allProjects }
}

export default async function Home() {
  const { portfolioItems, profile, services, allProjects } = await getData()

  return (
    <main className="relative min-h-screen bg-black text-white scroll-smooth selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      <LiquidBackground />
      <div className="relative z-10">
        <HeroSection portfolioItems={portfolioItems} />
        <WhyUsSection />
        <AboutSection profile={profile} />
        <ServicesSection services={services} />
        <PortfolioSection projects={allProjects} />
        <ContactSection />
      </div>
    </main>
  )
}
