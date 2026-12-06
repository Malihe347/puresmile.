
import { useEffect, useRef } from "react"
import { clinic } from "@/content/clinic"

const EASE = 0.25
const SEEK_THRESHOLD = 1 / 48

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current

    if (!section || !video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let target = 0
    let current = 0
    let frame = 0
    let running = false
    let seekPending = false

    video.pause()

    const render = () => {
      const duration = video.duration

      if (
        Number.isFinite(duration) &&
        duration > 0 &&
        video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
      ) {
        const delta = target - current

        current += Math.abs(delta) < 0.001
          ? delta
          : delta * EASE

        const time = current * Math.max(0, duration - 0.05)

        if (
          !seekPending &&
          !video.seeking &&
          Math.abs(video.currentTime - time) > SEEK_THRESHOLD
        ) {
          seekPending = true

          try {
            video.currentTime = time
          } catch {
            seekPending = false
          }
        }
      }

      if (Math.abs(target - current) > 0.001) {
        frame = requestAnimationFrame(render)
      } else {
        running = false
      }
    }

    const start = () => {
      if (running) return

      running = true
      frame = requestAnimationFrame(render)
    }

    const sync = () => {
      const scrollable = section.offsetHeight - window.innerHeight

      const progress = scrollable > 0
        ? -section.getBoundingClientRect().top / scrollable
        : 0

      target = Math.min(1, Math.max(0, progress))
      start()
    }

    const onSeeked = () => {
      seekPending = false
      start()
    }

    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", sync)

    video.addEventListener("loadedmetadata", sync)
    video.addEventListener("loadeddata", sync)
    video.addEventListener("canplay", sync)
    video.addEventListener("seeked", onSeeked)

    sync()

    return () => {
      cancelAnimationFrame(frame)

      window.removeEventListener("scroll", sync)
      window.removeEventListener("resize", sync)

      video.removeEventListener("loadedmetadata", sync)
      video.removeEventListener("loadeddata", sync)
      video.removeEventListener("canplay", sync)
      video.removeEventListener("seeked", onSeeked)
    }
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative h-[300vh] bg-ink"
    >
      <h1 id="hero-title" className="sr-only">
        {clinic.fullName}
      </h1>

      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <video
          ref={videoRef}
          src="/videos/hero.mp4"
          poster="/images/hero-poster.jpg"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
      </div>
    </section>
  )
}
