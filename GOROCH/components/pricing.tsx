"use client"

import { Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const pricingCategories = [
  {
    title: "KRA Services",
    color: "border-t-blue-500",
    items: [
      { service: "KRA PIN Registration", price: "KES 300" },
      { service: "KRA PIN Certificate", price: "KES 150" },
      { service: "KRA Email Change", price: "KES 300" },
      { service: "KRA Obligation Removal", price: "KES 500" },
      { service: "KRA Password Reset", price: "KES 200" },
    ],
  },
  {
    title: "NTSA Services",
    color: "border-t-green-500",
    items: [
      { service: "DL Application", price: "KES 500" },
      { service: "DL Renewal", price: "KES 400" },
      { service: "Vehicle Search", price: "KES 200" },
      { service: "Logbook Search", price: "KES 300" },
      { service: "DL Status Check", price: "KES 100" },
    ],
  },
  {
    title: "eCitizen Services",
    color: "border-t-yellow-500",
    items: [
      { service: "Account Creation", price: "KES 200" },
      { service: "Mobile/Email Update", price: "KES 300" },
      { service: "Password Reset", price: "KES 150" },
      { service: "Account Recovery", price: "KES 400" },
    ],
  },
  {
    title: "IT Services",
    color: "border-t-purple-500",
    items: [
      { service: "MS Office Installation", price: "KES 1,500" },
      { service: "Antivirus Installation", price: "KES 1,000" },
      { service: "OS Installation", price: "KES 2,000" },
      { service: "Software Troubleshooting", price: "From KES 500" },
      { service: "Virus Removal", price: "KES 1,000" },
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Transparent <span className="text-secondary">Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Affordable rates for all services. No hidden charges. Pay via M-Pesa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingCategories.map((category) => (
            <Card key={category.title} className={`border-t-4 ${category.color}`}>
              <CardHeader>
                <CardTitle className="text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {category.items.map((item) => (
                    <li key={item.service} className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                        <span className="text-sm text-foreground">{item.service}</span>
                      </div>
                      <span className="text-sm font-semibold text-secondary whitespace-nowrap">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-muted-foreground mb-4">
            Need a service not listed? Contact us for a custom quote.
          </p>
          <Link
            href="https://wa.me/254792993358?text=Hello%20Goroch%20Tech%20Solutions%2C%20I%20need%20a%20quote%20for..."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white">
              Get Custom Quote
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
