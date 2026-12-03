import { clinic, navLinks } from "@/content/clinic"

import {
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ToothMark,
} from "./icons"

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[#121412] text-white/65">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.4fr_1.1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label={clinic.fullName}>
              <ToothMark className="h-9 w-9 shrink-0 text-sand" />
              <span className="flex flex-col">
                <span className="font-display text-2xl leading-none text-white">
                  {clinic.name}
                </span>
                <span className="mt-1 text-[10px] tracking-[0.24em] text-white/45">
                  کلینیک دندانپزشکی
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-7">{clinic.description}</p>
            <a
              href={clinic.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-sand"
            >
              <InstagramIcon className="h-4 w-4" />
              <span dir="ltr">{clinic.instagramHandle}</span>
            </a>
          </div>

          <nav aria-label="دسترسی سریع">
            <h3 className="text-[11px] tracking-[0.28em] text-sand">دسترسی سریع</h3>
            <ul className="mt-6 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-sand">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[11px] tracking-[0.28em] text-sand">اطلاعات تماس</h3>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                <a
                  href={clinic.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="leading-7 transition-colors hover:text-sand"
                >
                  {clinic.address}
                </a>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                <span className="flex flex-col gap-1">
                  <a
                    href={clinic.phoneHref}
                    dir="ltr"
                    className="transition-colors hover:text-sand"
                  >
                    {clinic.phoneDisplay}
                  </a>
                  <a
                    href={clinic.mobileHref}
                    dir="ltr"
                    className="transition-colors hover:text-sand"
                  >
                    {clinic.mobileDisplay}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                <a
                  href={clinic.emailHref}
                  dir="ltr"
                  className="transition-colors hover:text-sand"
                >
                  {clinic.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] tracking-[0.28em] text-sand">ساعات کاری</h3>
            <ul className="mt-6 space-y-3 text-sm">
              {clinic.hours.map((row) => (
                <li
                  key={row.days}
                  className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0"
                >
                  <span className="text-white/55">{row.days}</span>
                  <span className="text-white/85">{row.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-6 text-white/40">
              برای مراجعه حضوری، لطفاً نوبت خود را از قبل رزرو کنید.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© ۱۴۰۴ {clinic.fullName}. تمامی حقوق محفوظ است.</p>
          <p>مراقبت از لبخند شما، افتخار ماست.</p>
        </div>
      </div>
    </footer>
  )
}
