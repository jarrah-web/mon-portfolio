"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { Home, User, FolderKanban, Mail, Menu, Moon, Sun, X } from "lucide-react"

const NAV_ITEMS = [
  { href: "#accueil", id: "accueil", label: "Accueil", icon: Home },
  { href: "#about", id: "about", label: "À Propos", icon: User },
  { href: "#projects", id: "projects", label: "Projets", icon: FolderKanban },
  { href: "#contact", id: "contact", label: "Contact", icon: Mail },
]

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [activeAnchor, setActiveAnchor] = React.useState("#accueil")
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === "/"

  React.useEffect(() => {
    setMounted(true)

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      if (isHome) {
        const anchors = ["accueil", "about", "projects", "contact"]
        for (let i = anchors.length - 1; i >= 0; i--) {
          const el = document.getElementById(anchors[i])
          if (el && window.scrollY >= el.offsetTop - 140) {
            setActiveAnchor(`#${anchors[i]}`)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHome])

  function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>, anchor: string) {
    e.preventDefault()
    setIsOpen(false)
    if (isHome) {
      const id = anchor.replace("#", "")
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: "smooth" })
    } else {
      router.push(`/${anchor}`)
    }
  }

  function isActive(item: { href: string; id: string }) {
    if (isHome) return activeAnchor === item.href
    if (item.id === "accueil") return pathname === "/"
    return pathname.startsWith(`/${item.id}`)
  }

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border/50"
            : "bg-background/80 backdrop-blur-sm border-b border-border/30"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link
                href="/#accueil"
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault()
                    document.getElementById("accueil")?.scrollIntoView({ behavior: "smooth" })
                  }
                }}
                className="font-bold text-lg sm:text-2xl gradient-text"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                MAME DIARRA DIENG
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 cursor-pointer ${
                    isActive(item)
                      ? "text-primary bg-primary/10"
                      : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {item.label}
                  {isActive(item) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
                  )}
                </a>
              ))}

              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="ml-2 p-2.5 rounded-lg bg-muted/50 hover:bg-primary/10 hover:text-primary transition-all hover:scale-105"
                aria-label="Toggle theme"
              >
                {mounted && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
              </button>
            </div>

            {/* Mobile top buttons */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 hover:text-primary transition-all"
                aria-label="Toggle theme"
              >
                {mounted && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-foreground hover:bg-accent hover:text-accent-foreground transition-all"
                aria-label="Ouvrir le menu"
              >
                {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {isOpen && (
          <div className="md:hidden glass-effect border-t border-border/50 animate-in slide-in-from-top duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-all cursor-pointer ${
                    isActive(item)
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/80 hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Mobile fixed bottom navigation bar for instant 1-tap switching */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-t border-border/60 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
      >
        <div className="grid grid-cols-4 h-16 px-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = isActive(item)
            return (
              <a
                key={item.href}
                href={`/${item.href}`}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-xl mx-0.5 my-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobileBottomNavActive"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-primary/10 -z-10"
                  />
                )}
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
