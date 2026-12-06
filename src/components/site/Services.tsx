import type { ServiceIcon } from "@/content/clinic"
import { services } from "@/content/clinic"

import { BracesIcon, CosmeticIcon, ImplantIcon, ToothOutline } from "./icons"
import { ResponsiveImage } from "./ResponsiveImage"

const icons: Record<ServiceIcon, typeof ToothOutline> = {
  tooth: ToothOutline,
  implant: ImplantIcon,
  cosmetic: CosmeticIcon,
  braces: BracesIcon,
}

export function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-cream py-24 sm:py-28 lg:py-32"
    >
      <ResponsiveImage
        src="/images/leaves.jpg"
        alt=""
        aria-hidden
        width={1100}
        height={1100}
        sizes="100vw"
        loading="lazy"
        decoding="async"
        pictureClassName="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.26] mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
      />

      <div className="shell relative">
        <div className="text-center">
          <p className="eyebrow text-sand-ink">مراقبت ویژه</p>
          <h2 className="mt-5 font-display text-4xl leading-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            خدمات دندانپزشکی ما
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-y-0">
          {services.map((service, index) => {
            const Icon = icons[service.icon]

            return (
              <div
                key={service.title}
                className={`flex flex-col items-center px-4 text-center sm:px-8 lg:px-10 ${
                  index < services.length - 1 ? "lg:border-l lg:border-ink/10" : ""
                }`}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/15 text-ink/70">
                  <Icon className="h-8 w-8" />
                </span>
                <h3 className="mt-7 font-display text-2xl text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/60">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
