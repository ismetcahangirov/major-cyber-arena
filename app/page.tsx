import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import StatsBar from '@/components/StatsBar'
import FeaturesSection from '@/components/FeaturesSection'
import GamesSection from '@/components/GamesSection'
import VIPSection from '@/components/VIPSection'
import PricingSection from '@/components/PricingSection'
import LocationSection from '@/components/LocationSection'
import Footer from '@/components/Footer'
import "../app/globals.css";

export default function Home() {
  return (
    <main className="min-h-screen " style={{ background: '#09090E' }}>
      <Navbar />
      <HeroSection />
      <StatsBar />
      <FeaturesSection />
      <GamesSection />
      <VIPSection />
      <PricingSection />
      <LocationSection />
      <Footer />
    </main>
  )
}
