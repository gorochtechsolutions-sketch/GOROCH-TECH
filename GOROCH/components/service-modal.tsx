"use client"

import Link from "next/link"
import { Clock, FileText, CheckCircle, MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Service {
  name: string
  price: string
  description: string
  requirements: string[]
  procedure: string[]
  deliveryTime: string
}

interface ServiceModalProps {
  service: Service
  onClose: () => void
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const whatsappMessage = encodeURIComponent(
    `Hello Goroch Tech Solutions, I'm interested in ${service.name} (${service.price}). Please assist me.`
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border sticky top-0 bg-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-foreground">{service.name}</h3>
              <div className="flex items-center gap-3 mt-1">
                <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-bold">
                  {service.price}
                </span>
                <span className="flex items-center text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 mr-1" />
                  {service.deliveryTime}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <p className="text-muted-foreground">{service.description}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-primary" />
              <h4 className="font-semibold text-foreground">Requirements</h4>
            </div>
            <ul className="space-y-2">
              {service.requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-secondary" />
              <h4 className="font-semibold text-foreground">Procedure</h4>
            </div>
            <ol className="space-y-3">
              {service.procedure.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm flex items-center justify-center font-medium">
                    {index + 1}
                  </span>
                  <span className="text-muted-foreground pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-4 border-t border-border space-y-3">
            <Link
              href={`https://wa.me/254792993358?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                <MessageCircle className="w-4 h-4 mr-2" />
                Order via WhatsApp (0792 993 358)
              </Button>
            </Link>
            <Link
              href={`https://wa.me/254757591738?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50">
                <MessageCircle className="w-4 h-4 mr-2" />
                Alternative: 0757 591 738
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
