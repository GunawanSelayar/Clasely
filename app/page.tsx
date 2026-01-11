import { supabase } from "@/lib/supabase"
import HeroSection from "./components/sections/HeroSection"
import AboutSection from "./components/sections/AboutSection"
import ServicesSection from "./components/sections/ServicesSection"
import PortfolioSection from "./components/sections/PortfolioSection"
import ContactSection from "./components/sections/ContactSection"
import WhyUsSection from "./components/sections/WhyUsSection"

// Force dynamic to ensure data is fresh
export const dynamic = 'force-dynamic'

async function getData() {
  const [
    { data: portfolioItems },
    { data: profile },
    { data: services },
    { data: allProjects }
  ] = await Promise.all([
    // Hero slider items (top 5 recent)
    supabase.from('Portfolio').select('id, title, client, imageUrl, description').order('createdAt', { ascending: false }).limit(5),
    // Company Profile
    supabase.from('CompanyProfile').select('*').single(),
    // Services
    supabase.from('Service').select('*'),
    // All Portfolio projects for grid
    supabase.from('Portfolio').select('*').order('createdAt', { ascending: false })
  ])

  return {
    portfolioItems: portfolioItems || [],
    profile: profile || null,
    services: services || [],
    allProjects: allProjects || []
  }
}

export default async function Home() {
  const { portfolioItems, profile, services, allProjects } = await getData()

  return (
    <main className="relative min-h-screen bg-black text-white scroll-smooth selection:bg-indigo-500 selection:text-white overflow-x-hidden">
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
