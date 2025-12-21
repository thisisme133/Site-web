"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Moon, Sun, Phone } from "lucide-react"
import { AnimatedButton } from "./animated-button"
import { cn } from "@/lib/utils"

interface HeaderProps {
  onShowForm?: (formType: "garde" | "comportementaliste") => void
}

export function Header({ onShowForm }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // Initialize theme
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null
    if (savedTheme) {
      setTheme(savedTheme)
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    }

    // Handle scroll effect
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  const menuItems = [
    { label: "Accueil", href: "/" },
    { label: "Agenda", href: "/#agenda" },
    ...(onShowForm
      ? [
          { label: "Demande de garde", onClick: () => onShowForm("garde") },
          { label: "Demande comportementaliste", onClick: () => onShowForm("comportementaliste") },
        ]
      : []),
    { label: "Suivre ma réservation", href: "/reservation" },
    { label: "Admin", href: "/admin" },
  ]

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={cn(
          "sticky top-0 z-50 w-full border-b transition-all duration-300",
          scrolled
            ? "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm"
            : "bg-background"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="flex flex-col"
              >
                <span className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                  LES PETITS
                </span>
                <span className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                  BERGERS
                </span>
              </motion.div>
            </Link>

            {/* Center - Service Title (hidden on mobile) */}
            <div className="hidden md:flex flex-col items-center">
              <span className="text-lg font-semibold">Les Petits Bergers</span>
              <span className="text-sm text-muted-foreground">Education - Comportement - Garde</span>
            </div>

            {/* Right - Actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <AnimatedButton
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                title={theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
                aria-label={theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: theme === "dark" ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                </motion.div>
              </AnimatedButton>

              {/* Phone - Hidden on mobile */}
              <AnimatedButton
                variant="ghost"
                size="icon"
                className="hidden sm:flex"
                asChild
              >
                <a href="tel:0123456789" title="Appeler">
                  <Phone className="h-5 w-5" />
                </a>
              </AnimatedButton>

              {/* Menu Toggle */}
              <AnimatedButton
                variant="ghost"
                size="icon"
                onClick={() => setMenuOpen(!menuOpen)}
                title="Menu"
                aria-label="Menu"
                aria-expanded={menuOpen}
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: menuOpen ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </motion.div>
              </AnimatedButton>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-16 z-50 h-[calc(100vh-4rem)] w-full max-w-sm border-l bg-background shadow-lg"
            >
              <div className="flex flex-col gap-2 p-6">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-lg px-4 py-3 text-lg font-medium hover:bg-accent transition-colors"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        onClick={() => {
                          item.onClick?.()
                          setMenuOpen(false)
                        }}
                        className="block w-full rounded-lg px-4 py-3 text-left text-lg font-medium hover:bg-accent transition-colors"
                      >
                        {item.label}
                      </button>
                    )}
                  </motion.div>
                ))}

                {/* Mobile Phone Button */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: menuItems.length * 0.05 }}
                  className="mt-4 pt-4 border-t sm:hidden"
                >
                  <AnimatedButton variant="outline" className="w-full justify-start gap-2" asChild>
                    <a href="tel:0123456789">
                      <Phone className="h-5 w-5" />
                      Appeler
                    </a>
                  </AnimatedButton>
                </motion.div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
