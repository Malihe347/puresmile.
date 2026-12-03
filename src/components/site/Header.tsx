import { useEffect, useRef, useState } from "react"

import { clinic, navLinks } from "@/content/clinic"

import { ArrowLeft, CloseIcon, MenuLines, ToothMark } from "./icons"

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (!menuOpen || event.key !== "Tab") return

      const menu = menuRef.current
      const links = menu?.querySelectorAll<HTMLElement>(
        'a[href]:not([tabindex="-1"])'
      )
      const first = links?.[0]
      const last = links?.[links.length - 1]

      if (!menu || !first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (
        !menu.contains(document.activeElement) ||
        (!event.shiftKey && document.activeElement === last)
      ) {
        event.preventDefault()
        const target = event.shiftKey ? last : first
        target.focus()
      }
    }

    if (menuOpen) {
      menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus()
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-b border-white/10 bg-ink/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="shell flex h-20 items-center justify-between gap-6 lg:h-24">
          <a href="#home" className="flex items-center gap-3" aria-label={clinic.fullName}>
            <ToothMark className="h-9 w-9 shrink-0 text-sand" />
            <span
              dir="ltr"
              className="font-display text-2xl leading-none tracking-wide text-white sm:text-[1.7rem]"
            >
              Pure Smile
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="ناوبری اصلی">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs tracking-[0.16em] text-white/70 transition-colors hover:text-sand"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={clinic.phoneHref}
              className="hidden border border-white/35 px-6 py-3 text-xs tracking-[0.14em] text-white transition-colors hover:border-sand hover:bg-sand hover:text-ink sm:inline-flex"
            >
              رزرو نوبت
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-sand"
            >
              {menuOpen ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <MenuLines className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="site-menu"
        className={`fixed inset-0 z-40 bg-ink transition-opacity duration-300 lg:bg-ink/98 ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="shell flex h-full flex-col justify-center overflow-y-auto pt-24 pb-12">
          <nav className="flex flex-col" aria-label="منوی سایت">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                className="group flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl text-white/90 transition-colors hover:text-sand sm:text-4xl"
              >
                <span>{link.label}</span>
                <span className="font-sans text-[11px] tracking-[0.2em] text-white/30">
                  ۰{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-10 flex flex-col gap-4 text-sm text-white/60 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm leading-7">{clinic.address}</p>
            <a
              href={clinic.phoneHref}
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex items-center gap-2 text-base text-sand transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span dir="ltr">{clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
