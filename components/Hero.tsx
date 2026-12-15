"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Download, Mail, MapPin } from "lucide-react"
import { personalData } from "@/data/personal"

const featuredStack = ["Laravel", "React", "Next.js", "Go", "Flutter", "n8n", "MySQL", "PostgreSQL"]

export default function Hero() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-xs sm:text-sm font-medium text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>{personalData.about.location} · Disponible pour opportunités</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
                {personalData.about.name}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-primary">
                {personalData.about.role}
              </p>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {personalData.about.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {featuredStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs sm:text-sm font-medium bg-secondary text-secondary-foreground border border-border/60"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Voir mes projets
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              <a
                href="/cv.pdf"
                download="CV_Mame_Diarra_Dieng.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-medium rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
              >
                <Download className="mr-2 h-4 w-4" />
                Télécharger CV
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-medium rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
              >
                <Mail className="mr-2 h-4 w-4" />
                Contact
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-5">
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-xl bg-muted border border-border">
                <Image
                  src="/images/profile.jpeg"
                  alt={personalData.about.name}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1 text-center">
                <div className="rounded-lg bg-muted/60 p-3 border border-border/60">
                  <div className="text-xl font-bold text-foreground">6</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Projets</div>
                </div>
                <div className="rounded-lg bg-muted/60 p-3 border border-border/60">
                  <div className="text-xl font-bold text-foreground">8</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Certificats IAS</div>
                </div>
                <div className="rounded-lg bg-muted/60 p-3 border border-border/60">
                  <div className="text-xl font-bold text-foreground">EPF</div>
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
