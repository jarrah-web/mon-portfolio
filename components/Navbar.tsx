"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, Moon, Sun, X } from "lucide-react"

const NAV_ITEMS = [
  { href: "#accueil", id: "accueil", label: "Accueil" },
  { href: "#about", id: "about", label: "À Propos" },
  { href: "#projects", id: "projects", label: "Projets" },
  { href: "#contact", id: "contact", label: "Contact" },
]

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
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
      setScrolled(window.scrollY > 12)

      if (isHome) {
        const anchors = ["accueil", "about", "projects", "contact"]
        for (let i = anchors.length - 1; i >= 0; i--) {
          const el = document.getElementById(anchors[i])
          if (el && window.scrollY >= el.offsetTop - 120) {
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

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    setIsOpen(false)
    if (isHome) {
      const id = href.replace("#", "")
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: "smooth" })
    } else {
      router.push(`/${href}`)
    }
  }

  function isItemActive(item: { href: string; id: string }) {
    if (isHome) return activeAnchor === item.href
    if (item.id === "accueil") return pathname === "/"
    return pathname.startsWith(`/${item.id}`)
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-border shadow-sm"
          : "bg-background/90 backdrop-blur-sm border-border/60"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight text-foreground">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold transition-transform duration-200 group-hover:scale-105">
              MD
            </span>
            <span className="text-base sm:text-lg">Mame Diarra Dieng</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => {
              const isActive = isItemActive(item)
              return (
                <a
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary/10 -z-10"
                    />
                  )}
                  {item.label}
                </a>
              )
            })}

            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              className="ml-3 p-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
              aria-label="Changer de thème"
              type="button"
            >
              {mounted ? (
                resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />
              ) : (
                <span className="block h-4 w-4" />
              )}
            </motion.button>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
              aria-label="Changer de thème"
              type="button"
            >
              {mounted ? (
                resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />
              ) : (
                <span className="block h-4 w-4" />
              )}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex items-center justify-center p-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
              aria-label="Ouvrir le menu"
              type="button"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden border-t border-border bg-background overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = isItemActive(item)
                return (
                  <a
                    key={item.href}
                    href={`/${item.href}`}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
