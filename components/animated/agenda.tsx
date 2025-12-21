"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import { Calendar as CalendarIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ScrollReveal, StaggerContainer, StaggerItem } from "./animated-container"
import { cn } from "@/lib/utils"

const evenements = [
  { date: "2025-12-01", type: "Balade" },
  { date: "2025-12-03", type: "Cours" },
  { date: "2025-12-05", type: "Atelier" },
]

const joursAbrev = ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"]

export function Agenda() {
  const semaine = useMemo(() => {
    const aujourdhui = new Date()
    aujourdhui.setHours(0, 0, 0, 0)

    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(aujourdhui)
      date.setDate(aujourdhui.getDate() + i)

      const dateStr = date.toISOString().split("T")[0]
      const jourAbrev = joursAbrev[date.getDay()]
      const jourNum = date.getDate().toString().padStart(2, "0")

      const evenement = evenements.find((e) => e.date === dateStr)

      const isToday = i === 0

      return { date, dateStr, jourAbrev, jourNum, evenement, isToday }
    })
  }, [])

  return (
    <section id="agenda" className="container mx-auto px-4 py-12">
      <ScrollReveal animation="slide-up">
        <div className="mb-8 flex items-center gap-3">
          <CalendarIcon className="h-8 w-8 text-primary" />
          <h2 className="text-3xl font-bold">Agenda de la semaine</h2>
        </div>

        <StaggerContainer
          staggerDelay={0.08}
          className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent"
        >
          {semaine.map((jour, index) => (
            <StaggerItem key={jour.dateStr} className="flex-shrink-0">
              <motion.div
                whileHover={jour.evenement ? { y: -8, scale: 1.05 } : { y: -4 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className={cn(
                  "relative w-24 sm:w-28 aspect-square rounded-lg border-2 transition-all duration-300",
                  jour.evenement
                    ? "border-primary bg-primary/5 hover:shadow-lg cursor-pointer"
                    : jour.isToday
                      ? "border-border bg-accent hover:shadow-md"
                      : "border-border bg-muted/30 hover:border-muted-foreground/30"
                )}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-3">
                  {/* Event Badge */}
                  {jour.evenement && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="absolute -top-2 -right-2"
                    >
                      <Badge variant="default" className="text-xs px-2 py-0.5 shadow-sm">
                        {jour.evenement.type}
                      </Badge>
                    </motion.div>
                  )}

                  {/* Today Indicator */}
                  {jour.isToday && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.2 }}
                      className="absolute -top-2 -left-2"
                    >
                      <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
                    </motion.div>
                  )}

                  {/* Day Name */}
                  <p
                    className={cn(
                      "text-xs font-semibold uppercase tracking-wide mb-1",
                      jour.evenement
                        ? "text-primary"
                        : jour.isToday
                          ? "text-foreground"
                          : "text-muted-foreground"
                    )}
                  >
                    {jour.jourAbrev}
                  </p>

                  {/* Day Number */}
                  <p
                    className={cn(
                      "text-3xl font-bold tabular-nums",
                      jour.evenement
                        ? "text-primary"
                        : jour.isToday
                          ? "text-foreground"
                          : "text-muted-foreground"
                    )}
                  >
                    {jour.jourNum}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
            <span>Aujourd'hui</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="default" className="h-5 px-2 text-xs">
              Event
            </Badge>
            <span>Événement planifié</span>
          </div>
        </motion.div>
      </ScrollReveal>
    </section>
  )
}
