"use client"

import { useEffect, useRef } from "react"

const services = [
  "KRA PIN Registration",
  "KRA Email Change",
  "KRA PIN Certificate",
  "NTSA DL Application",
  "Vehicle Search",
  "eCitizen Services",
  "Software Installation",
  "PC Repairs",
  "Laptop Sales",
  "Desktop Computers",
  "Virus Removal",
  "OS Installation",
]

export function ServicesMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const marquee = marqueeRef.current
    if (!marquee) return

    let animationId: number
    let position = 0
    const speed = 0.5

    const animate = () => {
      position -= speed
      if (marquee.firstElementChild && position <= -marquee.firstElementChild.clientWidth) {
        position = 0
      }
      marquee.style.transform = `translateX(${position}px)`
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <div className="bg-gradient-to-r from-primary to-secondary py-3 overflow-hidden">
      <div ref={marqueeRef} className="flex whitespace-nowrap">
        {[...services, ...services].map((service, index) => (
          <span
            key={index}
            className="inline-flex items-center px-4 text-white text-sm font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-white/50 mr-3" />
            {service}
          </span>
        ))}
      </div>
    </div>
  )
}
