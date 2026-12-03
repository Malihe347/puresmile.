import { gallery } from "@/content/clinic"

export function Gallery() {
  return (
    <section id="gallery" className="bg-ink py-24 text-white sm:py-28 lg:py-32">
      <div className="shell">
        <div className="text-center">
          <p className="eyebrow text-sand">تحول لبخندها</p>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-[3.4rem]">
            لبخند واقعی. نتیجه واقعی.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {gallery.map((item) => (
            <figure key={item.src} className="group relative overflow-hidden bg-ink-soft">
              <img
                src={item.src}
                alt={item.alt}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
