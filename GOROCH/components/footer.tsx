import Link from "next/link"
import { Phone, Mail } from "lucide-react"

const footerLinks = {
  services: [
    { label: "KRA Services", href: "#services" },
    { label: "NTSA Services", href: "#services" },
    { label: "eCitizen Services", href: "#services" },
    { label: "Software Installation", href: "#services" },
    { label: "PC Repairs", href: "#services" },
    { label: "Laptop Sales", href: "#services" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-1 mb-4">
              <span className="text-xl font-bold text-white">Goroch</span>
              <span className="text-xl font-bold text-secondary">Tech</span>
            </Link>
            <p className="text-white/70 text-sm mb-4">
              Your trusted partner for government services and IT solutions in Kenya.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Phone className="w-4 h-4" />
                <span>0792 993 358 / 0757 591 738</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Mail className="w-4 h-4" />
                <span>gorochtechsolutions@gmail.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Business Hours</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Monday - Friday: 8am - 8pm</li>
              <li>Saturday: 9am - 6pm</li>
              <li>Sunday: 10am - 4pm</li>
            </ul>
            <p className="mt-4 text-sm text-white/70">
              WhatsApp available 24/7 for inquiries
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/50">
          <p>© {new Date().getFullYear()} Goroch Tech Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
