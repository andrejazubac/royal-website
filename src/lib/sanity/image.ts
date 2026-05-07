import { createImageUrlBuilder } from '@sanity/image-url'
import { sanityClient } from './client'
import type { GalleryImage } from '@/types'

const builder = createImageUrlBuilder(sanityClient)

export function urlFor(source: GalleryImage) {
  return builder.image(source)
}

export function imageUrl(
  source: GalleryImage,
  options?: { width?: number; height?: number; quality?: number }
) {
  let img = builder.image(source).auto('format')

  if (options?.width)   img = img.width(options.width)
  if (options?.height)  img = img.height(options.height)
  if (options?.quality) img = img.quality(options.quality)

  return img.url()
}
