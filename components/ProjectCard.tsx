"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useRef } from "react"
import { Github, Globe, Calendar, FolderGit2 } from "lucide-react"
import { Project } from "@/data/projects"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // 3D tilt effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 })
  const glowX = useTransform(mouseX, [-0.5, 0.5], [0, 100])
  const glowY = useTransform(mouseY, [-0.5, 0.5], [0, 100])

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: "1000px" }}
      whileHover={{ z: 10 }}
      className="group rounded-2xl border border-border/60 bg-card text-card-foreground shadow-md overflow-hidden flex flex-col h-full relative"
    >
      {/* Dynamic glow that follows cursor */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, hsl(var(--primary)/0.12), transparent 60%)`,
        }}
      />

      {/* IMAGE SECTION */}
      <div className="relative w-full aspect-video overflow-hidden bg-muted flex-shrink-0">
        <div className="absolute top-3 left-3 z-20">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-500/90 text-white backdrop-blur-sm shadow">
            En cours...
          </span>
        </div>

        {!imgError && project.image ? (
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
            <FolderGit2 className="h-14 w-14 text-primary/50 mb-2" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-90" />
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-lg sm:text-xl font-bold text-white leading-tight mb-1">{project.name}</h3>
          {project.role && (
            <span className="inline-block px-2.5 py-1 rounded-md bg-black/50 border border-white/20 text-xs text-white/90 backdrop-blur-sm">
              {project.role}
            </span>
          )}
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 gap-4" style={{ transform: "translateZ(20px)" }}>
        {project.duration && (
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Calendar className="h-4 w-4 shrink-0" />
            <span>{project.duration}</span>
          </div>
        )}

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{project.description}</p>

        {project.features && project.features.length > 0 && (
          <div>
            <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
              🎯 <span className="text-primary">Fonctionnalités clés :</span>
            </p>
            <ul className="space-y-1">
              {project.features.slice(0, 2).map((feat, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-foreground mb-2">Technologies :</p>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 4).map((tech) => (
                <motion.span
                  key={tech}
                  className="px-2.5 py-1 rounded-full text-xs border border-border bg-muted/60 text-muted-foreground cursor-default"
                  whileHover={{ scale: 1.1, borderColor: "hsl(var(--primary)/0.5)", color: "hsl(var(--foreground))" }}
                  transition={{ duration: 0.15 }}
                >
                  {tech}
                </motion.span>
              ))}
              {project.technologies.length > 4 && (
                <span className="px-2.5 py-1 rounded-full text-xs border border-border bg-muted/60 text-muted-foreground">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>
          </div>
        )}

        {/* BUTTONS */}
        <div className="mt-auto pt-4 border-t border-border/50 flex flex-col gap-2">
          {project.demo && (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold"
              whileHover={{ scale: 1.02, boxShadow: "0 8px 25px hsl(var(--primary)/0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              <Globe className="h-4 w-4" />
              Live Demo
            </motion.a>
          )}
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-muted/40 text-foreground text-sm font-semibold"
              whileHover={{ scale: 1.02, borderColor: "hsl(var(--primary)/0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              <Github className="h-4 w-4" />
              Source Code
            </motion.a>
          )}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href={`/projects/${project.id}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-colors"
            >
              Voir détails →
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
