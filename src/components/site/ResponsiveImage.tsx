import type { ImgHTMLAttributes } from "react"

const imageWidths: Record<string, readonly number[]> = {
  "/images/dentist.jpg": [320, 640, 736],
  "/images/gallery-checkup.jpg": [204],
  "/images/gallery-lounge.jpg": [320, 640, 900],
  "/images/gallery-reception.jpg": [320, 640, 736],
  "/images/gallery-treatment.jpg": [320, 640, 736],
  "/images/leaves.jpg": [320, 640, 960, 1100],
}

type ResponsiveImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "sizes" | "src"> & {
  pictureClassName?: string
  sizes: string
  src: string
}

function createSrcSet(src: string, format: "avif" | "webp") {
  const widths = imageWidths[src]

  if (!widths) {
    throw new Error(`Missing responsive image widths for ${src}`)
  }

  const base = src.slice(0, -4)
  return widths.map((width) => `${base}-${width}.${format} ${width}w`).join(", ")
}

export function ResponsiveImage({
  pictureClassName,
  sizes,
  src,
  ...imageProps
}: ResponsiveImageProps) {
  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={createSrcSet(src, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={createSrcSet(src, "webp")} sizes={sizes} />
      <img {...imageProps} src={src} sizes={sizes} />
    </picture>
  )
}
