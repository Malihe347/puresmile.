export const clinic = {
  name: "پیور اسمایل",
  fullName: "کلینیک دندانپزشکی پیور اسمایل",
  latinName: "PURESMILE DENTAL CLINIC",
  tagline: "لبخندی که یک عمر می‌ماند",
  description:
    "کلینیک دندانپزشکی پیور اسمایل با تیمی از متخصصان باتجربه، خدمات دندانپزشکی عمومی، ایمپلنت، زیبایی و ارتودنسی را با مراقبتی مهربان و تجهیزات پیشرفته در محیطی آرام ارائه می‌کند.",
  phoneDisplay: "۰۲۱ ۸۸۷۷ ۶۶۵۵",
  phoneHref: "tel:+982188776655",
  mobileDisplay: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
  mobileHref: "tel:+989123456789",
  email: "info@puresmile.ir",
  emailHref: "mailto:info@puresmile.ir",
  address: "تهران، خیابان ولیعصر، نبش کوچه بهار، پلاک ۱۲، طبقه دوم",
  addressShort: "تهران، خیابان ولیعصر، نبش کوچه بهار، پلاک ۱۲",
  instagram: "https://instagram.com/puresmile.clinic",
  instagramHandle: "@puresmile.clinic",
  hours: [
    { days: "شنبه تا چهارشنبه", time: "۹:۰۰ تا ۲۰:۰۰" },
    { days: "پنجشنبه", time: "۹:۰۰ تا ۱۴:۰۰" },
    { days: "جمعه", time: "تعطیل" },
  ],
  mapUrl: "https://maps.google.com/?q=Valiasr+Street+Tehran",
} as const

export const navLinks = [
  { href: "#home", label: "خانه" },
  { href: "#about", label: "درباره ما" },
  { href: "#services", label: "خدمات" },
  { href: "#gallery", label: "گالری" },
  { href: "#contact", label: "تماس با ما" },
] as const

export type ServiceIcon = "tooth" | "implant" | "cosmetic" | "braces"

export const services: {
  icon: ServiceIcon
  title: string
  description: string
}[] = [
  {
    icon: "tooth",
    title: "دندانپزشکی عمومی",
    description: "مراقبت کامل برای لبخندی سالم",
  },
  {
    icon: "implant",
    title: "ایمپلنت دندان",
    description: "راهکاری دائمی برای دندان‌های ازدست‌رفته",
  },
  {
    icon: "cosmetic",
    title: "دندانپزشکی زیبایی",
    description: "لبخند خود را با اطمینان بیارایید",
  },
  {
    icon: "braces",
    title: "ارتودنسی",
    description: "لبخند خود را زیبا و منظم کنید",
  },
]

export const gallery = [
  {
    src: "/images/gallery-reception.jpg",
    alt: "پذیرش کلینیک دندانپزشکی پیور اسمایل",
  },
  {
    src: "/images/gallery-lounge.jpg",
    alt: "سالن انتظار آرام و روشن کلینیک",
  },
  {
    src: "/images/gallery-treatment.jpg",
    alt: "انتخاب رنگ دندان با راهنمای رنگ در کلینیک دندانپزشکی",
  },
  {
    src: "/images/gallery-checkup.jpg",
    alt: "معاینه دقیق دندان‌ها توسط دندانپزشک",
  },
] as const
