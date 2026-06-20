"use client"

import Link from "next/link"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone / WhatsApp",
    details: ["0792 993 358", "0757 591 738"],
    action: "https://wa.me/254792993358",
    actionLabel: "Chat on WhatsApp",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["gorochtechsolutions@gmail.com"],
    action: "mailto:gorochtechsolutions@gmail.com",
    actionLabel: "Send Email",
  },
  {
    icon: MapPin,
    title: "Location",
    details: ["Kenya"],
    action: null,
    actionLabel: null,
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to get started? Contact us today and let us handle your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {contactInfo.map((info) => (
            <Card key={info.title} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">{info.title}</h3>
                {info.details.map((detail) => (
                  <p key={detail} className="text-muted-foreground">
                    {detail}
                  </p>
                ))}
                {info.action && (
                  <Link href={info.action} target="_blank" rel="noopener noreferrer" className="mt-4 block">
                    <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                      {info.actionLabel}
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Need Immediate Assistance?</h3>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            Our team is available to help you with all your service needs. 
            WhatsApp us now for quick support!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://wa.me/254792993358?text=Hello%20Goroch%20Tech%20Solutions%2C%20I%20need%20assistance%20with..."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp: 0792 993 358
              </Button>
            </Link>
            <Link
              href="https://wa.me/254757591738?text=Hello%20Goroch%20Tech%20Solutions%2C%20I%20need%20assistance%20with..."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <MessageCircle className="w-5 h-5 mr-2" />
                Alternative: 0757 591 738
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
