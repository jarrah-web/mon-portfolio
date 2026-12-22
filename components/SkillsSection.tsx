"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Database, Server, Wrench, Globe, Layers } from "lucide-react";

interface Skill {
  name: string;
  level?: number;
  icon?: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;         // Tailwind border/glow color name
  glowColor: string;    // CSS color for box-shadow glow
  bgColor: string;      // CSS rgba for pill background
  borderColor: string;  // CSS rgba for pill border
  skills: Skill[];
}

interface SkillsSectionProps {
  frontend: Skill[];
  backend: Skill[];
  database: Skill[];
  tools: Skill[];
}

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative rounded-2xl p-6 overflow-hidden cursor-default"
      style={{
        background: "hsl(var(--card) / 0.6)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid ${category.glowColor}33`,
        boxShadow: isHovered
          ? `0 0 40px ${category.glowColor}30, 0 0 80px ${category.glowColor}15`
          : `0 0 20px ${category.glowColor}15`,
        transition: "box-shadow 0.4s ease, border-color 0.4s ease",
        borderColor: isHovered ? `${category.glowColor}66` : `${category.glowColor}33`,
      }}
    >
      {/* Spotlight glow effect */}
      {isHovered && (
        <div
          className="pointer-events-none absolute inset-0 opacity-20 rounded-2xl transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${category.glowColor}80, transparent 60%)`,
          }}
        />
      )}

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
        style={{
          background: `linear-gradient(to right, transparent, ${category.glowColor}, transparent)`,
          opacity: isHovered ? 1 : 0.5,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Header */}
      <div className="flex items-center gap-3 mb-5 relative z-10">
        <div
          className="flex items-center justify-center w-10 h-10 rounded-xl"
          style={{
            background: `${category.glowColor}20`,
            border: `1px solid ${category.glowColor}40`,
          }}
        >
          <span style={{ color: category.glowColor }}>{category.icon}</span>
        </div>
        <h3 className="text-lg font-bold" style={{ color: category.glowColor }}>
          {category.title}
        </h3>
      </div>

      {/* Skill Pills */}
      <div className="flex flex-wrap gap-2 relative z-10">
        {category.skills.map((skill, i) => (
          <motion.span
            key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
            style={{
              background: `${category.glowColor}15`,
              border: `1px solid ${category.glowColor}30`,
              color: "hsl(var(--foreground) / 0.9)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = `${category.glowColor}30`;
              (e.currentTarget as HTMLElement).style.borderColor = `${category.glowColor}60`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = `${category.glowColor}15`;
              (e.currentTarget as HTMLElement).style.borderColor = `${category.glowColor}30`;
            }}
          >
            {skill.icon && <span className="text-xs">{skill.icon}</span>}
            {skill.name}
          </motion.span>
        ))}
      </div>

      {/* Count badge */}
      <div
        className="absolute top-4 right-4 text-xs font-mono font-semibold px-2 py-0.5 rounded-full"
        style={{
          background: `${category.glowColor}15`,
          color: category.glowColor,
          border: `1px solid ${category.glowColor}30`,
        }}
      >
        {category.skills.length} tech
      </div>
    </motion.div>
  );
}

export default function SkillsSection({ frontend, backend, database, tools }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const categories: SkillCategory[] = [
    {
      title: "Frontend",
      icon: <Globe size={20} />,
      color: "teal",
      glowColor: "#2dd4bf",
      bgColor: "rgba(45, 212, 191, 0.1)",
      borderColor: "rgba(45, 212, 191, 0.2)",
      skills: frontend,
    },
    {
      title: "Backend",
      icon: <Server size={20} />,
      color: "purple",
      glowColor: "#a78bfa",
      bgColor: "rgba(167, 139, 250, 0.1)",
      borderColor: "rgba(167, 139, 250, 0.2)",
      skills: backend,
    },
    {
      title: "Base de données",
      icon: <Database size={20} />,
      color: "blue",
      glowColor: "#60a5fa",
      bgColor: "rgba(96, 165, 250, 0.1)",
      borderColor: "rgba(96, 165, 250, 0.2)",
      skills: database,
    },
    {
      title: "Outils & DevOps",
      icon: <Wrench size={20} />,
      color: "orange",
      glowColor: "#fb923c",
      bgColor: "rgba(251, 146, 60, 0.1)",
      borderColor: "rgba(251, 146, 60, 0.2)",
      skills: tools,
    },
  ];

  return (
    <section ref={sectionRef} className="mb-20">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-3">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-xl"
            style={{
              background: "hsl(var(--primary) / 0.15)",
              border: "1px solid hsl(var(--primary) / 0.3)",
            }}
          >
            <Code className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold gradient-text">
            Tech Stack Overview
          </h2>
        </div>
        <p className="text-muted-foreground ml-1 text-sm sm:text-base">
          Maîtrise des technologies modernes sur l&apos;ensemble de la stack de développement
        </p>

        {/* Decorative line */}
        <div className="flex items-center gap-3 mt-4 ml-1">
          <div
            className="h-[1px] w-12"
            style={{ background: "hsl(var(--primary))" }}
          />
          <span className="text-xs font-mono text-muted-foreground tracking-wider uppercase">
            {categories.reduce((acc, c) => acc + c.skills.length, 0)} technologies maîtrisées
          </span>
          <div
            className="h-[1px] flex-1"
            style={{ background: "hsl(var(--border))" }}
          />
        </div>
      </motion.div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categories.map((category, index) => (
          <SkillCard key={category.title} category={category} index={index} />
        ))}
      </div>

      {/* Bottom status bar — like pas.is-a.dev */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-6 flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-mono"
        style={{
          background: "hsl(var(--muted) / 0.5)",
          border: "1px solid hsl(var(--border) / 0.5)",
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-2 h-2 rounded-full animate-pulse"
            style={{ background: "#22c55e" }}
          />
          <span className="text-muted-foreground">
            STACK STATUS: <span style={{ color: "#22c55e" }}>OPÉRATIONNEL</span>
          </span>
        </div>
        <div className="flex items-center gap-4 text-muted-foreground">
          <span className="hidden sm:inline">
            $ <span className="text-primary">npm run dev</span>
          </span>
          <span className="hidden md:inline opacity-60">—— Full Stack Developer</span>
        </div>
      </motion.div>
    </section>
  );
}
