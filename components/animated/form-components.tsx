"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

// Animated Form Container
export function AnimatedForm({
  children,
  onSubmit,
  className,
}: {
  children: ReactNode
  onSubmit?: (e: React.FormEvent) => void
  className?: string
}) {
  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onSubmit={onSubmit}
      className={cn("space-y-6", className)}
    >
      {children}
    </motion.form>
  )
}

// Animated Field Group
export function AnimatedFieldGroup({
  children,
  error,
  className,
}: {
  children: ReactNode
  error?: string
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      className={cn("space-y-2", className)}
    >
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="text-sm text-destructive"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  )
}

// Animated Input with Label
export function AnimatedInputField({
  label,
  id,
  type = "text",
  value,
  onChange,
  error,
  required,
  placeholder,
  hint,
  className,
}: {
  label: string
  id: string
  type?: string
  value: string
  onChange: (value: string) => void
  error?: string
  required?: boolean
  placeholder?: string
  hint?: string
  className?: string
}) {
  return (
    <AnimatedFieldGroup error={error} className={className}>
      <Label htmlFor={id} className="flex flex-col gap-1">
        <span>
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </span>
        {hint && <span className="text-xs text-muted-foreground font-normal">{hint}</span>}
      </Label>
      <motion.div whileFocus={{ scale: 1.01 }} transition={{ duration: 0.1 }}>
        <Input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(error && "border-destructive focus-visible:ring-destructive")}
        />
      </motion.div>
    </AnimatedFieldGroup>
  )
}

// Animated Textarea with Label
export function AnimatedTextareaField({
  label,
  id,
  value,
  onChange,
  error,
  required,
  placeholder,
  hint,
  rows = 4,
  className,
}: {
  label: string
  id: string
  value: string
  onChange: (value: string) => void
  error?: string
  required?: boolean
  placeholder?: string
  hint?: string
  rows?: number
  className?: string
}) {
  return (
    <AnimatedFieldGroup error={error} className={className}>
      <Label htmlFor={id} className="flex flex-col gap-1">
        <span>
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </span>
        {hint && <span className="text-xs text-muted-foreground font-normal">{hint}</span>}
      </Label>
      <motion.div whileFocus={{ scale: 1.01 }} transition={{ duration: 0.1 }}>
        <Textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className={cn(error && "border-destructive focus-visible:ring-destructive")}
        />
      </motion.div>
    </AnimatedFieldGroup>
  )
}

// Multi-step Form Progress
export function FormProgress({ currentStep, totalSteps, steps }: { currentStep: number; totalSteps: number; steps: string[] }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm text-muted-foreground mb-2">
        <span>
          Étape {currentStep} sur {totalSteps}
        </span>
        <span>{steps[currentStep - 1]}</span>
      </div>
      <div className="flex gap-2">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <motion.div
            key={index}
            className="h-2 flex-1 rounded-full bg-muted overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: index < currentStep ? "100%" : "0%" }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Success Message
export function SuccessMessage({
  title,
  message,
  code,
  codeLabel = "Code de réservation",
  onClose,
  children,
}: {
  title: string
  message: string
  code?: string
  codeLabel?: string
  onClose?: () => void
  children?: ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <div className="rounded-lg border bg-green-50 dark:bg-green-950 p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5 text-green-600 dark:text-green-400"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-green-900 dark:text-green-100">{title}</h3>
            <p className="mt-2 text-sm text-green-700 dark:text-green-300">{message}</p>
          </div>
        </div>

        {code && (
          <div className="rounded-md bg-white dark:bg-gray-900 p-4 border">
            <h4 className="text-sm font-medium mb-2">{codeLabel}</h4>
            <p className="font-mono text-2xl tracking-widest text-center">{code}</p>
          </div>
        )}

        {children}
      </div>

      {onClose && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onClose}
          className="w-full rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Retour à l'accueil
        </motion.button>
      )}
    </motion.div>
  )
}
