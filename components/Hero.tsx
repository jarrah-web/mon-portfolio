"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, type Variants } from "framer-motion"
import { ArrowRight, Download, Mail } from "lucide-react"
import MagneticButton from "./MagneticButton"

// Word-by-word reveal
function AnimatedTitle({ children }: { children: string }) {
  const words = children.split(" ")
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
  }
  const word: Variants = {
    hidden: { opacity: 0, y: 40, rotateX: -30, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  }

  return (
    <motion.span
      className="inline-flex flex-wrap justify-center gap-x-3"
      style={{ perspective: "1000px" }}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((w, i) => (
        <motion.span key={i} variants={word} className="inline-block">
          {w}
        </motion.span>
      ))}
    </motion.span>
  )
}

const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* ── Background animated blobs ── */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(var(--primary)/0.25), transparent 70%)" }}
          animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(var(--secondary)/0.2), transparent 70%)" }}
          animate={{ scale: [1, 1.2, 1], x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(var(--accent)/0.12), transparent 70%)" }}
          animate={{ scale: [1.1, 1, 1.1], rotate: [0, 180, 360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* ── Floating particles ── */}


      <div className="max-w-5xl mx-auto z-10 w-full">

        {/* ── Profile photo with spinning ring ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="flex justify-center mb-8"
        >
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52">
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, hsl(var(--primary)), hsl(var(--secondary)), hsl(var(--accent)), hsl(var(--primary)))",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-[3px] rounded-full bg-background" />
            <div className="absolute inset-[5px] rounded-full overflow-hidden">
              <Image
                src="/images/profile.jpeg"
                alt="Photo de profil"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Pulse ring */}
            <motion.div
              className="absolute inset-[-6px] rounded-full border-2 border-primary/30"
              animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* ── Badge localisation ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border"
            style={{
              background: "hsl(var(--muted)/0.8)",
              borderColor: "hsl(var(--border))",
              color: "hsl(var(--muted-foreground))",
            }}
          >
            📍 Dakar, Sénégal
          </div>
        </motion.div>

        {/* ── Titles with word-by-word reveal ── */}
        <div className="space-y-2 mb-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight">
            <div className="block mb-1">
              <AnimatedTitle>Développeuse</AnimatedTitle>
            </div>
            <div className="block gradient-text">
              <AnimatedTitle>Full Stack</AnimatedTitle>
            </div>
          </h1>
          <motion.p
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-muted-foreground"
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            custom={0.7}
          >
            Passionnée &amp; Créative
          </motion.p>
        </div>

        {/* ── Description ── */}
        <motion.p
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10"
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          custom={0.9}
        >
          Je conçois des{" "}
          <span className="text-primary font-semibold">expériences web modernes</span>,{" "}
          performantes et accessibles. Spécialisée en{" "}
          <span className="text-secondary font-semibold">React</span>,{" "}
          <span
            className="font-semibold"
            style={{ color: "hsl(var(--accent))" }}
          >
            Next.js
          </span>{" "}
          et{" "}
          <span className="text-primary font-semibold">Node.js</span>.
        </motion.p>

        {/* ── CTA Buttons ── */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          custom={1.1}
        >
          <MagneticButton>
            <Link
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-base sm:text-lg font-semibold rounded-xl text-white overflow-hidden"
              style={{
                background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))",
                boxShadow: "0 0 30px hsl(var(--primary)/0.4)",
              }}
            >
              <motion.span
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--secondary)), hsl(var(--primary)))",
                }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 flex items-center gap-2">
                Voir mes projets
                <motion.span whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                  <ArrowRight className="h-5 w-5" />
                </motion.span>
              </span>
            </Link>
          </MagneticButton>

          <div className="flex gap-3">
            <MagneticButton>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-6 py-4 text-base font-medium rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary transition-all duration-300"
              >
                <Mail className="h-5 w-5" />
                Contact
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href="/cv.pdf"
                download="CV-Mame-Diarra-Dieng.pdf"
                className="inline-flex items-center gap-2 px-6 py-4 text-base font-medium rounded-xl border-2 border-accent/30 bg-card/50 backdrop-blur-sm hover:bg-accent/10 hover:border-accent transition-all duration-300"
                style={{ borderColor: "hsl(var(--accent)/0.3)" }}
              >
                <Download className="h-5 w-5" />
                CV
              </a>
            </MagneticButton>
          </div>
        </motion.div>

        {/* ── Stats ── */}
        <motion.div
          className="mt-16 grid grid-cols-2 gap-4 max-w-xs mx-auto"
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          custom={1.3}
        >
          {[
            { val: 2, suffix: "+", label: "Projets réalisés" },
            { val: 16, suffix: "", label: "Technologies" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              className="glass-effect p-4 rounded-2xl text-center"
              whileHover={{ scale: 1.08, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">
                {s.val}{s.suffix}
              </div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <motion.span
          className="text-xs tracking-[0.2em] uppercase font-medium text-muted-foreground"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Défiler
        </motion.span>
        <div className="relative w-[1.5px] h-12 overflow-hidden rounded-full bg-border">
          <motion.div
            className="absolute top-0 left-0 w-full rounded-full"
            style={{
              height: "40%",
              background: "linear-gradient(to bottom, hsl(var(--primary)), transparent)",
            }}
            animate={{ y: ["-100%", "250%"] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  )
}
