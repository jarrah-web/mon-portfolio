"use client"

import Hero from "@/components/Hero"
import { personalData } from "@/data/personal"
import { projects } from "@/data/projects"
import SkillsSection from "@/components/SkillsSection"
import ContactForm from "@/components/ContactForm"
import ProjectCard from "@/components/ProjectCard"
import { motion, type Variants } from "framer-motion"
import { BadgeCheck, Briefcase, GraduationCap, ArrowRight, Mail, Github, Linkedin, MapPin } from "lucide-react"
import Link from "next/link"

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

function SectionTitle({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="mb-10 sm:mb-14">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 gradient-text">{children}</h2>
      {subtitle && (
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl leading-relaxed">{subtitle}</p>
      )}
      <div className="mt-4 flex items-center gap-2">
        <span className="inline-block w-10 h-[3px] rounded-full bg-primary" />
        <span className="inline-block w-4 h-[3px] rounded-full bg-secondary" />
        <span className="inline-block w-2 h-[3px] rounded-full bg-accent" />
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <main>
      {/* ── HERO ─────────────────────────────────────── */}
      <section id="accueil">
        <Hero />
      </section>

      {/* ── À PROPOS ─────────────────────────────────── */}
      <section id="about" className="py-20 sm:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <SectionTitle subtitle="Passionnée par le développement web et l'ingénierie logicielle, je construis des solutions performantes et accessibles.">
              À propos de moi
            </SectionTitle>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            {/* Bio */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center text-4xl flex-shrink-0 overflow-hidden">
                  👩‍💻
                </div>
                <div>
                  <div className="text-xl font-bold" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                    {personalData.about.name}
                  </div>
                  <div className="text-primary font-medium">{personalData.about.role}</div>
                  <div className="text-sm text-muted-foreground">{personalData.about.subtext}</div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{personalData.about.description}</p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: `${personalData.experiences.length}+`, label: "Projets" },
                  { val: `${personalData.skills.frontend.length + personalData.skills.backend.length + personalData.skills.database.length + personalData.skills.tools.length}`, label: "Technologies" },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="glass-effect p-5 rounded-2xl text-center hover:scale-105 transition-transform"
                  >
                    <div className="text-3xl font-bold gradient-text mb-1">{s.val}</div>
                    <div className="text-sm text-muted-foreground">{s.label}</div>
                  </motion.div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-200"
              >
                Voir mon parcours complet
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Expérience */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              <div className="flex items-center gap-2 mb-5">
                <Briefcase className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Expériences</h3>
              </div>
              <div className="space-y-4">
                {personalData.experiences.map((exp, i) => (
                  <motion.div
                    key={exp.id}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="glass-effect rounded-xl p-5 border border-border/50 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-semibold">{exp.title}</div>
                        <div className="text-sm text-primary">{exp.company}</div>
                      </div>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {exp.technologies.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <SkillsSection
              frontend={personalData.skills.frontend}
              backend={personalData.skills.backend}
              database={personalData.skills.database}
              tools={personalData.skills.tools}
            />
          </motion.div>

          {/* Formation */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Formation</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {personalData.education.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="glass-effect rounded-xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-semibold">{edu.degree}</div>
                      <div className="text-sm text-primary">{edu.school}</div>
                    </div>
                    <span className="text-xs text-primary bg-primary/10 border border-primary/20 px-2 py-1 rounded-full whitespace-nowrap">
                      {edu.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mb-3">
                    <span>{edu.period}</span>
                    <span>{edu.location}</span>
                  </div>
                  <div className="space-y-1.5">
                    {edu.highlights.map((h, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm">
                        <BadgeCheck className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                        <span className="text-muted-foreground">{h}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PROJETS ──────────────────────────────────── */}
      <section id="projects" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <SectionTitle subtitle="Découvrez une sélection de mes travaux récents, allant d'applications web complètes à des outils backend performants.">
              Mes Projets
            </SectionTitle>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-12"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary font-medium transition-all duration-300 hover:scale-105"
            >
              Voir tous les projets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────── */}
      <section id="contact" className="py-20 sm:py-28 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <SectionTitle subtitle="Vous avez un projet en tête ou souhaitez simplement discuter ? N'hésitez pas à me contacter !">
              Contactez-moi
            </SectionTitle>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="space-y-5"
            >
              {[
                { icon: <Mail className="h-5 w-5 text-primary" />, label: "Email", value: "diengmamediarra372@gmail.com", href: "mailto:diengmamediarra372@gmail.com" },
                { icon: <MapPin className="h-5 w-5 text-primary" />, label: "Localisation", value: "Dakar, Sénégal", href: null },
                { icon: <Github className="h-5 w-5 text-primary" />, label: "GitHub", value: "github.com/jarrah-web", href: "https://github.com/jarrah-web" },
                { icon: <Linkedin className="h-5 w-5 text-primary" />, label: "LinkedIn", value: "linkedin.com/in/mamediarra-dieng", href: "https://www.linkedin.com/in/mamediarra-dieng-19b092306/" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="flex items-center gap-4 glass-effect p-4 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="bg-primary/10 p-2.5 rounded-lg">{item.icon}</div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm hover:text-primary transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-sm">{item.value}</div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="glass-effect rounded-2xl p-6 sm:p-8 border border-border/50"
            >
              <h3 className="text-xl font-bold mb-6">Envoyez-moi un message</h3>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
