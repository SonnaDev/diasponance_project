import sharp from 'sharp'
import { readFileSync } from 'fs'

const sizes = [72, 96, 128, 144, 152, 192, 384, 512]
const svgBuffer = readFileSync('public/icons/icon.svg')

for (const size of sizes) {
  await sharp(svgBuffer)
    .resize(size, size)
    .png()
    .toFile(`public/icons/icon-${size}x${size}.png`)
  console.log(`✓ icon-${size}x${size}.png`)
}

console.log('Toutes les icônes générées!')