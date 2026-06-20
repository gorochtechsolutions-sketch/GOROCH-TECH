"use client"

import { Shield, Clock, Users, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Secure & Confidential",
    description: "Your documents and data are handled with utmost security and privacy.",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Most services completed within minutes. No long waits or queues.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Experienced professionals who know the systems inside out.",
  },
  {
    icon: Award,
    title: "Trusted Service",
    description: "500+ satisfied clients across Kenya trust us with their needs.",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              About <span className="text-primary">Goroch</span>{" "}
              <span className="text-secondary">Tech Solutions</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Goroch Tech Solutions is your one-stop shop for all government portal services 
                and IT solutions in Kenya. We understand the frustration of navigating complex 
                government websites and long queues at service centers.
              </p>
              <p>
                That&apos;s why we offer convenient, fast, and affordable services right from the 
                comfort of your home or office. Whether you need a KRA PIN, driving licence 
                services, or professional IT support, we&apos;ve got you covered.
              </p>
              <p>
                Our team of experts handles everything for you, ensuring accurate and timely 
                delivery of all services. We also specialize in computer repairs, software 
                installation (done remotely), and sales of quality laptops and desktops.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-6 rounded-xl border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
