"use client"

import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface AnimatedCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode
  hover?: boolean
  variant?: "default" | "outline" | "ghost"
}

const variants = {
  default: "bg-card text-card-foreground shadow-sm",
  outline: "border border-border bg-card text-card-foreground",
  ghost: "bg-transparent",
}

export function AnimatedCard({
  children,
  hover = true,
  variant = "default",
  className,
  ...props
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hover ? { y: -4, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" } : undefined}
      className={cn("rounded-lg p-6 transition-shadow", variants[variant], className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCardHeader({
  children,
  className,
  ...props
}: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col space-y-1.5", className)} {...props}>
      {children}
    </div>
  )
}

export function AnimatedCardTitle({
  children,
  className,
  ...props
}: { children: ReactNode; className?: string }) {
  return (
    <h3 className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props}>
      {children}
    </h3>
  )
}

export function AnimatedCardDescription({
  children,
  className,
  ...props
}: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...props}>
      {children}
    </p>
  )
}

export function AnimatedCardContent({
  children,
  className,
  ...props
}: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("pt-0", className)} {...props}>
      {children}
    </div>
  )
}

export function AnimatedCardFooter({
  children,
  className,
  ...props
}: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center pt-6", className)} {...props}>
      {children}
    </div>
  )
}

// Flip Card - 3D flip animation
interface FlipCardProps {
  front: ReactNode
  back: ReactNode
  className?: string
}

export function FlipCard({ front, back, className }: FlipCardProps) {
  return (
    <motion.div
      className={cn("relative h-64 w-full perspective-1000", className)}
      whileHover="flipped"
      initial="initial"
    >
      <motion.div
        className="relative h-full w-full"
        variants={{
          initial: { rotateY: 0 },
          flipped: { rotateY: 180 },
        }}
        transition={{ duration: 0.6, type: "spring" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-lg bg-card p-6 shadow-md"
          style={{ backfaceVisibility: "hidden" }}
        >
          {front}
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-lg bg-card p-6 shadow-md"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          {back}
        </div>
      </motion.div>
    </motion.div>
  )
}
