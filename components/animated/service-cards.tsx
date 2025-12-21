"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { AnimatedCard, AnimatedCardContent, AnimatedCardHeader, AnimatedCardTitle } from "./animated-card"
import { StaggerContainer, StaggerItem } from "./animated-container"

interface ServiceCardsProps {
  onShowForm: (formType: "garde" | "comportementaliste") => void
}

const services = [
  {
    type: "garde" as const,
    title: "Garde d'animaux",
    description:
      "Confiez votre animal à un professionnel ACACED. Garde à domicile dans un environnement sécurisé et adapté.",
    image: "/dog-and-cat-pet-sitting-home.jpg",
    alt: "Garde d'animaux",
  },
  {
    type: "comportementaliste" as const,
    title: "Comportementaliste canin",
    description:
      "Consultations à domicile pour résoudre les troubles du comportement. Méthodes positives et bienveillantes.",
    image: "/dog-training-behavior-specialist.jpg",
    alt: "Comportementaliste canin",
  },
]

export function ServiceCards({ onShowForm }: ServiceCardsProps) {
  return (
    <div className="container mx-auto px-4 py-12">
      <StaggerContainer staggerDelay={0.2} className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {services.map((service) => (
          <StaggerItem key={service.type}>
            <motion.button
              onClick={() => onShowForm(service.type)}
              className="block w-full text-left group"
              whileHover="hover"
              initial="initial"
            >
              <AnimatedCard
                variant="outline"
                className="overflow-hidden h-full transition-all duration-300 group-hover:shadow-xl"
              >
                {/* Image */}
                <motion.div
                  variants={{
                    initial: { scale: 1 },
                    hover: { scale: 1.05 },
                  }}
                  transition={{ duration: 0.4 }}
                  className="relative aspect-video w-full overflow-hidden"
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Overlay on hover */}
                  <motion.div
                    variants={{
                      initial: { opacity: 0 },
                      hover: { opacity: 1 },
                    }}
                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                  />
                </motion.div>

                {/* Content */}
                <AnimatedCardContent className="p-6">
                  <AnimatedCardHeader className="mb-4">
                    <div className="flex items-center justify-between">
                      <AnimatedCardTitle className="text-xl">
                        {service.title}
                      </AnimatedCardTitle>
                      <motion.div
                        variants={{
                          initial: { x: 0 },
                          hover: { x: 5 },
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </motion.div>
                    </div>
                  </AnimatedCardHeader>
                  <p className="text-muted-foreground">{service.description}</p>
                </AnimatedCardContent>
              </AnimatedCard>
            </motion.button>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  )
}
