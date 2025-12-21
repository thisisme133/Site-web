"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Mail, Phone, ArrowUp } from "lucide-react"
import { AnimatedButton } from "./animated-button"
import { ScrollReveal } from "./animated-container"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="border-t bg-muted/50 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <ScrollReveal animation="slide-up">
            <div className="space-y-4">
              <Link href="/" className="group">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex flex-col text-2xl font-bold"
                >
                  <span className="leading-tight group-hover:text-primary transition-colors">
                    LES PETITS
                  </span>
                  <span className="leading-tight group-hover:text-primary transition-colors">
                    BERGERS
                  </span>
                </motion.div>
              </Link>
              <p className="text-sm text-muted-foreground max-w-md">
                Les Petits Bergers - Comportementaliste canin et garde d'animaux de compagnie à
                Coole. Interventions à domicile dans la Marne (51), Haute-Marne (52) et les
                Ardennes (08). ACACED 2025.
              </p>
            </div>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal animation="slide-up" className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <ul className="space-y-3">
              <li>
                <motion.a
                  href="tel:0123456789"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <Phone className="h-4 w-4" />
                  01 23 45 67 89
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="mailto:contact@lespetitsbergers.fr"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <Mail className="h-4 w-4" />
                  contact@lespetitsbergers.fr
                </motion.a>
              </li>
            </ul>
          </ScrollReveal>

          {/* Links */}
          <ScrollReveal animation="slide-up" className="space-y-4">
            <h3 className="text-lg font-semibold">Informations légales</h3>
            <ul className="space-y-3">
              <li>
                <motion.a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ x: 4 }}
                >
                  Mentions légales
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ x: 4 }}
                >
                  Données personnelles
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ x: 4 }}
                >
                  Accessibilité : non conforme
                </motion.a>
              </li>
            </ul>
          </ScrollReveal>
        </div>

        {/* Bottom */}
        <ScrollReveal animation="fade">
          <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Les Petits Bergers - Tous droits réservés
            </p>

            <AnimatedButton
              variant="ghost"
              size="icon"
              onClick={scrollToTop}
              title="Retour en haut"
              aria-label="Retour en haut de la page"
            >
              <ArrowUp className="h-5 w-5" />
            </AnimatedButton>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}
