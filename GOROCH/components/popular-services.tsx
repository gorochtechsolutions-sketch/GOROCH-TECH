"use client"

import { FileText, Search, FileCheck, Building2, Globe2, Scissors, Calendar, CreditCard, Car, ClipboardList, RefreshCw, HelpCircle, Archive, UserSearch, Truck, Smartphone, HeartPulse, Shield, GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const popularServices = [
  {
    icon: FileText,
    name: "KRA PIN Registration",
    description: "Get your KRA PIN certificate",
    price: "KES 300",
    category: "KRA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20KRA%20PIN%20Registration%20service"
  },
  {
    icon: Search,
    name: "KRA Email Retrieval",
    description: "Retrieve your iTax email address",
    price: "KES 200",
    category: "KRA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20KRA%20Email%20Retrieval%20service"
  },
  {
    icon: FileCheck,
    name: "KRA PIN Certificate",
    description: "Download your PIN certificate",
    price: "KES 150",
    category: "KRA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20KRA%20PIN%20Certificate%20service"
  },
  {
    icon: Building2,
    name: "Company KRA PIN",
    description: "Company/Chama PIN approval",
    price: "KES 1,500",
    category: "KRA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20Company%20KRA%20PIN%20service"
  },
  {
    icon: Globe2,
    name: "Foreigner KRA PIN",
    description: "KRA PIN for non-citizens",
    price: "KES 500",
    category: "KRA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20Foreigner%20KRA%20PIN%20service"
  },
  {
    icon: Scissors,
    name: "Obligation Removal",
    description: "Remove tax obligations",
    price: "KES 500",
    category: "KRA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20KRA%20Obligation%20Removal%20service"
  },
  {
    icon: Calendar,
    name: "KRA DOB Fix",
    description: "Fix date of birth mismatch",
    price: "KES 500",
    category: "KRA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20KRA%20DOB%20Fix%20service"
  },
  {
    icon: CreditCard,
    name: "SmartDL to 1-Year",
    description: "Convert to 1-year licence",
    price: "KES 600",
    category: "NTSA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20SmartDL%20to%201-Year%20conversion"
  },
  {
    icon: ClipboardList,
    name: "Interim to 1-Year DL",
    description: "Upgrade interim licence",
    price: "KES 600",
    category: "NTSA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20Interim%20to%201-Year%20DL%20service"
  },
  {
    icon: Car,
    name: "Vehicle Search",
    description: "Search vehicle details",
    price: "KES 200",
    category: "NTSA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20Vehicle%20Search%20service"
  },
  {
    icon: RefreshCw,
    name: "Foreigner DL Conversion",
    description: "Convert foreign licence",
    price: "KES 800",
    category: "NTSA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20Foreigner%20DL%20Conversion%20service"
  },
  {
    icon: HelpCircle,
    name: "DL Not Found Fix",
    description: "Fix NTSA DL issues",
    price: "KES 400",
    category: "NTSA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20DL%20Not%20Found%20Fix%20service"
  },
  {
    icon: Archive,
    name: "Archived DL Recovery",
    description: "Recover archived licence",
    price: "KES 500",
    category: "NTSA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20Archived%20DL%20Recovery%20service"
  },
  {
    icon: UserSearch,
    name: "Vehicle Owner Tracing",
    description: "Trace vehicle ownership",
    price: "KES 300",
    category: "NTSA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20Vehicle%20Owner%20Tracing%20service"
  },
  {
    icon: Truck,
    name: "Vehicle Dispatch Fix",
    description: "Fix dispatch issues",
    price: "KES 400",
    category: "NTSA",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20Vehicle%20Dispatch%20Fix%20service"
  },
  {
    icon: Smartphone,
    name: "eCitizen Update",
    description: "Mobile/Email update",
    price: "KES 300",
    category: "eCitizen",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20eCitizen%20Update%20service"
  },
  {
    icon: HeartPulse,
    name: "SHA Services",
    description: "Social health authority",
    price: "KES 300",
    category: "Other",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20SHA%20Services"
  },
  {
    icon: Shield,
    name: "NSSF Application",
    description: "NSSF registration",
    price: "KES 400",
    category: "Other",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20NSSF%20Application%20service"
  },
  {
    icon: GraduationCap,
    name: "HELB Services",
    description: "HELB portal assistance",
    price: "KES 300",
    category: "Other",
    whatsappLink: "https://wa.me/254792993358?text=Hello%2C%20I%20need%20HELB%20Services"
  },
]

export function PopularServices() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Most <span className="text-secondary">Popular</span> Services
          </h2>
          <p className="text-muted-foreground">
            What Kenyans are ordering the most right now
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {popularServices.slice(0, 12).map((service) => (
            <Link
              key={service.name}
              href={service.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="h-full hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors">
                      <service.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="px-2 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold">
                      {service.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs px-2 py-0.5 bg-muted rounded text-muted-foreground">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-foreground mb-1">{service.name}</h3>
                  <p className="text-xs text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
