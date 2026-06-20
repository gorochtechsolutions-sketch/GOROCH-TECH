"use client"

import Link from "next/link"
import { ArrowRight, MessageCircle, Users, Clock, Shield, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { icon: Users, label: "500+ Clients Served" },
  { icon: Clock, label: "Fast Delivery" },
  { icon: Shield, label: "Data Protected" },
  { icon: CreditCard, label: "M-Pesa Payments" },
]

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-primary font-semibold text-sm">
                Kenya&apos;s Trusted IT & Government Services Partner
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              <span className="text-foreground">IT Solutions &</span>
              <br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Government Services
              </span>
              <br />
              <span className="text-foreground">Done For You</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              KRA, NTSA, eCitizen & more. PC Repairs, Software Installation, Laptop Sales. 
              No queues. No hassle. Results delivered fast.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#services">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary/80 hover:opacity-90 text-white">
                  View All Services
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link
                href="https://wa.me/254792993358?text=Hello%20Goroch%20Tech%20Solutions%2C%20I%20need%20assistance%20with..."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-secondary text-secondary hover:bg-secondary hover:text-white">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Us
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                  <span className="text-white font-bold text-lg">GT</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Goroch Tech Solutions</h3>
                  <p className="text-sm text-muted-foreground">Your IT Partner</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-primary/5 rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">Most Requested Today</p>
                  <p className="font-semibold text-foreground">KRA PIN Certificate — KES 300</p>
                  <p className="text-sm text-primary">Delivered in 5 min</p>
                </div>
                <div className="bg-secondary/5 rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">Popular Service</p>
                  <p className="font-semibold text-foreground">Remote Software Installation</p>
                  <p className="text-sm text-secondary">Fast & Reliable</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-secondary to-secondary/80 text-white px-4 py-2 rounded-lg shadow-lg">
              <span className="text-sm font-semibold">5-min delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
