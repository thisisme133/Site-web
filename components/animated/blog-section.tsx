"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FileText, ArrowRight } from "lucide-react"
import { AnimatedCard, AnimatedCardContent, AnimatedCardHeader, AnimatedCardTitle } from "./animated-card"
import { StaggerContainer, StaggerItem } from "./animated-container"
import { Badge } from "@/components/ui/badge"

const articles = [
  {
    slug: "education-positive",
    title: "Éducation Positive",
    description:
      "L'éducation positive repose sur le renforcement des bons comportements plutôt que sur la punition des mauvais. Cette approche scientifiquement validée garantit des résultats durables dans le respect du bien-être animal.",
    badge: "Méthode",
    color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
  },
  {
    slug: "approche-personnalisee",
    title: "Approche Personnalisée",
    description:
      "Chaque chien est unique. Une approche personnalisée permet d'adapter les méthodes d'éducation et d'accompagnement aux besoins spécifiques de votre compagnon et à votre mode de vie.",
    badge: "Accompagnement",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
  },
  {
    slug: "accompagnement-continu",
    title: "Accompagnement Continu",
    description:
      "L'éducation d'un chien n'est pas un événement ponctuel mais un processus continu. Un suivi régulier et une disponibilité entre les séances garantissent votre réussite.",
    badge: "Suivi",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex items-center gap-3"
      >
        <FileText className="h-8 w-8 text-primary" />
        <h2 className="text-3xl font-bold">Ma méthode</h2>
      </motion.div>

      <StaggerContainer staggerDelay={0.15} className="grid gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <StaggerItem key={article.slug}>
            <Link href={`/blog/${article.slug}`} className="block h-full group">
              <AnimatedCard variant="outline" className="h-full transition-all duration-300 group-hover:shadow-lg">
                <AnimatedCardHeader>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <Badge className={article.color}>{article.badge}</Badge>
                    <motion.div
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </motion.div>
                  </div>
                  <AnimatedCardTitle className="text-xl group-hover:text-primary transition-colors">
                    {article.title}
                  </AnimatedCardTitle>
                </AnimatedCardHeader>
                <AnimatedCardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {article.description}
                  </p>
                </AnimatedCardContent>
              </AnimatedCard>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
