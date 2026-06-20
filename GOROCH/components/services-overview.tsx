"use client"

import { useState } from "react"
import { FileText, Car, Globe, Laptop, Wrench, ShoppingBag, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { ServiceModal } from "./service-modal"

const serviceCategories = [
  {
    icon: FileText,
    title: "KRA Services",
    description: "PIN certificates, email changes, obligation removal & more",
    color: "bg-blue-100 text-blue-600",
    services: [
      {
        name: "KRA PIN Registration",
        price: "KES 300",
        description: "Get your KRA PIN certificate quickly and easily.",
        requirements: [
          "Copy of National ID (both sides)",
          "Passport photo",
          "Valid phone number",
          "Valid email address",
        ],
        procedure: [
          "Provide your National ID copy and passport photo",
          "We create your iTax account",
          "We register your KRA PIN",
          "You receive your PIN certificate via email/WhatsApp",
        ],
        deliveryTime: "5-10 minutes",
      },
      {
        name: "KRA PIN Certificate",
        price: "KES 150",
        description: "Retrieve your existing KRA PIN certificate.",
        requirements: [
          "KRA PIN number or National ID number",
          "Access to registered email or phone",
        ],
        procedure: [
          "Provide your KRA PIN or ID number",
          "We access your iTax account",
          "Certificate is downloaded and sent to you",
        ],
        deliveryTime: "5 minutes",
      },
      {
        name: "KRA Email Change",
        price: "KES 300",
        description: "Change the email address linked to your KRA iTax account.",
        requirements: [
          "National ID copy",
          "Current KRA PIN",
          "New email address",
          "Access to new email for verification",
        ],
        procedure: [
          "Submit your ID and new email details",
          "We initiate the email change request",
          "KRA sends verification to new email",
          "Change is confirmed and updated",
        ],
        deliveryTime: "10-30 minutes",
      },
      {
        name: "KRA Obligation Removal",
        price: "KES 500",
        description: "Remove unnecessary tax obligations from your KRA profile.",
        requirements: [
          "KRA PIN number",
          "National ID copy",
          "Details of obligations to remove",
        ],
        procedure: [
          "Review your current obligations",
          "Identify obligations for removal",
          "Submit removal request to KRA",
          "Confirm successful removal",
        ],
        deliveryTime: "1-3 hours",
      },
    ],
  },
  {
    icon: Car,
    title: "NTSA Services",
    description: "Driving licences, vehicle search, DL recovery & fixes",
    color: "bg-green-100 text-green-600",
    services: [
      {
        name: "Driving Licence Application",
        price: "KES 500",
        description: "Apply for a new driving licence.",
        requirements: [
          "National ID copy",
          "Passport photos (2)",
          "Medical certificate from approved doctor",
          "Driving school certificate",
        ],
        procedure: [
          "Submit all required documents",
          "We create your NTSA TIMS account",
          "Application is submitted online",
          "You receive appointment date for biometrics",
        ],
        deliveryTime: "Same day application",
      },
      {
        name: "DL Renewal",
        price: "KES 400",
        description: "Renew your expired driving licence.",
        requirements: [
          "Current/expired DL number",
          "National ID copy",
          "Passport photo",
        ],
        procedure: [
          "Provide DL and ID details",
          "We process renewal on TIMS",
          "Payment is processed",
          "New DL is dispatched to your location",
        ],
        deliveryTime: "1-2 days",
      },
      {
        name: "Vehicle Search",
        price: "KES 200",
        description: "Search vehicle details and ownership information.",
        requirements: [
          "Vehicle registration number",
        ],
        procedure: [
          "Provide registration number",
          "We search NTSA database",
          "Full vehicle details report provided",
        ],
        deliveryTime: "5 minutes",
      },
      {
        name: "Logbook Search",
        price: "KES 300",
        description: "Get detailed logbook information for any vehicle.",
        requirements: [
          "Vehicle registration number",
          "Purpose of search",
        ],
        procedure: [
          "Submit vehicle registration",
          "We access NTSA logbook records",
          "Comprehensive report provided",
        ],
        deliveryTime: "10 minutes",
      },
    ],
  },
  {
    icon: Globe,
    title: "eCitizen Services",
    description: "Account recovery, mobile & email updates",
    color: "bg-yellow-100 text-yellow-600",
    services: [
      {
        name: "eCitizen Account Creation",
        price: "KES 200",
        description: "Create a new eCitizen account.",
        requirements: [
          "National ID number",
          "Valid email address",
          "Phone number",
        ],
        procedure: [
          "Provide your personal details",
          "We create your eCitizen account",
          "Account credentials sent to you",
        ],
        deliveryTime: "10 minutes",
      },
      {
        name: "eCitizen Mobile/Email Update",
        price: "KES 300",
        description: "Update your phone number or email on eCitizen.",
        requirements: [
          "National ID copy",
          "New phone number or email",
          "eCitizen account details",
        ],
        procedure: [
          "Submit update request with new details",
          "We process the change",
          "Verification sent to new contact",
          "Update confirmed",
        ],
        deliveryTime: "15-30 minutes",
      },
      {
        name: "eCitizen Password Reset",
        price: "KES 150",
        description: "Reset your eCitizen account password.",
        requirements: [
          "National ID number",
          "Access to registered email/phone",
        ],
        procedure: [
          "Verify your identity",
          "We initiate password reset",
          "New password sent to you",
        ],
        deliveryTime: "5-10 minutes",
      },
    ],
  },
  {
    icon: Laptop,
    title: "Software Installation",
    description: "Remote software installation for all your needs",
    color: "bg-purple-100 text-purple-600",
    services: [
      {
        name: "Microsoft Office Installation",
        price: "KES 1,500",
        description: "Full Microsoft Office suite installation.",
        requirements: [
          "Working computer with internet",
          "Remote access permission (TeamViewer/AnyDesk)",
        ],
        procedure: [
          "Download and install remote access software",
          "Share access credentials with us",
          "We install and activate MS Office",
          "Verify all applications work correctly",
        ],
        deliveryTime: "30-45 minutes",
      },
      {
        name: "Antivirus Installation",
        price: "KES 1,000",
        description: "Premium antivirus software installation.",
        requirements: [
          "Working computer",
          "Internet connection",
          "Remote access",
        ],
        procedure: [
          "Connect via remote access",
          "Remove existing antivirus (if any)",
          "Install premium antivirus",
          "Run initial scan and configure settings",
        ],
        deliveryTime: "20-30 minutes",
      },
      {
        name: "Operating System Installation",
        price: "KES 2,000",
        description: "Fresh Windows installation and setup.",
        requirements: [
          "Computer/Laptop",
          "Backup of important files",
          "Windows license (optional - we can provide)",
        ],
        procedure: [
          "Backup your important data",
          "Create bootable installation media",
          "Install fresh Windows OS",
          "Install drivers and basic software",
        ],
        deliveryTime: "1-2 hours",
      },
      {
        name: "Software Troubleshooting",
        price: "KES 500",
        description: "Fix software issues and errors remotely.",
        requirements: [
          "Description of the problem",
          "Remote access to computer",
        ],
        procedure: [
          "Describe your issue",
          "We connect and diagnose",
          "Fix the problem",
          "Verify everything works",
        ],
        deliveryTime: "15-60 minutes",
      },
    ],
  },
  {
    icon: Wrench,
    title: "PC Repairs",
    description: "Hardware repairs, upgrades & maintenance",
    color: "bg-red-100 text-red-600",
    services: [
      {
        name: "Computer Diagnosis",
        price: "KES 500",
        description: "Full diagnostic check of your computer.",
        requirements: [
          "Bring your computer to our location",
          "Description of issues",
        ],
        procedure: [
          "Physical inspection of hardware",
          "Run diagnostic tests",
          "Identify all issues",
          "Provide repair quotation",
        ],
        deliveryTime: "1-2 hours",
      },
      {
        name: "Virus Removal",
        price: "KES 1,000",
        description: "Complete malware and virus removal.",
        requirements: [
          "Infected computer",
          "Remote or physical access",
        ],
        procedure: [
          "Boot in safe mode",
          "Run multiple antimalware scans",
          "Remove all threats",
          "Install protection software",
        ],
        deliveryTime: "1-3 hours",
      },
      {
        name: "Hardware Upgrade",
        price: "From KES 500",
        description: "RAM, SSD, and other hardware upgrades.",
        requirements: [
          "Computer specifications",
          "Upgrade requirements",
        ],
        procedure: [
          "Assess current hardware",
          "Recommend upgrades",
          "Source components",
          "Install and test",
        ],
        deliveryTime: "Same day",
      },
      {
        name: "Screen Replacement",
        price: "From KES 3,000",
        description: "Laptop screen replacement service.",
        requirements: [
          "Laptop model details",
          "Type of damage",
        ],
        procedure: [
          "Diagnose screen issue",
          "Order compatible screen",
          "Professional replacement",
          "Quality testing",
        ],
        deliveryTime: "1-3 days",
      },
    ],
  },
  {
    icon: ShoppingBag,
    title: "Laptops & Desktops",
    description: "Quality laptops and desktop computers for sale",
    color: "bg-indigo-100 text-indigo-600",
    services: [
      {
        name: "Refurbished Laptops",
        price: "From KES 15,000",
        description: "Quality refurbished laptops with warranty.",
        requirements: [
          "Your budget range",
          "Usage requirements (office, gaming, etc.)",
        ],
        procedure: [
          "Discuss your needs and budget",
          "We recommend suitable options",
          "Inspect and test before purchase",
          "30-day warranty included",
        ],
        deliveryTime: "Same day pickup or delivery",
      },
      {
        name: "New Laptops",
        price: "From KES 35,000",
        description: "Brand new laptops from top brands.",
        requirements: [
          "Budget and specifications",
          "Preferred brand (HP, Dell, Lenovo, etc.)",
        ],
        procedure: [
          "Consultation on needs",
          "Check available stock",
          "Place order if not in stock",
          "Setup and delivery",
        ],
        deliveryTime: "Same day to 3 days",
      },
      {
        name: "Desktop Computers",
        price: "From KES 20,000",
        description: "Complete desktop setups for home or office.",
        requirements: [
          "Space available",
          "Usage requirements",
        ],
        procedure: [
          "Assess your needs",
          "Configure appropriate specs",
          "Assemble/source computer",
          "Delivery and setup",
        ],
        deliveryTime: "1-5 days",
      },
      {
        name: "Computer Accessories",
        price: "Various",
        description: "Keyboards, mice, monitors, and more.",
        requirements: [
          "Accessory type needed",
          "Compatibility requirements",
        ],
        procedure: [
          "Browse our catalog",
          "Check compatibility",
          "Purchase and pickup/delivery",
        ],
        deliveryTime: "Same day",
      },
    ],
  },
]

export function ServicesOverview() {
  const [selectedCategory, setSelectedCategory] = useState<typeof serviceCategories[0] | null>(null)
  const [selectedService, setSelectedService] = useState<typeof serviceCategories[0]["services"][0] | null>(null)

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Expert assistance across all major Kenyan government portals and comprehensive IT solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCategories.map((category) => (
            <Card
              key={category.title}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50"
              onClick={() => setSelectedCategory(category)}
            >
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center mb-4`}>
                  <category.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{category.title}</h3>
                <p className="text-muted-foreground mb-4">{category.description}</p>
                <div className="flex items-center text-primary font-medium">
                  View Services
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Category Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-border sticky top-0 bg-white rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${selectedCategory.color} flex items-center justify-center`}>
                    <selectedCategory.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-semibold">{selectedCategory.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <span className="sr-only">Close</span>
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {selectedCategory.services.map((service) => (
                <div
                  key={service.name}
                  className="p-4 border border-border rounded-xl hover:border-primary/50 cursor-pointer transition-all"
                  onClick={() => {
                    setSelectedService(service)
                    setSelectedCategory(null)
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{service.name}</h4>
                    <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Service Detail Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  )
}
