import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ServicesMarquee } from "@/components/services-marquee"
import { ServicesOverview } from "@/components/services-overview"
import { PopularServices } from "@/components/popular-services"
import { HowItWorks } from "@/components/how-it-works"
import { Pricing } from "@/components/pricing"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ServicesMarquee />
      <ServicesOverview />
      <PopularServices />
      <HowItWorks />
      <Pricing />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
