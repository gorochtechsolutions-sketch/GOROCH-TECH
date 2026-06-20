"use client"

import { MessageCircle, Send, Clock, CheckCircle } from "lucide-react"

const steps = [
  {
    number: 1,
    icon: MessageCircle,
    title: "Contact Us",
    description: "Reach out via WhatsApp or email with your service request",
  },
  {
    number: 2,
    icon: Send,
    title: "Send Documents",
    description: "Share required documents securely via WhatsApp",
  },
  {
    number: 3,
    icon: Clock,
    title: "We Process",
    description: "Our experts handle everything quickly and professionally",
  },
  {
    number: 4,
    icon: CheckCircle,
    title: "Receive Results",
    description: "Get your documents/service delivered to you",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Simple, fast, and secure process to get your services done
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-primary/30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
