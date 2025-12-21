"use client"

import { motion } from "framer-motion"
import { Facebook, Instagram, Linkedin } from "lucide-react"
import { AnimatedButton } from "./animated-button"
import { ScrollReveal } from "./animated-container"

const socialLinks = [
  {
    name: "Facebook",
    icon: Facebook,
    href: "#",
    color: "hover:bg-blue-600 hover:text-white",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "#",
    color: "hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 hover:text-white",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "#",
    color: "hover:bg-blue-700 hover:text-white",
  },
]

export function FollowUs() {
  return (
    <section className="bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <ScrollReveal animation="fade">
          <div className="flex flex-col items-center gap-6">
            <h3 className="text-2xl font-semibold text-center">Suivez-nous sur les réseaux sociaux</h3>

            <div className="flex flex-wrap justify-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.div
                  key={social.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <AnimatedButton
                    variant="outline"
                    className={`gap-2 transition-all duration-300 ${social.color}`}
                    asChild
                  >
                    <a href={social.href} title={social.name} target="_blank" rel="noopener noreferrer">
                      <social.icon className="h-5 w-5" />
                      {social.name}
                    </a>
                  </AnimatedButton>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
