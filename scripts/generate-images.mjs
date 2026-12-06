import { readdir } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const imageDirectory = path.resolve("public/images")
const standardWidths = [320, 640, 960, 1280]
const sourceFiles = (await readdir(imageDirectory)).filter((file) => /\.jpe?g$/i.test(file))

for (const file of sourceFiles) {
  if (file === "og.jpg") continue

  const source = path.join(imageDirectory, file)
  const metadata = await sharp(source).metadata()

  if (!metadata.width) {
    throw new Error(`Unable to read image width for ${source}`)
  }

  const widths = file === "hero-poster.jpg"
    ? [metadata.width]
    : [...new Set([
      ...standardWidths.filter((width) => width < metadata.width),
      metadata.width,
    ])].sort((a, b) => a - b)
  const base = path.join(imageDirectory, path.parse(file).name)
  const formats = file === "hero-poster.jpg" ? ["webp"] : ["webp", "avif"]

  for (const width of widths) {
    const pipeline = () =>
      sharp(source).resize({ width, withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })

    await Promise.all(formats.map((format) => {
      const output = `${base}-${width}.${format}`
      return format === "avif"
        ? pipeline().avif({ quality: 80, effort: 6 }).toFile(output)
        : pipeline().webp({ quality: 85, effort: 6 }).toFile(output)
    }))
  }
}
