
import { clinic } from "@/content/clinic"

import { ArrowLeft, ToothOutline } from "./icons"
import { ResponsiveImage } from "./ResponsiveImage"

export function CtaBanner() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_120%_at_15%_0%,#2f342e_0%,#1a1c1a_10%,#121412_100%)]" />
      <ResponsiveImage
        src="/images/dentist.jpg"
        alt=""
        aria-hidden
        width={1100}
        height={1100}
        sizes="(max-width: 639px) 75vw, 52vw"
        loading="lazy"
        decoding="async"
        pictureClassName="pointer-events-none absolute bottom-0 -left-24 -z-10 h-[105%] w-[52%] max-w-none max-sm:-left-16 max-sm:h-[85%] max-sm:w-[75%] max-sm:[clip-path:inset(2px_0_0_0)] sm:-left-10"
        className="absolute inset-0 h-full w-full object-cover opacity-70 mix-blend-screen [mask-image:linear-gradient(to_right,black_65%,transparent_95%)]"
      />

      <div className="shell relative py-24 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-sand/45 text-sand">
            <ToothOutline className="h-7 w-7" />
          </span>
          <h2 className="mt-8 font-display text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.08]">
            لبخند شما، اشتیاق ما.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-8 text-white/65">
            مراقبت‌های دندانپزشکی شخصی‌سازی‌شده را در محیطی آرام و راحت تجربه کنید.
          </p>
          <a href={clinic.phoneHref} className="group cta-solid mt-10">
            رزرو نوبت
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
