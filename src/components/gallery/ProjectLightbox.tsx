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
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => {
          const src = imageUrl(img, { width: 800, height: 600, quality: 75 })
          return (
            <button
              key={img._key}
              onClick={() => setIndex(i)}
              className="group relative aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-500"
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
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-xs"
                style={{
                  background: 'radial-gradient(circle, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.55) 100%)',
                }}
              >
                <div 
                  className="px-5 py-2.5 rounded-full border border-[var(--accent)] backdrop-blur-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
                  style={{
                    background: 'color-mix(in srgb, var(--bg) 80%, transparent)',
                  }}
                >
                  <span className="label text-[11px] text-[var(--accent)] tracking-[0.15em] font-semibold">
                    View Image
                  </span>
                </div>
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
