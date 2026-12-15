"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Download, Mail, MapPin } from "lucide-react"
import { personalData } from "@/data/personal"

const featuredStack = ["Laravel", "React", "Next.js", "Go", "Flutter", "n8n", "MySQL", "PostgreSQL"]

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Hero() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-xs sm:text-sm font-medium text-muted-foreground"
            >
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>{personalData.about.location} · Disponible pour opportunités</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT }}
              className="space-y-3"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
                {personalData.about.name}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-primary">
                {personalData.about.role}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              {personalData.about.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {featuredStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs sm:text-sm font-medium bg-secondary text-secondary-foreground border border-border/60 transition-colors hover:border-primary/40"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }}>
                <Link
                  href="/projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-95 transition-opacity"
                >
                  Voir mes projets
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }}>
                <a
                  href="/cv.pdf"
                  download="CV_Mame_Diarra_Dieng.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-medium rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Télécharger CV
                </a>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }}>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-medium rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Contact
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT }}
            className="lg:col-span-6 max-w-md mx-auto lg:max-w-none w-full"
          >
            <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-md transition-shadow duration-300 hover:shadow-lg">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
                <Image
                  src="/images/profile.jpeg"
                  alt={personalData.about.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-top brightness-[1.03] contrast-[1.03]"
                  priority
                />
              </div>

              <div className="grid grid-cols-3 gap-3 p-4 sm:p-5 text-center border-t border-border">
                <div className="rounded-lg bg-muted/60 p-2.5 border border-border/60">
                  <div className="text-lg sm:text-xl font-bold text-foreground">6</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Projets</div>
                </div>
                <div className="rounded-lg bg-muted/60 p-2.5 border border-border/60">
                  <div className="text-lg sm:text-xl font-bold text-foreground">9</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Certificats</div>
                </div>
                <div className="rounded-lg bg-muted/60 p-2.5 border border-border/60">
                  <div className="text-lg sm:text-xl font-bold text-foreground">EPF</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Africa · SI</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
