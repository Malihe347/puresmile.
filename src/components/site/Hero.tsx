
import { useEffect, useRef } from "react"
import { clinic } from "@/content/clinic"

/** Smoothing time constant (ms). Equals the old 0.25-per-frame ease at 60 Hz,
 *  but stays identical on 90/120/144 Hz displays. */
const EASE_TAU = 58
const SEEK_THRESHOLD = 1 / 24
const SEEK_INTERVAL = 1000 / 24
/** If a browser never fires "seeked", stop waiting after this long. */
const SEEK_TIMEOUT = 300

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
    let seekTimer = 0
    let primeTimer = 0
    let priming = false
    let last = 0
    let lastSeekAt = 0

    video.pause()

    // iOS Safari / Samsung Internet (e.g. Low Power Mode) can leave a paused,
    // muted video without decoded data. Only when that is the case, a muted
    // play()->pause() starts decoding. The render loop then re-seeks to the
    // frame that matches the current scroll position.
    const prime = () => {
      if (priming || video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        return
      }

      priming = true

      video
        .play()
        .then(() => video.pause())
        .catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "NotAllowedError") return
          console.error("Unable to prime the hero video.", error)
        })
        .finally(() => {
          priming = false
          start()
        })
    }

    const schedulePrime = () => {
      window.clearTimeout(primeTimer)
      primeTimer = window.setTimeout(prime, 600)
    }

    const render = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 1000 / 60
      last = now

      const duration = video.duration

      if (
        Number.isFinite(duration) &&
        duration > 0 &&
        video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
      ) {
        const delta = target - current

        current += Math.abs(delta) < 0.001
          ? delta
          : delta * (1 - Math.exp(-dt / EASE_TAU))

        // Stop half a frame before the end so the last frame is shown.
        const time = current * Math.max(0, duration - 1 / 48)

        if (
          !seekPending &&
          !video.seeking &&
          now - lastSeekAt >= SEEK_INTERVAL &&
          Math.abs(video.currentTime - time) >= SEEK_THRESHOLD
        ) {
          seekPending = true

          try {
            video.currentTime = time
            lastSeekAt = now

            seekTimer = window.setTimeout(() => {
              seekPending = false
              start()
            }, SEEK_TIMEOUT)
          } catch (error) {
            seekPending = false
            console.error("Unable to seek the hero video.", error)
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
      last = 0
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
      window.clearTimeout(seekTimer)
      start()
    }

    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", sync)

    video.addEventListener("loadedmetadata", schedulePrime)
    video.addEventListener("loadedmetadata", sync)
    video.addEventListener("loadeddata", sync)
    video.addEventListener("canplay", sync)
    video.addEventListener("seeked", onSeeked)

    window.addEventListener("touchstart", prime, { once: true, passive: true })
    window.addEventListener("pointerdown", prime, { once: true, passive: true })

    sync()
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) schedulePrime()

    return () => {
      window.removeEventListener("touchstart", prime)
      window.removeEventListener("pointerdown", prime)
      video.removeEventListener("loadedmetadata", schedulePrime)
      window.clearTimeout(seekTimer)
      window.clearTimeout(primeTimer)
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
          poster="/images/hero-poster-1280.webp"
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
