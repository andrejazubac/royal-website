import { readdir, readFile, writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import { join, basename } from 'path'
import convert from 'heic-convert'

const INPUT_DIR  = './raw'
const OUTPUT_DIR = './raw/jpg'

if (!existsSync(OUTPUT_DIR)) {
  await mkdir(OUTPUT_DIR, { recursive: true })
}

const files = (await readdir(INPUT_DIR))
  .filter(f => f.toLowerCase().endsWith('.heic'))

console.log(`Converting ${files.length} files...`)

for (const file of files) {
  const inputPath  = join(INPUT_DIR, file)
  const outputName = basename(file, '.HEIC').replace(/\.heic$/i, '') + '.jpg'
  const outputPath = join(OUTPUT_DIR, outputName)

  try {
    const input  = await readFile(inputPath)
    const output = await convert({ buffer: input, format: 'JPEG', quality: 0.92 })
    await writeFile(outputPath, Buffer.from(output))
    console.log(`✓ ${file} → ${outputName}`)
  } catch (e) {
    console.error(`✗ ${file}: ${e.message}`)
  }
}

console.log(`\nDone. JPG files saved to: ${OUTPUT_DIR}`)
