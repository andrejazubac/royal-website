'use client'

import { useState } from 'react'
import Image from 'next/image'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { imageUrl } from '@/lib/sanity/image'
import type { GalleryImage } from '@/types'

interface Props {
  images: GalleryImage[]
  projectTitle: string
}

export function ProjectLightbox({ images, projectTitle }: Props) {
  const [index, setIndex] = useState(-1)

  const slides = images.map((img) => ({
    src: imageUrl(img, { width: 1920, quality: 85 }),
    alt: img.alt ?? projectTitle,
  }))

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {images.map((img, i) => {
          const src = imageUrl(img, { width: 800, height: 600, quality: 75 })
          return (
            <button
              key={img._key}
              onClick={() => setIndex(i)}
              className="group relative aspect-[4/3] overflow-hidden"
              style={{ background: 'var(--bg-surface)' }}
            >
              <Image
                src={src}
                alt={img.alt ?? `${projectTitle} — image ${i + 1}`}
                fill
                className="object-cover img-premium"
                sizes="(max-width: 768px) 50vw, 33vw"
                loading={i < 6 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 label text-white">
                  View
                </span>
              </div>
            </button>
          )
        })}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        styles={{
          container: { backgroundColor: 'rgba(0,0,0,0.94)' },
        }}
      />
    </>
  )
}
